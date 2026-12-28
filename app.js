const config = NEKO_CONFIG;
const $ = selector => document.querySelector(selector);
const paths = {
  leaf:'M3 21 15 9M6 18C0 4 16 7 21 2c0 13-4 20-15 16Z',
  arrow:'M3 12h17m-7-7 7 7-7 7',
  box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  bag:'M5 2h14l-1 4 1 15H5L6 6zM6 6h12M9 13l2 2 4-4',
  calc:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 6h8v3H8zM8 13h.2m3.8 0h.2m3.8 0h.2M8 17h.2m3.8 0h.2m3.8 0h.2',
  snow:'M12 1v22M9 3l3 3 3-3M9 21l3-3 3 3M2.5 6.5l19 11M3 10l4-1-1-4m12 14-1-4 4-1M2.5 17.5l19-11M3 14l4 1-1 4M18 5l-1 4 4 1',
  drop:'M12 2C9 7 4 11 5 16a7.2 7.2 0 0 0 14 0C20 11 15 7 12 2ZM9 15q0 2 2 3',
  heart:'M12 21C-8 9 7-3 12 6c5-9 20 3 0 15Z',
  cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
  paw:'M6 17q6-12 12 0 2 6-6 3-8 3-6-3ZM7 6a2 3 0 1 0 4 0 2 3 0 1 0-4 0Zm6 0a2 3 0 1 0 4 0 2 3 0 1 0-4 0ZM2 11a1.6 2 0 1 0 3 0 1.6 2 0 1 0-3 0Zm17 0a1.6 2 0 1 0 3 0 1.6 2 0 1 0-3 0Z',
  wa:'M3 21l1.4-5A9.4 9.4 0 1 1 8 19.7L3 21Z'
};
function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[name]}"/>${name==='wa'?'<path fill="currentColor" stroke="none" d="M8 6.7q-3 2 0 6t7 4q2 0 2-2.5l-3-1.5-1.5 1.4q-2.5-1-3.3-3.4l1.2-1.4L9.2 7Z"/>':''}</svg>`;
}
document.querySelectorAll('[data-i]').forEach(el => el.outerHTML = icon(el.dataset.i));
document.querySelectorAll('.brand img, .stamp').forEach(img => {
  img.onerror = () => {
    const stamp = document.createElement('b');
    stamp.textContent = 'NEKO';
    stamp.style.cssText = 'background:#A8201A;color:white;padding:14px 7px;border-radius:7px';
    img.replaceWith(stamp);
  };
  img.src = config.logo;
});
$('link[rel=icon]').href = config.logo;
$('#heroPhoto').onerror = function(){this.onerror=null; this.src='assets/gato.webp'};
$('#heroPhoto').src = config.heroPhoto;
$('#delivery').textContent = config.deliveryZones + '. ' + config.deliveryDays + '.';
if(config.instagramHandle){
  const handle = config.instagramHandle.replace(/^@/,'');
  $('#ig').hidden=false;
  $('#ig').href='https://instagram.com/'+encodeURIComponent(handle);
  $('#ig').textContent='@'+handle;
}
function price(n){
  return n == null ? 'Consultar precio' : new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(n);
}


const phone=String(config.whatsappNumber).replace(/\D/g,'');
// El sistema elige la app registrada. El enlace HTTPS queda como alternativa manual.
function message(link,content){
  link.dataset.wa=content;
  const query='phone='+phone+'&text='+encodeURIComponent(content);
  link.href=phone ? 'whatsapp://send?'+query : '#pedido';
  link.dataset.browser='https://api.whatsapp.com/send?'+query;
}

const motion=matchMedia('(prefers-reduced-motion: reduce)');
// Si el visitante ya está navegando, no moverle el catálogo.
const intro=$('.intro');
const reveal=intro.getAnimations().find(a=>a.animationName==='reveal-products');
if(reveal){
  const hold=()=>{
    if(scrollY>0 && reveal.playState==='running'){
      reveal.pause();
      removeEventListener('scroll',hold);
    }
  };
  addEventListener('scroll',hold,{passive:true});
  reveal.finished.then(()=>removeEventListener('scroll',hold),()=>removeEventListener('scroll',hold));
}
const toggle=$('#motion');
const film=$('#film');
const stage=$('.stage');
let paused=motion.matches, timer;
$('#second').src=config.secondPhoto;
function playback(){
  clearInterval(timer);
  toggle.setAttribute('aria-label',paused?'Reproducir portada':'Pausar portada');
  toggle.textContent=paused?'▶':'Ⅱ';
  const stop=paused||document.hidden;
  if(config.video){
    if(stop)film.pause();
    else film.play().catch(()=>{if(!paused&&!document.hidden){paused=true;playback()}});
  }else if(!stop){
    timer=setInterval(()=>stage.classList.toggle('next'),6500);
  }
}
if(config.video){
  film.src=config.video;
  film.onplaying=()=>film.hidden=false;
  film.onerror=()=>{film.hidden=true;config.video='';playback()};
}
toggle.onclick=()=>{paused=!paused;playback()};
motion.onchange=()=>{paused=motion.matches;playback()};
document.addEventListener('visibilitychange',playback);
playback();

let selected;
const portion=$('#portion');
const mix='3 de pollo, 2 de carne y 2 de pescado';
const sizes=[50,100,150];
const totals=['350 g','700 g','1,05 kg'];
// Siluetas para los sellos de tinta. El nombre accesible sigue siendo el del botón.
const animals={
  Pollo:'M19 31C10 23 17 14 25 20C20 6 35 6 36 17C43 3 54 13 47 23C61 20 58 33 49 33Q58 39 56 53L69 60L55 64Q57 80 46 75Q40 72 45 64Q33 66 37 79L11 75C21 59 8 49 19 31ZM39 43a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0Z',
  Carne:'M22 29Q10 25 17 11Q22 21 30 19Q40 14 50 19Q59 21 63 11Q70 25 58 29Q67 24 76 29Q73 43 60 42L55 62Q49 70 40 69Q31 70 25 62L20 42Q7 43 4 29Q13 24 22 29ZM25 37a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0-7.6 0ZM47 37a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0-7.6 0ZM40 48C19 48 23 65 40 65S61 48 40 48ZM30 56a3 3 0 1 0 6 0a3 3 0 1 0-6 0ZM44 56a3 3 0 1 0 6 0a3 3 0 1 0-6 0Z',
  Pescado:'M4 41Q14 25 28 25L41 15L43 26Q51 28 58 36L75 24Q69 40 75 56L58 45Q49 54 39 55L34 64L26 55Q14 54 4 41ZM14 37a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0ZM24 29Q33 40 24 51Q41 41 24 29ZM35 40L46 35L44 45Z'
};
function animalSeal(flavor){
  const shape=(name,x,y,scale)=>`<path fill-rule="evenodd" transform="translate(${x} ${y}) scale(${scale})" d="${animals[name]}"/>`;
  const art=flavor==='Mix'
    ?shape('Pollo',3,5,.47)+shape('Carne',39,5,.47)+shape('Pescado',16,33,.6)
    :shape(flavor,4,4,.9);
  return `<svg class="animal" viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">
    <rect x="3.5" y="3.5" width="73" height="73" rx="6" fill="none" stroke="currentColor" stroke-width="5"/>
    ${art}</svg>`;
}
const paw = `<svg class="paw" viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">
  <g filter="url(#ink-print)">
    <ellipse cx="13" cy="34" rx="8" ry="12" transform="rotate(-26 13 34)"/>
    <ellipse cx="30" cy="19" rx="8.7" ry="13" transform="rotate(-9 30 19)"/>
    <ellipse cx="51" cy="18" rx="8.5" ry="13" transform="rotate(12 51 18)"/>
    <ellipse cx="67" cy="33" rx="8" ry="12" transform="rotate(27 67 33)"/>
    <path d="M40 39C31 34 26 43 21 50C9 64 16 76 29 71Q40 67 51 71C65 75 71 62 59 49C53 41 49 35 40 39Z"/>
  </g></svg>`;

function buildShop(group){
  const section=document.getElementById(group);
  const find=selector=>section.querySelector(selector);
  const combo=group==='combos';
  const flavors=['Pollo','Carne','Pescado'];
  if(combo)flavors.push('Mix');
  const products=NEKO_CATALOGO[group];
  // Los catálogos anteriores tenían una sola disponibilidad por tamaño.
  function available(size,type){
    const stock=products[size].stock;
    return typeof stock==='boolean' ? stock : stock?.[type]===true;
  }
  const hasStock=size=>flavors.some(type=>available(size,type));
  const firstAvailable=sizes.findIndex(hasStock);
  let index=hasStock(100)||firstAvailable<0 ? 1 : firstAvailable,quantity=1;
  let flavor=combo?'Mix':'Pollo';
  if(!available(sizes[index],flavor)){
    flavor=flavors.find(type=>available(sizes[index],type))||flavor;
  }
  const name=combo?'Combo semanal':'Porción individual';
  const buttons=options=>options.map(value=>`<button type="button" aria-pressed="false">${value}</button>`).join('');
  section.innerHTML=`
    <div class="photo">
      <div class="packets" role="img"></div>
      <div class="caption"><span></span><span>Imagen ilustrativa</span></div>
    </div>
    <div class="purchase">
      <h2>${name}</h2>
      <div class="summary" aria-live="polite"><span></span><b></b></div>
      <div class="sizes" role="group" aria-label="Presentación de ${name}">${buttons(combo?totals:sizes.map(n=>n+' g'))}</div>
      <div class="flavors" role="group" aria-label="Sabor de ${name}">${buttons(flavors)}</div>
      <p class="taste" aria-live="polite"></p>
      <div class="buy"><div class="qty">
        <button aria-label="Restar unidad">−</button><output aria-label="Cantidad">1</output><button aria-label="Sumar unidad">+</button>
      </div><button type="button" class="btn" aria-haspopup="dialog" aria-expanded="false" aria-controls="delivery-${group}">
        <span class="orderLabel">${icon('wa')}Lo quiero</span>${paw}
      </button>
      <div class="delivery" role="dialog" id="delivery-${group}" aria-labelledby="delivery-title-${group}" hidden>
        <button type="button" class="dismiss" aria-label="Cerrar">×</button>
        <h3 id="delivery-title-${group}">¿Cómo lo querés?</h3>
        <p class="recap"></p>
        <div class="methods" role="group" aria-label="Forma de entrega">
          ${['Envío','Retiro'].map(method=>`<button type="button" aria-pressed="false">${method}${paw}</button>`).join('')}
        </div>
        <a class="confirm" data-wa aria-disabled="true">${icon('wa')}Confirmar por WhatsApp</a>
      </div></div>
      <div class="extras"><button class="guide" aria-haspopup="dialog">Calcular porción</button>
      ${combo?'<label><input type="checkbox" id="repeat"> Suscripción semanal</label>':''}</div>
    </div>`;
  for(const [i,button] of [...find('.sizes').children].entries()){
    if(!hasStock(sizes[i])){
      button.classList.add('sold');
      button.setAttribute('aria-label',button.textContent+' · Sin stock');
    }
    const seal=new Image();
    seal.src=config.logo;
    seal.alt='';
    seal.className='seal';
    button.append(seal);
  }
  for(const button of find('.flavors').children){
    button.insertAdjacentHTML('afterbegin',animalSeal(button.textContent));
  }
  const packets=find('.packets');
  function display(){
    const types=flavor==='Mix'?['Pollo','Carne','Pescado','Pollo','Carne','Pescado','Pollo']:Array(combo?7:1).fill(flavor);
    packets.innerHTML=types.map((type,i)=>`<div class="packet" style="--i:${i-3};background-position:${flavors.indexOf(type)*50}% 50%"></div>`).join('');
    if(config.productPhotos?.[group]?.[flavor]){
      const photo=new Image();
      photo.alt='';
      photo.onload=()=>{if(config.productPhotos[group][flavor]===photo.getAttribute('src'))packets.replaceChildren(photo)};
      photo.src=config.productPhotos[group][flavor];
    }
  }
  const buy=find('.buy .btn'), panel=find('.delivery'), confirm=find('.confirm');
  const methods=[...find('.methods').children];
  function closePanel(){
    panel.hidden=true;
    buy.setAttribute('aria-expanded','false');
    methods.forEach(btn=>btn.setAttribute('aria-pressed','false'));
    confirm.setAttribute('aria-disabled','true');
    confirm.removeAttribute('href');
    delete confirm.dataset.browser;
    confirm.dataset.wa='';
  }
  buy.onclick=()=>{
    if(!panel.hidden) return closePanel();
    stampOrder(buy);
    panel.hidden=false;
    buy.setAttribute('aria-expanded','true');
    methods[0].focus({preventScroll:true});
    const top=panel.offsetParent.getBoundingClientRect().top+panel.offsetTop;
    if(top<12) window.scrollBy({top:top-12,behavior:'instant'});
  };
  find('.dismiss').onclick=()=>{closePanel();buy.focus({preventScroll:true})};
  panel.onkeydown=e=>{if(e.key==='Escape') find('.dismiss').click()};
  for(const event of ['click','focusin']) document.addEventListener(event,e=>{
    if(!panel.hidden && !panel.contains(e.target) && !buy.contains(e.target)) closePanel();
  });
  function update(){
    closePanel();
    const size=sizes[index];
    const {nombre:title,precio:pricePerUnit}=products[size];
    const stock=available(size,flavor);
    const content=combo?'7 × '+size+' g · '+totals[index]+' en total':'1 porción de '+size+' g';

    const taste=flavor==='Mix'?'Mix ('+mix+')':flavor;
    const description=()=>title+' ('+content+'), '+taste+(combo&&$('#repeat').checked?', con suscripción semanal':'');
    find('.summary span').textContent=title+' · '+(combo?'7 × '+size+' g':size+' g');
    find('.summary b').textContent=stock ? price(pricePerUnit==null?null:pricePerUnit*quantity) : 'Sin stock';
    find('.caption span').textContent=title+' / '+flavor;
    packets.setAttribute('aria-label',content+' de '+taste);
    packets.style.setProperty('--scale',0.91+index*0.09);
    find('.taste').textContent=flavor==='Mix'?mix+'.':combo?'7 porciones de '+flavor.toLowerCase()+'.':'Una porción de '+flavor.toLowerCase()+' al vacío.';
    if(!stock) find('.taste').textContent=hasStock(size)
      ? flavor+' sin stock. Elegí otro sabor o peso.'
      : firstAvailable<0?'Todas las presentaciones están agotadas.':'Sin stock para este peso. Elegí otro.';
    for(const btn of find('.flavors').children){
      const type=btn.textContent.trim();
      btn.disabled=!available(size,type);
      btn.classList.toggle('sold',btn.disabled);
      btn.setAttribute('aria-label',type+(btn.disabled?' · Sin stock':''));
      btn.setAttribute('aria-pressed',String(type===flavor && stock));
    }
    Array.from(find('.sizes').children).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
    find('output').textContent=quantity;
    find('.qty button').disabled=!stock || quantity===1;
    find('.qty button:last-child').disabled=!stock;
    if(combo) find('#repeat').disabled=!stock;
    buy.disabled=!stock;
    buy.setAttribute('aria-disabled',String(!stock));
    find('.orderLabel').lastChild.textContent=stock?'Lo quiero':'Sin stock';
    const total=pricePerUnit==null?null:price(pricePerUnit*quantity);
    find('.recap').textContent=`${quantity} × ${title} · ${flavor} · ${total??'Consultar precio'}`;
    for(const option of methods) option.onclick=()=>{
      if(!stock || option.getAttribute('aria-pressed')==='true') return;
      methods.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===option)));
      playSeal();
      const shipping=option===methods[0];
      const question=shipping
        ? '¿Me confirman '+(total?'':'el precio, ')+'el costo del envío y cuándo llega?'
        : '¿Me confirman '+(total?'':'el precio, ')+'dónde y cuándo puedo retirarlo?';
      message(confirm,`¡Hola, NEKO! 😺 Quiero hacer este pedido para mi michi:

🐾 ${quantity} × ${description()}${total?`
Precio por ${combo?'combo':'porción'}: ${price(pricePerUnit)}
${shipping?'Subtotal sin envío':'Total'}: ${total} ARS`:''}
Entrega: ${shipping?'Envío a domicilio':'Retiro'}

${question} 😻`);
      confirm.setAttribute('aria-disabled','false');
    };
    find('.guide').disabled=!stock;
    find('.guide').onclick=()=>{
      selected={size,description,pricePerUnit};
      $('#selection').textContent=title+' · '+flavor;
      calculate();portion.showModal();portion.scrollTop=0;
    };
  }
  for(const btn of find('.flavors').children)btn.onclick=()=>{
    const next=btn.textContent.trim();
    if(next===flavor) return;
    flavor=next;
    playSeal();
    display();
    update();
  };
  Array.from(find('.sizes').children).forEach((btn,i)=>btn.onclick=()=>{
    if(i===index) return;
    index=i;
    playSeal();
    update();
  });
  find('.qty button').onclick=()=>{quantity=Math.max(1,quantity-1);update()};
  find('.qty button:last-child').onclick=()=>{quantity++;update()};
  if(combo)$('#repeat').onchange=update;
  display();update();
}
buildShop('individuales');
buildShop('combos');

function revealBenefits(){
  if(location.hash==='#beneficios')$('#beneficios').open=true;
}
window.addEventListener('hashchange',revealBenefits);
document.querySelectorAll('a[href="#beneficios"]').forEach(link=>link.onclick=()=>$('#beneficios').open=true);
revealBenefits();

const sello = new Audio('assets/sello.wav');
sello.preload = 'auto';
function playSeal(){
  sello.currentTime=0;
  sello.play().catch(()=>{});
}

const introSeal = new Audio('assets/sello-neko.wav');
introSeal.preload = 'auto';
$('main').addEventListener('animationstart',function onImpact(event){
  if(event.animationName!=='page-impact') return;
  this.removeEventListener('animationstart',onImpact);
  if(document.hidden || $('.stamp').getBoundingClientRect().bottom<=0) return;
  // Si el navegador bloquea el audio inicial, no repetirlo al primer toque.
  introSeal.play().catch(()=>{});
});

const miau = new Audio('assets/miau.wav');
miau.preload = 'auto';

let helpTimer;
const chatHelp=document.createElement('span');
chatHelp.className='chatHelp';
chatHelp.innerHTML='¿No se abrió la app? <a target="_blank" rel="noopener noreferrer">Probar desde el navegador</a>';
function clearChatHelp(){
  clearTimeout(helpTimer);
  chatHelp.remove();
}
document.addEventListener('visibilitychange',clearChatHelp);
window.addEventListener('pagehide',clearChatHelp);
document.addEventListener('click',e=>{
  if(!chatHelp.contains(e.target)) clearChatHelp();
},true);

function stampOrder(link){
  miau.currentTime=0;
  miau.play().catch(()=>{}); // El pedido funciona aun con audio bloqueado.
  const print=link.querySelector('.paw');
  const label=link.querySelector('.orderLabel');
  label.animate([{opacity:1},{opacity:0,offset:.1},{opacity:0,offset:.78},{opacity:1}],950);
  print.animate([
    {opacity:0,scale:motion.matches?'1':'1.22'},
    {opacity:1,scale:'1',offset:.13},
    {opacity:1,scale:'1',offset:.72},
    {opacity:0,scale:'1'}
  ],950);
  if(!motion.matches) link.animate([
    {transform:'scale(1)'},{transform:'scale(.966)',offset:.52},{transform:'scale(1)'}
  ],230);
}

document.querySelectorAll('[data-wa]').forEach(link=>{
  if(!link.matches('.confirm')){
    link.insertAdjacentHTML('afterbegin',icon('wa'));
    message(link, link.dataset.wa || '¡Hola, NEKO! 😺 Quiero hacer un pedido para mi michi. ¿Me pasan los sabores y precios de la Línea Complementaria? 😻');
  }
  link.addEventListener('click',e=>{
    if(link.getAttribute('aria-disabled')==='true'){
      e.preventDefault();
      return;
    }
    if(!phone){
      e.preventDefault();
      $('textarea').value=link.dataset.wa;
      $('#preview').showModal();
      $('textarea').select();
      return;
    }
    // Conservar la navegación nativa del toque, sin redirigir después de la animación.
    const fallback=link.dataset.browser;
    helpTimer=setTimeout(()=>{
      if(document.hidden) return;
      chatHelp.querySelector('a').href=fallback;
      link.after(chatHelp);
    },1800);
  });
});

const profilePath='M8 27 14 21 17 9 24 15 34 7 35 23Q42 33 58 30Q81 25 90 39L96 68H83Q81 64 87 62L78 49Q74 57 74 64L76 68H64L68 49Q53 55 40 50L38 68H26Q24 64 31 62L30 48 23 68H12Q11 64 17 62L20 38Q10 39 8 27Z';
function cat(step,i){
  if(step===0){
    const scale=[.68,.87,1][i];
    return `<svg aria-hidden="true" viewBox="0 0 120 76"><g transform="translate(${60*(1-scale)} ${68*(1-scale)}) scale(${scale} ${i===2?.94:scale})"><path d="${profilePath}"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="6" d="M85 38C117 52 90 3 113 11"/></g></svg>`;
  }
  const contour=['C30 26 39 31 46 31S59 26 69 31','C29 21 43 28 47 28S63 21 72 30','C30 21 58 14 73 28'][i];
  return `<svg aria-hidden="true" viewBox="0 0 110 80"><path d="M20 40 22 32 ${contour} Q87 40 72 50 ${['C59 54 55 49 46 49S31 54 22 48','C60 59 54 52 47 52S30 59 22 48','C58 66 30 59 22 48'][i]}Z"/><path d="M6 40Q6 34 12 32L22 26 21 31Q29 40 21 49L22 54 12 48Q6 46 6 40"/><path d="M76 40C101 42 84 62 103 58" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`;
}
const steps=[
  ['Tamaño y edad',['Cachorro','Adulto','Grande'],['2 a 12 meses<br>1,5–3 kg','1 a 7 años<br>3,5–5 kg','Corpulento<br>+5,5 kg'],1,'¿Por qué preguntamos esto?','La etapa y el tamaño nos permiten aproximar un rango de peso. Un cachorro necesita una dieta para crecimiento.'],
  ['Contextura vista desde arriba',['Delgado','Ideal','Sobrepeso'],['Esbelto y atlético','Cintura leve','Costados redondos'],1,'¿Por qué desde arriba?','La escala de condición corporal de WSAVA incluye la vista superior para observar la cintura sin usar una balanza. También se evalúan las costillas al tacto y el perfil. La silueta sola no alcanza para diagnosticar sobrepeso.'],
  ['¿Está castrado?',['Sí','No'],[],0,'¿Por qué preguntamos si está castrado?','Tras la castración cambian las hormonas reproductivas. Puede bajar la necesidad de energía y aumentar el apetito. Ajustar el total diario con tu veterinaria ayuda a prevenir el sobrepeso.']
];
$('#choices').innerHTML=steps.map(([title,options,tips,selected,question,answer],step)=>`
  <fieldset><legend>${step+1}. ${title}</legend><div class="options">
  ${options.map((option,i)=>`<label><input type="radio" name="q${step}" value="${option}" ${i===selected?'checked':''}><span>${step<2?cat(step,i):''}<b>${option}</b>${tips[i]?'<sub>'+tips[i]+'</sub>':''}</span></label>`).join('')}
  </div><details><summary>${question}</summary><p>${answer}</p></details></fieldset>`).join('');

const format = n=>n.toLocaleString('es-AR',{minimumFractionDigits:1,maximumFractionDigits:3});
function amount(input){
  const raw=input.value.trim();
  if(!raw)return null;
  const value=Number(raw.replace(',','.'));
  return /^\d+([.,]\d{1,3})?$/.test(raw) && value>0 ? value : NaN;
}
function calculate(){
  const [etapa,contextura,castrado]=Array.from(new FormData($('#profile')).values());
  const ranges={Cachorro:[1.5,3],Adulto:[3.5,5],Grande:[5.5,7]};
  const [lo,hi]=ranges[etapa];
  const weight=$('#exact').open?amount($('#weight')):null;
  const manual=amount($('#grams'));
  const invalid=Number.isNaN(weight)||Number.isNaN(manual);
  const kg=weight?format(weight)+' kg':'~'+format(lo)+' a '+format(hi)+' kg';
  const rule=config.porciones.find(r=>r.etapa===etapa && r.contextura===contextura && r.castrado===castrado &&
    r.desdeKg<=(weight??lo) && r.hastaKg>=(weight??hi));
  const grams=manual??rule?.gramos;
  let result=`<p>${weight?'Peso ingresado':'Peso estimado'} · ${contextura}</p><strong>${kg}</strong>`;
  let text=`¡Hola, NEKO! 😺 Usé la calculadora de la web. Mi gato es ${etapa}, contextura ${contextura}, Castrado: ${castrado} (${kg}). `;
  if(invalid){
    result='<p class="note">Ingresá un número mayor que cero, con hasta tres decimales.</p>';
    text='¡Hola, NEKO! 😺 Quiero consultar por la porción para mi gato.';
  }else if(grams>0){
    const count=Math.max(4,Math.ceil(grams*7000/(selected.size*1000)));
    result+=`<strong>${grams} g/día</strong><p>${count} sobres de ${selected.size} g por semana. ${grams*2<selected.size?'Se cuenta un sobre cada dos días por el límite de conservación de 48 h.':''}</p>`;
    text+=`Porción complementaria: ${grams} g/día (${count} sobres de ${selected.size} g por semana).`;
  }else{
    result+='<p>Si ya sabés cuántos gramos por día indicó tu veterinario, ingresalos para estimar los sobres por semana.</p>';
    text+='Quiero consultar por la porción diaria.';
  }

  if(!invalid&&(castrado==='Sí'||contextura==='Sobrepeso')) result+='<p class="note">Consultá cuánto moderar el balanceado al sumar el sobre húmedo para evitar un exceso de calorías.</p>';
  $('#result').innerHTML=result;
  message($('#order'),text+'\n\nMe interesa '+selected.description()+(selected.pricePerUnit==null?'':' ('+price(selected.pricePerUnit)+' ARS)')+'. 😻');
}
$('#profile').onsubmit=e=>e.preventDefault();
$('#profile').oninput=calculate;
$('#exact').ontoggle=calculate;
$('#grams').oninput=calculate;

