from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,sys,json
from PIL import Image,ImageDraw,ImageFont
D=Path(__file__).resolve().parent
import os
os.chdir(D)
if Path('../t.txt').exists():
 data={r[1]:r[:4] for r in [x.split('|') for x in Path('../t.txt').read_text().splitlines()]}
 items=[data['faith-'+k] for k in 'ark-poles incense-square laver-water bread-rows veil-columns lamp-oil bronze-grate sacred-metals throne-grace'.split()]
 Path('items.json').write_text(json.dumps(items,ensure_ascii=False,indent=2))
items=json.loads(Path('items.json').read_text())
def start(p):
 b=p.chromium.launch(executable_path=os.environ.get('CHROME_PATH','/home/ubuntu/.local/bin/google-chrome'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 t=b.new_page();t.on('pageerror',lambda e:print('Error',e));t.on('console',lambda m:print(m.text[:400]) if m.type=='error' else None)
 return b,t
files=['three.min.js','studio.js','holy.js','objects.js','court.js','remaining.js']
def src():return '\n;\n'.join(Path(f).read_text() for f in files)
def render(size):
 Path('png').mkdir(exist_ok=True)
 with sync_playwright() as p:
  b,t=start(p);t.set_content('<html></html>');t.add_script_tag(content=src())
  for i,(_,id,v,n) in enumerate(items):
   path=Path('png/'+id+'.png')
   path.write_bytes(base64.b64decode(t.evaluate(f'snapshot({i},{size})').split(',')[1]))
   print(i,id,Image.open(path).getbbox(),flush=True)
  b.close()
def poster():
 rows=(len(items)+3)//4
 im=Image.new('RGB',(1680,235+rows*392),'#f8f4e9');dr=ImageDraw.Draw(im)
 def text(x,y,s,size,color='#123e37',font='Sans',anchor='la'):dr.text((x,y),s,fill=color,font=ImageFont.truetype('DejaVu'+font+'.ttf',size),anchor=anchor)
 dr.rectangle((0,0,1680,195),fill='#113d35')
 text(62,28,'HẠT CẢI    /    03     •     BỘ SƯU TẬP 3D',22,'#eac983')
 text(56,68,'Đền Thánh trên trời',76,'#fffae9','Serif')
 text(1605,113,'THREE.JS     /     '+str(len(items)).zfill(2),26,'#eac983',anchor='ra')
 for i,(g,id,v,n) in enumerate(items):
  x=42+i%4*402;y=220+i//4*392
  dr.rounded_rectangle((x,y,x+388,y+376),20,'#fffdf8')
  a=Image.open('png/'+id+'.png').convert('RGBA').resize((292,292),Image.Resampling.LANCZOS)
  im.paste(a,(x+48,y+3),a)
  text(x+194,y+310,v,21,anchor='ma')
  text(x+194,y+345,n,16,'#936527',anchor='ma')
 im.save('Bo-3D.png')
if __name__=='__main__':
 render(int(sys.argv[1]) if len(sys.argv)>1 else 1024);poster()
