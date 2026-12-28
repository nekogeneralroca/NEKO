"""Genera el administrador local autónomo. No incluye credenciales."""
import base64,hashlib,mimetypes
from pathlib import Path
page=Path('admin/index.html').read_text()
js=Path('admin/admin.js').read_text()
css=Path('admin/admin.css').read_text()
for f in Path('assets').iterdir():
    if '../'+str(f) not in page+css: continue
    url='data:'+mimetypes.guess_type(f.name)[0]+';base64,'+base64.b64encode(f.read_bytes()).decode()
    page=page.replace('../'+str(f),url)
    css=css.replace('../'+str(f),url)
def digest(s):
    return "'sha256-"+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode()+"'"
page=page.replace("script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'", f"script-src {digest(js)}; style-src {digest(css)}; font-src data:; img-src data:")
page=page.replace('<link rel="stylesheet" href="admin.css">','<style>'+css+'</style>').replace('<script defer src="admin.js"></script>','').replace('</body>','<script>'+js+'</script></body>')
Path('NEKO-admin.html').write_text(page)
