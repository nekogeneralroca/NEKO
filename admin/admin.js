'use strict';
(()=>{
const el=id=>document.getElementById(id);
const groups={individuales:'Porciones individuales',combos:'Combos semanales'};
const weights=[50,100,150];
const flavors=group=>group==='combos'?['Pollo','Carne','Pescado','Mix']:['Pollo','Carne','Pescado'];
function normalizeStock(group,stock){
  const keys=flavors(group);
  if(typeof stock==='boolean')return Object.fromEntries(keys.map(type=>[type,stock]));
  if(!stock || Object.keys(stock).length!==keys.length || keys.some(type=>typeof stock[type]!=='boolean'))
    throw Error('Revisá la disponibilidad por sabor en el catálogo.');
  return stock;
}
const prefix='const NEKO_CATALOGO = ';
let session=null, original, sha, busy=false, dirty=false;
const serialize=data=>prefix+JSON.stringify(data,null,2)+';\n';
const validPrice=n=>n===null || (Number.isSafeInteger(n) && n>0 && n<=999999999);
function parse(source){
  const match=source.trim().match(/^const\s+NEKO_CATALOGO\s*=\s*(\{[\s\S]*\})\s*;?$/);
  if(!match)throw Error('El archivo debe contener la declaración de NEKO_CATALOGO.');
  let data;
  try{data=JSON.parse(match[1])}catch{throw Error('El contenido de catalogo.js no es JSON válido. Revisá comas y comillas.')}
  for(const group in groups){
    if(!data[group] || Object.keys(data[group]).length!==weights.length)
      throw Error(groups[group]+'. Se necesitan las presentaciones de 50, 100 y 150 g.');
    for(const w of weights){
      const item=data[group][w];
      const label=groups[group]+' · '+w+' g por sobre. ';
      if(!item)throw Error(label+'Falta esta presentación.');
      if(typeof item.nombre!=='string'||!item.nombre.trim()||item.nombre.length>48)
        throw Error(label+'El nombre debe tener entre 1 y 48 caracteres.');
      if(!validPrice(item.precio))throw Error(label+'Usá un precio entero positivo o null.');
      try{item.stock=normalizeStock(group,item.stock)}
      catch{throw Error(label+'Revisá el stock de '+flavors(group).join(', ')+'.')}
      if(Object.keys(item).length!==3)throw Error(label+'Hay campos adicionales. Se conservó el archivo original.');
    }
  }
  if(Object.keys(data).length!==2)throw Error('El catálogo contiene grupos desconocidos.');
  return data;
}
function status(text){
  el('status').textContent=text;
}
function lock(value){
  busy=value;
  for(const field of document.querySelectorAll('input,button')) field.disabled=value;
  el('save').disabled=busy||!dirty;
}
async function api(auth,path='',body){
  const response=await fetch('https://api.github.com/repos/'+auth.repo+path,{
    method:body?'PUT':'GET',redirect:'error',cache:'no-store',credentials:'omit',
    headers:{Authorization:'Bearer '+auth.token,Accept:'application/vnd.github+json',
      'Content-Type':'application/json','X-GitHub-Api-Version':'2022-11-28'},
    body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(25000)
  });
  if(!response.ok){
    const errors={401:'Token inválido o vencido. Volvé a conectar.',
      403:'GitHub denegó el acceso. Revisá Contents, la protección de la rama y los límites de uso.',
      404:'No se encontró el repositorio o catalogo.js. Revisá la ruta y el acceso del token.',
      409:'El catálogo cambió en GitHub. Copiá tus cambios y recargá antes de guardar.',
      422:'GitHub rechazó la edición. Revisá la rama y recargá la versión actual.'};
    throw Error(errors[response.status]||'GitHub respondió con un error '+response.status+'.');
  }
  return response.json();
}
function report(error){
  status(error instanceof TypeError||error instanceof DOMException ?
    'No se pudo confirmar la operación. Revisá la conexión y la versión en GitHub.' : error.message);
  el('status').scrollIntoView({block:'center'});
}
async function load(auth){
  lock(true);status('Leyendo el catálogo…');
  try{
    const repo=await api(auth);
    if(repo.archived || repo.permissions?.push===false)throw Error('Necesitás acceso de escritura al repositorio.');
    const branch=repo.default_branch;
    const file=await api(auth,'/contents/catalogo.js?ref='+encodeURIComponent(branch));
    const data=parse(new TextDecoder().decode(Uint8Array.from(atob(file.content),c=>c.charCodeAt(0))));
    session={...auth,branch};
    sha=file.sha;
    render(data);
    status('Catálogo cargado. Los cambios se guardan en la rama indicada.');
  }catch(error){report(error)}finally{lock(false)}
}
function render(data){
  original=data;
  el('start').hidden=true;
  el('editor').hidden=el('logout').hidden=false;
  el('source').textContent=session?session.repo+' · '+session.branch:'Modo local · Sin conexión a GitHub';
  el('save').textContent=session?'Guardar en GitHub':'Descargar catalogo.js';
  el('reload').textContent=session?'Recargar':'Restablecer';
  el('groups').replaceChildren();
  for(const [group,title] of Object.entries(groups)){
    const box=document.createElement('section');
    box.className='group';
    box.innerHTML='<h2>'+title+'</h2>';
    for(const weight of weights){
      const item=data[group][weight];
      const row=document.createElement('div');
      row.className='row';
      row.dataset.group=group;
      row.dataset.weight=weight;
      row.innerHTML=`<strong>${group==='combos'?7*weight+' g\n7 × ':''}${weight} g</strong>
        <label>Nombre<input class="name" maxlength="48" required></label>
        <label>${group==='combos'?'Precio del combo':'Precio por unidad'}<input class="price" type="text" inputmode="numeric" pattern="[0-9]{1,9}" maxlength="9" placeholder="Consultar"></label>
        <label class="stock all"><input type="checkbox" aria-label="Todos los sabores de ${title} de ${weight} g"><span></span></label>
        <fieldset class="variants"><legend>Stock por sabor</legend>
          ${flavors(group).map(type=>`<label class="stock"><input type="checkbox" value="${type}">${type}</label>`).join('')}
        </fieldset>`;
      row.querySelector('.name').value=item.nombre;
      row.querySelector('.price').value=item.precio??'';
      const boxes=row.querySelectorAll('.variants input');
      boxes.forEach(box=>box.checked=item.stock[box.value]);
      const all=row.querySelector('.all input');
      all.oninput=()=>boxes.forEach(box=>box.checked=all.checked);
      box.append(row);
    }
    el('groups').append(box);
  }
  refresh();
}
function refresh(){
  let changed=0;
  const data={individuales:{},combos:{}};
  for(const row of document.querySelectorAll('.row')){
    const {group,weight}=row.dataset;
    const name=row.querySelector('.name'),price=row.querySelector('.price');
    const nombre=name.value.trim(),precio=price.value===''?null:Number(price.value);
    const boxes=[...row.querySelectorAll('.variants input')];
    const stock=Object.fromEntries(boxes.map(box=>[box.value,box.checked]));
    const count=boxes.filter(box=>box.checked).length;
    const all=row.querySelector('.all input');
    all.checked=count===boxes.length;
    all.indeterminate=count>0 && !all.checked;
    name.setCustomValidity(nombre?'':'Ingresá un nombre.');
    price.setCustomValidity(validPrice(precio)?'':'Ingresá pesos enteros mayores que cero o dejá el campo vacío.');
    row.querySelector('.all span').textContent=all.checked?'Todos':count?count+' de '+boxes.length:'Sin stock';
    data[group][weight]={nombre,precio,stock};
    const old=original[group][weight];
    if(old.nombre!==nombre||old.precio!==precio||boxes.some(box=>old.stock[box.value]!==box.checked))changed++;
  }
  dirty=changed>0;
  el('changes').textContent=changed?changed+(changed===1?' cambio pendiente':' cambios pendientes'):'Sin cambios pendientes';
  el('save').disabled=busy||!dirty;
  return data;
}
el('login').onsubmit=e=>{
  e.preventDefault();
  const repo=el('repo').value.trim().replace(/^https:\/\/github\.com\//i,'').replace(/\/$/,'').replace(/\.git$/,'');
  const token=el('token').value.trim();
  el('token').value='';
  if(!/^[\w-]+\/[\w.-]+$/.test(repo)||/\/\.{1,2}$/.test(repo))return status('Ingresá el repositorio como usuario/nombre.');
  if(!/^github_pat_[A-Za-z0-9_]+$/.test(token))return status('Usá un token fine-grained de GitHub.');
  load({repo,token});
};
el('import').onchange=async e=>{
  const file=e.target.files[0];
  if(!file)return;
  e.target.value='';
  try{
    if(file.size>100000)throw Error('Elegí el archivo catalogo.js de la tienda.');
    const data=parse(await file.text());
    el('token').value='';
    render(data);
    status('Archivo local cargado. Descargá el catálogo después de editarlo.');
  }catch(error){report(error)}
};
el('demo').onclick=()=>{
  el('token').value='';
  render(localData());
  status('Podés editar y descargar el catálogo inicial. En este modo no se publica nada.');
};
el('editor').oninput=refresh;
el('editor').onsubmit=async e=>{
  e.preventDefault();
  if(busy)return;
  const data=refresh();
  if(!dirty||!el('editor').reportValidity())return;
  const source=serialize(data);
  if(!session){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([source],{type:'text/javascript;charset=utf-8'}));
    a.download='catalogo.js';a.click();original=data;refresh();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
    status('Descarga preparada. Reemplazá catalogo.js en la carpeta de la tienda para aplicar los cambios.');
    return;
  }
  lock(true);status('Guardando en GitHub…');
  try{
    const result=await api(session,'/contents/catalogo.js',{
      message:'Actualizar catálogo de NEKO',branch:session.branch,sha,
      content:btoa(String.fromCharCode(...new TextEncoder().encode(source)))
    });
    sha=result.content.sha;
    original=data;
    refresh();
    status('Guardado en GitHub · '+result.commit.sha.slice(0,7)+'. La publicación en Pages puede tardar unos minutos.');
    el('status').scrollIntoView({block:'center'});
  }catch(error){report(error)}finally{lock(false)}
};
const discard=()=>!dirty||confirm('¿Descartar los cambios sin guardar?');
el('reload').onclick=()=>{if(discard())session?load(session):el('demo').click()};
function logout(){
  session=sha=original=null;dirty=false;
  el('token').value='';
  el('groups').replaceChildren();
  el('editor').hidden=el('logout').hidden=true;
  el('start').hidden=false;status('');
}
el('logout').onclick=()=>{if(discard())logout()};
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
window.addEventListener('pagehide',logout);
function localData(){
  const data={individuales:{},combos:{}};
  for(const group in groups)weights.forEach((weight,i)=>{
    data[group][weight]={nombre:group==='combos'?'COMBO 0'+(i+1):'NEKO '+weight,precio:null,stock:{...normalizeStock(group,false),Pollo:true}};
  });
  return data;
}
})();
