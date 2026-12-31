// SENTINELA CK — original floating techno-cartoon mascot for WarloCK.
// Independent silhouette: asymmetric crescent crest, inset split optics,
// diagonal flux ribs, articulated gauntlets, hovering dorsal fins.
const PEARL='dce6f2', WHITE='f8fcff', EDGE='a5b7d0', TITAN='627d9a', NAVY='172b43', INNER='0c1827', RUBBER='31405b', CY='47dcf9', ICE='bdf8ff', COLD='167ba5', VIOLET='6677b6';
gold=PEARL; light=CY; sun=ICE; fire=ICE;
const parts=[], byName=new Map();
function node(name,parent,t,fn,r=[0,0,0]) {
  const id=parts.length; const n={name,parent,t,r,meshes:[],children:[]};
  parts.push(n); byName.set(name,id); if(parent!==null) parts[parent].children.push(id);
  if(fn){pieces=[];group=name;tr=p=>p;fn();n.meshes=pieces;pieces=[];}
  return id;
}
function roundedOutline(poly) {
  let out=[];
  for(let i=0;i<poly.length;i++){
    let a=poly[(i+poly.length-1)%poly.length],b=poly[i],c=poly[(i+1)%poly.length];
    let e=lerp(b,a,.19),f=lerp(b,c,.19);
    for(let j=0;j<5;j++){let t=j/4;out.push(e.map((x,k)=>(1-t)**2*x+2*t*(1-t)*b[k]+t*t*f[k]));}
  }
  return out;
}
// Rounded, bulged armor shell; points define the outline in the front plane.
function shell(m,outline,z,thick=.12,bulge=.08){
  const signed=outline.reduce((a,p,i)=>{let q=outline[(i+1)%outline.length];return a+p[0]*q[1]-q[0]*p[1]},0);
  const q=roundedOutline(signed<0?[...outline].reverse():outline),mid=mul(q.reduce(plus,[0,0]),1/q.length),n=q.length;
  const pts=[],idx=[];const rings=[[.81,z-thick],[.96,z-thick*.7],[1,z-thick*.35],[.98,z],[.9,z+bulge*.40],[.76,z+bulge*.72],[.46,z+bulge*.94],[.18,z+bulge]];
  rings.forEach(([s,h])=>q.forEach(v=>pts.push([mid[0]+s*(v[0]-mid[0]),mid[1]+s*(v[1]-mid[1]),h])));
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;idx.push(a,b,a+n,b,b+n,a+n);}
  const front=pts.length;pts.push([mid[0],mid[1],z+bulge*1.02]);for(let i=0;i<n;i++)idx.push((rings.length-1)*n+i,(rings.length-1)*n+(i+1)%n,front);
  const back=pts.length;pts.push([mid[0],mid[1],z-thick]);for(let i=0;i<n;i++)idx.push(i,back,(i+1)%n);
  mesh(m,pts,idx);
}
const root=node('ROOT_VISUAL',null,[0,0,0]);
const pelvis=node('pelvis',root,[0,1.60,0],()=>{
  lat(INNER,[[-.28,.32,.25],[-.20,.53,.34],[.03,.60,.37],[.22,.49,.33],[.28,.32,.24]],32,.77);
  shell(TITAN,[[-.54,.03],[-.34,-.25],[0,-.27],[.39,-.20],[.55,.04],[.34,.22],[-.35,.19]],.35,.13,.075);
  shell(PEARL,[[-.42,.08],[-.32,-.07],[.12,-.19],[.48,.03],[.39,.16],[.08,.08],[-.06,.23]],.40,.07,.055);
  tube(CY,[[-.34,.04,.48],[-.06,-.07,.48],[.19,-.10,.47]],.018,8);
});
const chest=node('torso',pelvis,[0,.27,0],()=>{
  lat(NAVY,[[-.19,.31,.25],[-.07,.48,.29],[.17,.59,.36],[.43,.68,.40],[.70,.77,.43],[.91,.75,.40],[1.06,.55,.32],[1.12,.29,.25]],40,.76);
  for (const side of [-1,1]) {
    const p=[[.025,1.015],[.40,1.085],[.65,.986],[.79,.78],[.69,.54],[.49,.41],[.08,.40],[.035,.52]];
    shell(TITAN,p.map(([x,y])=>[side*x,y]),.391,.16,.10);
    shell(PEARL,p.map(([x,y])=>[side*x,y+.018]),.433,.13,.13);
    oval(ICE,[side*.43,.951,.542],[.052,.024,.014],[],1,20);
  }
  for(let j=0;j<3;j++){
    let w=.48-j*.066,h=.38-j*.155;
    shell(j===0?PEARL:EDGE,[[-w,h],[0,h+.09],[w,h],[w*.80,h-.13],[0,h-.23],[-w*.80,h-.13]],.367-j*.009,.095,.103);
  }
  for(const [m,r,z] of [[NAVY,.262,.526],[EDGE,.246,.544],[CY,.211,.561],[ICE,.167,.578]])oval(m,[0,.743,z],[r,r*.82,.047],[],1,36);
  for(let s of [-1,1]){
    oval(RUBBER,[s*.53,.27,.03],[.20,.29,.31],[],.85,22);
    for(let j=0;j<3;j++){tube(j===1?CY:TITAN,[[s*.57,.47-j*.105,.24],[s*.61,.44-j*.105,.03],[s*.58,.41-j*.105,-.20]],.028,8);}
  }
  // hovering neck collar and an open energy gap under the head.
  lat(TITAN,[[1.03,.42,.31],[1.10,.49,.35],[1.17,.45,.31],[1.20,.33,.25]],30,.9);
  ring(CY,[0,1.20,0],.34,.26,.025,[],32);
  // back integrated dark frame and split energy rails.
  oval(INNER,[0,.58,-.33],[.52,.60,.21],[],.78,24);
  for(let s of [-1,1]){oval(TITAN,[s*.31,.66,-.45],[.20,.46,.16],[],.72,20);tube(CY,[[s*.30,.96,-.57],[s*.34,.66,-.61],[s*.32,.36,-.54]],.025,8);}
});
const portraitUV=[], portraitColors=[];
const head=node('head',chest,[0,1.13,0],()=>{
  // Horizontal silhouettes from the supplied portrait, from crown to chin.
  const rows=[[134,489,514],[138,479,529],[146,461,544],[157,448,555],[170,442,563],[185,440,566],[198,448,566],[217,447,566],[240,446,568],[258,451,564],[280,455,560],[295,461,554],[306,472,544],[314,486,530],[318,499,516]];
  const bmp=fs.readFileSync(path.join(dir,'head.bmp'));
  function bounds(y){
    const k=rows.findIndex(r=>r[0]>=y);
    if(k<=0)return rows[k<0?rows.length-1:0].slice(1);
    return lerp(rows[k-1].slice(1),rows[k].slice(1),(y-rows[k-1][0])/(rows[k][0]-rows[k-1][0]));
  }
  function sculpt(x,y){
    const bump=(cx,cy,wx,wy)=>Math.exp(-(((x-cx)/wx)**2+((y-cy)/wy)**2));
    return .17*bump(500,239,10,9)+.10*bump(500,226,7,18)+.065*bump(499,263,22,9)+.06*bump(504,297,23,15)+.042*(bump(477,238,15,12)+bump(534,237,15,12))-.054*(bump(476,219,13,8)+bump(527,218,14,8));
  }
  function section(u,v,back){
    const y=mix(318,134,v),[l,r]=bounds(y),ang=(u-.5)*PI;
    const x=mix(l,r,.5+.5*S(ang)),width=(r-l)/126;
    const curve= Math.max(0,C(ang))**.79;
    return [(x-506)*.0118,(318-y)*.0082,(back?-.57:.49)*width*curve+(back?0:sculpt(x,y)*curve)-.025];
  }
  // Texture coordinates follow the actual facial surface, including the nose.
  grid('ffffff',92,118,(u,v)=>{
    const y=mix(318,134,v),[l,r]=bounds(y),x=mix(l,r,.5+.5*S((u-.5)*PI));
    portraitUV.push((x-425+.5)/155,(y-120+.5)/216);
    const off=54+(215-Math.round(y-120))*468+3*Math.round(x-425);
    portraitColors.push([bmp[off+2],bmp[off+1],bmp[off]].map(n=>n.toString(16).padStart(2,'0')).join(''));
    return section(u,v,false);
  },false);
  // The nape sits inside the open metallic jaw and temple guard.
  for(const [low,high,m] of [[0,.16,TITAN],[.16,.67,PEARL],[.67,.72,EDGE],[.72,1,'171b2c']]){
    grid(m,52,24,(u,v)=>section(1-u,mix(low,high,v),true),false);
  }
  for(let i=0;i<11;i++){
    const u=.08+i*.083;
    const points=series(16,t=>{let q=section(u+.058*S(t*PI),.726+.253*t,true);q[2]-=.009;return q;});
    tube(i%3===0?'32374b':'202437',points,series(16,t=>.003+.012*S(PI*t)),7);
  }
  for(const v of [0,1]){
    const rim=series(30,t=>section(t,v,false)).concat(series(30,t=>section(1-t,v,true)));
    panel(v?'171b2c':TITAN,rim,.001);
  }
});
for(let s of [-1,1]){
  const shoulder=node(`upper_arm_${s}`,chest,[s*.80,.80,0.005],()=>{
    oval(INNER,[s*.035,-.055,0],[.23,.26,.26],[],.9,24);
    oval(PEARL,[s*.14,-.075,0],[.31,.27,.32],[0,0,-s*.17],.78,26);
    oval(WHITE,[s*.14,-.005,.06],[.278,.16,.27],[0,0,-s*.20],.8,22);
    tube(CY,[[s*.03,.10,.25],[s*.19,.09,.29],[s*.32,-.03,.20]],.022,9);
    lat(RUBBER,[[-.53,.155,.16,s*.07],[-.42,.20,.22,s*.055],[-.27,.21,.23,s*.04],[-.15,.18,.18]],24,.82);
    oval(TITAN,[s*.085,-.32,.14],[.15,.20,.12],[0,0,s*.06],.7,20);
    oval(PEARL,[s*.09,-.34,.185],[.118,.17,.075],[0,0,s*.07],.75,20);
  },[0,0,s*.40]);
  const elbow=node(`forearm_${s}`,shoulder,[s*.07,-.53,0],()=>{
    oval(INNER,[0,0,0],[.145,.14,.15],[],.9,20);
    lat(TITAN,[[-.53,.12,.13],[-.43,.18,.17],[-.17,.23,.21],[-.04,.16,.17]],28,.68);
    shell(PEARL,[[-.18,-.13],[-.20,-.30],[-.13,-.49],[.09,-.51],[.19,-.31],[.17,-.12],[.03,-.06]],.20,.12,.085);
    tube(CY,[[-s*.12,-.15,.27],[s*.05,-.24,.29],[s*.10,-.39,.24]],.028,8);
    ring(TITAN,[0,-.49,0],.146,.14,.03,[],25);
  },[-.10,0,-s*.035]);
  const hand=node(`hand_${s}`,elbow,[0,-.54,.015],()=>{
    // Sculpted glove with tapered palm, knuckles and separately articulated digits.
    lat(RUBBER,[[-.24,.13,.105],[-.17,.18,.125],[-.04,.17,.13],[.02,.12,.11]],24,.55);
    shell(PEARL,[[-.145,-.08],[-.155,-.18],[-.08,-.23],[.10,-.21],[.145,-.12],[.09,.015],[-.065,.015]],.115,.07,.048);
    for(const [m,r,z] of [[EDGE,.092,-.105],[CY,.079,-.117],[ICE,.058,-.131]]) oval(m,[0,-.118,z],[r,r,.026],[],1,24);
    tube(CY,[[-.08,-.10,.164],[0,-.14,.178],[.07,-.10,.164]],.014,8);
  });
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.081, L=.15+(1-Math.abs(i-1.4)/1.7)*.055;
    const finger=node(`finger_${s}_${i}`,hand,[x,-.19,0.015],()=>{
      lat(RUBBER,[[-L,.032,.038],[-L*.78,.038,.045],[-.055,.040,.046],[0,.039,.043]],18,.72);
      oval(PEARL,[0,-L*.48,.026],[.035,L*.37,.034],[],.75,16);
    },[.20,0,s*(i-1.4)*.04]);
    node(`digit_tip_${s}_${i}`,finger,[0,-L,0],()=>{
      oval(EDGE,[0,-.042,.005],[.034,.062,.035],[],.87,16);
      oval(WHITE,[0,-.061,.019],[.029,.036,.025],[],.80,14);
    },[.35,0,0]);
  }
  node(`thumb_${s}`,hand,[-s*.147,-.085,.015],()=>{
    tube(RUBBER,[[0,.015,0],[-s*.055,-.03,.025],[-s*.08,-.10,.04]], [.052,.045,.037],12);
    oval(PEARL,[-s*.057,-.06,.044],[.047,.072,.046],[.25,0,s*.44],.8,18);
  },[.1,0,-s*.18]);
  const leg=node(`thigh_${s}`,pelvis,[s*.32,-.11,0],()=>{
    lat(RUBBER,[[-.68,.16,.18],[-.56,.22,.23],[-.28,.26,.24],[-.08,.22,.21],[.03,.16,.16]],28,.7);
    shell(PEARL,[[-.19,-.12],[-.22,-.32],[-.14,-.57],[.12,-.56],[.22,-.31],[.16,-.10],[0,-.04]],.22,.12,.085);
    tube(COLD,[[s*.10,-.12,.29],[s*.13,-.29,.32],[s*.06,-.50,.28]],.021,8);
  },[0,0,-s*.06]);
  const shin=node(`shin_${s}`,leg,[0,-.64,.02],()=>{
    oval(INNER,[0,0,0],[.15,.15,.16],[],.9,22);
    oval(TITAN,[0,-.02,.155],[.165,.145,.095],[],.72,20);
    shell(WHITE,[[-.14,.04],[-.17,-.07],[-.10,-.16],[.11,-.16],[.16,-.06],[.12,.04]],.19,.065,.055);
    lat(NAVY,[[-.58,.13,.14],[-.46,.18,.19],[-.22,.22,.20],[-.05,.15,.15]],28,.7);
    shell(PEARL,[[-.14,-.16],[-.19,-.30],[-.12,-.51],[.13,-.53],[.19,-.32],[.13,-.14],[0,-.08]],.19,.11,.08);
    tube(CY,[[s*.06,-.16,.28],[s*.12,-.32,.28],[s*.05,-.48,.25]],.018,8);
  },[.07,0,0]);
  node(`foot_${s}`,shin,[0,-.54,0],()=>{
    oval(INNER,[0,-.09,.08],[.18,.135,.31],[],.56,24);
    oval(PEARL,[0,-.05,.15],[.175,.125,.27],[],.62,24);
    tube(TITAN,[[-.12,-.08,.34],[0,-.10,.40],[.12,-.08,.34]],.022,8);
    oval(COLD,[0,-.18,-.025],[.095,.035,.135],[],.68,20);
  },[-.04,0,0]);
  const fin=node(`dorsal_fin_${s}`,chest,[s*.46,.65,-.48],()=>{
    // floating dorsal vanes are the visual propulsion signature.
    oval(INNER,[s*.045,.02,-.06],[.17,.42,.12],[0,0,-s*.32],.72,24);
    place([s*.11,.015,-.08],[0,0,-s*.33],()=>{
      lat(TITAN,[[-.44,.03,.04],[-.30,.13,.095],[-.03,.16,.12],[.27,.145,.10],[.43,.032,.03]],24,.75);
      lat(PEARL,[[-.36,.03,.035,0,-.03],[-.20,.12,.07,0,-.03],[.08,.14,.085,0,-.03],[.31,.09,.06,0,-.03],[.43,.012,.015,0,-.03]],24,.72);
      tube(CY,[[0,-.34,-.10],[s*.04,-.12,-.145],[s*.04,.17,-.13],[0,.31,-.095]],.024,8);
    });
  },[0,s*.13,s*.10]);
  node(`flux_${s}`,fin,[s*.09,-.36,-.07],()=>{
    lat(CY,[[-.42,0,0],[-.23,.045,.038],[-.07,.09,.06],[0,.05,.05]],20,.8);
    lat(ICE,[[-.28,0,0],[-.12,.035,.032],[-.04,.045,.04],[0,.01,.01]],16,.8);
  });
}

const clips=[['Idle',3.0,true],['Entrance',2.2,false],['Power',1.65,false],['Run',1.2,true],['Prank',1.7,false],['Victory',2.5,false],['Impact',.8,false],['Finisher',1.8,false],['HoverStart',.42,false],['HoverBrake',.48,false]];
const ease=x=>{x=cl(x);return x*x*(3-2*x)};
const bump=(u,c,w)=>{let x=cl(1-Math.abs(u-c)/w);return x*x*(3-2*x)};
function pose(name,t,len){
  let u=cl(t/len), f=u*T, a=parts.map(n=>({t:[...n.t],r:[...n.r],s:[1,1,1]}));
  const get=n=>a[byName.get(n)], R=(n,x=0,y=0,z=0)=>{let d=get(n);d.r[0]+=x;d.r[1]+=y;d.r[2]+=z}, P=(n,x=0,y=0,z=0)=>{let d=get(n);d.t[0]+=x;d.t[1]+=y;d.t[2]+=z}, Q=(n,x,y,z)=>{get(n).s=[x,y,z]};
  let hover=.13+.045*S(f), lean=.025*S(f), power=0, spread=.04, flex=.07, trail=.08, yTurn=.04*S(f), headTilt=.045*S(f-.2), glance=.07*S(f), brake=0;
  if(name==='Entrance'){let settle=ease(u/.67), pulse=bump(u,.72,.32);hover=.13+.67*(1-settle)-.06*pulse;lean=.13*(1-settle)-.08*pulse;spread=.38*(1-settle)+.15*pulse;flex=.42*(1-settle);trail=.18*(1-settle);yTurn=.46*(1-settle);headTilt=-.15*(1-settle);power=.58*(1-settle)}
  if(name==='Run'){hover=.28+.065*S(f);lean=.47+.027*S(f);spread=.11+.04*S(f);flex=.09;trail=.51;headTilt=-.13+.025*C(f);glance=.02*S(f);power=.65+.12*S(f);yTurn=.025*S(f)}
  if(name==='HoverStart'){let k=ease(u);hover=.13+.15*k+.05*bump(u,.22,.24);lean=-.10*bump(u,.24,.22)+.47*k;trail=.51*k;spread=.13*k;power=k*.65;flex=.08*k;headTilt=-.13*k}
  if(name==='HoverBrake'){let k=1-ease(u);hover=.13+.15*k+.08*bump(u,.32,.32);lean=.47*k-.30*bump(u,.42,.4);spread=.18*k+.35*bump(u,.43,.36);flex=.16*bump(u,.43,.4);trail=.51*k-.13*bump(u,.52,.36);power=.55*k;headTilt=.11*bump(u,.49,.32)}
  if(name==='Power'){power=bump(u,.48,.47);hover+=.11*power;lean=-.14*power;spread=.29*power;flex=.52*power;glance=-.15*power;headTilt=.09*power;yTurn=.13*power;for(let s of [-1,1]){R(`upper_arm_${s}`,-.75*power,0,s*.11*power);R(`hand_${s}`,-.07*power,0,0)}}
  if(name==='Prank'){let k=bump(u,.50,.49);hover+=.12*k;lean=-.08*k;spread=.15*k;flex=.18*k;headTilt=.22*k;glance=.22*k;R('upper_arm_1',-.82*k,.04*k,.30*k);R('forearm_1',-.62*k,0,.13*k);R('hand_1',0,.22*k,.16*k);power=.27*k;}
  if(name==='Victory'){let k=bump(u,.55,.55);hover+=.24*k+.05*S(2*f)*k;lean=-.13*k;spread=.74*k;flex=.36*k;yTurn=.24*S(f)*k;headTilt=.12*S(f)*k;power=.53*k;R('upper_arm_1',-.25*k,0,.75*k);R('upper_arm_-1',-.12*k,0,-.17*k);R('forearm_1',-.38*k,0,.17*k);}
  if(name==='Impact'){brake=bump(u,.24,.25);hover-=.09*brake;lean=-.34*brake;spread=.35*brake;flex=.21*brake;trail=-.31*brake;headTilt=.18*bump(u,.38,.35);glance=-.13*brake;power=.2*brake;}
  if(name==='Finisher'){let prep=bump(u,.20,.21),hit=bump(u,.52,.30),recover=bump(u,.82,.25);hover+=.17*prep+.11*hit;lean=-.23*prep+.25*hit-.12*recover;spread=.27*prep+.25*hit;flex=.54*prep+.12*recover;yTurn=-.29*prep+.26*hit;headTilt=-.11*hit;power=.90*hit+.22*prep;R('upper_arm_1',-.95*hit,.16*hit,.14*hit);R('forearm_1',-.67*prep,.0,.10*hit);R('hand_1',-.14*hit,.07*prep,0);}
  P('ROOT_VISUAL',0,hover,0);R('pelvis',.14*lean,-yTurn*.27,0);R('torso',lean,yTurn,.014*S(f));R('head',headTilt,glance,.055*S(f-.4));P('head',0,.017*S(f-.6)+.018*power,0);
  for(let s of [-1,1]){
    R(`upper_arm_${s}`, .15+trail-.22*power+.035*S(f+s*.5),s*.045*power,s*(spread+.04*S(f+s*.3)));
    R(`forearm_${s}`,-.15-flex-.04*S(f-.4+s*.3),s*.10*power,s*(.04+.12*power));
    R(`hand_${s}`,-.12*power,.12*s*power,.09*s*power);Q(`hand_${s}`,1.29,1.22,1.25);
    R(`thigh_${s}`,trail*.65,-s*.025,s*.05*power);R(`shin_${s}`,-trail*.74-.06*S(f+s*.6),0,0);R(`foot_${s}`,trail*.5,0,0);
    R(`dorsal_fin_${s}`,.12*power,s*(.15*power+.035*S(f-.5)),s*(.16*power+.035*S(f-.3)));
    Q(`flux_${s}`, .70+.30*power,.25+.95*power+.07*S(2*f+s),.72+.28*power);
    for(let j=0;j<4;j++){R(`finger_${s}_${j}`,.14+.44*(1-power)*flex,0,0);R(`digit_tip_${s}_${j}`,.07+.22*flex,0,0);}
  }
  return a;
}
function quatEuler(r){const a=rot([1,0,0],...r),b=rot([0,1,0],...r),c=rot([0,0,1],...r);let x,y,z,w,trace=a[0]+b[1]+c[2];
  if(trace>0){let t=Math.sqrt(1+trace)*2;w=t/4;x=(b[2]-c[1])/t;y=(c[0]-a[2])/t;z=(a[1]-b[0])/t;}
  else if(a[0]>b[1]&&a[0]>c[2]){let t=Math.sqrt(1+a[0]-b[1]-c[2])*2;w=(b[2]-c[1])/t;x=t/4;y=(b[0]+a[1])/t;z=(c[0]+a[2])/t;}
  else if(b[1]>c[2]){let t=Math.sqrt(1+b[1]-a[0]-c[2])*2;w=(c[0]-a[2])/t;x=(b[0]+a[1])/t;y=t/4;z=(c[1]+b[2])/t;}
  else{let t=Math.sqrt(1+c[2]-a[0]-b[1])*2;w=(a[1]-b[0])/t;x=(c[0]+a[2])/t;y=(c[1]+b[2])/t;z=t/4;}
  return mul([x,y,z,w],1/Math.hypot(x,y,z,w));}
function material(m){let rgb=color(m).map(x=>Math.pow(x/255,2.2)), metal=[PEARL,WHITE,EDGE,TITAN].includes(m),emit=[CY,ICE].includes(m);return {name:({[PEARL]:'Pearl ceramic', [WHITE]:'Bright shell', [EDGE]:'Satin edge', [TITAN]:'Titanium', [NAVY]:'Midnight ceramic', [INNER]:'Recess', [RUBBER]:'Flexible joint', [CY]:'Cyan flux', [ICE]:'Core light', [COLD]:'Deep cyan', [VIOLET]:'Violet'})[m]||m,doubleSided:true,pbrMetallicRoughness:{baseColorFactor:rgb.concat(1),metallicFactor:metal?.57:emit?.12:.07,roughnessFactor:metal?.32:emit?.26:.60},emissiveFactor:emit?rgb.map(v=>v*.85):[0,0,0]};}
function makeGLB(){
 const doc={asset:{version:'2.0',generator:'CK — original Sentinela base'},scene:0,scenes:[{name:'Sentinela CK',nodes:[0]}],nodes:[],meshes:[],materials:[],animations:[],bufferViews:[],accessors:[],buffers:[{byteLength:0}],extras:{units:'character height approx 1 relative unit after engine normalization',facing:'+Z',up:'+Y',rig:'hierarchical rigid articulated shell',license:'original project base; verify and refine before shipping'}};
 let offset=0,chunks=[],materials=new Map(),triangles=0,vertices=0;
 function put(vals,type,index=false,target){let arr=index?new Uint32Array(vals):new Float32Array(vals);let count={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[type],min=Array(count).fill(Infinity),max=Array(count).fill(-Infinity);for(let i=0;i<arr.length;i++){let v=arr[i];if(!Number.isFinite(v))throw Error('non-finite value');min[i%count]=Math.min(min[i%count],v);max[i%count]=Math.max(max[i%count],v);}let n=doc.bufferViews.length;doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:arr.byteLength,...(target?{target}:{})});let ai=doc.accessors.length;doc.accessors.push({bufferView:n,componentType:index?5125:5126,count:arr.length/count,type,min,max});offset+=arr.byteLength;chunks.push(Buffer.from(arr.buffer));return ai;}
 function mat(m){if(!materials.has(m)){materials.set(m,doc.materials.length);doc.materials.push(material(m))}return materials.get(m);}
 let rest=pose('Idle',0,3);
 for(let [i,n] of parts.entries()){
  const d={name:n.name,translation:rest[i].t,rotation:quatEuler(rest[i].r),scale:rest[i].s};if(n.children.length)d.children=n.children;
  if(n.meshes.length){let buckets=new Map();for(let part of n.meshes){if(!buckets.has(part.m))buckets.set(part.m,{p:[],n:[],i:[]});let b=buckets.get(part.m),base=b.p.length/3;part.pos.forEach(v=>b.p.push(...v));part.norm.forEach(v=>b.n.push(...(dot(v,v)>.1?v:[0,1,0])));part.idx.forEach(v=>b.i.push(v+base));}
   let primitives=[];for(let [m,b] of buckets){vertices+=b.p.length/3;triangles+=b.i.length/3;primitives.push({attributes:{POSITION:put(b.p,'VEC3',false,34962),NORMAL:put(b.n,'VEC3',false,34962)},indices:put(b.i,'SCALAR',true,34963),material:mat(m)});if(n.name==='head' && m==='ffffff'){
      primitives.at(-1).attributes.TEXCOORD_0=put(portraitUV,'VEC2',false,34962);
      const skin=doc.materials[mat(m)];
      skin.name='Retrato autoral CK';
      skin.pbrMetallicRoughness.baseColorTexture={index:0};
      skin.pbrMetallicRoughness.roughnessFactor=.87;
    }}d.mesh=doc.meshes.length;doc.meshes.push({name:n.name,primitives});}
  doc.nodes.push(d);
 }
 for(let [name,len,loop] of clips){let frames=Math.ceil(len*30),ts=series(frames,t=>len*t),input=put(ts,'SCALAR'),an={name,samplers:[],channels:[],extras:{durationSeconds:len,loop}};let samples=ts.map(t=>pose(name,t,len));
  for(let i=0;i<parts.length;i++)for(let [k,p,type] of [['t','translation','VEC3'],['r','rotation','VEC4'],['s','scale','VEC3']]){let track=samples.map(q=>k==='r'?quatEuler(q[i].r):q[i][k]);if(k==='r')for(let j=1;j<track.length;j++){if(track[j-1].reduce((v,x,d)=>v+x*track[j][d],0)<0)track[j]=mul(track[j],-1);}
    let d0=doc.nodes[i][p];if(track.every(v=>v.every((x,j)=>Math.abs(x-d0[j])<1e-6)))continue;
    an.channels.push({sampler:an.samplers.length,target:{node:i,path:p}});an.samplers.push({input,output:put(track.flat(),type),interpolation:'LINEAR'});
  }doc.animations.push(an);
 }
 const tex=fs.readFileSync(path.join(dir,'Retrato.png'));
 const view=doc.bufferViews.length;
 doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:tex.length});
 doc.images=[{name:'Sentinela - retrato da logo',mimeType:'image/png',bufferView:view}];
 doc.textures=[{source:0}];
 const padding=Buffer.alloc((4-tex.length%4)%4); chunks.push(tex,padding);offset+=tex.length+padding.length;
 doc.buffers[0].byteLength=offset;let j=Buffer.from(JSON.stringify(doc),'utf8'), pad=Buffer.alloc((4-j.length%4)%4,32), jb=Buffer.concat([j,pad]),b=Buffer.concat(chunks);let h=Buffer.alloc(20),bh=Buffer.alloc(8);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(20+jb.length+8+b.length,8);h.writeUInt32LE(jb.length,12);h.write('JSON',16);bh.writeUInt32LE(b.length,0);bh.write('BIN\0',4);fs.writeFileSync(path.join(dir,'Sentinela-CK-Galeria.glb'),Buffer.concat([h,jb,bh,b]));
 const report={name:'Sentinela CK',nodes:parts.length,meshes:doc.meshes.length,triangles,vertices,materials:doc.materials.length,animations:doc.animations.map(a=>({name:a.name,channels:a.channels.length,...a.extras})),source:'build-model.cjs, geometry.js, sentinela-design.js',validation:'GLB structure, finite vertices, index range, named animations; visual render previews supplied. Native engine/skin weights not certified.'};
 fs.writeFileSync(path.join(dir,'modelo-relatorio.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
}
function modelAt(n,t,len){let a=pose(n,t,len),out={pos:[],norm:[],idx:[],mat:[]};
 function xform(i,p,normal){let q=a[i];p=rot(normal?p:p.map((x,j)=>x*q.s[j]),...q.r);if(!normal)p=plus(p,q.t);let parent=parts[i].parent;return parent===null?p:xform(parent,p,normal);}
 for(let [id,part] of parts.entries())for(let m of part.meshes){let b=out.pos.length/3;for(let [i,p] of m.pos.entries()){out.pos.push(...xform(id,p,false));out.norm.push(...unit(xform(id,m.norm[i],true)));out.mat.push(part.name==="head" && m.m==="ffffff"?portraitColors[i]:m.m);}for(let j of m.idx)out.idx.push(b+j);}
 return {pos:new Float32Array(out.pos),norm:new Float32Array(out.norm),idx:new Uint32Array(out.idx),mat:out.mat};}
function crc32(b){let c=~0;for(let q of b){c^=q;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^~0)>>>0;}
function png(file,w,h,buf){let header=Buffer.alloc(13);header.writeUInt32BE(w);header.writeUInt32BE(h,4);header[8]=8;header[9]=6;function chunk(name,data){let typ=Buffer.from(name),len=Buffer.alloc(4),crc=Buffer.alloc(4);len.writeUInt32BE(data.length);crc.writeUInt32BE(crc32(Buffer.concat([typ,data])));return Buffer.concat([len,typ,data,crc]);}let scan=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++)Buffer.from(buf.buffer,buf.byteOffset+y*w*4,w*4).copy(scan,y*(w*4+1)+1);fs.writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(scan,{level:8})),chunk('IEND',Buffer.alloc(0))]));}
function shot(n,t,len,yaw,pitch,w,h,zoom,center){let raw=new Uint8ClampedArray(w*h*4);paint(raw,w,h,[[modelAt(n,t,len),1,0,0,0]],yaw,pitch,zoom,center);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=(y*w+x)*4;if(!raw[i+3]){let r=Math.max(0,1-Math.hypot((x-w/2)/(w*.65),(y-h*.42)/(h*.7)));raw[i]=12+Math.round(r*20);raw[i+1]=18+Math.round(r*28);raw[i+2]=32+Math.round(r*44);raw[i+3]=255;}}return raw;}
function renders(){const w=500,h=590;let shots=[['Idle',.6,3,.24,.06],['Idle',.6,3,Math.PI+.35,.11],['Run',.4,1.2,.55,.18],['Power',.80,1.65,.26,.06],['Impact',.2,.8,.44,.07],['Victory',1.2,2.5,-.24,.08]];let all=new Uint8ClampedArray(w*3*h*2*4);for(let i=0;i<shots.length;i++){let [n,t,l,y,p]=shots[i],b=shot(n,t,l,y,p,w,h,112,[0,2.32,0]);for(let row=0;row<h;row++)all.set(b.subarray(row*w*4,(row+1)*w*4),((Math.floor(i/3)*h+row)*w*3+(i%3)*w)*4);if(i===0)png(path.join(dir,'Sentinela-CK-frente.png'),w,h,b);}png(path.join(dir,'Sentinela-CK-pranchas.png'),w*3,h*2,all);}
makeGLB();renders();
