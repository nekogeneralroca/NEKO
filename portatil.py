from pathlib import Path
import base64,mimetypes,re
html=re.sub(r'<link rel="preload"[^>]+>', '', Path('index.html').read_text())
html=re.sub(r'\?v=[\w.-]+(?=")', '', html).replace('<link rel="stylesheet" href="styles.css">','<style>'+Path('styles.css').read_text()+'</style>')
for f in ['config.js','catalogo.js','app.js']:
 source=Path(f).read_text()
 if f=='catalogo.js': source=source.replace('<','\\u003c')
 html=html.replace(f'<script defer src="{f}"></script>','').replace('</body>','<script>'+source+'</script></body>')
for p in Path('assets').iterdir():
 if p.suffix=='.txt': continue
 url='data:'+mimetypes.guess_type(p.name)[0]+';base64,'+base64.b64encode(p.read_bytes()).decode()
 html=html.replace('./'+str(p),url).replace(str(p),url)
Path('NEKO-portatil.html').write_text(html)
