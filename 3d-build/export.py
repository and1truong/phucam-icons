from build import *
import struct
Path('glb').mkdir(exist_ok=True)
with sync_playwright() as p:
 b,t=start(p);t.set_content('<html/>');t.add_script_tag(content=src());t.add_script_tag(content=Path('exporter.js').read_text())
 for i,(_,id,v,n) in enumerate(items):
  t.evaluate("""async i=>{const obj=[ark,altar,laver,bread,veil,oil,grate,metals,throne][i]();obj.updateMatrixWorld(true)
  const raw=await new GLTFExporter().parseAsync(obj,{binary:true});window.out=new Uint8Array(raw);return out.length}""",i)
  content=bytearray()
  for j in range(0,t.evaluate('out.length'),512*1024):
   content.extend(base64.b64decode(t.evaluate("""j=>{let s='';for(let n=j;n<Math.min(j+524288,out.length);n+=8192)s+=String.fromCharCode(...out.subarray(n,n+8192));return btoa(s)}""",j)))
  assert content[:4]==b'glTF' and struct.unpack_from('<I',content,8)[0]==len(content)
  meta=json.loads(content[20:20+struct.unpack_from('<I',content,12)[0]])
  print(id,len(meta['meshes']),len(content),flush=True)
  Path('glb/'+id+'.glb').write_bytes(content)
 b.close()
