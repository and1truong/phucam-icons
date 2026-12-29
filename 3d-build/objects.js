// Revolved, closed profiles in (radius, y) coordinates.
function vesselProfile(group, material, points, x=0, z=0, n=80) {
  const curve = points.map(([r,y])=>new THREE.Vector2(r,y));
  const shape = new THREE.LatheGeometry(curve,n);
  return mesh(group,material,shape,x,0,z);
}
function vesselBand(group,material,x,y,z,r,t) {
  const ring=torus(group,material,x,y,z,r,t);
  ring.rotation.x=Math.PI/2;
  return ring;
}
function laver() {
  const g=new THREE.Group(), copper=mat(0xc47a43,.73,.26), rim=mat(0xf4b978,.68,.23),
    shade=mat(0x743c2a,.64,.36), water=mat(0xffffff,.24,.18), crest=mat(0x438b9c,.27,.18);
  // A flared cast foot, turned stem and broad basin with a rolled lip.
  vesselProfile(g,bronze,[[0,0],[.79,0],[.89,.045],[.91,.1],[.89,.15],[.8,.18],[.77,.24],[.74,.25],
    [.69,.3],[.6,.34],[.46,.43],[.38,.51],[.36,.57],[.36,.72],[.44,.81],[.46,.9],[0,.9]]);
  for (const [h,r,t,m] of [[.08,.893,.025,copper],[.2,.787,.025,rim],[.28,.708,.017,copper],
    [.52,.377,.029,rim],[.585,.363,.022,shade],[.685,.37,.036,copper],[.755,.393,.018,rim]])
    vesselBand(g,m,0,h,0,r,t);
  for(let i=0;i<32;i++){
    const a=i*Math.PI/16;
    ball(g,copper,.837*Math.sin(a),.163,.837*Math.cos(a),.027,.026,.027);
  }
  vesselProfile(g,copper,[[0,.78],[.4,.78],[.58,.795],[.72,.838],[.92,.916],[1.085,1.02],[1.23,1.16],
    [1.34,1.33],[1.41,1.53],[1.425,1.655],[1.45,1.7],[1.475,1.72],[1.48,1.765],[1.465,1.79],
    [1.405,1.795],[1.376,1.76],[1.355,1.64],[1.336,1.52],[1.22,1.25],[.98,1.05],[.64,.93],[0,.9]]);
  for(const [h,r,t,m] of [[.839,.707,.02,rim],[1.012,1.083,.021,bronze],[1.369,1.356,.025,rim],
    [1.435,1.38,.019,shade],[1.58,1.42,.018,shade],[1.644,1.435,.024,rim],[1.763,1.449,.046,rim]])
    vesselBand(g,m,0,h,0,r,t);
  // Shallow gadrooning around the underside of the bowl.
  for(let i=0;i<36;i++){
    const a=i*Math.PI/18, rot=new THREE.Group(); g.add(rot);rot.rotation.y=a;
    const petal=ball(rot,bronze,0,1.197,1.225,.056,.197,.026);
    petal.rotation.x=.72;
    ball(rot,rim,0,1.508,1.407,.034,.034,.024);
  }
  // Continuous rippled surface and raised meniscus; all reflections follow the surface normals.
  water.vertexColors=true;
  const surface=new THREE.RingGeometry(0,1.36,176,96).rotateX(-Math.PI/2);
  const pos=surface.attributes.position, tones=[];
  const pool=new THREE.Color(0x146674), sky=new THREE.Color(0x59bfc3), edge=new THREE.Color(0x053640);
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i), z=pos.getZ(i), r=Math.hypot(x,z)/1.36;
    const d=Math.hypot(x+.25,z-.1), wave=Math.cos(24*d-.4)*Math.exp(-2.65*d);
    const fine=.0035*Math.sin(8*x+2*z)*Math.cos(13*z-x);
    pos.setY(i,.052*wave+.038*Math.exp(-130*d*d)+fine+.026*r**43);
    const tone=pool.clone().lerp(sky,.47+.21*x-.17*z+.24*wave).lerp(edge,.8*r**5);
    tones.push(tone.r,tone.g,tone.b);
  }
  surface.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
  surface.computeVertexNormals();
  mesh(g,water,surface,0,1.651,0);
  vesselBand(g,crest,0,1.679,0,1.354,.008);
  ball(g,crest,-.25,1.88,.1,.074,.105,.074);
  ball(g,crest,-.158,2.054,.07,.031,.04,.031);
  return g;
}
function bread() {
  const g=new THREE.Group();
  // Exodus 25. Table top in 2:1 proportion, height three quarters of its length.
  const top=2.16, rodZ=.815;
  for(const side of [-1,1]) for(const end of [-1,1]){
    const x=1.238*end,z=.54*side;
    box(g,gold,x,1.02,z,.171,1.96,.171,.024);
    box(g,darkGold,x,.989,z+side*.085,.049,1.31,.009,.004);
    for(const [y,w,h,m] of [[.065,.264,.13,gold],[.151,.236,.052,lightGold],[.226,.21,.081,darkGold],
      [.286,.221,.04,lightGold],[1.657,.219,.059,lightGold],[1.74,.242,.1,gold],[1.824,.27,.068,lightGold]]) box(g,m,x,y,z,w,h,w,.017);
    const loop=torus(g,lightGold,x,1.89,side*rodZ,.114,.027);loop.rotation.y=Math.PI/2;
    box(g,gold,x,1.89,side*.701,.126,.126,.194,.02);
  }
  box(g,darkGold,0,1.934,0,2.725,.252,1.308,.034);
  box(g,gold,0,1.95,0,2.76,.165,1.342,.021);
  box(g,lightGold,0,1.804,0,2.808,.058,1.367,.024);
  box(g,lightGold,0,2.049,0,2.89,.07,1.49,.029);
  box(g,gold,0,2.114,0,2.88,.092,1.44,.026);
  for(const side of [-1,1]){
    box(g,lightGold,0,top,side*.693,2.888,.066,.061,.022);
    box(g,lightGold,1.414*side,top,0,.061,.066,1.384,.022);
    const pole=cyl(g,gold,0,1.89,rodZ*side,.056,.056,3.85);pole.rotation.z=Math.PI/2;
    for(const s of [-1,1]){
      ball(g,lightGold,1.926*s,1.89,rodZ*side,.074,.073,.073);
      const cap=cyl(g,lightGold,1.818*s,1.89,rodZ*side,.07,.07,.06);cap.rotation.z=Math.PI/2;
    }
    for(let i=-5;i<=5;i++){
      const diamond=box(g,lightGold,i*.202,1.945,.681*side,.075,.075,.022,.008);
      diamond.rotation.z=Math.PI/4;
    }
  }
  // The twelve round loaves use a separate baked vertex colour field for each crust.
  const crust=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.84,metalness:0});
  const profile=[[0,0],[.38,0],[.453,.009],[.48,.026],[.488,.048],[.48,.077],[.453,.097],
    [.375,.118],[.269,.134],[.13,.142],[0,.144]];
  for(const side of [-1,1]){
    const cx=.66*side;
    cyl(g,gold,cx,top+.024,0,.567,.494,.048);
    vesselBand(g,lightGold,cx,top+.056,0,.558,.024);
    for(let j=0;j<6;j++){
      const seed=j*2.23+side*.93;
      const loaf=vesselProfile(g,crust,profile,cx+.012*Math.sin(seed),.012*Math.cos(seed),48);
      loaf.position.y=top+.049+j*.137;
      const p=loaf.geometry.attributes.position, colors=[];
      for(let k=0;k<p.count;k++){
        const x=p.getX(k), y=p.getY(k), z=p.getZ(k), a=Math.atan2(z,x);
        const distortion=1+.018*Math.sin(4*a+seed)+.013*Math.cos(7*a-seed);
        const speck=Math.sin(78*x+seed)*Math.cos(80*z+seed);
        p.setXYZ(k,x*distortion, y+.004*Math.sin(17*x+seed)*Math.sin(12*z),z*distortion);
        const toasted=new THREE.Color(0x672814).lerp(new THREE.Color(0xd5802d),
          THREE.MathUtils.clamp(.03+5.15*y+.13*speck+.08*Math.sin(a*5+seed),0,1));
        if(y>.1) toasted.lerp(new THREE.Color(0xe8aa57),.24+.19*speck);
        colors.push(toasted.r,toasted.g,toasted.b);
      }
      loaf.geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));loaf.geometry.computeVertexNormals();
      if(j===5){
        const cut=mat(0x81340f,.01,.84), crumb=mat(0xffca78,.01,.88);
        const marks=new THREE.Group();
        marks.position.copy(loaf.position);marks.rotation.y=side*.33;g.add(marks);
        for(const d of [-.17,0,.17]){
          const len=d===0?.33:.269;
          const track=[];
          for(let k=-6;k<=6;k++) {
            const x=len*k/6,z=d+.06*k/6+.022*Math.cos(k*.26);
            track.push([x,.145-.144*(x*x+z*z)-.31*(x*x+z*z)**2,z]);
          }
          tube(marks,cut,track,.019);
          tube(marks,crumb,track.slice(1,-1).map(([x,y,z])=>[x,y+.014,z+.005]),.011);
        }
      }
    }
  }
  return g;
}
function oliveBlade(branch, point, dir, length, width, hue) {
  const axis = dir.clone().normalize(), side = axis.clone().cross(new THREE.Vector3(0,0,1)).normalize();
  const pp = [], idx = [];
  for (let i=0;i<=12;i++) {
    const t = i/12, f = Math.sin(Math.PI*t);
    for(let k=-1;k<=1;k++) {
      const v = point.clone().addScaledVector(axis,length*t).addScaledVector(side,width*k*f**.78);
      v.z += f*length*(k===0?.135:.062) + k*f*t*.04;
      pp.push(v.x,v.y,v.z);
    }
    if (i) for(let a=0;a<2;a++) {
      const p = 3*i+a; idx.push(p-3,p,p-2,p-2,p,p+1);
    }
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position',new THREE.Float32BufferAttribute(pp,3)); geom.setIndex(idx); geom.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({color:hue,roughness:.59,metalness:.07,side:THREE.DoubleSide});
  const leaf = new THREE.Mesh(geom,mat); leaf.castShadow=true; leaf.receiveShadow=true; branch.add(leaf);
}
function oil() {
  const g=new THREE.Group(), clay=mat(0xde985a,.06,.48), cream=mat(0xffdfaa,.06,.47),
    glaze=mat(0x2c6666,.32,.24), ash=mat(0x773f27,.1,.53), amber=mat(0xdda526,.24,.14),
    bark=mat(0x735636,.06,.66), fruit=mat(0x8c992c,.11,.37), ripe=mat(0x483442,.15,.32);
  const x=-.455;
  vesselProfile(g,clay,[[0,.015],[.419,.015],[.467,.045],[.48,.114],[.514,.2],[.69,.435],[.79,.665],
    [.829,.92],[.82,1.158],[.769,1.39],[.674,1.56],[.56,1.69],[.372,1.84],[.309,1.949],
    [.283,2.095],[.285,2.282],[.324,2.349],[.375,2.39],[.375,2.464],[.342,2.493],[.269,2.493],
    [.236,2.46],[.227,2.24],[.22,2.085],[0,2.03]],x);
  vesselProfile(g,glaze,[[.822,1.155],[.799,1.267],[.771,1.39],[.745,1.439]],x);
  for(const [y,r,w,m] of [[.068,.461,.028,glaze],[.19,.511,.018,cream],[.425,.685,.018,ash],
    [.488,.721,.014,cream],[1.102,.825,.017,cream],[1.155,.82,.019,lightGold],[1.434,.748,.021,lightGold],
    [1.49,.719,.012,cream],[1.939,.315,.023,glaze],[2.272,.287,.018,lightGold],[2.44,.36,.034,glaze]])
    vesselBand(g,m,x,y,0,r,w);
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12, group=new THREE.Group();group.position.x=x;group.rotation.y=a;g.add(group);
    const lozenge=box(group,cream,0,1.295,.79,.096,.096,.019,.009);
    lozenge.rotation.order='YXZ';lozenge.rotation.x=-.215;lozenge.rotation.z=Math.PI/4;
  }
  tube(g,clay,[[x-.27,2.19,0],[x-.69,2.244,0],[x-.99,2.066,0],[x-1.063,1.712,0],[x-.93,1.438,0],[x-.727,1.314,0]],.094);
  cyl(g,amber,x,2.348,0,.236,.231,.042);
  // Branch on the right, drawn with tapered, folded leaf blades.
  const points=[[.08,.04,.9],[.61,.33,.78],[1.056,.781,.65],[1.311,1.31,.402],[1.432,1.846,.225],[1.422,2.257,.075]];
  tube(g,bark,points,.027);
  for(const [i,dx,dy,dz,len,w,col] of [
    [1,-.38,.66,.28,.627,.117,0x779555],[1,.72,-.19,.05,.73,.131,0x567735],
    [2,-.3,.54,.25,.665,.132,0x4d713b],[2,.68,.01,-.15,.725,.142,0x819848],
    [3,-.5,.46,.22,.693,.129,0x799753],[3,.6,.32,.11,.652,.119,0x526e30],
    [4,-.5,.49,.12,.63,.105,0x547a3e],[4,.57,.35,-.07,.68,.117,0x81994b],
    [5,.19,.62,-.08,.574,.106,0x52723b]]){
    oliveBlade(g,new THREE.Vector3(...points[i]),new THREE.Vector3(dx,dy,dz),len,w,col);
  }
  for(const [i,dx,dy,dz,m] of [[1,.39,-.15,.11,fruit],[2,.23,-.24,.09,ripe],[3,.235,-.185,.055,fruit],[3,.025,-.275,.19,ripe],[4,-.215,-.13,.119,fruit]]){
    const p=points[i], tip=[p[0]+dx,p[1]+dy,p[2]+dz];
    tube(g,bark,[p,[p[0]+dx*.68,p[1]+dy*.17,p[2]+dz*.5],tip],.014);
    const olive=ball(g,m,...tip,.106,.155,.109);olive.rotation.z=dx*1.6;
  }
  return g;
}
