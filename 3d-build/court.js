function veil(){
  const g=new THREE.Group(), pi=Math.PI, span=1.12;
  const fabric=[blue,purple,red].map(m=>{
    const f=m.clone(); f.side=THREE.DoubleSide; f.roughness=.78; f.metalness=.06; return f;
  });
  const edge=lightGold.clone(); edge.side=THREE.DoubleSide;
  // The embroidery shares the same drape and folds as the linen.
  for(let j=0;j<3;j++){
    const point=(u,v,front=0)=>[
      (j+u-1.5)*span,
      2.84-v*2.59-(.052+.045*v)*Math.sin(pi*u)+.013*v*Math.sin(7*pi*u),
      .012+.068*Math.sin(8*pi*u+.38*v)*(.86+.14*v)+.042*Math.cos(2*pi*u)+front
    ];
    function patch(a,b,c,d,m,cols=64,rows=12,offset=0){
      const geo=new THREE.PlaneGeometry(1,1,cols,rows), pos=geo.attributes.position;
      for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++)
        pos.setXYZ(y*(cols+1)+x,...point(a+(b-a)*x/cols,c+(d-c)*y/rows,offset));
      geo.computeVertexNormals(); mesh(g,m,geo);
    }
    patch(0,1,0,1,fabric[j]);
    for(const v of [.05,.077,.904,.94]) patch(0,1,v,v+.012,edge,64,1,.006);
    for(const u of [.069,.917]) patch(u,u+.014,0,1,edge,3,14,.007);
    for(let i=1;i<8;i++){
      const u=i/8, p=point(u,0);
      torus(g,gold,p[0],2.86,0,.09,.016).rotation.y=pi/2;
      const [x,y,z]=point(u,1);
      cyl(g,gold,x,y-.041,z,.012,.025,.082);
    }
    // A pair of raised, feathered wings, stitched into each panel.
    function stitch(a,b,r){
      tube(g,lightGold,Array.from({length:12},(_,i)=>{
        const t=i/11; return point(a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t,.018);
      }),r);
    }
    for(const s of [-1,1]){
      const coord=(u,v)=>[.5+s*u,v];
      stitch(coord(0,.43),coord(.32,.30),.016);
      for(let i=0;i<4;i++){
        const t=.32-i*.066;
        stitch(coord(t,.43-t*.405),coord(t-.063,.46+.023*i),.014);
      }
      stitch(coord(.257,.46),coord(0,.56),.014);
      stitch(coord(0,.56),coord(.105,.665),.015);
      stitch(coord(.105,.665),coord(0,.63),.015);
    }
    ball(g,lightGold,...point(.5,.359,.022),.057,.066,.025);
  }
  const bar=cyl(g,gold,0,2.91,0,.044,.044,3.92); bar.rotation.z=pi/2;
  for(const s of [-1,1]) ball(g,lightGold,s*1.97,2.91,0,.074,.074,.074);
  for(let j=0;j<4;j++){
    const x=(j-1.5)*span,z=.145;
    box(g,silver,x,.075,z,.34,.15,.35,.027);
    box(g,silver,x,.183,z,.284,.073,.29,.015);
    cyl(g,gold,x,1.525,z,.082,.096,2.61);
    for(const y of [.25,.32,2.68,2.75,2.96]){
      cyl(g,y===2.75?darkGold:lightGold,x,y,z,.127,.127,.048);
    }
    cyl(g,gold,x,2.846,z,.136,.092,.15);
    ball(g,lightGold,x,3.024,z,.098,.086,.098);
  }
  return g;
}
function grate(){
  const g=new THREE.Group(), pi=Math.PI;
  const patina=mat(0x4e2b21,.58,.48), rim=mat(0xd88c55,.65,.32), weave=mat(0x98512e,.61,.32);
  // Open bronze walls, with corner horns and a recessed woven grate.
  for(let i=0;i<4;i++){
    const s=new THREE.Group();g.add(s);s.rotation.y=i*pi/2;
    box(s,bronze,0,.746,1.35,2.69,1.38,.115,.022);
    for(const [y,h,z,m] of [[.089,.125,1.36,patina],[.177,.05,1.379,rim],[.79,.1,1.382,bronze],[.86,.034,1.4,rim],[1.401,.122,1.355,rim]]){
      box(s,m,0,y,z,2.77,h,.145,.015);
    }
    box(s,bronze,1.337,.75,1.337,.225,1.49,.225,.025);
    box(s,rim,1.337,1.46,1.337,.276,.067,.276,.019);
    const horn=new THREE.CatmullRomCurve3([[1.337,1.47,1.337],[1.34,1.6,1.34],[1.39,1.72,1.39],[1.48,1.82,1.48]].map(a=>new THREE.Vector3(...a)));
    const geo=new THREE.TubeGeometry(horn,18,.118,24,false),p=geo.attributes.position;
    for(let k=0;k<=18;k++){
      const center=horn.getPointAt(k/18),v=new THREE.Vector3();
      for(let n=0;n<=24;n++){
        const idx=k*25+n;
        v.fromBufferAttribute(p,idx).sub(center).multiplyScalar(1-.94*k/18).add(center);
        p.setXYZ(idx,v.x,v.y,v.z);
      }
    }
    geo.computeVertexNormals();mesh(s,bronze,geo);
    ball(s,bronze,1.48,1.82,1.48,.008,.008,.008);
    for(const h of [1.51,1.56]) {
      const ring=torus(s,rim,1.337,h,1.337,h===1.51?.112:.095,.011);
      ring.rotation.x=Math.PI/2;
    }
    for(const x of [-1.105,0,1.105])for(const y of [.36,1.2])ball(s,rim,x,y,1.411,.04,.04,.019);
    box(s,patina,0,.72,1.241,2.54,.1,.11,.017);
  }
  for(const x of [-1.08,1.08])for(const z of [-1,1]){
    cyl(g,patina,x,1.213,z*1.439,.058,.058,.116).rotation.x=pi/2;
    torus(g,rim,x,1.057,z*1.545,.175,.044);
    torus(g,bronze,x,1.222,z*1.501,.078,.029).rotation.y=pi/2;
  }
  // Dark recess behind the interlaced bronze wires.
  box(g,mat(0x331e1b,.38,.67),0,.25,0,2.62,.07,2.62);
  // Alternate the over-and-under crossings in both directions.
  for(let i=-5;i<=5;i++) for(const reverse of [false,true]){
    const pts=[];
    for(let n=-24;n<=24;n++){
      const a=.055*n,b=.22*i,h=.745+.032*(reverse?-1:1)*Math.cos(Math.PI*(n/4+i));
      pts.push(reverse?[a,h,b]:[b,h,a]);
    }
    tube(g,reverse?weave:rim,pts,.029);
  }
  return g;
}
function metals(){
  const g=new THREE.Group();
  const copper=mat(0xa55133,.64,.34), copperEdge=mat(0xf7ad78,.58,.26);
  const coolSilver=mat(0xa1b9d4,.72,.28), silverEdge=mat(0xe5f1ff,.58,.23);
  function ingot(x,y,z,material,highlight,angle){
    const p=new THREE.Group();g.add(p);p.position.set(x,y,z);p.rotation.y=angle;
    // Graduated profiles form the cast taper and polished rolled edges.
    const rings=[[0,.835,.52,.09],[.024,.866,.545,.1],[.062,.873,.55,.1],[.477,.735,.424,.082],[.52,.706,.396,.076],[.54,.668,.36,.07]];
    const vertices=[],faces=[],steps=7,N=4*(steps+1);
    for(const [h,w,d,r] of rings)for(let j=0;j<4;j++){
      for(let n=0;n<=steps;n++){
        const a=(j+n/steps)*Math.PI/2;
        vertices.push((j===0||j===3?1:-1)*(w-r)+Math.cos(a)*r,h,(j<2?1:-1)*(d-r)+Math.sin(a)*r);
      }
    }
    const top=(rings.length-1)*N;
    for(let i=0;i<N;i++){
      const j=(i+1)%N;
      for(let k=0;k<top;k+=N)faces.push(k+i,k+i+N,k+j,k+j,k+i+N,k+j+N);
      if(i>0&&j>0)faces.push(0,i,j,top,top+j,top+i);
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex(faces);geo.computeVertexNormals();
    mesh(p,material,geo);
    // Narrow inset hallmark framed by a pair of fine casting grooves.
    for(const side of [-1,1]){
      const groove=box(p,highlight,.48*side,.542,0,.041,.011,.58,.005);
      groove.rotation.y=-.14;
      for(const face of [-1,1]){
        const band=box(p,highlight,side*.55,.27,face*.491,.052,.436,.014,.006);
        band.rotation.x=-.295*face;
      }
    }
    const mark=new THREE.Group();p.add(mark);mark.position.y=.544;mark.rotation.y=Math.PI/4;
    for(const side of [-1,1]){
      box(mark,highlight,side*.148,0,0,.023,.014,.319,.006);
      box(mark,highlight,0,0,side*.148,.27,.014,.023,.006);
    }
    cyl(mark,highlight,0,.005,0,.069,.069,.012);
  }
  ingot(-.905,0,0,coolSilver,silverEdge,.065);
  ingot(.905,0,.025,copper,copperEdge,-.058);
  ingot(0,.54,-.015,gold,lightGold,.025);
  return g;
}
