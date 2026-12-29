from build import *
import zipfile
images=['data:image/png;base64,'+base64.b64encode(Path('png/'+r[1]+'.png').read_bytes()).decode() for r in items]
html=Path('viewer.html').read_text().replace('/*ENGINE*/','/*'+Path('THREE-LICENSE.txt').read_text()+'*/\n'+src()).replace('/*ITEMS*/',json.dumps(items,ensure_ascii=False)).replace('/*IMAGES*/',json.dumps(images))
Path('Den-Thanh-3D.html').write_text(html)
Path('../Den-Thanh-3D/Den-Thanh-3D.html').write_text(html)
Path('../Den-Thanh-3D/Bo-3D.png').write_bytes(Path('Bo-3D.png').read_bytes())
with zipfile.ZipFile('../downloads/Den-Thanh-3D.zip','w',8) as z:
 for f in sorted(Path('.').rglob('*')):
  if f.is_file() and '__pycache__' not in str(f):z.write(f)
