const T=THREE,vec=(...v)=>new T.Vector3(...v);
function mat(color,metalness=.1,roughness=.45){return new T.MeshStandardMaterial({color,metalness,roughness})}
const gold=mat(0xf2ad38,.77,.28),lightGold=mat(0xffdb78,.72,.23),darkGold=mat(0xa55b16,.72,.34),bronze=mat(0xc07041,.74,.32),silver=mat(0xdfe6f2,.82,.25),purple=mat(0x63268a,.05,.55),red=mat(0xa12238,.05,.51),ivory=mat(0xffefcd,.08,.48),wood=mat(0x793614,.08,.47),blue=mat(0x163e8c,.07,.48);
function mesh(g,m,geo,x=0,y=0,z=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o}
function box(g,m,x,y,z,w,h,d,r=.04){
 r=Math.max(0,Math.min(r,w*.49,h*.49,d*.49));let n=r?7:1,geo=new T.BoxGeometry(w,h,d,n,n,n)
 if(r){let p=geo.attributes.position,norm=geo.attributes.normal
 for(let i=0;i<p.count;i++){
 let a=vec().fromBufferAttribute(p,i),b=vec()
 ;[w,h,d].forEach((l,j)=>{let s=a.getComponent(j),q=Math.round((s/l+.5)*n);a.setComponent(j,(q<4?-1:1)*(l/2-r+r*(Math.abs(q-3.5)-.5)/3));b.setComponent(j,Math.sign(s)*(l/2-r))})
 let dir=a.sub(b).normalize();b.addScaledVector(dir,r);p.setXYZ(i,b.x,b.y,b.z);norm.setXYZ(i,dir.x,dir.y,dir.z)
 }}return mesh(g,m,geo,x,y,z)
}
function ball(g,m,x,y,z,a,b=a,c=a){const o=mesh(g,m,new T.SphereGeometry(1,36,24),x,y,z);o.scale.set(a,b,c);return o}
function cyl(g,m,x,y,z,a,b,h){return mesh(g,m,new T.CylinderGeometry(a,b,h,64),x,y,z)}
function torus(g,m,x,y,z,R,r){return mesh(g,m,new T.TorusGeometry(R,r,16,72),x,y,z)}
function tube(g,m,path,r){let pts=path.map(p=>p.isVector3?p:vec(...p));return mesh(g,m,new T.TubeGeometry(new T.CatmullRomCurve3(pts),Math.max(24,path.length*8),r,12,false))}
let renderer,scene,cam,pivot,yaw,pitch,zoom,frame,idx;
function studio(){
 renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
 renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.93
 scene=new T.Scene();cam=new T.OrthographicCamera(-2,2,2,-2,.01,200)
 const w=768,h=384,pixels=new Float32Array(w*h*4)
 const lights=[[-.65,.7,.45,12,21],[.8,.4,-.4,9,35],[-.75,.1,-.6,6,46],[.2,.5,.9,3,19],[0,1,0,2,6]]
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 let a=(i/w-.5)*Math.PI*2,b=(j/h-.5)*Math.PI,x=Math.cos(a)*Math.cos(b),y=Math.sin(b),z=Math.sin(a)*Math.cos(b)
 let e=.1+.38*Math.max(0,y)+.33*Math.max(0,-y)
 for(let [u,v,s,k,n] of lights)e+=k*Math.pow(Math.max(0,(x*u+y*v+z*s)/Math.hypot(u,v,s)),n)
 pixels.set([e,e*.97,e*.96,1],4*(j*w+i))
 }
 const tex=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.FloatType);tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true
 const gen=new T.PMREMGenerator(renderer);scene.environment=gen.fromEquirectangular(tex).texture;tex.dispose();gen.dispose()
 const key=new T.DirectionalLight(0xfff0d6,2.05);key.position.set(-3,6,4);scene.add(key)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;key.castShadow=true;key.shadow.mapSize.set(1536,1536);Object.assign(key.shadow.camera,{left:-2.8,right:2.8,top:2.8,bottom:-2.8,near:2,far:14});key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.008;key.shadow.bias=-.0003
 const rim=new T.DirectionalLight(0xdceaff,1.7);rim.position.set(4,4,-5);scene.add(rim)
 scene.add(new T.HemisphereLight(0xfffafa,0xe6c8ba,.43))
}
function model(i){
 if(!renderer)studio()
 if(pivot){scene.remove(pivot);pivot.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}
 idx=i;let obj=[ark,altar,laver,bread,veil,oil,grate,metals,throne][i]()
 pivot=new T.Group();scene.add(pivot);pivot.add(obj)
 obj.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true}})
 const bounds=new T.Box3().setFromObject(obj,true);obj.position.sub(bounds.getCenter(vec()))
 pivot.scale.setScalar(3/Math.max(...bounds.getSize(vec()).toArray()))
 resetView()
}
function resetView(){
 renderer.shadowMap.needsUpdate=true
 pivot.position.set(0,0,0)
 yaw=[.46,.6,.51,.48,.31,.45,.57,.46,.39][idx];pitch=[.34,.39,.45,.39,.21,.32,.88,.42,.29][idx];zoom=1;frame=4
 orient()
 let loX=1e3,loY=1e3,hiX=-1e3,hiY=-1e3
 pivot.updateMatrixWorld(true);cam.updateMatrixWorld(true)
 pivot.traverse(o=>{if(!o.isMesh)return;let p=o.geometry.attributes.position,m=new T.Matrix4().multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld),v=vec()
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);loX=Math.min(loX,v.x);hiX=Math.max(hiX,v.x);loY=Math.min(loY,v.y);hiY=Math.max(hiY,v.y)}})
 frame=Math.max(hiX-loX,hiY-loY)*1.18
 pivot.position.copy(vec(-(hiX+loX)/2,-(hiY+loY)/2,0).applyQuaternion(cam.quaternion))
}
function orient(){cam.position.setFromSphericalCoords(12,Math.PI/2-pitch,yaw);cam.lookAt(0,0,0);cam.zoom=4*zoom/frame;cam.updateProjectionMatrix()}
function render(size=640){if(renderer.domElement.width!==size)renderer.setSize(size,size,false);orient();renderer.render(scene,cam)}
function snapshot(i,size=1024){model(i);render(size);return renderer.domElement.toDataURL()}
