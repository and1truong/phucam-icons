// Additional sanctuary objects, modelled with the same small primitive vocabulary as the original nine.
const linenMat=mat(0xf5ead0,.03,.72),whiteMat=mat(0xfffbec,.03,.52),stoneMat=mat(0x8d98a2,.04,.62),
  desertMat=mat(0xc59a63,.02,.82),goatMat=mat(0xd9c4a4,.02,.69),darkGoatMat=mat(0x80664f,.02,.72),
  bloodMat=mat(0x9e1729,.08,.38),smokeMat=mat(0xd8d2c5,.01,.92),waterBlue=mat(0x4eb4c8,.18,.2),
  spiceGold=mat(0xd89a28,.05,.67),spiceRed=mat(0x87351f,.04,.7),spiceDark=mat(0x513126,.04,.78),
  heavenlyMat=mat(0x9ed8ff,.12,.24),softBlack=mat(0x2f3037,.05,.58);
smokeMat.transparent=true;smokeMat.opacity=.58;smokeMat.depthWrite=false;
const glassBlue=mat(0x9ed8ff,.18,.12);glassBlue.transparent=true;glassBlue.opacity=.37;glassBlue.depthWrite=false;
const gloryMat=mat(0xffd764,.36,.16);gloryMat.emissive=new THREE.Color(0xffc43a);gloryMat.emissiveIntensity=.72;
const cloudMat=mat(0xf7f0df,.01,.86);cloudMat.transparent=true;cloudMat.opacity=.76;
function doubleSided(m){const x=m.clone();x.side=THREE.DoubleSide;return x}
function panel(g,m,x,y,z,w,h,rx=0,ry=0,rz=0,seg=1){
 const o=mesh(g,doubleSided(m),new THREE.PlaneGeometry(w,h,seg,seg),x,y,z);o.rotation.set(rx,ry,rz);return o
}
function cone(g,m,x,y,z,r,h,seg=32){return mesh(g,m,new THREE.ConeGeometry(r,h,seg),x,y,z)}
function beamX(g,m,x,y,z,r,len){const o=cyl(g,m,x,y,z,r,r,len);o.rotation.z=Math.PI/2;return o}
function beamZ(g,m,x,y,z,r,len){const o=cyl(g,m,x,y,z,r,r,len);o.rotation.x=Math.PI/2;return o}
function flame(g,x,y,z,s=1,material=gloryMat){
 cone(g,material,x,y,z,.16*s,.46*s,32);ball(g,material,x,y-.17*s,z,.14*s,.08*s,.14*s)
}
function droplet(g,m,x,y,z,s=1){ball(g,m,x,y,z,.09*s,.13*s,.07*s);cone(g,m,x,y+.13*s,z,.075*s,.15*s,24)}
function scrollRoll(g,x,y,z,s=1,material=linenMat){
 const paper=doubleSided(material);
 const sheet=panel(g,paper,x,y,z,1.28*s,.76*s,0,0,0,6);sheet.rotation.x=-.08
 for(const side of [-1,1]){
  const roll=cyl(g,material,x+side*.7*s,y,z,.13*s,.13*s,.82*s);roll.rotation.x=Math.PI/2
  cyl(g,wood,x+side*.7*s,y,z,.045*s,.045*s,.96*s).rotation.x=Math.PI/2
  ball(g,gold,x+side*.7*s,y,z+side*.49*s,.065*s,.065*s,.065*s)
 }
 return sheet
}
function tablets(g,x,y,z,s=1,angle=0){
 const group=new THREE.Group();group.position.set(x,y,z);group.rotation.y=angle;g.add(group)
 for(const side of [-1,1]){
  box(group,stoneMat,side*.27*s,.42*s,0,.48*s,.84*s,.09*s,.06*s)
  ball(group,stoneMat,side*.27*s,.83*s,0,.24*s,.11*s,.045*s)
  for(let j=0;j<4;j++)box(group,softBlack,side*.27*s,(.63-j*.14)*s,.052*s,.27*s,.018*s,.012*s,.004)
 }
 return group
}
function smokeCurl(g,x,y,z,s=1,turn=1){
 return holySweep(g,smokeMat,[[x,y,z],[x+turn*.18*s,y+.25*s,z+.02*s],[x-turn*.08*s,y+.5*s,z-.03*s],[x+turn*.16*s,y+.78*s,z],[x-turn*.03*s,y+1.02*s,z-.04*s]],.07*s,t=>Math.sin(Math.PI*t)**.55*(1.25-.35*t),.82)
}
function tinyTent(g,x,y,z,s=1,material=ivory){
 const group=new THREE.Group();group.position.set(x,y,z);group.scale.setScalar(s);g.add(group)
 box(group,wood,0,.22,0,1.45,.42,.72,.025)
 const roof=cone(group,material,0,.74,0,.67,.72,4);roof.rotation.y=Math.PI/4;roof.scale.z=.58
 box(group,gold,0,.47,0,1.58,.06,.83,.01)
 for(const side of [-1,1])box(group,purple,side*.48,.23,.37,.2,.36,.025,.008)
 return group
}
function goatFigure(g,x,y,z,s=1,angle=0,material=goatMat){
 const group=new THREE.Group();group.position.set(x,y,z);group.rotation.y=angle;group.scale.setScalar(s);g.add(group)
 ball(group,material,0,.82,0,.58,.38,.28)
 ball(group,material,.56,1.03,0,.3,.25,.22)
 box(group,material,.72,.91,0,.2,.18,.17,.04)
 for(const side of [-1,1]){
  for(const px of [-.3,.3]){
   const leg=cyl(group,material,px,.38,side*.13,.06,.05,.68);leg.rotation.x=side*.06
   box(group,softBlack,px,.035,side*.13,.11,.07,.1,.02)
  }
  tube(group,darkGoatMat,[[.57,1.2,side*.07],[.45,1.48,side*.11],[.29,1.53,side*.13]],.035)
  ball(group,softBlack,.78,1.04,side*.09,.025,.025,.018)
 }
 ball(group,material,-.58,.87,0,.18,.13,.12)
 tube(group,material,[[-.55,.9,0],[-.76,.98,0],[-.82,1.11,0]],.045)
 return group
}
function cloudCluster(g,x,y,z,s=1){
 for(const [dx,dy,dz,a,b,c] of [[0,0,0,.52,.24,.32],[-.39,-.04,.02,.36,.18,.24],[.4,-.03,0,.39,.19,.25],[.06,.14,-.04,.4,.24,.26]])
  ball(g,cloudMat,x+dx*s,y+dy*s,z+dz*s,a*s,b*s,c*s)
}
function rayFan(g,x,y,z,s=1,count=7,material=gloryMat){
 for(let i=0;i<count;i++){
  const a=(i/(count-1)-.5)*1.55;
  const ray=cone(g,material,x+Math.sin(a)*.42*s,y+.55*s,z+Math.cos(a)*.08*s,.045*s,.9*s,16);
  ray.rotation.z=-a*.72;
 }
}
function priestRobe(g,x,y,z,s=1){
 const group=new THREE.Group();group.position.set(x,y,z);group.scale.setScalar(s);g.add(group)
 panel(group,whiteMat,0,.92,0,1.02,1.58,0,0,0,8)
 ball(group,whiteMat,0,1.82,0,.29,.31,.24)
 box(group,blue,0,.18,.012,1.04,.11,.035,.006)
 box(group,gold,0,.33,.018,1.02,.045,.03,.005)
 for(const side of [-1,1]){
  const sleeve=panel(group,whiteMat,side*.56,1.2,0,.36,.84,0,0,side*.38,4)
  box(group,blue,side*.67,.82,.02,1.02,.11,.035,.006).rotation.z=side*.38
  cyl(group,linenMat,side*.67,.53,.01,.07,.07,.31).rotation.z=side*.35
 }
 return group
}

function patternMountain(){
 const g=new THREE.Group(),rock=mat(0x7d7468,.03,.82),darkRock=mat(0x57504b,.03,.86);
 for(const [x,z,r,h,m] of [[-.62,.05,.82,1.65,darkRock],[.38,-.04,1.02,2.1,rock],[1.02,.19,.62,1.22,darkRock]]){
  const c=cone(g,m,x,h/2,z,r,h,5);c.rotation.y=.32
 }
 tube(g,lightGold,[[-.82,.28,.35],[-.34,.62,.32],[.02,.92,.25],[.35,1.35,.18],[.5,1.88,.1]],.035)
 cloudCluster(g,-.75,2.15,-.08,.52);cloudCluster(g,.86,2.24,-.02,.43)
 const plan=new THREE.Group();plan.position.set(.02,2.34,.12);plan.rotation.x=-.28;g.add(plan)
 box(plan,gold,0,0,0,1.12,.035,.68,.008)
 for(const side of [-1,1]){
  box(plan,lightGold,side*.49,.03,0,.035,.08,.6,.006)
  box(plan,lightGold,0,.03,side*.27,1.02,.08,.035,.006)
 }
 tinyTent(plan,0,.05,0,.32,ivory)
 for(const side of [-1,1])rayFan(g,side*.15,2.15,.02,.32,5)
 return g
}
function freewillOffering(){
 const g=new THREE.Group();
 vesselProfile(g,bronze,[[0,.1],[.62,.1],[.73,.18],[.78,.32],[.74,.46],[.65,.52],[0,.52]]);
 vesselBand(g,lightGold,0,.5,0,.67,.035)
 for(let i=0;i<14;i++){
  const a=i*2.399,r=.16+.35*((i*37)%10)/10;
  const coin=cyl(g,i%3?gold:silver,r*Math.cos(a),.57+.025*(i%4),r*Math.sin(a),.08,.08,.025);
  coin.rotation.set(.3*Math.sin(i),0,.2*Math.cos(i))
 }
 for(const [x,m] of [[-.32,blue],[0,purple],[.32,red]]){
  const strip=panel(g,m,x,.69,.02,.25,.78,1.05,.1*x,0,5);strip.rotation.z=.15*x
 }
 for(const side of [-1,1]){
  ball(g,linenMat,side*.7,.35,-.12,.34,.12,.23).rotation.z=side*.28
  for(let i=0;i<4;i++)tube(g,linenMat,[[side*(.67+.08*i),.42,-.03],[side*(.77+.08*i),.56,.02],[side*(.78+.07*i),.66,.08]],.025)
 }
 flame(g,0,1.08,-.03,.68)
 return g
}
function linenThread(){
 const g=new THREE.Group();
 const cloth=panel(g,linenMat,.05,1.2,-.1,1.55,2.2,0,0,0,12)
 for(const x of [-.55,-.18,.2,.57])tube(g,mat(0xd5c39d,.02,.78),[[x,2.23,-.08],[x+.03,1.25,-.05],[x-.02,.16,-.06]],.012)
 for(const [x,m] of [[-.76,blue],[0,purple],[.76,red]]){
  cyl(g,wood,x,.34,.32,.17,.17,.52).rotation.x=Math.PI/2
  cyl(g,m,x,.34,.32,.22,.22,.4).rotation.x=Math.PI/2
  for(const y of [.15,.53])cyl(g,lightGold,x,y,.32,.25,.25,.045).rotation.x=Math.PI/2
 }
 tube(g,blue,[[-.76,.48,.51],[-.48,.72,.59],[-.14,.78,.48],[.08,1.02,.39]],.026)
 tube(g,purple,[[0,.49,.53],[.18,.74,.64],[.45,.91,.54],[.61,1.2,.45]],.026)
 tube(g,red,[[.76,.5,.52],[.93,.81,.59],[.79,1.17,.47],[.58,1.48,.38]],.026)
 beamZ(g,silver,1.0,1.67,.33,.025,1.0).rotation.z=-.34
 torus(g,silver,.78,1.88,.36,.11,.018)
 return g
}
function acaciaPlanks(){
 const g=new THREE.Group(),grain=mat(0x4e2811,.03,.78);
 for(let i=0;i<5;i++){
  const x=(i-2)*.48,plank=box(g,wood,x,1.12,(i%2-.5)*.09,.42,2.18,.18,.035);
  plank.rotation.z=(i-2)*.035;plank.rotation.y=(i%2?-.05:.04)
  for(const y of [.18,2.05])box(g,gold,x,y,(i%2-.5)*.09+.101,.2,.12,.035,.012)
  for(let j=0;j<3;j++)tube(g,grain,[[x-.11+j*.11,.22,.105],[x-.08+j*.1,.9,.11],[x-.13+j*.1,1.92,.1]],.009)
 }
 for(const x of [-.96,.96])for(const side of [-1,1])box(g,darkGold,x,.04,side*.15,.18,.22,.12,.02)
 return g
}
function tentCover(){
 const g=new THREE.Group();
 for(const x of [-1.05,1.05])for(const z of [-.48,.48])box(g,wood,x,.52,z,.13,1.04,.13,.02)
 box(g,wood,0,1.03,-.48,2.25,.12,.12,.02);box(g,wood,0,1.03,.48,2.25,.12,.12,.02)
 const layers=[[linenMat,1.32],[red,1.15],[purple,.98],[mat(0x5b4034,.03,.79),.82]];
 for(let k=0;k<4;k++){
  const [m,y,zoff]=[layers[k][0],layers[k][1],(k-1.5)*.045];
  const left=panel(g,m,-.58,y,zoff,1.32,1.18,0,0,-.63,8),right=panel(g,m,.58,y,zoff,1.32,1.18,0,0,.63,8)
  left.rotation.x=right.rotation.x=.08
  tube(g,lightGold,[[-1.18,y-.42,zoff+.02],[0,y+.48,zoff+.04],[1.18,y-.42,zoff+.02]],.018)
 }
 for(let i=-4;i<=4;i++)ball(g,gold,i*.23,1.55+Math.abs(i)*.018,.05,.035,.035,.025)
 return g
}
function courtPlan(){
 const g=new THREE.Group();
 box(g,desertMat,0,-.035,0,3.15,.07,2.08,.025)
 for(const x of [-1.48,1.48])for(let i=0;i<8;i++)cyl(g,silver,x,.35,(i-3.5)*.25,.025,.025,.7)
 for(const z of [-.93,.93])for(let i=0;i<12;i++)cyl(g,silver,(i-5.5)*.25,.35,z,.025,.025,.7)
 for(const z of [-.93,.93])box(g,linenMat,0,.39,z,2.95,.48,.025,.005)
 for(const x of [-1.48,1.48])box(g,linenMat,x,.39,0,.025,.48,1.84,.005)
 box(g,blue,1.49,.39,0,.03,.5,.7,.006);box(g,purple,1.5,.39,0,.03,.5,.42,.007);box(g,red,1.51,.39,0,.03,.5,.2,.008)
 tinyTent(g,-.72,0,0,.72,ivory)
 box(g,bronze,.42,.18,-.38,.48,.36,.48,.025);box(g,bronze,.22,.14,.45,.36,.28,.36,.025)
 vesselProfile(g,bronze,[[0,0],[.2,0],[.25,.05],[.26,.2],[.2,.25],[0,.25]],.67,.4,40)
 tube(g,gold,[[.95,.12,-.65],[.72,.12,-.35],[.48,.12,-.08],[.02,.12,.02]],.022)
 return g
}
function courtGate(){
 const g=new THREE.Group();
 for(const x of [-1.28,-.43,.43,1.28]){
  box(g,silver,x,.08,0,.28,.16,.28,.025);cyl(g,bronze,x,1.1,0,.075,.085,1.95)
  cyl(g,gold,x,2.1,0,.12,.08,.15);ball(g,lightGold,x,2.22,0,.08,.07,.08)
 }
 beamX(g,gold,0,2.05,0,.045,2.75)
 for(const side of [-1,1]){
  const mid=side*.855;
  panel(g,blue,mid,1.16,.015,.82,1.67,0,side*.08,0,10)
  panel(g,purple,mid,1.12,.04,.66,1.52,0,side*.08,0,10)
  panel(g,red,mid,1.08,.065,.5,1.36,0,side*.08,0,10)
  tube(g,lightGold,[[side*.43,1.96,.09],[side*.65,1.15,.13],[side*.43,.48,.09]],.022)
  torus(g,gold,side*.43,1.94,.09,.08,.018).rotation.y=Math.PI/2
 }
 return g
}
function altarTools(){
 const g=new THREE.Group();
 vesselProfile(g,bronze,[[0,.04],[.33,.04],[.42,.1],[.45,.46],[.37,.55],[.28,.58],[0,.58]],-.65,-.15)
 vesselBand(g,lightGold,-.65,.54,-.15,.38,.028)
 for(const side of [-1,1])tube(g,bronze,[[-.65+side*.3,.46,-.15],[-.65+side*.55,.58,-.15],[-.65+side*.58,.75,-.15]],.035)
 // Two shovels with long handles and broad blades.
 for(const [x,a] of [[.22,-.32],[.72,.22]]){
  const tool=new THREE.Group();tool.position.set(x,0,.02);tool.rotation.z=a;g.add(tool)
  cyl(tool,bronze,0,.94,0,.035,.035,1.72)
  box(tool,bronze,0,.04,0,.38,.42,.06,.03)
  box(tool,lightGold,0,.25,.035,.31,.07,.025,.006)
 }
 // Forked flesh-hook and small firepan.
 cyl(g,bronze,.95,.92,-.42,.032,.032,1.45).rotation.z=.12
 for(const side of [-1,1])tube(g,bronze,[[.99,1.6,-.42],[.95+side*.12,1.86,-.42],[.87+side*.17,1.95,-.42]],.026)
 vesselProfile(g,bronze,[[0,0],[.27,0],[.33,.07],[.31,.19],[.25,.23],[0,.23]],.72,-.66)
 for(let i=0;i<7;i++)ball(g,spiceDark,.72+(i%3-.8)*.09,.25,-.66+(Math.floor(i/3)-.8)*.08,.045,.025,.04)
 return g
}
function priestWash(){
 const g=new THREE.Group();
 vesselProfile(g,bronze,[[0,.06],[.55,.06],[.65,.13],[.7,.52],[.64,.66],[.55,.7],[0,.7]]);
 vesselBand(g,lightGold,0,.67,0,.62,.035)
 const water=mesh(g,waterBlue,new THREE.CircleGeometry(.55,64),0,.69,0);water.rotation.x=-Math.PI/2
 for(const side of [-1,1]){
  // Forearms, open palms and separate fingers above the water.
  tube(g,linenMat,[[side*.78,1.55,-.15],[side*.5,1.35,-.08],[side*.25,1.2,-.02]],.09)
  ball(g,linenMat,side*.16,1.13,0,.19,.09,.13).rotation.z=side*.25
  for(let i=0;i<4;i++)tube(g,linenMat,[[side*(.06+i*.045),1.1,.05],[side*(.03+i*.05),.98,.08],[side*(.02+i*.045),.89,.04]],.022)
  for(let j=0;j<4;j++)droplet(g,waterBlue,side*(.02+j*.07),.72-j*.015,.02,.25)
 }
 for(const side of [-1,1]){
  ball(g,linenMat,side*.34,.08,.38,.21,.07,.32)
  box(g,softBlack,side*.34,.04,.48,.22,.045,.25,.02)
 }
 return g
}
function lampSnuffers(){
 const g=new THREE.Group();
 // Small lampstand reference: central stem, curved arms and seven cups.
 cyl(g,gold,0,.82,0,.07,.1,1.45);cyl(g,gold,0,.12,0,.34,.42,.12)
 for(const k of [-3,-2,-1,0,1,2,3]){
  const x=k*.25,y=1.18+(3-Math.abs(k))*.16;
  if(k)tube(g,gold,[[0,1.02,0],[x*.52,y-.16,0],[x,y,0]],.025)
  cyl(g,lightGold,x,y,0,.075,.055,.09);flame(g,x,y+.16,0,.2)
 }
 // Crossed snuffer tongs and their tray.
 box(g,gold,.72,.31,.34,1.06,.08,.48,.04)
 for(const side of [-1,1]){
  const tong=tube(g,silver,[[.42+side*.05,.55,.31],[.78-side*.03,1.05,.28],[1.04+side*.08,1.52,.24]],.025)
  torus(g,silver,.42+side*.05,.51,.31,.09,.018)
  box(g,silver,1.04+side*.08,1.57,.24,.14,.16,.05,.018)
 }
 for(let i=0;i<5;i++)ball(g,softBlack,.57+i*.1,.39,.34+(i%2)*.08,.025,.018,.02)
 return g
}
function incenseMix(){
 const g=new THREE.Group();
 vesselProfile(g,stoneMat,[[0,.03],[.56,.03],[.72,.12],[.78,.48],[.68,.68],[.55,.73],[0,.73]],-.18,.05)
 vesselBand(g,lightGold,-.18,.67,.05,.62,.035)
 const pestle=cyl(g,wood,.34,1.18,-.1,.09,.12,1.25);pestle.rotation.z=-.72
 ball(g,wood,.67,1.58,-.1,.15,.13,.13)
 const piles=[[-1.0,spiceGold],[.76,spiceRed],[.88,spiceDark],[.22,ivory]];
 piles.forEach(([x,m],i)=>{
  vesselProfile(g,bronze,[[0,0],[.22,0],[.29,.05],[.3,.18],[.25,.23],[0,.23]],x,.55+.13*(i%2),40)
  cone(g,m,x,.25,.55+.13*(i%2),.2,.18,32)
 })
 for(let i=0;i<28;i++){
  const a=i*2.399,r=.15+.06*(i%5);
  ball(g,[spiceGold,spiceRed,spiceDark,ivory][i%4],-.18+r*Math.cos(a),.75,.05+r*Math.sin(a),.018,.014,.018)
 }
 smokeCurl(g,-.18,.78,.02,.5,1)
 return g
}
function morningEvening(){
 const g=new THREE.Group();
 box(g,gold,0,.55,0,.8,1.02,.8,.045);box(g,lightGold,0,1.1,0,.94,.12,.94,.025)
 for(const side of [-1,1])holySweep(g,gold,[[side*.37,1.1,side*.37],[side*.42,1.22,side*.42],[side*.55,1.35,side*.55]],.09,t=>(1-t)**.7)
 smokeCurl(g,-.11,1.18,0,.62,-1);smokeCurl(g,.12,1.18,0,.62,1)
 // Sun at the left.
 cyl(g,gloryMat,-1.03,2.15,-.03,.28,.28,.06).rotation.x=Math.PI/2
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,x=-1.03+Math.cos(a)*.43,y=2.15+Math.sin(a)*.43;
  beamX(g,gloryMat,x,y,-.03,.025,.22).rotation.z=a
 }
 // Crescent moon at the right, built from two overlapping flattened spheres.
 ball(g,silver,1.03,2.12,-.02,.3,.36,.08)
 ball(g,mat(0x24435f,.05,.44),1.16,2.22,.01,.28,.34,.085)
 for(const [x,y] of [[.72,2.57],[1.42,2.52],[1.38,1.7]])ball(g,lightGold,x,y,-.02,.035,.035,.02)
 return g
}
function holyVeil(){
 const g=new THREE.Group(),span=.82;
 beamX(g,gold,0,2.58,0,.055,2.45)
 for(const side of [-1,1])ball(g,lightGold,side*1.27,2.58,0,.09,.09,.09)
 const cols=[blue,purple,red]
 for(let j=0;j<3;j++){
  const x=(j-1)*span,m=doubleSided(cols[j]);
  const cloth=panel(g,m,x,1.35,0,span,2.35,0,0,0,16),pos=cloth.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
   const px=pos.getX(i),py=pos.getY(i);
   pos.setZ(i,.055*Math.sin((px/span+.5)*Math.PI*5+j*.5)*(py/2.35+.5)+.025*Math.cos((py+1)*4))
  }
  cloth.geometry.computeVertexNormals()
  for(const xx of [-.26,0,.26])tube(g,lightGold,[[x+xx,2.42,.065],[x+xx+.02,1.42,.08],[x+xx-.02,.38,.065]],.018)
  torus(g,gold,x,2.51,.04,.085,.016).rotation.y=Math.PI/2
 }
 // Raised wing-like gold embroidery at the center.
 for(const side of [-1,1]){
  tube(g,lightGold,[[side*.03,1.62,.12],[side*.24,1.85,.13],[side*.48,1.94,.12]],.027)
  for(let i=0;i<4;i++)tube(g,lightGold,[[side*(.15+i*.08),1.78+i*.035,.13],[side*(.09+i*.1),1.55-i*.02,.13]],.018)
 }
 return g
}
function atonementCover(){
 const g=new THREE.Group();
 box(g,gold,0,.35,0,2.25,.28,1.22,.055);box(g,lightGold,0,.52,0,2.36,.09,1.32,.025)
 for(const side of [-1,1]){
  const cherub=new THREE.Group();cherub.position.set(side*.66,.58,0);cherub.rotation.y=side<0?Math.PI:0;g.add(cherub)
  ball(cherub,gold,0,.28,0,.3,.19,.2);ball(cherub,lightGold,-.06,.62,0,.18,.2,.17)
  ball(cherub,gold,-.05,.85,0,.2,.13,.15).rotation.z=.5
  for(const a of [-1,1]){
   for(let i=0;i<6;i++){
    const v=i/5;
    holySweep(cherub,i%2?gold:lightGold,[[.02,.54,a*.05],[.22+.08*v,.95+.12*v,a*(.09+.04*v)],[-.03-.28*v,1.18+.2*v,a*(.18+.05*v)]],.055,t=>Math.sin(Math.PI*t)**.48*(1.15-.35*t),.65)
   }
   tube(cherub,darkGold,[[-.12,.64,a*.07],[-.19,.6,a*.11],[-.27,.57,a*.13]],.012)
  }
 }
 cyl(g,gloryMat,0,.73,0,.05,.05,.42)
 flame(g,0,1.05,0,.4)
 return g
}
function arkTestimony(){
 const g=new THREE.Group();
 box(g,gold,0,.42,0,2.25,.8,1.25,.05);box(g,darkGold,0,.86,0,2.34,.12,1.34,.025)
 const lid=box(g,lightGold,0,1.04,-.42,2.32,.12,1.1,.025);lid.rotation.x=-.62
 tablets(g,0,.74,.05,.82,0)
 for(const side of [-1,1]){
  torus(g,gold,side*1.08,.47,.67,.12,.035).rotation.y=Math.PI/2
  beamX(g,gold,0,.47,.68,.045,2.85)
  ball(g,lightGold,side*1.47,.47,.68,.07,.07,.07)
 }
 for(const side of [-1,1])for(const x of [-.45,.45]){
  for(let j=0;j<4;j++)box(g,softBlack,side*.23+x*.3,.74-j*.11,.52,.17,.015,.015,.003)
 }
 return g
}
function meetingGlory(){
 const g=new THREE.Group();
 box(g,gold,0,.18,0,1.9,.32,1,.04);box(g,lightGold,0,.39,0,2,.09,1.1,.02)
 cloudCluster(g,0,1.15,0,1.16);cloudCluster(g,-.28,1.53,-.02,.78)
 rayFan(g,0,1.58,0,1.2,9)
 for(const [r,y] of [[1.15,1.08],[.82,1.43],[.48,1.78]]){
  const ring=torus(g,gloryMat,0,y,-.02,r,.025);ring.rotation.x=Math.PI/2;ring.scale.z=.25
 }
 for(const side of [-1,1])holySweep(g,lightGold,[[side*.55,.48,0],[side*.72,.83,.06],[side*.32,1.05,.1]],.06,t=>Math.sin(Math.PI*t)**.5,.7)
 return g
}
function linenGarment(){
 const g=new THREE.Group();
 beamX(g,gold,0,2.46,-.03,.045,1.8);cyl(g,gold,0,1.26,-.03,.045,.045,2.36)
 cyl(g,gold,0,.08,-.03,.46,.56,.14)
 priestRobe(g,0,.28,.03,1.02)
 for(const x of [-.34,0,.34])tube(g,linenMat,[[x,1.83,.13],[x+.02,1.18,.16],[x-.02,.45,.13]],.012)
 return g
}
function twoGoats(){
 const g=new THREE.Group();
 goatFigure(g,-.62,0,0,.88,.12,goatMat)
 goatFigure(g,.68,0,.05,.88,Math.PI-.15,darkGoatMat)
 // The two lots: small contrasting stones held between them.
 box(g,wood,0,.36,.52,.28,.72,.28,.025)
 ball(g,whiteMat,0,.78,.5,.11,.07,.1);ball(g,softBlack,0,.91,.5,.11,.07,.1)
 beamX(g,gold,0,2.12,.02,.025,1.5)
 return g
}
function incenseCloud(){
 const g=new THREE.Group();
 box(g,gold,0,.2,0,1.85,.28,.92,.045);box(g,lightGold,0,.39,0,1.95,.08,1.02,.02)
 vesselProfile(g,gold,[[0,0],[.23,0],[.3,.08],[.3,.22],[.22,.29],[0,.29]],-.82,-.55,48)
 for(const side of [-1,1])tube(g,gold,[[-.82+side*.16,.2,-.55],[-.82+side*.06,.78,-.45],[-.82,.95,-.38]],.016)
 smokeCurl(g,-.78,.31,-.5,.78,-1);smokeCurl(g,-.62,.38,-.47,.9,1)
 cloudCluster(g,.12,1.18,0,1.35);cloudCluster(g,.5,1.48,-.08,.92)
 return g
}
function sevenSprinkles(){
 const g=new THREE.Group();
 box(g,gold,0,.18,0,2.25,.32,1.04,.045);box(g,lightGold,0,.39,0,2.36,.09,1.14,.02)
 vesselProfile(g,gold,[[0,0],[.27,0],[.35,.07],[.35,.23],[.27,.3],[0,.3]],-1.0,-.62,48)
 const blood=mat(0xa31025,.12,.25);blood.emissive=new THREE.Color(0x3c0008);blood.emissiveIntensity=.16
 for(let i=0;i<7;i++){
  const x=-.85+i*.29,y=.82+.34*Math.sin(i/6*Math.PI);
  droplet(g,blood,x,y,.05,.52)
  tube(g,blood,[[x-.08,y+.17,.04],[x,y+.05,.05],[x+.04,.44,.05]],.014)
  ball(g,blood,x,.45,.06,.055,.018,.04)
 }
 return g
}
function wildernessGoat(){
 const g=new THREE.Group();
 for(const [x,z,r,h] of [[-.92,-.18,.8,.7],[.35,-.35,1.05,.88],[1.05,.1,.72,.55]]){
  const c=cone(g,desertMat,x,h/2-.05,z,r,h,5);c.rotation.y=.4
 }
 goatFigure(g,-.1,.18,.28,.82,-.35,goatMat)
 for(let i=0;i<7;i++)ball(g,mat(0x8f724d,.02,.9),-.9+i*.24,.025,.73-i*.055,.07,.018,.045)
 for(let i=0;i<5;i++)tube(g,mat(0x9d8249,.02,.9),[[.7+i*.18,.03,.45-(i%2)*.16],[.72+i*.18,.18,.44-(i%2)*.16],[.69+i*.18,.28,.43-(i%2)*.16]],.012)
 return g
}
function cleanBeforeLord(){
 const g=new THREE.Group();
 cloudCluster(g,0,2.48,-.03,.85);rayFan(g,0,1.8,0,1.05,7)
 priestRobe(g,0,.25,0,.88)
 // A bright check-like cleansing stroke before the figure.
 tube(g,gloryMat,[[-.52,1.08,.28],[-.2,.73,.3],[.58,1.45,.28]],.055)
 for(let i=0;i<8;i++)droplet(g,waterBlue,-.38+i*.11,1.84-(i%3)*.05,.18,.28)
 panel(g,glassBlue,0,.13,0,1.5,.42,-Math.PI/2,0,0,8)
 return g
}
function trueTabernacle(){
 const g=new THREE.Group();
 cloudCluster(g,0,.28,0,1.25);cloudCluster(g,-.68,.45,-.02,.65);cloudCluster(g,.68,.48,.02,.65)
 tinyTent(g,0,.58,0,1.08,whiteMat)
 box(g,gold,0,.72,.39,.54,.65,.05,.015)
 panel(g,blue,0,1.28,.41,.32,.48,0,0,0,4)
 rayFan(g,0,1.83,0,.9,7)
 torus(g,gloryMat,0,1.55,0,.84,.025).rotation.x=Math.PI/2
 return g
}
function shadowExample(){
 const g=new THREE.Group();
 const shadow=glassBlue.clone();shadow.opacity=.25
 tinyTent(g,.48,.62,-.22,1.0,shadow)
 tinyTent(g,-.5,.02,.3,.72,ivory)
 for(let i=0;i<5;i++){
  tube(g,lightGold,[[-.25+i*.08,.67,.25],[.12+i*.08,1.05,.02],[.42+i*.08,1.42,-.16]],.009)
 }
 panel(g,glassBlue,.42,.03,-.25,1.7,1.05,-Math.PI/2,0,0,1)
 return g
}
function betterCovenant(){
 const g=new THREE.Group();
 scrollRoll(g,-.35,.84,0,1.05,linenMat)
 for(const y of [1.0,.82,.64])box(g,softBlack,-.35,y,.03,.58,.025,.018,.004)
 // A heart-shaped seal assembled from two lobes and a point, with ribbon ends.
 const hx=.78,hy=.55;
 ball(g,red,hx-.13,hy+.31,.08,.2,.19,.08);ball(g,red,hx+.13,hy+.31,.08,.2,.19,.08)
 const point=cone(g,red,hx,hy+.07,.08,.28,.42,32);point.rotation.z=Math.PI
 torus(g,lightGold,hx,hy+.22,.1,.34,.025)
 panel(g,blue,hx-.08,.12,.07,.12,.44,0,0,.25,1);panel(g,purple,hx+.08,.12,.07,.12,.44,0,0,-.25,1)
 tube(g,gloryMat,[[.12,.93,.08],[.34,1.08,.1],[.57,.91,.1]],.022)
 return g
}
function onceForAll(){
 const g=new THREE.Group();
 // The single sufficient offering: one cross, one altar, one encircling ring.
 box(g,wood,-.45,1.12,0,.22,2.24,.18,.035);box(g,wood,-.45,1.55,0,1.02,.22,.18,.035)
 box(g,bronze,.58,.45,0,.78,.9,.72,.045)
 for(const side of [-1,1])holySweep(g,bronze,[[.58+side*.33,.88,side*.31],[.58+side*.4,1.04,side*.38],[.58+side*.5,1.16,side*.43]],.075,t=>(1-t)**.72)
 flame(g,.58,1.17,0,.62)
 const ring=torus(g,gloryMat,.04,1.13,.02,1.12,.035);ring.rotation.x=Math.PI/2
 box(g,lightGold,.58,.05,0,1.05,.1,.95,.02)
 return g
}
function livingWay(){
 const g=new THREE.Group();
 beamX(g,gold,0,2.55,0,.05,2.5)
 for(const side of [-1,1]){
  const cloth=panel(g,side<0?blue:purple,side*.62,1.55,0,1.02,1.95,0,side*.18,side*.09,14)
  tube(g,lightGold,[[side*.18,2.48,.08],[side*.42,1.55,.1],[side*.18,.66,.08]],.025)
  for(let i=0;i<4;i++)tube(g,lightGold,[[side*(.35+i*.13),2.32,.08],[side*(.39+i*.13),1.43,.1],[side*(.35+i*.13),.78,.08]],.012)
 }
 const path=panel(g,gloryMat,0,.72,.12,.58,1.95,-.15,0,0,8);path.scale.x=.72
 for(let i=0;i<5;i++)box(g,whiteMat,0,.1+i*.31,.19,.28-.018*i,.045,.08,.008)
 rayFan(g,0,1.92,.05,.65,5)
 return g
}

const modelFns=[patternMountain,freewillOffering,metals,linenThread,acaciaPlanks,tentCover,courtPlan,courtGate,grate,altarTools,laver,priestWash,oil,lampSnuffers,bread,altar,incenseMix,morningEvening,holyVeil,veil,ark,atonementCover,arkTestimony,meetingGlory,linenGarment,twoGoats,incenseCloud,sevenSprinkles,wildernessGoat,cleanBeforeLord,trueTabernacle,shadowExample,betterCovenant,onceForAll,livingWay,throne];
const viewAngles=[
 [.48,.34],[.48,.36],[.46,.42],[.5,.34],[.48,.34],[.45,.39],
 [.62,.73],[.45,.32],[.57,.88],[.42,.36],[.51,.45],[.48,.35],
 [.45,.32],[.5,.34],[.48,.39],[.6,.39],[.5,.35],[.44,.31],
 [.42,.3],[.31,.21],[.46,.34],[.48,.33],[.52,.34],[.45,.38],
 [.42,.31],[.5,.31],[.46,.36],[.5,.32],[.57,.37],[.42,.34],
 [.47,.39],[.52,.42],[.45,.34],[.43,.34],[.4,.3],[.39,.29]
];
