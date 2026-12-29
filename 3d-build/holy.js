// A curved, tapered solid for feathers, sculpted drapery, horns and incense.
function holySweep(group, material, points, radius, profile, flatten = 1) {
  const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const segments = 24, sides = 12;
  const geometry = new THREE.TubeGeometry(path, segments, 1, sides, false);
  const positions = geometry.attributes.position;
  for (let j = 0; j <= segments; j++) {
    const t = j / segments, center = path.getPointAt(t);
    const scale = radius * Math.max(0.0001, profile(t));
    for (let k = 0; k <= sides; k++) {
      const i = j * (sides + 1) + k;
      positions.setXYZ(i, center.x + scale * (positions.getX(i) - center.x),
        center.y + scale * (positions.getY(i) - center.y),
        center.z + flatten * scale * (positions.getZ(i) - center.z));
    }
  }
  geometry.computeVertexNormals();
  return mesh(group, material, geometry);
}

function ark() {
  const g = new THREE.Group();
  const sides = [-1, 1];
  // Body, raised panels and stepped gold crown. The lid is a separate slab.
  box(g, gold, 0,.76,0, 2.5,1.38,1.5,.055);
  for (const y of [.12,1.34]) {
    box(g, darkGold, 0,y,0, 2.57,.125,1.57,.025);
    box(g, lightGold, 0,y+.047,0, 2.63,.052,1.63,.018);
  }
  box(g, gold, 0,1.463,0, 2.69,.106,1.69,.032);
  box(g, lightGold, 0,1.54,0, 2.61,.06,1.61,.023);
  box(g, darkGold, 0,1.574,0, 2.49,.023,1.49,.01);
  box(g, gold, 0,1.59,0, 2.44,.027,1.44,.01);
  for (const s of sides) {
    for (const x of [-.78,0,.78]) {
      box(g,darkGold,x,.79,s*.75,.725,.89,.045,.021);
      box(g,lightGold,x,.79,s*.771,.673,.837,.037,.018);
      box(g,gold,x,.79,s*.789,.597,.76,.02,.009);
      const gem = box(g,lightGold,x,.874,s*.804,.205,.205,.033,.014);
      gem.rotation.z = Math.PI/4;
      ball(g,gold,x,.874,s*.827,.061,.061,.03);
    }
    box(g,darkGold,s*1.25,.76,0,.046,.97,1.24,.022);
    box(g,lightGold,s*1.273,.76,0,.04,.91,1.18,.017);
    box(g,gold,s*1.293,.76,0,.022,.82,1.09,.01);
    box(g,lightGold,s*1.312,.76,0,.038,.48,.48,.016).rotation.x = Math.PI/4;
    ball(g,gold,s*1.34,.76,0,.035,.156,.156);
    for (let i = -7; i <= 7; i++) ball(g,lightGold,i*.17,1.403,s*.806,.035,.035,.031);
    const z = s*1.003;
    cyl(g,gold,0,.435,z,.061,.061,4.04).rotation.z = Math.PI/2;
    for (const a of sides) {
      box(g,lightGold,a*1.19,.755,s*.735,.096,1.12,.113,.025);
      box(g,darkGold,a*1.008,.435,s*.843,.158,.16,.17,.036);
      torus(g,lightGold,a*1.008,.435,z,.111,.039).rotation.y = Math.PI/2;
      for(const end of [1.865,1.944]) cyl(g,lightGold,a*end,.435,z,.073,.073,.038).rotation.z = Math.PI/2;
      ball(g,lightGold,a*2.025,.435,z,.057,.072,.072);
      box(g,darkGold,a*1.075,.056,s*.58,.231,.112,.215,.029);
    }
  }
  // Local positive X is the back of the kneeling figure. Both heads bow toward the lid.
  for(const s of sides) {
    const figure = new THREE.Group();
    g.add(figure);
    figure.rotation.y = s < 0 ? Math.PI : 0;
    const swell = t => Math.pow(Math.sin(Math.PI*t),.42);
    ball(figure,gold,.9,1.677,0,.385,.102,.214);
    ball(figure,lightGold,.797,1.744,0,.26,.136,.18);
    holySweep(figure,gold,[[.977,1.68,0],[.916,1.84,0],[.904,2.065,0],[.816,2.232,0]],.20,t=>.94-.26*t,.92);
    for (const a of sides) {
      for(let i=0;i<3;i++){
        holySweep(figure,i===1?gold:lightGold,
          [[.826+.08*i,1.986,a*.107],[.864+.084*i,1.816,a*.154],[1.04+.083*i,1.662,a*.116]],
          .037,swell);
      }
      holySweep(figure,lightGold,[[.852,2.16,a*.142],[.735,2.017,a*.173],[.563,1.866,a*.163],[.438,1.803,a*.088]],.073,t=>1-.56*t);
      ball(figure,gold,.436,1.802,a*.087,.076,.044,.05).rotation.z=.42;
      // Individual overlapping flight feathers fan out above each shoulder.
      for (let i=0;i<8;i++) {
        const v = i/7;
        holySweep(figure,i%3===0?lightGold:gold,[
          [.984,2.07+.082*v,a*.087],
          [1.112+.078*v,2.333+.094*v,a*(.19+.056*v)],
          [.97-.26*v,2.522+.258*v,a*(.291+.096*v)],
          [.62-.591*v,2.503+.528*v,a*(.426+.077*v)]
        ],.094,t=>Math.pow(Math.sin(Math.PI*t),.49)*(1.22-.49*t),.63);
      }
      for(let i=0;i<4;i++){
        holySweep(figure,lightGold,[[1.035,2.156,a*.199],[1.091+.028*i,2.366,a*.288],[1.034-.119*i,2.479+.083*i,a*.399]],.056,swell,.78);
      }
    }
    ball(figure,darkGold,.758,2.236,0,.108,.114,.109);
    ball(figure,lightGold,.672,2.333,0,.164,.184,.149).rotation.z=.564;
    ball(figure,lightGold,.533,2.261,0,.04,.039,.032);
    ball(figure,gold,.731,2.412,0,.172,.134,.157).rotation.z=.5;
    for (const a of sides) {
      ball(figure,gold,.785,2.315,a*.089,.097,.134,.069);
      tube(figure,darkGold,[[.546,2.317,a*.091],[.571,2.302,a*.114],[.609,2.289,a*.132]],.009);
      ball(figure,lightGold,.715,2.305,a*.144,.028,.043,.018);
    }
  }
  return g;
}

function altar() {
  const g = new THREE.Group();
  const sides = [-1,1];
  box(g,gold,0,1.06,0,1.07,1.94,1.07,.048);
  for (const [y,w,h,material] of [
    [.07,1.25,.14,darkGold],[.164,1.196,.084,lightGold],[.235,1.12,.068,gold],
    [1.866,1.141,.067,lightGold],[1.958,1.225,.123,darkGold],[2.037,1.32,.082,lightGold],
    [2.102,1.246,.062,gold]
  ]) box(g,material,0,y,0,w,h,w,.021);
  for (let k=0;k<4;k++) {
    const face = new THREE.Group(); face.rotation.y=k*Math.PI/2; g.add(face);
    box(face,darkGold,0,1.047,.539,.845,1.39,.035,.016);
    box(face,lightGold,0,1.047,.553,.786,1.324,.035,.016);
    box(face,gold,0,1.047,.568,.712,1.25,.032,.015);
    box(face,lightGold,0,.973,.59,.343,.343,.026,.009).rotation.z=Math.PI/4;
    box(face,darkGold,0,.973,.603,.24,.24,.022,.01).rotation.z=Math.PI/4;
    ball(face,gold,0,.973,.616,.105,.105,.047);
    for (const a of sides) {
      ball(face,lightGold,0,.973+a*.334,.596,.045,.061,.021);
      cyl(face,lightGold,a*.438,1.04,.514,.046,.046,1.604);
    }
    for (let i=-4;i<=4;i++) ball(face,lightGold,.126*i,1.953,.611,.034,.034,.023);
    box(face,lightGold,0,2.153,.573,1.18,.077,.069,.019);
    // Four continuous curved horns emerge from the upper corners.
    holySweep(face,gold,[[.49,2.09,.49],[.497,2.221,.497],[.554,2.36,.554],[.659,2.486,.659]],.153,t=>Math.pow(1-t,.71));
  }
  for (const s of sides) {
    const z=s*.754;
    box(g,darkGold,0,1.708,s*.619,.163,.171,.153,.041);
    torus(g,lightGold,0,1.708,z,.094,.032).rotation.y=Math.PI/2;
    cyl(g,gold,0,1.708,z,.045,.045,2.5).rotation.z=Math.PI/2;
    for(const a of sides) {
      cyl(g,lightGold,a*1.17,1.708,z,.059,.059,.05).rotation.z=Math.PI/2;
      ball(g,gold,a*1.25,1.708,z,.053,.055,.055);
    }
  }
  // Shallow ember bed, irregular charcoal flakes and crushed incense.
  const ash=mat(0x5e5147,.03,.94), coal=mat(0x292424,.04,.9);
  const embers=mat(0xad3915,.06,.72);
  embers.emissive.setHex(0x9e2506);
  cyl(g,darkGold,0,2.14,0,.391,.37,.03);
  cyl(g,embers,0,2.158,0,.354,.346,.011);
  torus(g,lightGold,0,2.168,0,.376,.022).rotation.x=Math.PI/2;
  for(let i=0;i<29;i++){
    const a=i*2.39996, r=.056*Math.sqrt(i);
    const chip=mesh(g,i%4===0?ash:coal,new THREE.IcosahedronGeometry(1,0),
      r*Math.cos(a),2.179+.033*(1-r/.33),r*Math.sin(a));
    chip.scale.set(.076+.023*Math.cos(a),.027+.008*Math.sin(i),.059);
    chip.rotation.set(.11*Math.sin(i),a,.15*Math.cos(i));
  }
  const resin=mat(0xe3aa58,.06,.66);
  for(let i=0;i<11;i++){
    const a=i*2.4,r=.042*Math.sqrt(i);
    const fleck=mesh(g,resin,new THREE.OctahedronGeometry(.032),r*Math.cos(a),2.228-r*.1,r*Math.sin(a));
    fleck.scale.set(1,.72,1.24); fleck.rotation.y=a;
  }
  const vapor=mat(0x978779,.01,.93);
  vapor.transparent=true;
  vapor.opacity=.67;
  vapor.depthWrite=false;
  for (const s of sides) {
    const h=s===1?.78:1;
    holySweep(g,vapor,[[s*.086,2.216,0],[s*.168,2.23+.22*h,.018],
      [s*.058,2.23+.463*h,-.002],[s*.202,2.23+.73*h,-.08],
      [s*.023,2.23+.991*h,-.041]],.051,
      t=>Math.pow(Math.sin(Math.PI*t),.57)*(1.28-.45*t),.81);
  }
  return g;
}

function throne() {
  const g = new THREE.Group();
  const sides=[-1,1];
  // Stepped, rounded dais with inset runner.
  box(g,darkGold,0,.069,.175,2.464,.138,2.096,.068);
  box(g,lightGold,0,.151,.175,2.408,.052,2.045,.024);
  box(g,gold,0,.217,.017,2.184,.112,1.726,.052);
  box(g,red,0,.187,1.056,1.029,.028,.34,.013);
  box(g,red,0,.228,.88,1.029,.118,.034,.016);
  box(g,red,0,.286,.38,1.029,.028,1.016,.013);
  for (const s of sides) {
    box(g,lightGold,s*.445,.203,1.055,.041,.009,.331,.004);
    box(g,lightGold,s*.445,.306,.382,.041,.011,1.012,.005);
    for(const a of sides) {
      const x=s*.758, z=a*.527;
      cyl(g,gold,x,.572,z,.121,.081,.53);
      for(const y of [.344,.424,.758]) cyl(g,lightGold,x,y,z,.137,.138,.048);
      ball(g,gold,x,.567,z,.141,.15,.141);
    }
  }
  // Arched back with layered, bevelled mouldings.
  function arch(r,y,z,depth,material,b) {
    const profile = new THREE.Shape();
    profile.moveTo(-r,.86);
    profile.lineTo(-r,y);
    profile.absarc(0,y,r,Math.PI,0,true);
    profile.lineTo(r,.86);
    profile.closePath();
    const geometry = new THREE.ExtrudeGeometry(profile,{depth,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:32});
    mesh(g,material,geometry,0,0,z);
  }
  arch(.91,2.091,-.74,.202,gold,.048);
  arch(.841,2.091,-.534,.042,lightGold,.034);
  arch(.761,2.091,-.478,.036,darkGold,.027);
  arch(.697,2.091,-.437,.041,gold,.027);
  arch(.617,2.091,-.392,.075,purple,.061);
  for(let j=0;j<=16;j++) {
    const angle=j*Math.PI/16;
    ball(g,lightGold,.795*Math.cos(angle),2.091+.795*Math.sin(angle),-.432,.034,.034,.028);
  }
  for (let row=0;row<4;row++) {
    const n = row%2===0 ? 3 : 4;
    for(let j=0;j<n;j++) {
      const x=(j-(n-1)/2)*.292,y=1.35+row*.205;
      ball(g,gold,x,y,-.249,.028,.028,.02);
    }
  }
  // Cross and fluted gold rays above the cushioned back.
  for (let j=0;j<12;j++) {
    const angle=j*Math.PI/6;
    const r=j%2===0?.307:.245;
    const ray = ball(g,lightGold,r*Math.cos(angle),2.34+r*Math.sin(angle),-.25,.023,.073,.017);
    ray.rotation.z=angle-Math.PI/2;
  }
  ball(g,darkGold,0,2.34,-.253,.22,.22,.032);
  ball(g,gold,0,2.34,-.225,.19,.19,.028);
  box(g,ivory,0,2.34,-.184,.052,.278,.032,.012);
  box(g,ivory,0,2.38,-.182,.212,.053,.034,.013);
  box(g,darkGold,0,.849,.016,1.891,.201,1.409,.065);
  box(g,lightGold,0,.933,.016,1.925,.077,1.444,.03);
  box(g,gold,0,.773,.016,1.935,.063,1.432,.029);
  box(g,purple,0,1.055,.067,1.498,.232,1.29,.114);
  box(g,lightGold,0,1.066,.072,1.493,.032,1.296,.015);
  for (let j=-6;j<=6;j++) {
    box(g,lightGold,j*.127,.85,.725,.061,.061,.029,.012).rotation.z=Math.PI/4;
  }
  for(const s of sides) {
    const x=.826*s;
    cyl(g,gold,x,1.533,-.483,.084,.084,1.193);
    for(const y of [1.089,1.874,2.086]) cyl(g,lightGold,x,y,-.483,.111,.111,.074);
    cyl(g,gold,x,1.236,.521,.117,.099,.53);
    for(const y of [1.023,1.392]) cyl(g,lightGold,x,y,.521,.138,.138,.058);
    ball(g,darkGold,x,1.249,.526,.129,.122,.129);
    ball(g,lightGold,x,1.249,.62,.069,.07,.055);
    box(g,gold,x,1.487,.059,.307,.185,1.328,.085);
    box(g,purple,x,1.584,.027,.26,.123,1.246,.059);
    cyl(g,lightGold,x,1.503,.704,.151,.151,.103).rotation.x=Math.PI/2;
    torus(g,gold,x,1.503,.769,.102,.026);
    ball(g,blue,x,1.503,.772,.082,.082,.05);
    ball(g,gold,x,2.236,-.535,.11,.132,.11);
  }
  return g;
}
