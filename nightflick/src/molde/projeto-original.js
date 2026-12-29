const PI=Math.PI,T=2*PI,C=Math.cos,S=Math.sin,abs=Math.abs,cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t;
const plus=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,w)=>a.map(x=>x*w),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>mul(a,1/(Math.sqrt(dot(a,a))||1)),cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u],lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
function rot([x,y,z],a=0,b=0,g=0){let u=x*C(g)-y*S(g),v=x*S(g)+y*C(g),w=z*C(a)+v*S(a);return [u*C(b)+w*S(b),v*C(a)-z*S(a),w*C(b)-u*S(b)]}
const pw=(x,k)=>Math.sign(x)*Math.pow(abs(x),k),color=h=>h.match(/../g).map(v=>parseInt(v,16));
let pieces=[],tr=p=>p,group='Corpo',theme=0;
function local(t,f){let old=tr;tr=p=>old(t(p));f();tr=old}
function place(p,r,f){local(v=>plus(p,rot(v,...r)),f)}
function mesh(m,pts,idx,flip=false,flat=false){
let pos=pts.map(tr),norm=pos.map(()=>[0,0,0]);if(flip)for(let k=0;k<idx.length;k+=3)[idx[k],idx[k+1]]=[idx[k+1],idx[k]];
for(let k=0;k<idx.length;k+=3){let a=idx[k],b=idx[k+1],c=idx[k+2],n=cross(sub(pos[b],pos[a]),sub(pos[c],pos[a]));for(let x of [a,b,c])norm[x]=plus(norm[x],n)}
pieces.push({group,m,pos,norm:norm.map(unit),idx})}
function grid(m,n,r,fn,loop=true,flip=false){let p=[],f=[];for(let j=0;j<=r;j++)for(let i=0;i<(loop?n:n+1);i++){p.push(fn(i/n,j/r,i,j));if(j<r&&i<n){let a=p.length-1,b=loop&&i===n-1?a+1-n:a+1,k=loop?n:n+1;f.push(a,b,a+k,b,b+k,a+k)}}mesh(m,p,f,flip)}
function lat(m,rows,n=28,k=1){grid(m,n,rows.length-1,(u,v,i,j)=>{let [y,x,z=x,cx=0,cz=0]=rows[j];return [cx+x*pw(S(u*T),k),y,cz+z*pw(C(u*T),k)]})}
function oval(m,p,d,r=[],k=1,n=16){if(!unpolished&&n<26&&Math.max(...d)>.374)n=Math.max(n,Math.max(...d)>.872?32:22);place(p,r,()=>grid(m,n,Math.max(6,n>>1),(u,v)=>{let t=PI*(v-.5),a=pw(C(t),k);return [d[0]*a*pw(S(u*T),k),d[1]*pw(S(t),k),d[2]*a*pw(C(u*T),k)]}))}
function drum(m,p,r,h,rb=r,z=1,n=24,k=1,turn=[]){if(!unpolished&&Math.max(r,rb)>.346&&n>10)n=Math.max(n,30);place(p,turn,()=>{let a=h/2,e=Math.min(a*.26,r*.08);if(!unpolished&&n>=11&&Math.min(rb,r)>.21&&a>.062){e=Math.min(a*.54,r*.136,rb*.136);let rows=[[-a,0,0]];for(let s of [-1,1]){let w=s<0?rb:r;for(let j=0;j<=3;j++){let t=(s<0?3-j:j)*PI/6,R=w-e+e*C(t);rows.push([s*(a-e+e*S(t)),R,R*z])}}rows.push([a,0,0]);lat(m,rows,Math.max(n,22),k);return}lat(m,[[-a,0,0],[-a,rb-e,(rb-e)*z],[-a+e,rb,rb*z],[a-e,r,r*z],[a,r-e,(r-e)*z],[a,0,0]],n,k)})}
function block(m,p,w,h,d,r=[],k=.14){if(!unpolished&&Math.min(w,h,d)>.103){let radius=Math.min(.084,Math.min(w,h,d)*.235);place(p,r,()=>{let rows=[];for(let s of [-1,1])for(let n=0;n<=4;n++){let a=(s<0?4-n:n)*PI/8;rows.push([s*(h*.5-radius+radius*S(a)),w*.5-radius+radius*C(a),d*.5-radius+radius*C(a)])}rows.unshift([-h*.5,0,0]);rows.push([h*.5,0,0]);lat(m,rows,24,Math.max(.229,k))});return}drum(m,p,w/2,h,w/2,d/w,(!legacy&&theme===6)?28:12,k,r)}
function beam(m,a,b,r,s=r,n=12){if(!unpolished&&Math.max(r,s)>.127&&Math.min(r,s)<.021&&![7,48,49,53].includes(theme)){if(r<s)return beam(m,b,a,s,r,n);let tangent=sub(b,a);let arc=unit(cross(tangent,[1,0,0]));carve(m,[[...a,r],[...plus(lerp(a,b,.26),mul(arc,.19*r)),r*.876],[...plus(lerp(a,b,.633),mul(arc,.208*r)),r*.52],[...b,.003]],[0,0,1],14);return}let v=sub(b,a),h=Math.hypot(...v);place(lerp(a,b,.5),[Math.acos(v[1]/h),Math.atan2(v[0],v[2]),0],()=>drum(m,[0,0,0],s,h,r,1,n))}
function tube(m,path,r,n=7){let basis=[1,0,0],rows=path.map((v,i)=>{let dir=unit(sub(path[Math.min(path.length-1,i+1)],path[Math.max(0,i-1)]));if(abs(dot(dir,basis))>.99)basis=[0,0,1];let b=unit(cross(basis,dir));basis=unit(cross(dir,b));return [basis,b]});grid(m,n,path.length-1,(u,t,i,j)=>plus(path[j],mul(plus(mul(rows[j][0],S(T*u)),mul(rows[j][1],C(T*u))),typeof r==='number'?r:r[j])))}
const series=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i));
function ring(m,p,x,z,r,turn=[],n=32){place(p,turn,()=>tube(m,series(n,t=>[x*S(t*T),0,z*C(t*T)]),r,7))}
function panel(m,verts,bulge=.01){let mid=mul(verts.reduce(plus,[0,0,0]),1/verts.length);mid[2]+=bulge;let f=[];for(let i=0;i<verts.length;i++)f.push(i,(i+1)%verts.length,verts.length);mesh(m,verts.concat([mid]),f,cross(sub(verts[1],verts[0]),sub(mid,verts[0]))[2]<0)}
function gem(m,p,r,z=.6){place(p,[],()=>lat(m,[[-r,0,0],[0,r*.8,r*z],[r,0,0]],5))}
const palettes=[['19b48b','0a594b','66ffcc','f3ba52','ff692c','ffe391','202637','392b40'],['dd2644','761631','ff826a','ffcd76','f92025','ffdf72','271d30','541833'],['9868ed','4f2a82','86ecff','c7dbff','725aff','76fffa','21203d','342558']];
let aqua,deep,light,gold,fire,sun,coat,liner;
const dark='101424',black='090b16',boot='262337',steel='505269',ivory='f9edd1',bronze='9e5426';
function palette(k){theme=k;[aqua,deep,light,gold,fire,sun,coat,liner]=palettes[k]}
function pack(){let pos=[],norm=[],mat=[],idx=[];for(let a of pieces){let base=pos.length/3;for(let i=0;i<a.pos.length;i++){pos.push(...a.pos[i]);norm.push(...a.norm[i]);mat.push(a.m)}for(let i of a.idx)idx.push(base+i)}let mesh={pos:new Float32Array(pos),norm:new Float32Array(norm),mat,idx:new Uint32Array(idx)};pieces=[];return mesh}
function paint(buffer,w,h,scene,yaw,pitch,zoom,center,dx=0,dy=0){
let depth=new Float32Array(w*h);depth.fill(-10000);buffer.fill(0);
let cx=w*(.5+dx),cy=h*(.5+dy),sy=S(yaw),ay=C(yaw),sp=S(pitch),ap=C(pitch),k=zoom;
const colors={};
for(let [model,scale,tx,ty,tz,spin=0] of scene){
let {pos:P,norm:N,mat:M,idx:I}=model,L=P.length/3,vec=new Float32Array(L*6),ca=C(spin-yaw),sa=S(spin-yaw);
let xo=tx-center[0],yo=ty-center[1],zo=tz-center[2],offx=xo*ay-zo*sy,offz=zo*ay+xo*sy;
for(let a=0;a<L;a++){
let i=a*3,j=a*6,x=P[i],y=P[i+1]*scale+yo,z=P[i+2],v=(z*ca-x*sa)*scale+offz;
vec[j]=cx+k*((x*ca+z*sa)*scale+offx);vec[j+1]=cy-k*(y*ap-v*sp);vec[j+2]=v*ap+y*sp;
let u=N[i]*ca+N[i+2]*sa,b=N[i+2]*ca-N[i]*sa,q=N[i+1],nz=b*ap+q*sp;
let m=M[a],rgb=colors[m]||(colors[m]=color(m)),metal=m===gold||m===steel||m===bronze,emit=m===light||m===sun||m==='fff6c9'||m===fire||m==='fffafa';
let diff=cl(.23-.46*u+.69*q+.38*b),rim=Math.pow(1-cl(Math.abs(nz)),3),gloss=Math.pow(cl(-.34*u+.48*q+.808*b),metal?24:38);
let value=emit?1.03:(.39+.70*diff+.14*cl(-u*b)+.055*(diff>.58));
let g=gloss*(metal?145:36),r=rim*(metal?1.25:1),warm=cl(u*.85-b*.65+.21*q)**3,ice=cl(-u*.82-b*.6+q*.35)**3;
vec[j+3]=rgb[0]*value+g+r*36+warm*109+ice*7;
vec[j+4]=rgb[1]*value+g+r*47+warm*52+ice*112;
vec[j+5]=rgb[2]*value+g+r*63+warm*26+ice*125;
}
for(let f=0;f<I.length;f+=3){
let a=I[f]*6,b=I[f+1]*6,c=I[f+2]*6,X=vec[a],Y=vec[a+1],B=vec[b],D=vec[b+1],E=vec[c],F=vec[c+1];
let l=Math.max(0,Math.ceil(Math.min(X,B,E))),r=Math.min(w-1,Math.floor(Math.max(X,B,E))),t=Math.max(0,Math.ceil(Math.min(Y,D,F))),d=Math.min(h-1,Math.floor(Math.max(Y,D,F)));
if(l>r||d<t)continue;
let ax=B-X,ay=D-Y,bx=E-X,by=F-Y,det=ax*by-ay*bx;if(abs(det)<.00001)continue;
ax/=det;ay/=det;bx/=det;by/=det;
for(let py=t;py<=d;py++){
let v=(l-X)*by-(py-Y)*bx,u=(py-Y)*ax-(l-X)*ay,ii=py*w+l;
for(let px=l;px<=r;px++,ii++,v+=by,u-=ay){let s=1-v-u;if(s<-.00001||u<-.00001||v<-.00001)continue;
let z=s*vec[a+2]+v*vec[b+2]+u*vec[c+2];if(z<depth[ii])continue;depth[ii]=z;let o=4*ii;
buffer[o]=s*vec[a+3]+v*vec[b+3]+u*vec[c+3];buffer[o+1]=s*vec[a+4]+v*vec[b+4]+u*vec[c+4];buffer[o+2]=s*vec[a+5]+v*vec[b+5]+u*vec[c+5];buffer[o+3]=255;
}}}}}

function character(k=0,game=false){if(!legacy&&flying.includes(k)&&typeof airform==='function')return airform(k,game);if(extra(k))return morph(k,game);if(isFive(k))return bespoke(k,game);
palette(k);pieces=[];group='chest';
if(!unpolished){loft(coat,[[1.677,.043,.063],[1.686,.83,.52],[1.746,.943,.553],[1.951,.864,.557],[2.158,.772,.522],[2.283,.841,.574],[2.381,.862,.553],[2.472,.933,.58],[2.683,1.065,.618],[2.988,1.334,.709],[3.352,1.499,.68],[3.552,1.372,.571],[3.682,.722,.452],[3.723,.01,.01]],36,.9)}else lat(coat,[[1.67,0],[1.68,.94,.55],[1.89,.88,.56],[2.16,.76,.5],[2.5,.94,.59],[2.98,1.34,.71],[3.35,1.5,.68],[3.56,1.38,.57],[3.7,.66,.46],[3.72,0]],32,.91);
for(let s of [-1,1]){
group='tail'+s;let tail=(u,t)=>[s*(.09+u*.8+t*(.56+u*.22)),2.26-(1.87-u*.66)*t,-.48+u*u*.44-t*(.65-.24*u)+.09*S(u*9)*t];
grid(coat,12,8,tail,false,s===1);grid(deep,12,8,(u,t)=>plus(tail(u,t),[0,0,.026]),false,s===1);
for(let u of [0,1])tube(gold,series(8,t=>tail(u,t)),.023);
tube(gold,series(12,u=>tail(u,1)),.024);
}
for(let s of [-1,1]){
group='chest';tube(bronze,[[s*1.07,3.442,-.534],[s*.763,3.26,-.656],[s*.445,2.99,-.708],[0,2.436,-.612]],.022);
tube(gold,[[s*.46,3.215,-.719],[s*.33,2.933,-.758],[0,2.681,-.715]],.025);
tube(aqua,[[s*.335,3.127,-.75],[s*.19,3.003,-.772],[s*.041,3.015,-.78]],[.004,.053,.009]);
tube(gold,[[s*.198,2.931,-.766],[0,2.842,-.761]],.015);
tube(gold,[[0,3.228,-.766],[s*.536,3.239,-.727]],.024);
tube(gold,[[s*.278,3.224,-.732],[s*.332,3.507,-.682],[0,3.515,-.69]],.025);
tube(deep,[[s*.272,3.32,-.727],[0,3.314,-.745]],.031)}
gem(gold,[0,3.322,-.766],.081);
group='Botas e calça';
for(let s of [-1,1]){
place([s*.69,0,s*.115],[0,.23*s],()=>{
group='thigh'+s;oval(coat,[-s*.15,1.44,0],[.46,.65,.49],[0,0,-.2*s],.83);
group='shin'+s;oval(dark,[0,.98,.015],[.387,.59,.425],[0,0,-.08*s],.75);
group='foot'+s;oval(boot,[0,.53,0],[.39,.5,.42],[],.7);
drum(dark,[0,.13,.17],.464,.21,.49,1.56,24,.58);
drum(bronze,[0,.229,.17],.474,.045,.475,1.56,24,.58);
oval(boot,[0,.36,.25],[.459,.24,.665],[],.65,24);
oval(coat,[0,.37,.585],[.445,.207,.374],[],.74);
for(let y of [.66,.82]){drum(dark,[0,y,0],.411,.117,.419,1.09,20,.82);block(gold,[s*.11,y,.45],.2,.113,.05);block(black,[s*.11,y,.48],.128,.055,.02)}
tube(gold,series(12,t=>[.468*S(PI*(t-.5)),.38+.206*C(PI*(t-.5)),.61]),.021);
group='thigh'+s;tube(deep,[[s*.39,.87,.08],[s*.38,1.21,.16],[s*.33,1.59,.15],[s*.22,1.8,.12]],.041);
})}
group='chest';
if(!tailoring[k]){lat(deep,[[2.04,.71,.34,0,.21],[2.25,.78,.36,0,.21],[2.6,.89,.455,0,.21],[3.1,1.14,.535,0,.21],[3.46,1.11,.50,0,.21],[3.62,.6,.34,0,.21]],32);
for(let s of [-1,1]){
oval(coat,[s*.71,3.14,.235],[.787,.54,.53],[0,0,.17*s],.87,24);
let lap=[[.04,2.17,.61],[.67,2.82,.81],[1.29,3.24,.62],[1,3.34,.798],[1.24,3.74,.48],[.62,3.54,.75]].map(([x,y,z])=>[s*x,y,z]);
panel(black,lap,.11);let inner=lap.map(([x,y,z])=>[x*.91,y+.026,z+.06]);panel(deep,inner,.156);
tube(gold,inner.slice(0,5),.026);tube(aqua,[inner[5],[s*.39,3.05,.86],[s*.07,2.29,.682]],.034);
let collar=[[s*.35,3.49,.33],[s*.85,3.88,.01],[s*1.31,4.115,-.29],[s*1.02,3.42,-.19],[s*.61,3.26,.1]];
panel(liner,collar,.07);tube(gold,collar.slice(0,3),.036);
}
panel(ivory,[[-.51,3.61,.75],[.51,3.61,.75],[0,2.77,.78]]);
for(let s of [-1,1]){oval(aqua,[s*.285,3.43,.84],[.275,.19,.129],[0,0,.22*s],.69);tube(deep,[[s*.1,3.44,.965],[s*.39,3.49,.969]],.014)}
gem(gold,[0,3.42,1],.223);gem(light,[0,3.42,1.074],.136);
for(let y of [2.41,2.625,2.85])oval(gold,[0,y,.706+(y-2.4)*.23],[.071,.073,.041]);
}else cuirass(k);group='hips';drum(black,[0,2.045,0],.87,.26,.92,.74,32,.81);
for(let y of [1.94,2.155])ring(bronze,[0,y,0],.897,.656,.027);
block(gold,[0,2.03,.671],.49,.29,.097);block(black,[0,2.03,.73],.39,.211,.055);gem(aqua,[0,2.03,.77],.126);
group='chain';if(!tailoring[k]||tailoring[k]===5)for(let j=0;j<2;j++)for(let i=0;i<16;i++){let t=i/15;ring(gold,[.17+.89*t,2.41+.23*t-(.32+.175*j)*S(PI*t),.758-.165*t*t],.053,.04,.0135,[PI/2-i%2*.82,0,Math.atan(.22-(.94+.53*j)*C(PI*t))],9)}
gem(gold,[1.03,2.64,.636],.14);gem(aqua,[1.03,2.64,.717],.092);
group='Mangas';
for(let s of [-1,1]){
group='arm'+s;let shoulder=[s*1.42,3.29,-.008],elbow=[s*1.95,2.59,.006],wrist=s<0?[-1.94,2.07,.78]:[1.99,2.18,.79];
if(!unpolished){let armline=t=>lerp(shoulder,elbow,t);let curl=carve(coat,[[...armline(-.27),.263],[...armline(-.1),.535],[...armline(.079),.616],[...armline(.26),.578],[...armline(.422),.521],[...armline(.577),.536],[...armline(.789),.439],[...armline(.85),.458],[...armline(.99),.405],[...armline(1.16),.091]],[0,0,1],24,.889);for(let u of [.183,.323,.756])piping(deep,curl,u,.193,.773,.017);trimBand(deep,curl,.721,.024,26);trimBand(gauntlet(k)?aqua:bronze,curl,.776,.018,26)}else oval(coat,lerp(shoulder,elbow,.53),[.518,.715,.536],[0,-s*.12,s*.55],.89,22);
oval(coat,shoulder,[.668,.571,.629],[0,0,-.25*s],.89,22);
place([s*1.483,3.525,0],[0,0,-s*.32],()=>{
oval(deep,[0,.103,0],[.679,.288,.653],[],.83,24);
ring(gold,[0,.045,0],.68,.658,.041);
ring(aqua,[0,.188,0],.647,.624,.019);
for(let i=-2;i<=2;i++){let t=i*.45;oval(gold,[.671*S(t),.118,.653*C(t)],[.04,.04,.04],[],1,8)}
});
if(unpolished)oval(black,elbow,[.471,.479,.454]);else{oval(deep,elbow,[.421,.414,.411]);place(elbow,[0,s*1.57,0],()=>{oval(boot,[0,0,.321],[.299,.315,.112]);ring(gauntlet(k)?aqua:bronze,[0,0,.394],.213,.217,.023,[PI/2]);inlay(gold,[0,0,.443],.117,aqua)})}
group='sleeve'+s;beam(coat,elbow,wrist,.459,.49);
for(let [t,r,m] of [[.53,.501,gold],[.62,.508,deep],[.72,.514,deep],[.82,.519,gold],[.95,.459,ivory]])beam(m,lerp(elbow,wrist,t-.07),lerp(elbow,wrist,t+.066),r,r,20);
group='hand'+s;
let fist=s<0?[-1.84,1.89,1.052]:[1.96,2.225,1.03];
place(fist,[-.13,-.11*s,-.15*s],()=>{
if(s<0){glove();return}oval(boot,[0,0,0],[.48,.431,.397],[],.65);
for(let i=0;i<4;i++){let x=s*(i-1.5)*.222;oval(coat,[x,-.044,.217],[.121,.262-(i===3?.046:0),.229],[],.56,12);oval(steel,[x,.085,.376],[.092,.11,.082],[],.6,10)}
oval(boot,[-s*.352,.08,.23],[.19,.262,.205],[0,0,-s*.57],.72);
gem(gold,[-s*.11,.08,.466],.091);gem(aqua,[-s*.11,.08,.495],.058);
});
group="Mangas"}
group='cane';
let x=1.98,z=1.11;beam(black,[x,.035,z],[x,2.76,z],.043,.09,16);for(let [y,r,h] of [[.13,.069,.22],[1.692,.11,.16],[2.56,.115,.18],[2.72,.195,.092]])drum(gold,[x,y,z],r,h,.71*r);
gem(aqua,[x,2.907,z],.326);for(let i=0;i<4;i++)place([x,2.907,z],[0,i*PI/2],()=>tube(gold,[[0,-.22,.1],[0,0,.266],[0,.15,.148]],[.048,.032,.008]));
group='head';
place([0,4.434,.233],[game?-.096:-.054,-.067,-.057],()=>{
oval(black,[0,-.034,-.016],[1.044,.951,.927],[],.865,38);
oval(coat,[0,.14,-.141],[1.105,.936,.939],[],.87,36);
for(let s of [-1,1]){
for(let [x,r,m] of [[1,.364,black],[1.091,.313,gold],[1.152,.268,boot],[1.198,.17,deep],[1.244,.092,light]])beam(m,[s*(x-.08),-.055,0],[s*x,-.055,0],r,r,22);
if(k===0){beam(steel,[s*1.06,.017,-.14],[s*1.303,.509,-.455],.121,.181);
beam(gold,[s*1.276,.46,-.42],[s*1.308,.519,-.465],.185,.195);
beam(black,[s*1.31,.523,-.466],[s*1.317,.532,-.473],.142);}else{for(let j=0;j<3;j++)tube(k===2?light:gold,[[s*1.095,.02,-.14],[s*(1.34-j*.044),.08+.13*j,-.27],[s*(1.46-j*.065),.21+.16*j,-.38]],[.084,.061,.003])}
}
if(!legacy&&k)faceArt(k);else{const visor=(u,v,d=.008)=>{let a=1.31*u,b=v*(.95-.29*Math.pow(abs(u),2));return [(1.106+d)*S(a)*C(.72*b),.818*b-.039,(1.056+d)*C(a)*C(.93*b)+.023]};
grid('09091a',40,16,(u,t)=>visor(2*u-1,1.54*t-.82),false);
for(let v of [-.82,.72])tube(gold,series(40,t=>visor(t*2-1,v,.025)),.026); visorTrim(visor,k);
for(let s of [-1,1]){
group='eye'+s;let eye=(u,t,d)=>{let h=Math.pow(Math.max(0,S(PI*u)),.82),v=-.015+.405*Math.pow(u,1.45);return visor(s*(.105+u*.527),v-(1-t)*.238*h+d*.1,.047+d*.21)};
grid(fire,18,5,(u,t)=>eye(u,t,0),false,s<0);
grid('fff6c9',18,5,(u,t)=>eye(.053+.872*u,.16+.741*t,.047),false,s<0);
group='brow'+s;tube(black,series(14,t=>visor(s*(.045+.745*t),.039+.436*t**1.37,.046)),[.02,.04,.061,.076,.084,.09,.09,.09,.086,.078,.066,.055,.04,.024,.004]);
}
group='mouth';let grin=(u,t,d)=>visor(.667*u,-.672+.57*u*u+t*.32*(1-u*u),d+.019);
grid(fire,36,6,(u,t)=>grin(u*2-1,t,.026),false);
for(let i=0;i<13;i++){let x=-1+2*i/13,w=2/13;
grid('fff6c9',4,3,(u,t)=>grin(x+w*(.5+(u-.5)*(.03+.925*t)),.089+.849*t,.04),false);
grid(sun,4,3,(u,t)=>grin(x+w*(.07+(u-.5)*.865*(1-t)),.021+t*.542,.039),false)}
}
group='hat';
place([.026,.763,-.1],[-.11,0,.147],()=>{
if(k<3)hatDecor(k);else crest(k);group="hat";if(k<3||[3,8,12,27,28,38,45,50,55,56,61,72].includes(k)){oval(black,[0,0,0],[1.393,.112,1.173],[],.95,40);ring(gold,[0,0,0],1.376,1.132,.025,[],48)}else{oval(deep,[0,.035,0],[1.042,.114,.944],[],.81,26);ring(gold,[0,.049,0],1.037,.936,.024)}
if(!k)lat(coat,[[.024,.771,.7],[.19,.783,.716],[.53,.767,.711],[.863,.859,.781],[.948,.92,.823],[1,.912,.813],[1,.001,.001]],36);
drum(deep,[0,.24,0],.791,.27,.811,.922,36);
for(let y of (k?[.125,.368]:[.125,.368,.974]))ring(y===.368?aqua:gold,[0,y,0],y>.9?.916:.806,y>.9?.823:.737,.023,[],40);
if(!k)ring(deep,[0,1.014,0],.718,.634,.013);
if(!k)for(let s of [-1,1])tube(gold,[[s*.238,1.036,0],[0,1.036,.336],[-s*.238,1.036,0],[0,1.036,-.336]],.021);
gem(gold,[0,.283,.782],.268);gem(light,[0,.281,.888],.173);
if(k===0)for(let i=0;i<3;i++){group="plume"+i;let sx=-.658-.082*i,h=1.14-.13*i;
let curve=t=>[sx-t*(.69+.16*i)+.09*S(t*7+i),.251+h*Math.pow(t,.66)-.26*i*t*t,.43-.44*t+.086*i];
tube(i===1?fire:aqua,series(16,curve),series(16,t=>.142*Math.pow(Math.max(0,S(PI*t)),.63)+.004),9);
tube(i===1?sun:light,series(14,t=>plus(curve(t),[0,0,.126*S(PI*t)])),series(14,t=>.037*S(PI*t)+.002),6)}
})});
embellish(k);return puppetPack(k,game)}
function podium(){group='Palco';for(let [y,r,h,m] of [[-.313,2.93,.23,black],[-.209,2.91,.041,gold],[-.118,2.784,.159,coat],[-.034,2.741,.054,deep],[-.008,2.618,.021,'202336']])drum(m,[0,y,0],r,h,r,1,68);
for(let r of [2.268,2.526])ring(gold,[0,.005,0],r,r,.012,[],64);
for(let i=0;i<24;i++)place([0,0,0],[0,T*i/24],()=>block(i%3===0?light:gold,[0,.012,2.393],.073,.012,.109,[0,PI/4,0]));
for(let s of [-1,1])oval('10121f',[s*.574,.014,0],[1.15,.009,.811],[],1,28);
return pack()}

const levels=[
["01 · Portão do Cine Íris",[".....S",".##...",".S.R.S","...#..",".#....","@....S"]],
["02 · Plataforma fantasma",["..S..#",".#.#.S","..R..R","S.#..#","..#S..","@...#."]],
["03 · Estufa à meia-noite",[".#..S.","..S.#.","#..R.S",".#..#.","S..R.#","@.#..S"]]];
const dirs=[[-1,0,"←","esquerda"],[0,-1,"↑","cima"],[0,1,"↓","baixo"],[1,0,"→","direita"]];
function fresh(l){let z=levels[l][1].join("");return {p:z.indexOf("@"),m:z.replace("@","."),steps:0}}
function step(p,d){let x=p%6+dirs[d][0],y=Math.floor(p/6)+dirs[d][1];return x<0||x>5||y<0||y>5?-1:y*6+x}
function move(state,d){
let {p,m,steps}=state,grid=m.split(""),path=[],flash=[],queue=[];
function ignite(i){if(grid[i]==="R")queue.push(i);if(grid[i]==="R"||grid[i]==="S")grid[i]="."}
for(;;){let n=step(p,d);if(n<0||grid[n]==="#")break;path.push(p);p=n;let stop=grid[p]==="S";ignite(p);if(stop)break}
if(!path.length)return null;
for(let i=0;i<queue.length;i++)for(let j=0;j<4;j++){let n=queue[i];while((n=step(n,j))>=0&&grid[n]!=="#"){flash.push(n);ignite(n)}}
return {p,m:grid.join(""),steps:steps+1,path,flash,chain:queue.length}}
function solve(st){
let seen=new Set(),q=[[st,[]]];
for(let i=0;i<q.length;i++){
let [s,h]=q[i],key=s.p+"-"+s.m;if(seen.has(key))continue;seen.add(key);
if(!s.m.includes("S"))return h;
for(let d=0;d<4;d++){let n=move(s,d);if(n)q.push([n,h.concat(d)])}}
return null}

function world(state){
group='Cine Íris';let red='9c2443',wine='561d37',plum='342138',wood='683b37',cream='ffe4ac',lilac='bc71f6';
block(black,[0,-.306,0],6.73,.397,6.73);
block(bronze,[0,-.211,0],6.75,.064,6.75);
block(wood,[0,-.096,0],6.724,.158,6.724);
for(let i=0;i<36;i++){
let x=i%6-2.5,z=Math.floor(i/6)-2.5,ch=state.m[i],lit=state.path?.includes(i);
block(lit?deep:((x+z)%2?'3c3953':'504965'),[x,-.036,z],.988,.117,.988);
if(ch==='#'){
block(black,[x,.21,z],.83,.318,.749);
block(red,[x,.376,z],.83,.186,.694,[],.28);
block(red,[x,.517,z-.31],.89,.926,.227,[-.08,0,0],.32);
block(wine,[x,.6,z-.177],.68,.52,.098,[],.32);
for(let s of [-1,1]){block(wood,[x+s*.407,.354,z+.056],.164,.496,.778);block(gold,[x+s*.407,.584,z+.056],.183,.059,.789)}
gem(gold,[x,.687,z-.109],.109);
}else if(ch==='R'){
drum(dark,[x,.081,z],.43,.115,.466,1,8);
drum(sun,[x,.155,z],.365,.069,.39,1,8);
gem(gold,[x,.46,z],.342);gem('fff6c9',[x,.46,z+.06],.278);
ring(gold,[x,.45,z],.331,.331,.029,[PI/2,.49,0],16)
}else if(ch==='S'){
oval('231c34',[x,.041,z],[.37,.016,.293],[],1,12);
place([x,.542,z],[-.32,.477,0],()=>{
lat(lilac,[[-.31,.33,.262],[-.21,.287,.265],[.025,.36,.319],[.211,.32,.271],[.325,.182,.165],[.37,0,0]],16);
for(let s of [-1,1]){oval('371439',[s*.139,.03,.289],[.096,.114,.049],[0,0,.46*s],.81,10);oval('fffafa',[s*.14,.046,.329],[.038,.06,.024],[],1,8);oval(lilac,[s*.324,-.1,0],[.071,.136,.088],[0,0,s*.7],1,9)}
oval('502653',[0,-.112,.29],[.067,.042,.033],[],1,8);
for(let j=-1;j<2;j++)oval(lilac,[j*.224,-.272,.088],[.116,.136,.137],[],1,8)
})}}
for(let i=0;i<4;i++)place([0,0,0],[0,PI/2*i],()=>{
block(wood,[0,.068,-3.15],6.6,.168,.253);
block(gold,[0,.164,-3.15],6.65,.033,.234);
for(let x=-3;x<=3;x++)block(gold,[x,.183,-3.14],.115,.031,.115,[0,PI/4,0]);
if(i>1)return;
block(plum,[0,.766,-3.236],6.732,1.672,.2);
for(let x=-3;x<=3;x++) {
block(wood,[x,.836,-3.11],.138,1.638,.195);
block(gold,[x,1.59,-3.105],.208,.113,.238);
if(x%2===0){block(bronze,[x,1.03,-2.97],.254,.639,.225);block(sun,[x,1.083,-2.93],.191,.444,.236)}
}
block(wood,[0,1.661,-3.201],6.757,.206,.347);
block(gold,[0,1.566,-3.006],6.716,.039,.055);
for(let x=-2.5;x<3;x++){
if(i===0||Math.abs(x)>1){
for(let f=-2;f<=2;f++)oval(f%2?wine:red,[x+f*.163,.887,-3.036],[.133,.69,.106],[],.53,10);
tube(gold,series(7,t=>[x-.411+.822*t,1.403-.144*S(t*PI),-2.913]),.029)
}else{
block(bronze,[x,.923,-3.067],.825,1.084,.118);block('f79550',[x,.923,-2.996],.714,.983,.042);
for(let j=-1;j<=1;j++)block(wood,[x+j*.21,.923,-2.969],.035,1,.051);block(wood,[x,.924,-2.953],.77,.052,.05)
}}
})
return pack()}


function glove(){
oval(boot,[0,.04,0],[.432,.344,.198],[],.66,16);
oval(coat,[0,.062,-.119],[.423,.313,.123],[],.67,14);
for(let i=0;i<4;i++){
let x=(i-1.5)*.207,l=[.357,.403,.372,.29][i];
group='finger'+i;
let a=[x,-.154,.023],b=[x*1.29,-.18-l,.119],c=[x*1.45,-.271-l,.327];
beam(boot,a,b,.113,.098,10);oval(boot,b,[.102,.109,.108],[],1,10);beam(boot,b,c,.1,.08,10);oval(boot,c,[.08,.089,.085],[],1,10);
if(i===1||i===3)beam(gold,lerp(a,b,.34),lerp(a,b,.51),.119,.116,10)
}
group='hand-1';
oval(boot,[.387,.061,.137],[.132,.21,.181],[0,.32,.57],.9,14);oval(boot,[.501,-.035,.289],[.127,.157,.129],[-.61,0,.47],.86,12);
gem(gold,[0,.041,-.259],.174);gem(aqua,[0,.04,-.306],.11)}
function star(p,r,m=gold,turn=[],points=4){place(p,turn,()=>{let e=[];for(let i=0;i<points*2;i++){let s=i%2?r*.33:r;e.push([s*S(PI*i/points),s*C(PI*i/points),0])}panel(m,e,.078*r)})}
function rose(p,r){
local(q=>plus(p,mul(q,r)),()=>{
for(let j=0;j<3;j++){let n=4+2*j;
for(let i=0;i<n;i++)place([0,0,0],[0,0,T*i/n+1.08*j],()=>{
let fn=(u,v)=>{let a=(u-.5)*(T/n)*1.41+v*.38,l=(.13+j*.175)+v*(.39+.04*j)-.113*(2*u-1)**2;return [l*S(a),l*C(a),.293-.14*j+v*.315-.22*v*v*v+.079*S(u*PI)]};
grid(['ff8280','fa2648','b00e38'][j],7,5,fn,false);tube(j===2?'ff5269':'ffa47a',series(7,u=>fn(u,1)),.021,5)})}
gem(sun,[0,0,.521],.157)})}
function visorTrim(v,k){
for(let s of [-1,1]){
tube(steel,series(15,t=>v(s*(.15+.78*t),.64-.13*t,.02)),series(15,t=>.022*S(PI*t)),6);
tube(gold,[v(s*.924,.43,.032),v(s*.945,.05,.041),v(s*.814,-.313,.036),v(s*.89,-.293,.041)],.015);
for(let i=0;i<3;i++)oval(gold,v(s*(.81+i*.067),-.537+.083*i,.039),[.022,.022,.022],[],1,7);
if(k===1)for(let i=0;i<3;i++){let q=v(s*(.47+i*.132),.51+.035*i,.057);star(q,.078+i*.019,gold,[0,.66*s,.15*s])}
if(k===2)for(let i=0;i<10;i++)star(v(s*(.07+.8*((i*.618)%1)),.4+.224*S(i*5.8)+i*.008,.048),.014+.03*(i%3),i%2?light:gold,[0,.57*s,0])
}}
function hatDecor(k){
if(!k){
for(let j=0;j<9;j++){let a=(j-4)*.294;place([0,0,0],[0,a,0],()=>{if(j!==4)gem(j%2?gold:light,[0,.238,.756],.052)})}
for(let s of [-1,1])tube(gold,series(14,t=>[s*(.19+.523*t),.344+.148*S(PI*t),.732*C(1.12*t)]),.011);
}else if(k===1){
lat('66152d',[[.104,.75,.67],[.496,.778,.68],[.87,.98,.803],[.94,1.014,.844],[1,.001,.001]],32);
for(let i=0;i<12;i++)place([0,0,0],[0,i*PI/6],()=>{tube(gold,[[0,.375,.773],[0,.663,.866],[0,.938,1]],.015);gem('ff9492',[0,.881,.969],.054)});
ring(gold,[0,.923,0],1.015,.849,.041);
for(let i=0;i<4;i++){group='plume'+i;let leaf=(u,t)=>{let f=(u-.5)*.427*Math.pow(Math.max(0,S(PI*t)),.68);return [-.626-(.351+i*.264)*t+f+.131*S(5*t),.32+(1.166-.107*i)*t+.253*S(t*PI)+i*.035+f*i*.21,.561-.313*t+.06*i+.044*S(u*PI)]};
grid(i%2?'fa3649':ivory,5,15,leaf,false);tube(bronze,series(15,t=>leaf(.5,t)),.017)}
group='hat';rose([-.538,.358,.673],.293);
}else{
lat('392368',[[.159,.73,.716],[.539,.732,.671],[.839,.614,.59],[.857,0,0]],32);
for(let j=0;j<2;j++)ring(j?light:gold,[0,.68+.19*j,0],1.068,.914,.021,[.07,.14,j?.27:-.24]);
for(let i=0;i<7;i++)star([.713*S(i*.66-1.98),.55+.135*S(i*2),.725*C(i*.66-1.98)],i%2?.119:.076,sun,[0,i*.66-1.98,0]);
group='moon';oval('ac91ff',[0,1.043,0],[.308,.308,.308],[],1,18);ring(light,[0,1.043,0],.489,.49,.035,[-.32,0,.23]);star([-.55,1.161,.08],.165,ivory)
}}
function spell(k){
if(k===0){
block(gold,[0,0,0],.725,1.062,.073,[],.096);block('fff0ce',[0,0,0],.675,1.013,.086,[],.114);
for(let s of [-1,1])place([0,0,0],[0,s<0?PI:0,0],()=>{
for(let side of [-1,1]){gem(deep,[.251*side,.399*side,.044],.068);tube(aqua,[[side*.27,-side*.34,.051],[side*.27,-side*.427,.051],[side*.135,-side*.427,.051]],.011)}
gem(deep,[0,0,.046],.268);gem(light,[0,0,.131],.135);
});
}else if(k===1){rose([0,.039,0],.554);
for(let j=-1;j<=1;j+=2)panel('399e62',[[0,-.32,0],[.26*j,-.59,-.046],[.576*j,-.548,-.076],[.4*j,-.317,-.087]],.079)
}else{
oval('6733c1',[0,0,0],[.279,.279,.279],[],1,20);
for(let i=0;i<4;i++)tube(i%2?light:'f5b7ff',series(34,t=>{let a=t*6.3+i*1.57;return [(t*.621+.093)*C(a),(.168+t*.23)*S(a),.331-.248*t]}),series(34,t=>.049*(1-t)+.007),6);
star([0,0,.369],.203,'fffbef')
}}
function embellish(k){
group='chest';
for(let s of [-1,1]){
for(let i=0;i<4;i++){
let x=.327+.146*i,y=2.663+.149*i;gem(k===1?ivory:gold,[s*x,y,.947-.021*i],.041+i*.004)}
tube(gold,[[.008*s,2.17,.672],[.13*s,2.449,.779],[.216*s,2.703,.812]],.011);
group='arm'+s;
place([s*1.483,3.525,0],[0,0,-s*.32],()=>{
for(let i=0;i<4;i++){let t=(i-1.5)*.35;star([.672*S(t),.125,.665*C(t)],.061,gold,[0,t,0])}
if(k===1){
for(let i=-4;i<=4;i++){let a=i*.29;beam(gold,[.644*S(a),.032,.657*C(a)],[.687*S(a),-.269-.047*C(a*2),.699*C(a)],.022,.034,7)}
rose([0,.205,.613],.244)}
if(k===2){
for(let j=0;j<3;j++){let a=.63-j*.34;gem(j===1?light:'8965fd',[s*a,.342-.21*abs(a),0],.282+.074*j)}
ring(gold,[0,.17,0],.778,.787,.019,[0,0,.24*s])}});
group='sleeve'+s;
for(let i=0;i<3;i++)oval(gold,[s*(2.162+.133*i),2.278-.067*i,.741-.098*i],[.048,.052,.048],[],1,9);
group='chest';
if(k===1)for(let i=0;i<7;i++){let a=.34+i*.246;oval(i%2?ivory:'fae0b9',[s*.877*S(a),3.687+.146*i/7,.702*C(a)],[.147,.25,.208],[.16,s*a,-.6*s],.81,11)}
if(k===2)for(let i=0;i<4;i++)star([s*(.43+.117*i),3.079+.108*i,.911-.023*i],.076,sun)
group='tail'+s;
for(let i=0;i<4;i++){
let t=.39+.156*i,u=.57;let p=[s*(.09+u*.8+t*(.56+u*.22)),2.26-(1.87-u*.66)*t,-.48+u*u*.44-t*(.65-.24*u)+.09*S(u*9)*t-.034];star(p,.05+.016*i,k===2?light:gold,[.29,PI,.17])}
group='chest';
}
drum(black,[0,3.666,.081],.47,.109,.46,.94,27);ring(gold,[0,3.733,.081],.481,.455,.028);
for(let i=0;i<3;i++){
group='mist'+i;
let path=series(21,t=>{let r=.232+.114*C(t*6+i),a=i*2.094+t*3.61;return [r*C(a),t*.769,r*S(a)]});
tube(i===0?light:aqua,path,series(21,t=>.049*S(PI*t)+.002),7)
}
if(k>=3)outfit(k);group='power';if(k<3)spell(k);else illusion(k);
for(let i=0;i<11;i++){group='spark'+i;if(k===1)oval(i%2?'ff6772':fire,[0,0,0],[.064,.106,.022],[],.79,8);else star([0,0,0],.091,i%2?sun:light)}
for(let i=0;i<8;i++){group='ember'+i;gem(i%2?light:gold,[0,0,0],.046)}
group='cane';
for(let i=0;i<5;i++)drum(gold,[1.98,.259+i*.075,1.11],.063,.026,.063,.99,10);
if(k===1)rose([1.98,2.989,1.195],.272);
if(k===2)ring(gold,[1.98,2.958,1.11],.349,.33,.026,[.12,0,.53]);
}
let unpolished=false;
// Contours interpolate radius in the same frame as the bent knuckle or seam.
function blendCurve(keys,t){
let f=cl(t)*(keys.length-1),i=Math.min(keys.length-2,Math.floor(f)),q=f-i,q2=q*q,q3=q*q*q;
let a=keys[Math.max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[Math.min(keys.length-1,i+2)];
return b.map((x,j)=>x+.5*q*(c[j]-a[j])+.5*q2*(2*a[j]-5*x+4*c[j]-d[j])+.5*q3*(3*(x-c[j])+d[j]-a[j]))}
function carve(col,keys,normal=[0,0,1],sides=14,power=.88,steps=3){
let vector0=normal,N=steps*(keys.length-1),rows=series(N,t=>{
let r=blendCurve(keys,t),p=r.slice(0,3),q=unit(sub(blendCurve(keys,t+.0008).slice(0,3),blendCurve(keys,t-.0008).slice(0,3)));
if(abs(dot(q,vector0))>.994)vector0=abs(q[1])>.94?[1,0,0]:[0,1,0];
let x=unit(cross(vector0,q)),y=unit(cross(q,x));vector0=y;
return [p,mul(x,Math.max(.001,r[3])),mul(y,Math.max(.001,r[4]??r[3]))]});
function pt(u,v){let [p,x,y]=rows[Math.round(v*N)];return plus(p,plus(mul(x,pw(C(T*u),power)),mul(y,pw(S(T*u),power))))}
grid(col,sides,N,pt);closeEnds(col,pt,sides);return pt}
function closeEnds(col,pt,n){
for(let end of [0,1]){
let ring=Array.from({length:n},(_,i)=>pt(i/n,end)),mid=mul(ring.reduce(plus),1/n),idx=[];
for(let i=0;i<n;i++)idx.push(i,(i+1)%n,n);
mesh(col,[...ring,mid],idx,!end)
}}
function stitch(col,path,r=.012,n=18){let v=series(n,t=>blendCurve(path,t));tube(col,v,r,7)}
function piping(col,surf,side=0,start=.12,end=.96,r=.011,n=17){tube(col,series(n,t=>surf(side,start+t*(end-start))),r,6)}
function loft(col,rows,n=26,k=.79,steps=3){
let outline=series(steps*(rows.length-1),t=>blendCurve(rows,t));
let pt=(u,v)=>{let [y,x,z,cx,cz]=outline[Math.round(v*(outline.length-1))];return [(cx||0)+Math.max(x,.001)*pw(S(u*T),k),y,(cz||0)+Math.max(z,.001)*pw(C(u*T),k)]};
grid(col,n,outline.length-1,pt,true);closeEnds(col,pt,n);return pt}
function inlay(col,p,r,accent,angle=0){place(p,[0,0,angle],()=>{let rh=(u,t)=>[r*u,1.14*r*t,0];panel(col,[rh(0,1),rh(-1,0),rh(0,-1),rh(1,0)],r*.219);panel(accent,[[0,.694*r,.014],[-.605*r,0,.014],[0,-.694*r,.014],[.605*r,0,.014]],r*.332)})}
function cuffEdge(col,path,size=.013){let points=series(18,t=>blendCurve(path,t));tube(col,points,series(18,t=>.001+size*S(PI*t)),6)}
function trimBand(col,surface,f,r,n=16){tube(col,series(n,t=>surface(t,f)),r,7)}
const casting=k=>[23,79,83,85,10,11,14,20,37,43,60,66,68,69].includes(k);
const gauntlet=k=>[6,7,8,9,16,22,25,26,27,34,42,43,49,51,53,54,62,67,70,74,80].includes(k);
const talon=k=>[10,11,17,18,31,44,51,52,62,63,65,67,68,69,71,76,78,84].includes(k);
const focusItems=k=>[76,77,81,82,84,15].includes(k);
function gloveColors(k){
let main=gauntlet(k)?'263347':k===75?'bb202c':k===52?'281b24':k===77?'a53162':k===83?'663427':k===85?'391889':talon(k)?deep:'222036',
top=k===0?'323044':k===75?'ea3830':k===52?'472838':k===80?'ef9913':k===77?'eb578e':k===83?'ac5c40':gauntlet(k)?coat:casting(k)?deep:coat;
return [main,top,k===52?'ff7f12':gold,light,'100f20']}

function dressed(k){return !extra(k)&&!isFive(k)&&!flying.includes(k)}
function newHands(k,game){
let [skin,top,trim,lit,ink]=gloveColors(k),armor=gauntlet(k),claws=talon(k),scale=k===52?1.19:k===75?1.09:armor?1.033:1;
let steelTip=k===52?'ffc446':k===83?'ab703b':k===68?gold:'ffeac1';
const knuckle=(path,m=trim,r=.012)=>cuffEdge(m,path,r);
let base=dressed(k);
function openPalm(){
group='hand-1';
let surface=loft(skin,[[-.316,.052,.056,-.06,.012],[-.261,.321,.133,-.016,.015],[-.187,.451,.176,.002,.047],[-.051,.462,.193,0,.026],[.098,.411,.213,.022,.011],[.213,.357,.19,.015,-.026],[.311,.298,.174,.012,-.048],[.424,.247,.152,0,-.086],[.45,.095,.076,0,-.089]],24,.81);
carve(top,[[0,.296,-.115,.212,.101],[0,.189,-.147,.338,.106],[.004,-.026,-.156,.418,.119],[-.014,-.157,-.122,.405,.1],[-.019,-.221,-.101,.318,.058],[0,-.235,-.078,.083,.036]],[0,0,-1],18,.77);
carve(skin,[[.177,.218,.042,.103,.124],[.298,.107,.126,.176,.174],[.413,.018,.205,.147,.166],[.504,-.019,.313,.138,.134],[.549,-.101,.412,.118,.112],[.527,-.158,.477,.091,.099],[.498,-.179,.503,.045,.065],[.481,-.19,.517,.003,.003]],[0,1,0],15,.89);
knuckle([[.358,.157,.25],[.399,.079,.326],[.447,.038,.375]],ink,.013);
knuckle([[-.339,-.083,.197],[-.093,-.097,.216],[.103,-.061,.212],[.23,-.113,.191]],ink,.012);
knuckle([[.257,-.119,.19],[.166,-.012,.215],[.132,.067,.207],[.081,.174,.159]],ink);
for(let j=0;j<3;j++)knuckle([[(j-1)*.187,-.141,-.249],[(j-1)*.152,.017,-.273],[(j-1)*.129,.144,-.25]],trim,.009);
place([.008,.021,-.261],[0,PI,0],()=>inlay(trim,O,.139,aqua));
for(let j=0;j<4;j++){
let x=[-.335,-.114,.115,.334][j],span=[.161,.068,-.005,.097][j]*(j<2?-1:1),L=[.421,.541,.597,.508][j],r=[.109,.126,.13,.121][j],depth=[.395,.377,.33,.273][j],q=(f,y,z,w,h=w)=>[x+span*f,-.135-L*y,z,r*w,r*h];
group='finger'+j;
let controls=[q(0,-.14,.042,.739),q(.04,.031,.044,1.003),q(.29,.367,.056,.99),q(.53,.628,.087,1,.949),q(.758,.842,.17,.907,.868),q(.932,.972,depth*.763,.873,.823),q(1,1,depth,.789,.705),q(1,.975,depth+.054,.535,.471),q(.99,.944,depth+.084,.013,.013)];
let surface=carve(skin,controls,[0,0,1],14,.881);
if(armor||k===52){
carve(top,[q(.11,.139,-.024,.598,.487),q(.239,.286,-.052,.881,.548),q(.476,.549,-.022,.84,.519),q(.574,.658,.038,.649,.358)],[0,0,1],10,.688);
trimBand(k===52?lit:trim,surface,.394,.014)
}else{
if(j===1||j===3){trimBand(trim,surface,.278,.018);trimBand(aqua,surface,.32,.011)}
if(!game)piping(top,surface,.761,.099,.844,.011,19)}
if(claws)carve(steelTip,[q(.967,1.117,depth-.062,.397,.317),q(1,1.133,depth+.028,.612,.521),q(.932,1.052,depth+.131,.383,.277),q(.789,.941,depth+.23,.006,.006)],[0,1,0],11);
}
}
function folded(){
let weapon=base||focusItems(k),loose=casting(k),fat=k===52?1.08:1;
let anchor=[.02,0,.08],heel=carve(skin,[[0,-.02,-.444,.197,.189],[.029,.004,-.287,.346,.311],[.107,.019,-.141,.387,.306],[.218,.025,-.016,.431,.229],[.255,.021,.128,.416,.199],[.226,.026,.224,.341,.135],[.192,.033,.279,.099,.072]],[1,0,0],20,.792);
let dorsum=carve(top,[[.156,-.01,-.353,.167,.069],[.323,.012,-.245,.32,.115],[.388,.023,-.076,.384,.107],[.41,.021,.13,.37,.11],[.372,.029,.246,.254,.093],[.353,.052,.273,.142,.039]],[1,0,0],18,.75);
for(let s of [-1,1])knuckle([[.366,s*.264,-.189],[.46,s*.284,-.047],[.491,s*.26,.097],[.453,s*.224,.19]],trim,.011);
place([.496,.046,-.012],[0,PI/2,0],()=>inlay(trim,O,.163,aqua));
if(!game)for(let j=0;j<3;j++)knuckle([[.38,-.174+.133*j,-.289],[.474,-.162+.122*j,-.178],[.492,-.155+.117*j,-.122]],ink,.013);
for(let j=0;j<4;j++){
let y=[.344,.113,-.115,-.319][j],r=[.132,.136,.125,.105][j]*fat,outer=[.347,.361,.347,.307][j],z=[.314,.353,.324,.278][j],sag=j*.022;
let f=(x,h,v,R,D=R)=>[x,y+h,v,R*r,D*r],curl=loose?.172+.081*j:0;
let form=[f(outer-.051,-.018,-.108,.596),f(outer+.005,.005,.066,1.039),f(outer,.015,.201,1.092),f(outer*.736,.004,z,1.025),f(.092,-.008,z+.067+curl*.341,.969),f(-.111,-.009,z+.049+curl*.665,.944),f(-.222-sag*.241,-.012,z-.011+curl,.918),f(-.283,-.021-curl*.349,z-.126+curl*1.361,.846),f(-.245,-.028-curl*.412,z-.206+curl*1.472,.707),f(-.218,-.034-curl*.448,z-.231+curl*1.497,.038)];
if(loose){for(let n=5;n<form.length;n++){let h=(n-4)/5;form[n][0]-=.177*h;form[n][1]+=(1.5-j)*.089*h;form[n][2]+=.118*h}}
let pad=carve(skin,form,[0,1,0],14,.822);
let patch=carve(top,[f(outer+.036,.013,.163,.393,.514),f(outer+.042,.014,.276,.707,.907),f(outer*.77,.012,z+.07,.699,.905),f(.147,.002,z+.153+curl*.244,.647,.897),f(.066,-.009,z+.158+curl*.393,.327,.736),f(.054,-.007,z+.151+curl*.388,.136,.237)],[0,1,0],13,armor?.652:.884);
if(armor||k===52||k===75){trimBand(k===52?lit:trim,pad,.546,.015);
if(!game)knuckle([[outer+.046,y+.026,.341],[outer*.815,y+.026,z+.143],[.19,y+.019,z+.204+curl*.109]],lit,.014)}
else if(j===2){trimBand(trim,pad,.561,.023);trimBand(trim,pad,.596,.012)}
if(!game&&!armor)piping(trim,patch,.206,.243,.718,.008,10);
if(claws)carve(steelTip,[f(-.329,.018,z+.051+curl,.383,.425),f(-.367,-.006,z-.038+curl*1.25,.559,.57),f(-.39,-.039,z-.174+curl*1.44,.421,.31),f(-.341,-.039,z-.299+curl*1.44,.03,.032)],[0,1,0],10)}
let thumb=carve(skin,[[-.016,.118,-.242,.193,.158],[-.142,.176,-.208,.217,.204],[-.259,.288,-.118,.199,.17],[-.338,.384,.021,.181,.169],[-.377,.399,.197,.162,.169],[-.322,.342,.345,.151,.153],[-.216,.267,.417,.133,.128],[-.155,.214,.405,.089,.093],[-.128,.194,.393,.004,.004]],[0,1,0],18,.891);
carve(top,[[-.423,.378,.159,.093,.058],[-.428,.355,.274,.136,.078],[-.344,.302,.417,.124,.079],[-.272,.246,.469,.098,.046],[-.247,.228,.467,.016,.016]],[0,1,0],12,.845);
trimBand(trim,thumb,.426,.017);
}
function claw(s){
let mech=k===80;
carve(mech?'27344c':deep,[[0,0,-.48,.146,.179],[0,0,-.269,.34,.351],[0,.027,0,.431,.387],[0,.027,.19,.349,.313],[0,.023,.279,.088,.066]],[0,1,0],18,.712);
for(let v of [-1,1]){
let pts=mech?[[v*.26,.051,-.051,.187,.272],[v*.414,.087,.156,.196,.269],[v*.409,.044,.461,.149,.212],[v*.287,-.121,.669,.124,.128],[v*.122,-.183,.741,.042,.061]]:[[v*.161,-.164,.062,.241],[v*.368,.077,.208,.339],[v*.452,.418,.297,.286],[v*.408,.761,.382,.164],[v*.225,1.045,.397,.097],[v*.101,1.114,.361,.004]];
let ch=carve(mech?aqua:gold,pts,[0,1,0],16,.776);trimBand(ink,ch,.36,.031);trimBand(lit,ch,.413,.011);
for(let n=0;n<3;n++){let f=.499+n*.103;let p=ch(v>0?.48:.001,f);let q=plus(p,[-.115*v,.034,.023]);beam(mech?steel:ivory,p,q,.057,.004,7)}}
beam(ink,[-.323,0,.229],[.323,0,.229],.132);place([0,0,.358],[],()=>inlay(trim,O,.176,lit))
}
duo(s=>{
if(k===6&&s===1)return;
group='hand'+s;let wr=s<0?[-1.84,1.89,1.052]:[1.96,2.225,1.03];
place(wr,s<0?[]:[0,.103,-.031],()=>local(p=>mul(p,scale),()=>{
if(k===78||k===80)place(O,s<0?[k===78?1.31:.487,0,0]:[],()=>claw(s));else if(s<0)openPalm();else folded()}))
})
}

function tailor(k,game){
let [leather,upper,m,l,blackened]=gloveColors(k),gear=gauntlet(k),base=dressed(k),beast=talon(k),flight=flying.includes(k),g=gold,a=aqua,c=coat,b=deep;
const dressBoot=base||[15,75,76,77,81,82].includes(k);
pieces=pieces.filter(p=>!((dressBoot&&p.group.startsWith('foot'))||base&&p.group.startsWith('sleeve')));
let boneShoe=(s)=>{
group='foot'+s;
place([s*.69,0,s*.115],[0,.199*s,0],()=>{
let sole=loft(blackened,[[.022,.377,.622,0,.189],[.032,.439,.735,.004*s,.209],[.088,.466,.764,.011*s,.218],[.152,.473,.769,.016*s,.23],[.202,.465,.756,.013*s,.223],[.236,.443,.708,0,.207],[.257,.317,.534,0,.182],[.257,.077,.101,0,.166]],30,.677);
trimBand(gear?a:bronze,sole,.565,.018,36);
let vamp=loft(k===75?a:k===77?ivory:gear?upper:'211c30',[[.162,.307,.587,0,.209],[.226,.447,.746,s*.008,.228],[.33,.441,.734,s*.01,.238],[.403,.427,.689,s*.019,.226],[.499,.398,.535,0,.109],[.585,.372,.419,0,.033],[.745,.364,.408,0,.018],[.908,.403,.421,0,0],[.961,.404,.423,0,0],[.975,.366,.378,0,0]],32,.752);
let toe=(u,t)=>{let v=u*2-1,q=Math.cos(v*1.439);return [.454*Math.sin(1.479*v)+s*.009,.192+.227*t+.063*q*t,.343+(.641-.238*t**3)*Math.pow(q,.663)+.021*S(t*PI)]};
grid(k===75?a:k===77?deep:gear?c:coat,28,10,toe,false);tube(gear?l:g,series(28,u=>toe(u,1)),.018);
for(let side of [-1,1]){
let path=[[side*.442,.287,.424],[side*.39,.481,.176],[side*.356,.612,.119],[side*.372,.748,.139],[side*.411,.915,.187]];
stitch(gear?b:bronze,path,.016);
if(!game)for(let j=1;j<8;j++){let lo=j/9;beam(gear?m:steel,blendCurve(path,lo),blendCurve(path,lo+.041),.009,.009,6)}}
let collar=loft(gear?b:leather,[[.688,.379,.41,0,.015],[.731,.416,.453,0,.03],[.771,.429,.459,0,.028],[.882,.429,.449,0,.015],[.919,.43,.446,0,.017],[.94,.411,.43,0,.016]],24,.761);
trimBand(m,collar,.23,.023,30);trimBand(gear?l:b,collar,.776,.024,30);
if(k===81){carve(deep,[[0,.361,.664,.214],[0,.421,.934,.148],[0,.571,1.122,.086],[0,.714,1.086,.004]],[0,1,0])}
else if(beast){for(let n=-1;n<=1;n++)carve(ivory,[[n*.204,.337,.781,.092],[n*.229,.29,.933-.073*abs(n),.104],[n*.252,.209,1.056-.073*abs(n),.011]],[0,1,0],10)}
else if(gear){for(let j=0;j<3;j++)stitch(j===1?l:steel,[[-.251,.495+.068*j,.518-.043*j],[0,.532+.068*j,.598-.068*j],[.251,.495+.068*j,.518-.043*j]],.018)}
else {for(let j of [-1,1])stitch(upper,[[j*.207,.481,.534],[j*.086,.538,.531],[-j*.192,.65,.425]],.034)}
if(k===77)star([0,.575,.549],.164,l,[],5);else if(k===82)for(let j=-1;j<=1;j++)beam(a,[.446*s,.814,j*.142],[.541*s,.865,j*.183],.044,.005);else{
place([s*.109,.827,.486],[0,s*.174,0],()=>{block(m,O,.248,.153,.051,[],.333);block(inkP,[0,0,.034],.179,.082,.036,[],.311);block(a,[0,0,.059],.039,.086,.013)})}
stitch(upper,[[0,.227,-.498],[0,.394,-.482],[0,.677,-.401],[0,.886,-.454]],.048);
if(!game){for(let j=-2;j<=2;j++)block(blackened,[0,.028,.214+.242*j],.667,.044,.136,[0,.081*j,0],.424)}
})};
const inkP='17162a';
for(let s of [-1,1]){
if(dressBoot)boneShoe(s);
let el=[1.95*s,2.59,.006],wr=s<0?[-1.84,1.89,1.052]:[1.96,2.225,1.03],delta=sub(wr,el);
let station=(t,r,d=r)=>[...lerp(el,wr,t),r,d];
if(base){
group='sleeve'+s;
let arm=carve(c,[station(-.256,.124),station(-.124,.334),station(.037,.453),station(.16,.467),station(.291,.443),station(.374,.475),station(.483,.437),station(.54,.443),station(.681,.414),station(.831,.331),station(.93,.251),station(.999,.193)], [0,1,0],22,.924);
let cuff=carve(b,[station(.394,.45),station(.432,.504),station(.472,.508),station(.533,.496),station(.659,.447),station(.69,.432),station(.703,.413)], [0,1,0],28,.821);
trimBand(m,cuff,.242,.033,32);trimBand(a,cuff,.731,.022,32);
let shirt=carve(gear?steel:ivory,[station(.672,.37),station(.69,.416),station(.744,.421),station(.783,.408),station(.803,.343)], [0,1,0],24,.918);
trimBand(gear?l:bronze,shirt,.501,.016,24);
for(let u of [.053,.446,.55,.945])piping(gear?a:bronze,cuff,u,.237,.784,.016,13);
for(let j=-1;j<=1;j++){let p=cuff(.246+.064*j,.43);gem(j?g:l,p,j?.045:.066)}
if(!game){for(let u of [.196,.282,.776])piping(gear?steel:b,arm,u,.261,.563,.017,13)}
}
if(!base&&k!==80&&k!==78&&!(k===6&&s===1)){
group='sleeve'+s;carve(leather,[station(.671,.217),station(.762,.333),station(.887,.342),station(.95,.275),station(1.018,.173)],[0,1,0],18,.861)}
if(base){
group='thigh'+s;
for(let j of [-1,1])cuffEdge(b,[[s*.304,1.105,.467],[s*.526,1.142+.074*j,.553],[s*.838,1.275+.079*j,.421]],.021);
group='arm'+s;
place([s*1.483,3.525,0],[0,0,-s*.32],()=>{
for(let j=-3;j<=3;j++){let x=.431*j;let p=[.673*S(x),.088,.649*C(x)];
if([0,1,3,12,16,18,28,38,50,56,58,63].includes(k)){
carve(j%2?bronze:g,[[...p,.024],[.715*S(x),-.032,.713*C(x),.049],[.663*S(x),-.22+.063*C(j),.692*C(x),.035],[.628*S(x),-.318+.061*C(j),.642*C(x),.003]],[0,1,0],8,.94,2)}
else if([2,24,27,29,30,32,36,39,41,42,44,46,48,54,61,65,72,73].includes(k)){place([.682*S(x),-.051,.682*C(x)],[0,x,0],()=>inlay(j%2?m:bronze,O,.086,j%2?l:a))}
else if(gear||beast){let p1=[.719*S(x),.141,.714*C(x)];beam(j%2?steel:m,p,p1,.061,.047,8)}
}
});
}
if(!base&&flight){
group='arm'+s;
for(let j=0;j<3;j++){let p=[s*(1.222+.123*j),3.118+.092*j,.521];
carve(j===0?b:j===1?a:m,[[...p,.012],[s*(1.542+.101*j),3.125+.101*j,.624,.052],[s*(1.867+.071*j),3.283+.087*j,.482,.067],[s*2.043,3.492+.089*j,.138,.006]],[0,0,1],10)}
}
}
if(base){
group='cane';
for(let u of [0,1]){let r=u?.062:.059;let pts=t=>[1.98+r*S(18*t+u*PI),.318+1.25*t,1.11+r*C(18*t+u*PI)];
tube(u?bronze:a,series(39,pts),.012,6)}
for(let j of [.311,1.562,1.658])ring(m,[1.98,j,1.11],j>1?.092:.067,j>1?.092:.067,.014,[],15);
}
}

// Each garment carries its own pattern. The lines are laid on the existing shell.
const patternsP=[
'ace rose orbit gear strings','race fuse prism ankh pixels','abyss curl anchor coral surf','knot fan dragon fox bolt','eclipse sun station quasar comet','crag bars clock crown halo','poppy maw spores drought toxic','wave vinyl moon notes bellows','cross wheat snow shard bone','drop quill key paper pixel','sheriff jackal fault ruby scarab','club mask void joker dice','wisp plague wing fang lamp','mane moth horn plume scale','anvil flame vial aurora tower','hero shark sugar venom glass','hazard pumpkin bass bloom tusk','wish'].join(' ').split(' ');
function finishKit(k,game){
let style=patternsP[k],m=gold,a=aqua,b=deep,c=coat,l=light,d='141629',z='56617c',w=ivory,gear=gauntlet(k),flight=flying.includes(k),regular=dressed(k);
let match=names=>names.split(' ').includes(style);
let fine=match('ace rose gear knot fan fox crown sheriff jackal club mask joker dice plague fang mane horn hero anchor notes'),tech=match('race fuse pixels pixel bars station toxic wave vinyl bellows clock tower hazard bass key'),wild=match('rose maw spores drought poppy wheat bloom sugar plume moth coral pumpkin'),sky=match('orbit eclipse sun quasar comet halo moon void wisp aurora wish'),crystal=match('prism ruby shard snow glass crag tusk');
let basePieces=pieces.slice();
// Spatial lookup limited to the middle of the helmet and the back panel.
function fit(boneName,y0,dy,dx,z0){
let n=game?36:52,W=n+1,Z=new Float32Array(W*W);Z.fill(2);
for(let p of basePieces){
if(p.group!==boneName||p.pos.length<10)continue;
let v=p.pos.map(([x,y,z])=>[(1+x/dx)*n/2,(1+(y-y0)/dy)*n/2,z]);
for(let i=0;i<p.idx.length;i+=3){
let [x,y,h]=v[p.idx[i]],[x1,y1,h1]=v[p.idx[i+1]],[x2,y2,h2]=v[p.idx[i+2]];
if(Math.min(h,h1,h2)>-.23)continue;
let X=Math.max(0,Math.ceil(Math.min(x,x1,x2))),Y=Math.max(0,Math.ceil(Math.min(y,y1,y2))),A=Math.min(n,Math.max(x,x1,x2)),B=Math.min(n,Math.max(y,y1,y2));
let ax=x1-x,ay=y1-y,bx=x2-x,by=y2-y,J=ax*by-bx*ay;if(abs(J)<.000001)continue;
for(let j=Y;j<=B;j++)for(let u=X;u<=A;u++){
let r=((u-x)*by-(j-y)*bx)/J,s=(ax*(j-y)-ay*(u-x))/J;
if(r>=-.0001&&s>=-.0001&&r+s<=1.0001){let q=j*W+u;Z[q]=Math.min(Z[q],h+(h1-h)*r+(h2-h)*s)}}}}
return (x,y,off=.006)=>{let f=cl(.5+x/(2*dx))*n,g=cl(.5+y/(2*dy))*n,i=Math.min(n-1,Math.floor(f)),j=Math.min(n-1,Math.floor(g)),h=j*W+i;
let Q=q=>Z[q]>0?z0:Z[q];
return [x,y+y0,mix(mix(Q(h),Q(h+1),f-i),mix(Q(h+W),Q(h+W+1),f-i),g-j)-off]}}
let shell=fit('head',4.427,.708,1.038,-.453),back=fit('chest',2.998,.661,1.029,-.546);
function pen(surf){
let pt=(p,h)=>surf(p[0],p[1],h);
let arc=(col,fn,r=.019,N=19,h=.007)=>tube(col,series(N,t=>pt(fn(t),h)),r,game?5:7);
let line=(col,pts,r=.019,h=.007)=>arc(col,t=>blendCurve(pts,t),r,Math.max(11,5*pts.length),h);
let loop=(col,x,y,rx,ry,r=.021,angle=0)=>arc(col,t=>[x+rx*C(t*T)*C(angle)-ry*S(t*T)*S(angle),y+rx*C(t*T)*S(angle)+ry*S(t*T)*C(angle)],r,26,.016);
let pin=(col,x,y,r=.048)=>oval(col,surf(x,y,.015),[r,r,r*.66],[],.93,10);
return {arc,line,loop,pin}}
group='head';
{
let {line,loop,pin,arc}=pen(shell);
if(tech){
duo(s=>{for(let i=0;i<2;i++){let pts=[[.81*s,.419-i*.13],[.619*s,.186-i*.128],[.553*s,-.184-i*.122],[.368*s,-.39-i*.133]];
line(i?b:d,pts,.037);line(i?a:m,pts,.015,.034);pin(l,...pts[3],.046)}
for(let t=-1;t<2;t++)pin(z,.86*s,t*.127,.039)});
if(k===6||k===80){
let h=k===6?-.92:-.933;block(d,[0,4.487,h],1.077,.776,.204,[],.433);block(z,[0,4.491,h-.097],.918,.635,.082,[],.381);
for(let i=0;i<5;i++){let y=4.296+i*.104;block(d,[0,y,h-.135],.68,.077,.058,[],.451);block(i===1?l:k===6?'75c8ec':'ffad0a',[0,y,h-.168],.56,.024,.011)}
for(let s of [-1,1])for(let j of [-1,1])beam(w,[s*.404,4.49+j*.251,h-.114],[s*.404,4.49+j*.251,h-.147],.036,.029,8)
}else if(k===9||k===49){for(let [row,str] of ['01010','11111','11111','01110','00100'].entries())for(let j=0;j<5;j++)if(+str[j]){let p=shell((j-2)*.128,.246-row*.129,.028);block(row%2?m:a,p,.122,.122,.072,[],.223)}}
else{for(let i=-3;i<=3;i++){let x=.118*i,y=.075+.172*(.5+.5*C(1.88*i+k));line(i%2?m:a,[[x,-y],[x,y]],.035);pin(l,x,y+.079,.024)}}}
else if(k===52||k===71||k===25){
for(let i=-2;i<=2;i++){let path=series(6,t=>[i*.32+.087*S(i+19*t),.556-t*1.056]);line(d,path,.062);line('fb5718',path,.035,.051);line('ffd052',path.slice(1,4),.012,.081)}
}else if(wild||k===68||k===69||k===11||k===10){
for(let j=-3;j<=3;j++){let x=.258*j;
arc(j%2?b:a,t=>[x*(1-.473*t)+.066*S(t*4.58+k),.545-1.064*t+.098*C(j)],.024);
if(!game)for(let n=0;n<3;n++)pin(n%2?l:m,x*.787+.086,.35-.254*n+.119*S(j+k),.018+.019*(1+C(j+n*4)))}
if(k===69)for(let s of [-1,1])for(let j=0;j<4;j++)stitch(j%2?m:b,[[s*.73,5.354-j*.345,-.39],[s*1.174,5.526-j*.365,-.513],[s*1.653,5.304-j*.376,-.278]],.028)
}else if(sky){
let points=series(6,t=>[1.594*t-.797,.309*S(t*8+k*.976)]);line(m,points,.013);
points.forEach(([x,y],i)=>{pin(i%2?a:l,x,y,.042+.034*C(i*2)**2);if(i===3)loop(m,x,y,.153,.116,.016,.449)});
arc(a,t=>[1.862*t-.931,-.333+.233*(2*t-1)**2+.141*C(4*t+k)],.015);
if(!game)for(let i=0;i<14;i++)pin(i%2?m:l,.826*S(i*2.58),.539*C(i*1.66+k),.012+.008*S(i)**2)
}else{
duo(s=>{
let pts=crystal?[[s*.111,.542],[s*.494,.308],[s*.272,-.072],[s*.763,-.277],[s*.564,-.499]]:fine?[[s*.923,.39],[s*.734,.186],[s*.506,-.14],[s*.287,-.349],[s*.034,-.503]]:[[s*.391,.545],[s*.567,.189],[s*.602,-.17],[s*.421,-.438]];
line(b,pts,.032);line(fine?m:a,pts,.012,.026);
if(!game)for(let j=1;j<11;j++){let t=j/12,p=blendCurve(pts,t),q=blendCurve(pts,t+.037);line(fine?bronze:m,[[p[0]+s*.057,p[1]],[q[0]+s*.057,q[1]]],.009)}
if(fine){line(b,[[s*.961,.031],[s*.702,-.154],[s*.551,-.293],[s*.407,-.438]],.021);pin(m,s*.73,-.176,.046)}
});
if(k!==81&&k!==76){
if(fine||crystal){line(m,[[0,.25],[.133,.017],[0,-.173],[-.133,.017],[0,.25]],.018);pin(l,0,.029,.064)}
else{loop(m,0,.027,.182,.183,.021);pin(a,0,.027,.11)}}
}
}
group='chest';
{
let {line,arc,loop,pin}=pen(back);
if(regular){
duo(s=>{
let seam=[[s*.952,.419],[s*.751,.27],[s*.603,.06],[s*.483,-.267],[s*.286,-.564]];
line(gear?d:b,seam,.037);line(gear?l:m,seam,.012,.035);
if(!game)for(let j=1;j<10;j++){let t=j/11,p=blendCurve(seam,t),q=blendCurve(seam,t+.038);line(gear?z:bronze,[[p[0]+s*.064,p[1]],[q[0]+s*.064,q[1]]],.012)}
pin(m,.772*s,.194,.049)
})}
let pair=(col,path,r=.025)=>duo(s=>line(col,path.map(([x,y])=>[s*x,y]),r));
if(k===0||k===1||k===2||k===3||k===55||k===59||k===75){
duo(s=>{for(let j=0;j<3;j++)line(j===1?m:a,[[s*.622,.181-j*.088],[s*.718,.312-j*.097],[s*.919,.466-j*.111]],.024)})
}else if(k===6||k===80){
let y=k===80?2.91:2.971,h=k===80?-.747:-.828;
block(z,[0,y,h],k===80?1.939:.741,1.162,.271,[],.274);
block(d,[0,y,h-.148],k===80?1.76:.607,.951,.087,[],.326);
for(let i=-3;i<=3;i++){let u=y+i*.111;block(i===1?l:z,[0,u,h-.19],k===80?1.437:.506,.065,.077,[.274,0,0]);if(k===80){for(let s of [-1,1])block(i%2?d:m,[s*.627,u,h-.236],.201,.066,.033,[0,0,.32*s])}}
duo(s=>{let x=s*(k===80?.81:.241);for(let j of [-1,1])beam(steel,[x,y+j*.429,h-.167],[x,y+j*.429,h-.225],.052,.041,8);
for(let j=0;j<2;j++)stitch(j?b:a,[[x,2.431,h],[s*(.289+.072*j),2.239,h-.061],[s*(.277+.089*j),2.138,h+.087],[s*.47,2.163,h+.331]],.032)})
}else if(match('strings cross bellows knot fan hazard')){
pair(m,[[.371,.321],[.141,.162],[0,0],[.279,-.178],[.349,-.399]],.03);
for(let i=-2;i<=2;i++){let y=i*.115;line(k===40?ivory:a,[[-.236,y-.054],[.236,y+.054]],.019);pin(m,-.236,y-.054,.037);pin(m,.236,y+.054,.037)}
}else if(tech){
for(let s of [-1,1])for(let i=0;i<3;i++){let x=s*(.38-.119*i);line(i===1?m:a,[[x,.349],[x,.143],[x*.7,.016],[x*.731,-.263]],.028);pin(l,x*.731,-.263,.047)}
}else if(sky||match('lamp plague scarab ankh eye')){
loop(m,0,0,.418,.403,.031);loop(a,0,0,.284,.294,.016,-.641);
if(k===8||k===54||k===61){loop(l,0,0,.398,.147);pin(a,0,0,.115)}
else{loop(l,0,0,.506,.153,.016,k*.39);pin(l,.407*C(k),.399*S(k),.059);if(k!==57)pin(a,0,0,.121)}
}else if(wild||match('dragon mane scale venom tusk wing plume surf abyss curl')){
for(let s of [-1,1])for(let j=0;j<3;j++){let u=.627-j*.081,f=.337-.201*j;
line(j%2?a:m,[[0,f-.233],[s*u*.53,f+.021],[s*u,f+.155],[s*u*.82,f-.012],[0,f-.233]],.024)}
line(l,[[0,.397],[0,-.358]],.022)
}else if(k===52||k===71||k===25){
for(let j=-1;j<=1;j++){let pts=series(7,t=>[j*.378+.073*S(t*21+k),.488-1.011*t]);line('fe4f13',pts,.05);line('ffea5e',pts,.016,.042)}
}else if(match('anchor shark')){
loop(m,0,.267,.098,.099);line(m,[[0,.183],[0,-.352]],.034);line(l,[[-.214,.119],[.214,.119]],.033);
pair(m,[[0,-.355],[.284,-.226],[.408,-.045],[.283,-.117]],.032)
}else if(match('bolt race hero crag fang bone')){
pair(m,[[.394,.243],[.146,.11],[.264,-.049],[.017,-.377]],.034)
}else{
let n=match('mask joker dice key sheriff')?5:crystal?6:4;
arc(m,t=>{let h=.289+.123*C(t*T*n);return [h*S(t*T),h*C(t*T)]},.025,42);
pin(a,0,0,.142);pin(l,0,0,.07)
}
}
if(typeof accents==='function')accents(k,game,style,match);
}

function accents(k,game,style,match){
let a=aqua,b=deep,l=light,c=coat,m=gold,d='141126',w=ivory,z='4d546d',fly=flying.includes(k),extraForm=extra(k);
let metal=gauntlet(k);
if(fly||extraForm){
pieces=pieces.filter(p=>!p.group.startsWith('sleeve'));
duo(s=>{
let sh=[1.42*s,3.29,-.008],el=[s*1.95,2.59,.006],wr=s<0?[-1.84,1.89,1.052]:[1.96,2.225,1.03];
group='arm'+s;
let U=(t,r,h=r)=>[...lerp(sh,el,t),r,h],V=(t,r,h=r)=>[...lerp(el,wr,t),r,h];
let form=carve(k===80?z:c,[U(-.384,.022),U(-.214,.346),U(.05,.494),U(.377,.446),U(.607,.396),U(.721,.409),U(.938,.342),U(1.174,.279),U(1.281,.044)],[0,0,1],18,.841);
trimBand(b,form,.598,.036,23);trimBand(m,form,.651,.018,23);
if(fly){
place(sh,[0,0,-s*.34],()=>{
let shield=loft(a,[[-.376,.128,.19],[-.284,.457,.452],[-.175,.581,.59],[.048,.614,.598],[.232,.544,.562],[.385,.424,.441],[.453,.259,.279],[.462,.038,.061]],24,.887);
trimBand(b,shield,.243,.035,24);trimBand(m,shield,.294,.022,24);
for(let j=-3;j<=3;j++){let u=.5+.052*j;piping(j%2?b:m,shield,u,.32,.824,.018,16)}
for(let j=0;j<3;j++)carve(j===0?a:j===1?b:m,[[s*.241,-.228+.127*j,-.237,.081,.038],[s*.461,-.089+.127*j,-.181,.175,.102],[s*.674,.058+.114*j,-.133,.118,.071],[s*(.819-.039*j),.291+.139*j,-.21,.004,.002]],[0,0,1],12);
})}
else place(sh,[0,0,-s*.316],()=>{
if(k===80||k===82){for(let side of [-1,1]){block(z,[.508*side,.011,-.631],.134,1.104,.085,[],.32);for(let j of [-1,1])beam(m,[.514*side,.426*j,-.642],[.514*side,.426*j,-.722],.051,.049,8)}
for(let j=-2;j<=2;j++)block(k===82?j%2?a:l:d,[j*.154,0,-.645],.073,.38+.3*S(j*2.1+k)**2,.072,[0,0,-.22])
}else if(k===78||k===84){for(let j=-1;j<=1;j++){let p=[.304*j,.218,-.467];carve(k===78?m:l,[[...p,.017],[.341*j,.103,-.572,.049],[.364*j,-.131,-.529,.048],[.377*j,-.295,-.394,.003]])}}
else if(k===81||k===83){
for(let j=-2;j<=2;j++){let h=.204*j;stitch(b,[[h,.327,.276],[h,.076,.547-.036*j*j],[h,-.218,.479-.026*j*j]],.018);if(k===81)beam(w,[h-.036,.022,.55-.036*j*j],[h+.039,.089,.55-.036*j*j],.014)}
}else{
ring(m,[0,-.048,0],.673,.671,.018);ring(m,[0,-.192,0],.677,.669,.021);
for(let i=0;i<13;i++){let t=T*i/13;place([.683*S(t),-.113,.683*C(t)],[0,t,0],()=>{if(k===77)block(i%2?'f95085':l,O,.059,.117,.056,[0,0,.551]);else inlay(k===79?b:m,O,.071,i%2?a:l)})}
if(k===76||k===85||k===79){for(let j=0;j<10;j++){let t=j/10;stitch(k===76?bronze:b,series(6,u=>[.65*S(T*t)*C(1.31*u),.518*S(1.31*u),.656*C(T*t)*C(1.31*u)]),.014,9)}}}
});
group='sleeve'+s;
let sleeve=carve(k===77?w:k===81?m:c,[V(-.223,.104),V(-.127,.262),V(.022,.358),V(.232,.409),V(.343,.395),V(.441,.428),V(.622,.369),V(.877,.32),V(1.059,.193)],[0,1,0],21,.826);
let band=carve(b,[V(.414,.394),V(.451,.466),V(.494,.478),V(.573,.455),V(.763,.431),V(.81,.416),V(.834,.358)],[0,1,0],22,.768);
trimBand(m,band,.306,.032,26);trimBand(a,band,.541,.02,24);trimBand(m,band,.799,.028,26);
for(let u=0;u<8;u++){let p=band(u/8,.425);oval(u%2?m:l,p,[.041,.045,.048],[],.87,8)}
if(k===78||k===79||k===83||k===84||k===80){
group='foot'+s;
if(k===80){for(let j=-2;j<=2;j++)beam(j%2?z:m,[1.281*s,.391,.17+j*.267],[1.361*s,.391,.17+j*.267],.092,.066,12)}
else{ring(b,[s*.711,.209,.271+.097*s],.471,.651,.043,[],24);ring(m,[s*.711,.252,.271+.097*s],.497,.692,.019,[],28);
for(let j=-1;j<=1;j++)cuffEdge(k===83?b:m,[[s*.711+.184*j,.611,.693+.097*s],[s*.711+.222*j,.491,.918+.097*s],[s*.711+.246*j,.29,.949+.097*s]],.034)}
}
})}
if(dressed(k)){
duo(s=>{
group='tail'+s;
let tail=(u,t)=>[s*(.09+u*.8+t*(.56+u*.22)),2.26-(1.87-u*.66)*t,-.48+u*u*.44-t*(.65-.24*u)+.09*S(u*9)*t];
for(let u of [.121,.896])tube(metal?z:bronze,series(14,t=>tail(u,t)),.012,5);
for(let j=0;j<2;j++)tube(j?b:m,series(15,u=>tail(u,.896+j*.042-.076*S(PI*u))),j?.026:.012,6);
let stitchTail=(col,path,r)=>tube(col,series(17,t=>tail(...blendCurve(path,t))),r,6);
if(match('wheat plume rose bloom maw spores drought poppy coral dragon jackal mane fox fang plague scarab toxic')){
for(let i=0;i<3;i++){let t=.709-i*.146;stitchTail(i%2?a:m,[[.5,t+.078],[.291,t],[.256,t-.128],[.503,t-.059],[.746,t-.129],[.698,t],[.5,t+.078]],.016)}}
else if(metal||match('race wave vinyl pixels pixel tower key bellows bass')){
for(let i=0;i<3;i++){let u=.287+i*.19;stitchTail(i%2?a:m,[[u,.083],[u,.29],[u+.113,.421],[u+.09,.682+i*.048]],.017);gem(l,tail(u+.09,.682+i*.048),.041)}}
else{let n=match('orbit sun halo comet aurora wisp quasar notes moon lamp')?3:1;
for(let j=0;j<n;j++){let t=.649-j*.164;stitchTail(j%2?a:m,[[.5,t-.106],[.339,t],[.5,t+.106],[.656,t],[.5,t-.106]],.015);gem(a,tail(.5,t),.047)}}
});
}
if(k===6||k===80){
for(let s of [-1,1]){
group='shin'+s;
if(k===80){for(let j=0;j<3;j++)block(j===0?l:d,[s*.684,.866+.123*j,.707],.498,.052,.048)}
else{for(let i=0;i<2;i++)stitch(i?z:a,[[s*(.524+i*.213),.527,-.463+.093*s],[s*(.524+i*.213),.875,-.488+.093*s],[s*(.543+i*.197),1.067,-.396+.093*s]],.036);
group='foot'+s;for(let i=-1;i<=1;i++)block(d,[s*.698+i*.18,.231,1.012+s*.119],.114,.081,.047,[],.41)}
}}
if(k===52){for(let s of [-1,1]){group='shin'+s;for(let j=0;j<2;j++)cuffEdge('ff5111',[[s*(.518+.283*j),1.234,.369],[s*(.71+.141*j),.939,.44],[s*(.642+.286*j),.773,.411]],.041)}}
if(k===15||k===75){group='chest';duo(s=>{for(let j=0;j<3;j++)cuffEdge(k===75?'5895f9':m,[[s*.393,2.394+.192*j,.696],[s*.687,2.558+.186*j,.714],[s*.924,2.596+.179*j,.548]],.021)})}
if(k===76){group='cape';duo(s=>cuffEdge(b,[[-1.798,1.142,-1.405],[-2.228,1.1+s*.291,-1.514],[-2.718,1.169+s*.791,-1.481]],.033))}
if(k===77){group='head';for(let i=0;i<13;i++){let x=.886*S(i*5),y=.544*C(i*3.11);block(i%3?m:l,[x,4.434+y,.086-.996*Math.sqrt(Math.max(.01,1-(x/1.14)**2-y*y))],.049,.126,.051,[y,0,.787*i])}}
if(k===85){group='foot1';for(let j=0;j<12;j++){let u=T*j/12;place([.661*S(u),.481,.472*C(u)],[0,u,0],()=>inlay(bronze,O,.078,j%2?a:l))}}
}

let prior=false;
// Three broad, curled finger pads share one continuous knuckle surface.
function gloveQ(k,game){
let a=aqua,b=deep,m=gold,l=light,c=coat,d='19172a',w='fff3d9',metal=gauntlet(k),wild=talon(k),ink='161628';
let cream=[0,1,3,4,9,12,18,22,28,29,30,36,38,39,41,46,47,48,50,55,56,58,59,64,72,77,79].includes(k);
let base=cream?k===22?'cbd7ec':'f6dec0':({6:'9faed1',15:'39243a',23:'552c83',52:'502a36',68:'bf392a',75:'df2d3a',81:'a54d23',82:'452665',83:'925333',84:'674453',85:'6341ab'}[k]||(metal?'3d4a64':b));
let edge=cream?'a86443':ink,hi=cream?'fff8dd':metal?'7d93ad':c,trim=k===52?'ff8424':m;
if(k===78||k===80)return;
let claw=wild&&![15,18,76,84].includes(k),nail=k===52?'ffab35':k===68?'ffcc56':w;
function cuff(s){
let elbow=[1.95*s,2.59,.006],wrist=s<0?[-1.84,1.89,1.052]:[1.96,2.225,1.03];
let q=(u,r,h=r)=>[...lerp(elbow,wrist,u),r,h];
group='sleeve'+s;
let sleeve=carve(base,[q(.738,.265),q(.794,.334),q(.84,.408),q(.901,.415),q(.952,.364),q(1.019,.296),q(1.095,.206),q(1.15,.026)],[0,1,0],22,.774);
trimBand(cream?edge:ink,sleeve,.384,.021,26);trimBand(trim,sleeve,.503,.021,26);
}
function grip(){
let closed=!casting(k),palmColor=base;
// The silhouette, heel and front of the fist are a single skin, shaped by the tension along each knuckle.
let profile=[[-.455,.012,.019,.026,-.016],[-.45,.246,.245,.035,-.023],[-.403,.406,.361,.039,-.019],[-.322,.449,.396,.048,-.008],[-.218,.457,.399,.047,.008],[-.148,.455,.396,.045,.007],[-.078,.501,.426,.033,.009],[.045,.513,.446,.023,.007],[.143,.496,.428,.014,-.002],[.207,.506,.438,.007,-.003],[.324,.481,.419,.002,-.011],[.412,.428,.361,.018,-.017],[.469,.303,.25,.035,-.016],[.48,.1,.112,0,-.008],[.479,.012,.017,.014,-.011]];
function fist(u,t){
let [y,x,z,h,f]=blendCurve(profile,t),co=C(T*u),si=S(T*u),front=cl(co*2.4+.016),ridge=cl((co+.48)*1.45);
let X=pw(si,.681),Z=pw(co,.696),v=y-.039*X+.017*X*X,groove=Math.exp(-(((y-.151)/.031)**2))+Math.exp(-(((y+.154)/.031)**2));
let curl=groove*ridge*(.062+.023*cl(-si));
return [h+X*(x-curl*.67),v,f+Z*(z-curl)+front*(.034*C(X*2.52)-.015*X)+.007*S(u*6.28)]}
grid(palmColor,40,58,fist);closeEnds(palmColor,fist,40);
for(let f of [.151,-.154]){
let t0=0,t1=1;for(let i=0;i<13;i++){let t=(t0+t1)/2;if(blendCurve(profile,t)[0]<f)t0=t;else t1=t}
cuffEdge(edge,series(15,u=>plus(fist((u-.5)*.469,t0),[0,0,.003])),.012)}
let thumb=carve(base,[[-.189,.192,-.227,.158,.122],[-.351,.261,-.172,.213,.213],[-.462,.331,-.038,.192,.197],[-.488,.322,.182,.189,.199],[-.421,.268,.348,.185,.201],[-.301,.174,.419,.166,.189],[-.196,.117,.439,.148,.159],[-.117,.092,.438,.087,.097],[-.084,.083,.43,.007,.006]],[0,1,0],22,.786);
cuffEdge(edge,[[-.499,.138,.429],[-.381,.024,.51],[-.219,-.037,.507],[-.14,-.01,.473]],.014);
if(cream||k===75||k===15)for(let j=-1;j<=1;j++)cuffEdge(cream?'cf9d73':b,[[.459,.154*j-.02,-.181],[.533,.168*j,-.039],[.522,.168*j+.014,.109]],.014);
if(metal||k===52){
let panelShape=(u,t)=>{let Y=t-.5,X=u-.5;return [.457+.108*(1-2.36*Y*Y-1.67*X*X),Y*.714-X*.037,X*.616-.036]};
grid(c,12,12,panelShape,false,true);for(let i of [0,1])tube(trim,series(12,t=>panelShape(t,i)),.024);
place([.558,0,-.028],[0,PI/2,0],()=>inlay(trim,O,.169,l))}
if(claw)for(let j=-1;j<=1;j++)carve(nail,[[-.37,j*.27,.255,.069],[-.465,j*.27,.282,.103],[-.532,j*.27,.176,.073],[-.508,j*.255,.057,.004]],[0,1,0],11);
}
function opened(){
let body=loft(base,[[-.358,.091,.037,0,.051],[-.315,.356,.124,.011,.041],[-.237,.475,.173,.019,.036],[-.114,.503,.211,.014,.032],[.053,.454,.236,.021,.012],[.205,.371,.207,.015,-.018],[.295,.312,.189,.014,-.029],[.39,.224,.142,.01,-.044],[.431,.04,.037,0,-.05]],24,.763);
carve(base,[[.084,.217,.046,.053,.042],[.259,.153,.101,.171,.164],[.402,.069,.198,.187,.183],[.562,.042,.32,.153,.164],[.641,-.018,.421,.131,.132],[.642,-.1,.481,.107,.094],[.606,-.149,.503,.067,.062],[.586,-.165,.509,.004,.004]],[0,1,0],18,.782);
cuffEdge(edge,[[.309,-.16,.224],[.186,-.064,.245],[.17,.061,.234],[.101,.167,.193]],.014);
cuffEdge(edge,[[-.428,-.163,.145],[-.218,-.137,.226],[.003,-.146,.237],[.101,-.218,.199]],.011);
if(metal||k===52){place([0,.009,-.189],[0,PI,0],()=>{oval(c,O,[.369,.279,.103],[],.63);inlay(trim,[0,0,.094],.162,l)})}
for(let j=0;j<3;j++){
group='finger'+j;
let side=j-1,reach=[.436,.567,.502][j],r=[.164,.183,.175][j],spread=[-.147,-.037,.109][j],depth=[.363,.438,.377][j];
let pointF=(t,v,z,rx,ry=rx)=>[.281*side+spread*t-.049*t*t*t*side,-.129-reach*v+.049*t**5,z,r*rx,r*ry];
let skin=carve(base,[pointF(0,-.071,.036,.679),pointF(.064,.086,.032,1),pointF(.314,.432,.062,1.023),pointF(.489,.686,.098,.978),pointF(.75,.898,.187,.909),pointF(.932,1,depth*.859,.839),pointF(1,.986,depth+.032,.741),pointF(.995,.936,depth+.104,.507),pointF(.956,.893,depth+.126,.006)],[0,0,1],18,.787,4);
if(metal||k===52){trimBand(trim,skin,.426,.016);trimBand(edge,skin,.468,.012)}
if(claw)carve(nail,[pointF(.966,1.095,depth-.032,.416),pointF(.992,1.151,depth+.074,.584),pointF(.969,1.052,depth+.183,.359),pointF(.853,.905,depth+.259,.009)],[0,1,0],12);
}
}
for(let s of [-1,1]){
if(s===1&&k===6)continue;
cuff(s);group='hand'+s;
if(s===-1)place([-1.84,1.89,1.052],[],()=>local(p=>mul(p,k===52?1.163:1),opened));
else place([1.98,2.225,1.28],[],()=>local(p=>mul(p,k===52?1.224:k===75?1.091:1),grip));
}
}

// Coordinates of the grip are shared by the hand, the object and the exported rig.
const GRIP=[1.98,2.225,1.28];
const armBook=[
'ace Bengala do ás|briar Rosa de espinhos|orrery Astrolábio|film Rolo de cinema|puppet Cruz de marionete',
'wheel Chave de pista|none Canhão de íons|shard Lança prismática|crook Cajado do Nilo|stick Joystick',
'none Medusa|none Tentáculo|saber Sabre de abordagem|trident Tridente de coral|none Maré',
'katana Katana lunar|pole Naginata|pearl Pérola do dragão|bell Sino de raposa|bolt Para-raios',
'none Eclipse|sun Disco solar|sat Antena orbital|none Singularidade|comet Estrela cadente',
'axe Machado de basalto|urn Porcelana azul|clock Relógio de bolso|crown Cetro real|wings Bastão de serafim',
'bloom Papoula|maw Planta carnívora|cap Cogumelo|cactus Mandacaru|tube Reator químico',
'fork Diapasão|disco Disco de luz|none Lua|baton Batuta|note Clave de fole',
'needle Agulha e linha|sickle Foice de trigo|flake Floco de inverno|none Cristal|skull Relicário',
'pen Pena de tinta|pencil Lápis|wind Chave de corda|fold Leque de papel|voxel Martelo de pixel',
'star Estrela do xerife|ankh Chave da vida|none Magma|blackglass Adaga de vidro|beetle Escaravelho',
'club Cetro de paus|mask Máscara de ópera|void Anel do vazio|jester Guizo duplo|die Dado da sorte',
'none Alma|vial Frasco da peste|halberd Alabarda|bat Asas da noite|lamp Lanterna',
'lion Juba real|none Mariposa|horn Chifres de bronze|none Plumas|none Hipnose',
'maul Malho de forja|magma Pedreira de lava|potion Elixir|ribbon Laços de aurora|key Chave do labirinto',
'none Energia|anchor Âncora|pop Pirulito|none Pinças|none Vitral',
'none Pinças hidráulicas|reap Foice de abóbora|guitar Guitarra|none Flor|ice Martelo de gelo',
'none Lâmpada'].join('|').split('|');
function loadout(k){
let [kind,...name]=armBook[k].split(' '),one=names=>names.split(' ').includes(kind),edge=one('pole katana saber blackglass'),heavy=one('maul ice voxel axe halberd'),short=one('stick wind key bell fork note puppet pencil needle baton pen fold mask sickle');
let len=edge?(k===16?1.572:.757):heavy?1.006:k===74?1.803:short?.864:k===76?1.338:k===82?1.772:one('club die ace briar film clock crown star')?1.972:1.826;
let top=one('katana pole')?2.431:edge?2.031:k===82?2.134:heavy?1.814:short?1.636:one('anchor pop reap')?2.13:one('trident shard')?2.03:one('ace film stick club clock die')?1.391:1.795;
return {kind,name:name.join(' '),edge,heavy,len,top,short,one}}
function holdItem(mesh,M,p,F,nod,hp){
let {len,edge,heavy,short,kind}=mesh.tool,k=mesh.variant;
let center=point(M.hand1,GRIP);
let show=S(p.twirl)*.71+.23*(1-C(p.twirl)),roll=-(edge?.471:heavy?.303:k===82?.293:k===76?.196:short?.226:.117)+.053*nod-.081*p.spread-.054*p.rod;
let swing=.57*show+.134*p.salute-.136*p.brace;
let yaw=p.turn+.471*p.twist+.089*S(2*F),lean=.089+.079*S(F*3+.4)+.315*p.rod+.222*(1-C(p.twirl))+.132*p.brace;
roll+=swing;
roll=Math.min(roll,edge?.037:.105);
let rel=rot(sub(hp,center),0,-yaw,0);
// Limit the swing near the face and account for the lower corners of the guitar.
let blend=(a,b,r=.075)=>Math.max(a,b)+Math.max(0,r-abs(a-b))**2/(4*r);
for(let i=0;i<2;i++){
let h=mesh.tool.top,px=-S(roll)*h-rel[0],dy=C(roll)*C(lean)*h-rel[1],dz=C(roll)*S(lean)*h-rel[2];
let clearance=h>.95?1.974:1.63,rr=Math.hypot(px,dy,dz);
roll-=cl((clearance-rr)*.94)*.713;
roll=Math.max(-1.07,roll);
let wide=k===82?.631:k===76?.132:.11,thick=k===82?.238:k===76?.152:.108;
let projected=len*C(roll)+wide*abs(S(roll)),radius=Math.hypot(projected,thick),y=center[1]-.043;
if(y<radius+.021){
let angle=Math.atan2(thick,projected)+Math.acos(cl(y/radius));
lean=blend(lean,angle*rise(radius-y,-.021,.048),.147);
}}
let tr=affine(I4,GRIP,[lean,yaw,roll],sub(center,GRIP));
M.hand1=M.cane=tr;
}
function armory(k){
let {kind,name,len,top,edge,heavy,short,one}=loadout(k);
if(kind==='none')return;
group='cane';
let a=aqua,b=deep,c=coat,l=light,g=gold,d='141322',w='fff1cf',z='9aacc7',h='fff9e8',red='db3e44',navy='253451';
let wood=one('briar trident cactus maw cap bloom sickle reap horn pen')?'613338':one('maul axe halo ice')?'713526':one('needle fork wrench')?z:one('pop')?w:one('pencil')?'eba337':one('katana pole saber')?b:d;
let metal=one('wheel tube satellite ice fork pencil needle')?z:g;
let level=kind==='guitar'?.674:kind==='anchor'?1.51:kind==='reap'?1.46:kind==='pop'?1.035:kind==='baton'?1.229:edge?.641:short?.804:heavy?1.061:one('trident shard comet wings flake halberd')?1.035:one('ace film clock club die star')?.748:.891;
let pos=[0,level,0];
function hoop(col,p,r,t=.034,ratio=1){ring(col,p,r,r*ratio,t,[PI/2],32)}
function face(col,p,r,dep=.12,n=32){drum(col,p,r,dep,r,1,n,1,[PI/2])}
function bolt(p,r,mat=metal){face(d,p,r,.06);face(mat,plus(p,[0,0,.031]),r*.69,.038,12)}
function leaf(col,path,width=.1,tip=.004,normal=[0,0,1]){
let sizes=path.map((p,j)=>[...p,j===0?width*.43:j===path.length-1?tip:width*Math.pow(S(j*PI/(path.length-1)),.71),j===path.length-1?.004:width*.449]);carve(col,sizes,normal,12,.827)}
function stripe(col,y,r,h=.057){drum(col,[0,y,0],r,h,r,1,22,.936)}
function surface(col,coords,thickness=.12,bead=null){
let mid=mul(coords.reduce((p,v)=>plus(p,v),[0,0]),1/coords.length),n=coords.length;
let ringAt=(f,z)=>coords.map(p=>[...lerp(mid,p,f),z]);
let rows=[ringAt(.017,-thickness*.59),ringAt(.913,-thickness*.5),ringAt(1,-thickness*.251),ringAt(1,thickness*.251),ringAt(.913,thickness*.5),ringAt(.018,thickness*.59)];
grid(col,n,5,(u,v,i,j)=>rows[j][i]);if(bead)tube(bead,[...rows[4],rows[4][0]],.013)}
function fang(col,y,span,dy,size=.101){
duo(s=>leaf(col,[[s*.038,y,0],[s*span*.55,y+.156,0],[s*span,y+dy*.69,0],[s*span*.971,y+dy,0]],size))}
function crystal(col,p,r,hh,side=7){place(p,[],()=>lat(col,[[-hh*.52,0],[-hh*.237,r*.86],[hh*.107,r],[hh*.312,r*.69],[hh*.509,0]],side))}
function petals(r,n,col,off=0){for(let i=0;i<n;i++)place([0,0,off],[0,0,i*T/n],()=>{leaf(i%2?col:a,[[0,.028,0],[.022,r*.44,.045],[.052,r*.77,.057],[.06,r,.025]],r*.229);if(i%2===0)cuffEdge(l,[[0,.104,.058],[.015,r*.52,.119],[.053,r*.901,.092]],.013)})}
function sphere(col,p,r){oval(col,p,[r,r,r],[],.952,22)}
place(GRIP,[],()=>{
let thick=heavy?.121:kind==='pop'?.094:kind==='guitar'?.093:short?.077:.085;
let end=-len,shank=kind==='guitar'?-.642:end+.139;
loft(wood,[[shank-.057,.041,.041],[shank,.084,.084],[shank+.063,thick,thick],[-.53,.112,.112],[-.443,.131,.126],[.431,.135,.131],[.519,thick+.017,thick+.017],[level-.016,thick+.015,thick+.015],[level+.057,thick*.779,thick*.779]],20,kind==='guitar'?.54:.913,2);
if(kind!=='guitar'){
let foot=loft(metal,[[end,.022,.022],[end+.026,.081,.081],[end+.071,.099,.099],[end+.19,.104,.104],[end+.235,.088,.088]],20,.882);
stripe(b,end+.124,.105,.034);
if(!short&&!edge&&len>1.5){
for(let i=0;i<2;i++)stripe(i?metal:a,end+.268+.06*i,.099,.022);
if(one('ace club film clock mask crown pearl jester die star')){for(let s of [-1,1])cuffEdge(metal,[[.004,end+.462,.086],[.048*s,end+.575,.082],[0,end+.732,.086]],.017)}
else if(one('briar trident cactus maw cap bloom sickle reap')){let vine=series(28,t=>[.097*S(10*t),-.591+(end+.925)*t,.096*C(10*t)]);tube(a,vine,.026);for(let i of [5,15,21]){let p=vine[i],s=i===15?1:-1;leaf(b,[p,plus(p,[.113*s,.074,.027]),plus(p,[.198*s,.257,.01])],.067)}}
else for(let j=0;j<3;j++)stripe(j===1?a:metal,end+.431+j*.063,.091,.024)
}}
for(let s of [-1,1]){stripe(metal,s*.538,.151,.083);stripe(b,s*.593,.12,.039)}
if(kind!=='guitar'&&!edge&&level>.798){stripe(metal,level-.037,.159,.09);stripe(a,level-.113,.131,.035)}
if(kind==='guitar'){
// Grip on the neck. The soundboard and pickups sit below the pinky.
place([0,-1.123,0],[],()=>{
let shape=[[0,-.401],[-.549,-.62],[-.422,-.222],[-.609,.152],[-.333,.115],[-.262,.428],[-.099,.539],[.069,.526],[.228,.391],[.311,.111],[.52,.104],[.61,.351],[.601,-.071],[.447,-.226],[.578,-.646]];
surface(a,shape,.282,l);block(d,[0,.105,.15],.35,.918,.084,[],.36);for(let j=0;j<2;j++)block(metal,[0,.068-.217*j,.211],.329,.119,.05);for(let j=0;j<2;j++)bolt([.304+.094*j,-.184-.118*j,.163],.05,l);
});block(d,[0,.388,0],.261,2.16,.158,[],.355);for(let j=0;j<6;j++)block(z,[0,.606+j*.155,.078],.266,.019,.042);
place([.016,1.751,0],[0,0,-.176],()=>{block(a,O,.416,.595,.178,[],.282);duo(s=>{for(let j=-1;j<=1;j++)bolt([s*.207,.179*j,.112],.061,l)})});
for(let j=-1;j<=1;j++)beam(w,[.066*j,-1.272,.244],[.066*j,1.812,.122],.009,.009,6);return}
if(kind==='anchor'){
hoop(g,[0,1.689,0],.276,.073);
block(metal,[0,.799,0],1.241,.157,.182,[],.349);
duo(s=>{sphere(g,[s*.565,.799,0],.112);
carve(z,[[0,-1.215,0,.142],[s*.361,-1.138,0,.129],[s*.618,-.995,0,.11],[s*.788,-.723,0,.093],[s*.877,-.405,0,.006]]);
surface(z,[[s*.583,-.629],[s*.832,-.342],[s*1.01,-.795],[s*.828,-.72]],.158);
});return}
if(kind==='reap'){
carve('cbd9e8',[[-.111,1.451,0,.112,.084],[.234,1.429,0,.232,.097],[.637,1.319,0,.213,.084],[.979,1.115,0,.174,.072],[1.194,.727,0,.109,.05],[1.168,.353,0,.065,.03],[.966,.026,0,.003,.004]],[0,0,1],16,.668);
cuffEdge(w,[[.123,1.204,.064],[.546,1.121,.07],[.919,.861,.068],[1.058,.425,.057],[.965,.045,.009]],.024);
bolt([0,1.461,.098],.141,a);stripe(g,1.561,.127,.203);return}
if(edge){
let y=.637,L=kind==='katana'?1.831:kind==='pole'?1.759:1.436,dir=kind==='pole'?.342:kind==='blackglass'?.152:.216;
let blade=(t,u,f=1)=>{let W=(kind==='blackglass'?.244:kind==='pole'?.187:kind==='saber'?.144:.113)*(1-.169*t)*(1-smooth((t-.812)/.188)*.99);
return [dir*t*t+u*W,y+L*t+.04*u*(1-t),f*(.063-.051*abs(u))]};
for(let f of [-1,1]){grid(kind==='blackglass'?b:'b8cee0',6,28,(u,t)=>blade(t,u*2-1,f),false,f<0);
grid(kind==='blackglass'?a:h,2,28,(u,t)=>plus(blade(t,.572+.428*u,f),[0,0,.006*f]),false,f<0);
tube(k===15?'ee5449':g,series(26,t=>blade(t,-.741,f)),.018)}
drum(g,[0,.572,0],.314,.085,.337,.736,24,.792);stripe(b,.644,.188,.07);
if(k===12)stitch(g,[[-.192,.559,.03],[-.645,.313,.073],[-.686,-.113,.049],[-.481,-.552,.057],[0,-.608,.017]],.043);
return}
if(kind==='pop'){
face(a,[0,1.392,0],.656,.319);hoop(w,[0,1.392,0],.638,.053);
for(let s of [-1,1])tube(w,series(68,t=>[.579*t*C(14*t)*s,1.392+.579*t*S(14*t),.16*s]),.067,10);
duo(s=>{oval(red,[s*.163,.69,.131],[.181,.106,.061],[0,0,.34*s],.784)});return}
place(pos,[],()=>{
switch(kind){
case 'ace':case 'club':case 'die':{
if(k===0){
loft(g,[[-.105,.093,.093],[-.06,.148,.148],[.021,.156,.156],[.097,.232,.232],[.148,.215,.215],[.16,.078,.078]],26,.9);
crystal('00b184',[0,.318,0],.265,.586,8);
duo(s=>{leaf(g,[[s*.08,.044,0],[s*.222,.173,.016],[s*.292,.304,.017],[s*.278,.462,.018]],.047);
place([0,.303,s*.228],[0,s>0?0:PI,0],()=>inlay(g,O,.154,'b9ffdc'))});
}else if(kind==='club'){
for(let [x,y]of [[0,.456],[-.198,.233],[.198,.233]]){face(g,[x,y,0],.186);face(a,[x,y,.048],.152)}inlay(metal,[0,.19,.119],.132,l)
}else{block(w,[0,.314,0],.542,.542,.542,[],.313);for(let j of [-1,0,1])face(b,[j*.147,.314+j*.147,.276],.037,.012,12);duo(s=>oval(b,[s*.274,.314,0],[.017,.043,.043]))}
break}
case 'briar':case 'bloom':case 'cap':case 'maw':case 'cactus':{
if(kind==='cap'){loft(w,[[0,.116,.101],[.091,.167,.128],[.418,.109,.1]]);oval(a,[0,.426,0],[.502,.303,.426]);for(let i=-2;i<=2;i++)oval(l,[i*.161,.527+.064*C(5*i),.392-.043*i*i],[.058,.043,.039])}
else if(kind==='maw'){oval(b,[0,.403,0],[.386,.419,.276]);oval(d,[0,.424,.189],[.346,.211,.122]);duo(s=>{for(let j=-1;j<=1;j++)beam(w,[j*.151,.426+.148*s,.298],[j*.129,.426+.036*s,.341],.061,.006)})}
else if(kind==='cactus'){carve(b,[[0,0,0,.118],[0,.391,0,.162],[0,.716,0,.141],[0,.821,0,.008]]);duo(s=>{stitch(a,[[0,.168,0],[s*.261,.189,0],[s*.303,.482+.081*s,0]],.091);sphere(g,[s*.303,.482+.081*s,0],.083)})}
else{place([0,.373,0],[],()=>{if(k===1)rose(O,.412);else{petals(.505,7,'ff8b7b');sphere(d,[0,0,.129],.162);sphere(g,[0,0,.226],.094)}})}
if(!['cap','cactus'].includes(kind))duo(s=>leaf('3e9065',[[0,-.031,0],[s*.223,.03,.041],[s*.364,.129,.046],[s*.458,.259,0]],.104));break}
case 'orrery':case 'pearl':case 'void':case 'sat':case 'disco':case 'comet':{
let p=[0,.441,0];hoop(metal,p,.432,.038);sphere(kind==='void'?d:kind==='pearl'?l:a,p,kind==='disco'?.355:.256);
if(kind==='comet'){star([0,.444,.227],.346,g,[],5);leaf(a,[[-.383,.372,0],[-.444,.68,0],[-.26,.91,0],[.166,1.092,0]],.094)}
else if(kind==='sat')duo(s=>{block(b,[s*.526,.437,0],.227,.504,.092);for(let j=-1;j<=1;j++)block(l,[s*.526,.437+j*.152,.041],.204,.032,.033)})
else if(kind==='disco'){for(let j=-1;j<=1;j++){ring(l,[0,.441+j*.148,0],.352-.032*j*j,.353-.031*j*j,.016);ring(l,p,.356,.356,.017,[0,0,PI/2+.738*j])}}
else{ring(kind==='void'?l:metal,p,.542,.513,.026,[.319,0,.527]);sphere(l,[.388,.664,.249],.079);if(k===17)fang(g,.046,.535,.856,.091)}
break}
case 'film':case 'clock':case 'wheel':case 'sun':case 'star':case 'flake':{
let y=k===3||k===27?.32:.421,r=k===3||k===27?.35:.41;face(kind==='wheel'?d:metal,[0,y,0],r,.174);face(kind==='clock'?w:kind==='sun'?a:b,[0,y,.091],r*.836,.062);
if(k===3){for(let j=0;j<5;j++){let t=j*T/5;face(metal,[.18*S(t),y+.18*C(t),.126],.079,.032)}}
else if(k===27){for(let j=0;j<12;j++)face(b,[.242*S(T*j/12),y+.242*C(T*j/12),.128],.017,.018,8);tube(d,[[-.104,y+.076,.159],[0,y,.159],[.049,y+.206,.159]],.022)}
else if(k===5){cog([0,y,.133],.289,a,7);for(let j=0;j<14;j++)place([0,y,0],[0,0,T*j/14],()=>block(z,[0,r,0],.092,.059,.156))}
else{star([0,y,.169],r*.857,k===42?l:metal,[],k===50?5:8);if(k!==50)place([0,y,-.043],[],()=>petals(.563,k===42?6:10,metal))}
bolt([0,y,.189],.073,l);break}
case 'puppet':case 'wind':case 'key':case 'needle':case 'fork':case 'note':case 'bell':case 'stick':case 'baton':case 'pencil':case 'pen':case 'sickle':{
if(kind==='puppet'){duo(s=>{block(metal,[0,.124,0],.971,.091,.092,[0,s*.613,0]);stitch(l,[[s*.364,.121,.275],[s*.373,.024,.282],[s*.345,-.133,.294]],.012);sphere(a,[s*.345,-.133,.299],.047)})}
if(kind==='stick'){stripe(g,.213,.164,.365);sphere('ff4257',[0,.441,0],.284)}
if(kind==='wind')duo(s=>hoop(g,[s*.19,.278,0],.201,.057));
if(kind==='key'){hoop(g,[0,.32,0],.285,.072);block(metal,[.175,-1.482,0],.41,.109,.115);for(let j=0;j<2;j++)block(metal,[.341-.134*j,-1.403,0],.085,.186,.085)}
if(kind==='needle'){hoop(z,[0,.321,0],.122,.046,2.56);stitch(a,[[-.277,.08,.151],[0,.38,0],[.27,.54,-.036],[.471,.147,.018],[.351,-.323,.012]],.036)}
if(kind==='fork'){duo(s=>{stitch(z,[[0,0,0],[s*.224,.166,0],[s*.226,.734,0]],.068);stripe(a,.053,.118)})}
if(kind==='note'){stitch(g,[[0,-.03,0],[0,.634,0],[.432,.729,0],[.423,.138,0]],.054);for(let j=0;j<2;j++)oval(a,[j*.43-.112,.019+j*.117,0],[.174,.11,.079],[0,0,.357])}
if(kind==='bell'){loft(g,[[0,.074,.074],[.133,.14,.14],[.174,.379,.379],[.225,.391,.391],[.331,.305,.305],[.563,.24,.24],[.659,.027,.027]]);stripe(a,.284,.346);hoop(g,[0,.699,0],.088,.025)}
if(kind==='baton'||kind==='pencil'){carve(w,[[0,-.106,0,.088],[0,.132,0,.093],[.026,.481,0,.009]]);if(k===46)beam(d,[.02,.33,0],[.026,.481,0],.044,.003)}
if(kind==='pen'){leaf(c,[[0,0,0],[.107,.319,.047],[.268,.677,0],[.601,.967,0]],.192);stitch(metal,[[0,0,.117],[.157,.451,.124],[.465,.903,.083]],.021)}
if(kind==='sickle')leaf(w,[[0,0,0],[.236,.271,0],[.334,.562,0],[0,.763,0],[-.327,.719,0]],.136);
break}
case 'axe':case 'maul':case 'ice':case 'voxel':case 'halberd':{
block(k===84?'759ecf':d,[0,.261,0],.636,.577,.487,[],k===49?.156:.416);
duo(s=>{if(kind==='axe'||kind==='halberd'){surface(z,[[s*.193,.439],[s*.711,.743],[s*.631,.279],[s*.815,-.194],[s*.214,.112]],.173,l)}
else{block(k===84?l:metal,[s*.434,.268,0],.303,.728,.623,[],k===49?.139:.358);block(k===84?'7fcbf5':b,[s*.606,.272,0],.123,.579,.507,[],.249)}
});if(kind==='halberd')crystal(w,[0,.754,0],.133,.661);if(k===49){for(let j=-1;j<=1;j++)block(j===0?l:a,[j*.157,.269,.252],.14,.14,.058)}else inlay(metal,[0,.274,.263],.217,l);break}
case 'tube':case 'vial':case 'potion':case 'lamp':{
if(kind==='lamp'||kind==='tube'){
loft(k===64?'ffde69':a,[[0,.155,.155],[.133,.251,.251],[.566,.237,.237],[.66,.164,.164]],16,.742);
for(let y of [.089,.625])stripe(metal,y,.298,.088);
for(let j=0;j<5;j++){let u=T*j/5;stitch(d,[[.252*S(u),.091,.252*C(u)],[.267*S(u),.35,.267*C(u)],[.252*S(u),.644,.252*C(u)]],.026)}
if(k===64)hoop(metal,[0,.733,0],.146,.034)
}else{sphere(a,[0,.324,0],.326);stripe(b,.642,.155,.269);stripe(g,.713,.195,.084);stripe('bc703f',.807,.121,.123);duo(s=>leaf(metal,[[0,.013,.014],[s*.276,.139,0],[s*.366,.352,0],[s*.293,.519,0]],.056));oval(l,[-.109,.398,.284],[.063,.098,.027])}
break}
case 'crook':case 'ankh':{
if(k===51){hoop(g,[0,.601,0],.206,.069,1.343);block(g,[0,.262,0],.847,.104,.136);stripe(metal,.152,.077,.371);inlay(b,[0,.291,.082],.131,l)}
else{let arc=[[0,-.03,0],[0,.664,0],[.206,.871,0],[.514,.754,0],[.477,.446,0]];stitch(g,arc,.103,28);stripe(b,.355,.111,.133);stripe(a,.167,.11,.079);sphere(l,[.473,.398,0],.11)}
break}
case 'crown':case 'lion':case 'skull':case 'beetle':case 'mask':case 'jester':case 'bat':case 'horn':{
if(kind==='horn'||kind==='bat'){duo(s=>leaf(k===67?w:b,[[0,.174,0],[s*.261,.203,0],[s*.509,.441,0],[s*.494,.813,0]],.135));if(k===63)duo(s=>surface(a,[[s*.095,.153],[s*.274,.524],[s*.57,.647],[s*.47,.182],[s*.351,.27],[s*.294,.106]],.109,metal));crystal(a,[0,.303,0],.184,.616)}
else if(kind==='crown'){stripe(g,.169,.309,.336);stripe(b,.171,.318,.124);for(let j=0;j<6;j++){let ang=T*j/6;place([.247*S(ang),.277,.247*C(ang)],[0,ang,0],()=>{leaf(g,[[0,0,0],[0,.153,.103],[0,.353,.144]],.113);sphere(l,[0,.353,.144],.053)})}}
else if(kind==='jester'){duo(s=>{leaf(s>0?a:b,[[0,0,0],[s*.144,.402,0],[s*.327,.614,0],[s*.464,.319,0]],.169);sphere(metal,[s*.464,.302,0],.106)});sphere(l,[0,.075,.121],.121)}
else if(kind==='beetle'){oval(d,[0,.408,0],[.289,.428,.238]);duo(s=>oval(a,[s*.146,.301,.188],[.131,.286,.067],[0,0,-.332*s]));sphere(metal,[0,.664,.103],.133)}
else{let mask=k===56,mat=k===65?g:w;
if(k===65)place([0,.347,-.02],[],()=>petals(.567,10,g));
oval(mat,[0,.377,0],[.301,.342,.203],[],.762);duo(s=>oval(d,[s*.121,.426,.194],[.087,.062,.041],[0,0,s*.369]));if(k===44){block(mat,[0,.113,0],.322,.247,.192);for(let s of [-1,1])block(d,[s*.058,.105,.1],.028,.135,.021)}
if(mask)stitch(red,[[-.132,.249,.17],[0,.205,.194],[.132,.249,.17]],.022);
if(k===65)sphere(b,[0,.267,.189],.087)}
break}
default:{
if(kind==='bolt'){surface(l,[[0,0],[-.118,.022],[.052,.343],[-.209,.36],[.186,.913],[.069,.548],[.342,.549]],.159,metal)}
else if(kind==='trident'){for(let j=-1;j<=1;j++){let p=[j*.417,.676-.119*abs(j),0];stitch(g,[[0,0,0],[j*.346,.144,0],p],.057);crystal(a,plus(p,[0,.131,0]),.104,.424)}}
else if(kind==='wings'||kind==='ribbon'){for(let j=0;j<3;j++)fang(j%2?l:a,.081+.149*j,.481-.055*j,.51,.076);crystal(g,[0,.407,.062],.157,.793)}
else{crystal(kind==='magma'?'ff6923':a,[0,.48,0],.284,.956);fang(metal,.021,.291,.541,.077);if(k===71)crystal(b,[0,.207,.191],.132,.332)}
}
}
})
})
}

// Keep a visible pocket of air between the magic and the moving fingertips.
function clearPalm(orb,hand,palm,head,mesh,p,id,F,t){
let k=mesh.variant,base=point(palm,[-1.89,1.568,1.115]),h=([78,80].includes(k)?1.481:k===52?1.394:1.141)+(mesh.game?-.194:0);
let flying=cl(Math.max(p.card,id===2&&isFive(k)?hold(t/4.8,.124,.354,.564,.828):0,id===6?hold(t,0,.878,1.92,2.77):0));
let strength=1-flying,normal=rot([-.023,0,.046],0,p.turn);
let floor=base[1]+h+.046*S(F*4+.111)+.105*p.flash;
let q=plus(base,normal);q[1]=floor;
let out=lerp(orb,q,.764*strength);
let v=sub(out,head),r=Math.hypot(...v);
if(r<1.778&&r>.001)out=plus(head,mul(v,(r+(1.778-r)*strength)/r));
return out
}
function tricks(k){
let a=aqua,l=light,m=gold,b=deep,c=coat,w='fff3d6',d='191630',h='ffcd5d',z='8c9fba',red='ed324c';
let rebuild=[10,11,13,14,17,18,20,24,26,28,29,30,32,34,35,36,37,40,41,43,45,46,48,49,50,51,53,54,55,57,58,59,60,61,63,64,65,66,67,68,69,70,71,72,73,74,76,77,78,79,80,81,83,84,85].includes(k);
if(rebuild)pieces=pieces.filter(p=>p.group!=='power');
group='power';
const hoop=(col,p,r,size=.028,ang=0)=>ring(col,p,r,r,size,[PI/2,ang,0],34);
function drop(col,p,r){oval(col,p,[r,r,r],[],.96,19)}
function spike(col,path,r){carve(col,path.map((p,i)=>[...p,r*(.018+.982*S(PI*i/(path.length-1))**.79)]),[0,0,1],12)}
function swirl(col,n,r,d,turns=1.194,ofs=0){for(let j=0;j<n;j++){let u=j*T/n;let path=series(28,t=>{let v=turns*T*t+u;return [t*r*C(v),t*r*S(v),ofs+.173*(1-t)]});tube(j%2?l:col,path,series(28,t=>.006+d*S(PI*t)),8)}}
function potion(){
loft(k===61?'7ab439':a,[[-.425,.012,.009],[-.381,.238,.201],[-.247,.358,.329],[-.059,.341,.313],[.136,.207,.191],[.222,.139,.139],[.36,.142,.142]],24,.91);
drum('ae7046',[0,.396,0],.13,.161,.122);ring(m,[0,.326,0],.164,.164,.041);
oval('fff6c7',[-.168,-.028,.263],[.069,.094,.047]);for(let i=0;i<4;i++)drop(l,[.117+.072*S(i*3.4),-.179+.089*i,.289-.011*i],.042-.005*i)}
if(k===10){drop(b,O,.367);for(let j=0;j<5;j++){let t=j*1.19;drop(l,[.417*C(t),.417*S(t),.071],.081);hoop(a,[.417*C(t),.417*S(t),.071],.11,.013)}star([0,0,.357],.173,l)}
if(k===11||k===14||k===69){swirl(a,k===69?2:4,.547,k===11?.077:.059,k===69?1.449:.774);drop(l,[0,0,.196],.128)}
if(k===17||k===28||k===29||k===65){
drop(k===17?w:b,O,.31);ring(m,O,.399,.421,.039,[.327,0,.347]);for(let j=0;j<6;j++){let t=T*j/6;place(O,[0,0,t],()=>{if(k===65||k===28)gem(j%2?a:m,[0,.431,0],.131);else drop(j%2?a:m,[0,.438,.033],.049)})}
if(k===28)star([0,0,.34],.219,l,[],5);if(k===65){for(let s of [-1,1])oval(m,[s*.092,.102,.312],[.059,.09,.036],[0,0,s*.2]);oval(m,[0,-.092,.287],[.148,.102,.047])}
if(k===29)hoop(l,O,.51,.024)}
if(k===18||k===41||k===60||k===68||k===71){
let fire=(col,s,p)=>place(p,[0,0,-.181],()=>local(x=>mul(x,s),()=>{carve(col,[[0,-.403,0,.009],[.019,-.314,0,.203],[0,-.117,0,.312],[-.034,.092,0,.234],[.087,.326,0,.131],[.038,.568,0,.004]],[0,0,1],18)}));
fire(k===68?'f5451f':a,1,O);fire(l,.568,[0,-.154,.186]);for(let s of [-1,1])fire(k===18?m:l,.327,[s*.353,.106,.022]);
if(k===60)duo(s=>oval(d,[s*.083,-.152,.347],[.035,.083,.031]))
}
if(k===20||k===37||k===57){drop(d,O,.371);hoop(k===20?'ffba44':a,[0,0,0],.418,.039);if(k===37)stitch(m,series(16,t=>[-.316*C(3.779*(t-.5)),.356*S(3.779*(t-.5)),.227]),.082);if(k===57)ring(l,O,.587,.39,.021,[.511,.522,.628]);if(k===20)star([.312,.301,.088],.173,l)}
if(k===24){star(O,.488,l,[],5);for(let i=0;i<3;i++)spike(i%2?a:m,[[-.136,.031-.113*i,0],[-.426,.121-.118*i,0],[-.686,.37-.098*i,0]],.051)}
if(k===13||k===26||k===30||k===83){
let n=k===26?8:k===30?5:6;for(let j=0;j<n;j++)place(O,[0,0,j*T/n],()=>{oval(j%2?a:k===30?'ffa157':l,[0,.252,-.006],[.172,.264,.111],[.274,.126,.089],.951);cuffEdge(m,[[0,.103,.051],[.038,.234,.114],[.024,.386,.116]],.015)});drop(k===30?d:m,[0,0,.091],.191);
if(k===30)for(let i=0;i<6;i++)drop(m,[.121*S(i*1.047),.121*C(i*1.047),.231],.034)}
if(k===32){loft(w,[[-.456,.016,.016],[-.421,.144,.157],[-.206,.151,.123],[.094,.083,.09]]);oval(a,[0,.098,0],[.488,.311,.443]);for(let j=0;j<7;j++)drop(l,[.342*S(j*2.1),.153+.123*C(9*j),.307*C(2.1*j)],.082)}
if([34,61,72].includes(k)){potion();if(k===34)for(let j=0;j<3;j++)place([0,-.112,.34],[0,0,j*T/3],()=>oval(d,[0,.101,0],[.077,.091,.03]));if(k===72)star([0,-.127,.353],.161,w)}
if(k===35||k===36){if(k===35){faceDisc(d,.444);for(let j=0;j<3;j++)hoop(j===1?z:a,[0,0,.049],.291+j*.053,.011);faceDisc(a,.195,.069);faceDisc(m,.061,.14)}
else{drop(b,O,.404);for(let j=-2;j<=2;j++)for(let i=0;i<12;i++)place(O,[0,i*T/12,0],()=>{let t=j*.447;block([l,a,m,'fb76de'][(j+i+4)%4],[0,.421*S(t),.421*C(t)],.167*C(t),.146,.044,[-t,0,0])})}}
function faceDisc(col,r,q=0){drum(col,[0,0,q],r,.092,r,1,32,1,[PI/2])}
if(k===40){drum(a,O,.229,.576);for(let s of [-1,1])drum(m,[0,.313*s,0],.301,.067);for(let j=-3;j<4;j++)ring(j%2?l:b,[0,.068*j,0],.231,.231,.024);beam(w,[.143,-.417,.229],[.464,.431,.229],.026,.006)}
if([43,53,78,79,84].includes(k)){let color=k===53?b:a;lat(color,[[-.518,0],[-.091,.319],[.21,.301],[.452,0]],6);for(let s of [-1,1]){let x=s*.289;place([x,-.125,0],[0,0,-s*.457],()=>lat(l,[[-.242,0],[.052,.139],[.326,0]],6))}if(k===79||k===78)hoop(m,O,.499,.021);if(k===84)snow([0,0,.316],.19,w)}
if(k===45||k===63){oval(b,O,[.389,.361,.306]);duo(s=>{oval(l,[s*.146,.049,.269],[.07,.045,.044],[0,0,s*.314]);if(k===63)spike(red,[[s*.211,.121,.079],[s*.434,.219,.073],[s*.604,.439,0]],.104)});if(k===45)for(let j=-1;j<=1;j++)drop(c,[j*.244,-.377+.064*j,.014],.091-.036*j)}
if(k===46){place(O,[0,0,-.541],()=>{drum(a,O,.127,.768,.127,1,6);drum(w,[0,.455,0],.032,.212,.124,1,6);drum(d,[0,.581,0],.01,.077,.046);drum(m,[0,-.401,0],.138,.111);drum('ec8083',[0,-.533,0],.126,.157)})}
if(k===48){duo(s=>{panel(w,[[0,-.311,0],[s*.606,.413,-.094],[s*.086,.201,.216]],.036);panel(a,[[0,-.311,0],[s*.606,.413,-.094],[s*.345,-.072,.166]])})}
if(k===49){let rows=['0110110','1111111','1111111','0111110','0011100','0001000'];rows.forEach((row,j)=>row.split('').forEach((v,i)=>{if(+v)block(j===1&&i===1?w:a,[(i-3)*.124,(2.5-j)*.124,0],.126,.127,.203)}))}
if(k===50||k===51){faceDisc(m,.437);faceDisc(b,.357,.035);hoop(m,[0,0,.074],.386,.023);if(k===50)star([0,0,.108],.31,l,[],5);else{eyeGem([0,0,.122],.26,l)}}
if(k===54||k===66){duo(s=>{for(let j=0;j<2;j++){let p=[s*.237,.124-j*.289,0];oval(j?a:l,p,[.172,.309-j*.066,.089],[0,0,-s*(.855-1.675*j)],.827);drop(b,[p[0],p[1],.081],.083)}});oval(m,O,[.108,.341,.116])}
if(k===55){spell(0);for(let j=0;j<3;j++)drop(b,[.119*S(j*T/3),.119*C(j*T/3),.163],.115)}
if(k===58){duo(s=>spike(s>0?m:a,[[0,-.164,0],[s*.212,.356,0],[s*.354,.461,0],[s*.442,.044,0]],.129));duo(s=>drop(l,[s*.442,.044,0],.094));drop(a,[0,-.21,0],.191)}
if(k===59){block(w,O,.692,.692,.692,[],.346);
for(let [i,angle] of [[5,[]],[2,[0,PI]],[3,[0,PI/2]],[4,[0,-PI/2]],[1,[PI/2]],[6,[-PI/2]]])place(O,angle,()=>{for(let [x,y] of (i%2?[[0,0]]:[]).concat(i>=2?[[-1,-1],[1,1]]:[],i>=4?[[-1,1],[1,-1]]:[],i===6?[[1,0],[-1,0]]:[]))oval(i===1?a:b,[.164*x,.164*y,.343],[.055,.055,.022],[],1,12)})}
if(k===67||k===70){duo(s=>{if(k===70){block(d,[s*.188,0,0],.348,.246,.253,[0,0,.112*s]);block(gold,[s*.25,0,0],.149,.312,.292,[0,0,.112*s])}else spike(m,[[s*.081,-.143,0],[s*.339,.02,0],[s*.502,.437,0]],.159)});star([0,0,.152],.281,l)}
if(k===73)for(let j=-1;j<=1;j++)tube([a,l,'ed90ff'][j+1],series(21,t=>[t-.5,j*.173+.152*S(t*6.11+j*.707),.132*C(PI*t+j)]),.06);
if(k===74){for(let j=1;j<=4;j++)place(O,[0,0,j*PI/2],()=>tube(j%2?a:m,[[-.412,.341,0],[.351,.341,0],[.351,.021,0],[.18,.021,0],[.18,.14,0]],.035));drop(l,O,.067)}
if(k===76){hoop(w,O,.402,.073);for(let j=0;j<4;j++)place(O,[0,0,j*PI/2],()=>tube(red,series(9,t=>[.402*S((t-.5)*.51),.402*C((t-.5)*.51),0]),.08))}
if(k===77||k===81){for(let j=0;j<9;j++){let t=T*j/9;oval(k===77?'ff244f':j%2?'ff7312':'ff8a19',[.168*S(t),0,.168*C(t)],[.226,.36,.223])}
spike('6aa243',[[0,.288,0],[.046,.459,0],[.269,.521,0]],.086);if(k===81){duo(s=>panel(d,[[s*.041,.024,.396],[s*.243,.119,.344],[s*.143,-.033,.384]]));stitch(d,[[-.199,-.134,.328],[-.061,-.191,.362],[.011,-.139,.37],[.074,-.188,.366],[.206,-.134,.336]],.03)}}
if(k===64||k===80||k===85){hoop(m,O,.427,.044);if(k===80)cog(O,.438,a,9);if(k===85)star([0,0,.021],.376,l,[],6);if(k===64){drop(h,O,.209);duo(s=>leafRay(s))}}
function leafRay(s){spike(l,[[s*.087,0,0],[s*.289,.062,.041],[s*.604,.189,0]],.067)}
}

function puppetPack(k,game){if(!legacy&&pieces.some(p=>p.group==='hand-1'))detail(k,game);
if(!unpolished&&pieces.some(p=>p.group==='hand-1')){
pieces=pieces.filter(p=>p.group!=='hand-1'&&(p.group!=='hand1'||k===6)&&!p.group.startsWith('finger'));newHands(k,game);if(typeof tailor==='function')tailor(k,game);if(typeof finishKit==='function')finishKit(k,game);if(!prior&&typeof gloveQ==='function'){pieces=pieces.filter(p=>p.group!=='cane'&&([78,80].includes(k)||(!p.group.startsWith('finger')&&p.group!=='hand-1'&&(p.group!=='hand1'||k===6))));gloveQ(k,game);if(typeof armory==='function')armory(k);if(typeof tricks==='function')tricks(k);}}
let ids=[],ranges=[],joints=[],start=0;
for(let part of pieces){
let id=ids.indexOf(part.group);if(id===-1)id=ids.push(part.group)-1;
let n=part.pos.length;for(let i=0;i<n;i++)joints.push(id);
let prev=ranges.at(-1);if(prev&&prev.id===id)prev.n+=n;else ranges.push({id,start,n});start+=n}
let p=pack();p.ranges=ranges;p.ids=ids;p.joints=new Uint8Array(joints);p.variant=k;p.game=game;p.rev=!prior;p.grip=p.ids.includes('cane');if(p.rev&&p.grip&&typeof loadout==='function')p.tool=loadout(k);
p.bindPos=p.pos.slice();p.bindNorm=p.norm.slice();p.matrices=new Float32Array(ids.length*16);return p}

const clips=[['No lobby',8],['Entrada',3.95],['Ilusionismo',4.8],['Travessura',4.4],['Aplausos',4.7],['Impacto',1.65],['Finalização',2.8]];
const O=[0,0,0],AX=[[1,0,0],[0,1,0],[0,0,1]],I4=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
function vector(m,[x,y,z]){return [m[0]*x+m[4]*y+m[8]*z,m[1]*x+m[5]*y+m[9]*z,m[2]*x+m[6]*y+m[10]*z]}
function point(m,p){let v=vector(m,p);return [v[0]+m[12],v[1]+m[13],v[2]+m[14]]}
function affine(parent,pivot=O,angles=O,delta=O,size=1){
let out=[];for(let j=0;j<3;j++)out.push(...vector(parent,mul(rot(AX[j],...angles),typeof size==='number'?size:size[j])),0);
out.push(...sub(point(parent,plus(pivot,delta)),vector(out,pivot)),1);return out}
const smooth=t=>(t=cl(t),t*t*(3-2*t)),rise=(x,a,b)=>smooth((x-a)/(b-a)),bump=(x,a,b,c)=>rise(x,a,b)*(1-rise(x,b,c)),hold=(t,a,b,c,d)=>rise(t,a,b)*(1-rise(t,c,d));
function intent(id,t){
let p={};let b=(a,m,e)=>bump(t,a,m,e),w=(a,m,n,e)=>hold(t,a,m,n,e),r=(a,m)=>rise(t,a,m);
if(id===1){
let open=w(.54,1.27,1.56,2.29),dip=b(.99,1.405,1.696),bow=w(1.9,2.5,2.83,3.64);
p={jump:.468*b(.37,.926,1.395)+.082*b(1.46,1.66,1.9),down:.311*b(.01,.419,.782)+.35*dip+.137*bow,turn:-.43*b(.04,.44,.811)+T*r(.399,1.418)+.129*b(1.225,1.492,1.866),hat:.51*b(.83,1.4,1.88)+.09*b(1.83,1.99,2.2),head:.54*b(.62,1.141,1.643)-.189*b(1.45,1.681,1.99),tilt:.16*b(.61,1.41,2.21),spread:.925*open,twist:.22*bow,lean:.525*bow+.186*dip-.149*open,chin:.524*w(2.07,2.61,2.87,3.72),reach:-.966*bow,rod:.58*bow,flash:b(.71,1.476,2.421),lift:.185*open,flutter:open}
}else if(id===2){
let prep=b(.008,.697,1.27),strike=w(.743,1.335,1.86,2.794),loft=w(1.008,1.561,3.224,3.829),snap=b(2.632,3.126,3.355),catching=b(3.281,3.54,3.925);
p={shift:.296*prep-.337*strike+.21*catching,down:.268*prep+.21*catching,lean:.206*prep-.231*strike+.14*catching,twist:.416*prep-.48*strike+.209*snap,tilt:-.19*prep+.157*strike-.128*catching,look:-.782*w(.19,.722,1.421,2.41)+.346*b(1.91,2.41,2.986)-.584*b(2.72,3.28,4.04),chin:.317*prep-.44*loft+.27*catching,head:.243*loft,reach:-.743*prep+.288*strike-.414*snap,spread:.32*strike,elbow:.491*strike-.562*catching-.382*prep,rod:.517*strike-.318*prep,card:loft,flash:loft+.61*catching,blink:catching,flutter:loft,arc:r(1.55,3.292),snap}
}else if(id===3){
let dive=w(.29,1.18,2.404,3.442),peek=w(.915,1.463,1.896,2.723),laugh=w(2.65,3.078,3.992,4.395)*S((t-2.63)*16);
p={shift:-.213*dive,down:.208*dive+.059*laugh,twist:-.213*dive,lean:.234*dive+.047*laugh,roll:.16*dive,look:.412*peek-.42*b(.04,.46,1.092),chin:-.237*peek-.085*laugh,tilt:.418*peek-.242*b(1.839,2.386,2.988),drift:1.068*dive,front:1.268*peek,head:.181*peek+.076*laugh,hat:.486*w(.534,1.229,1.864,2.7)+.136*b(2.61,2.837,3.142),wink:b(1.429,1.624,1.907),grin:.97*peek+.39*laugh,spread:.289*dive,rod:.327*dive,reach:-.894*dive,flutter:.415*dive}
}else if(id===4){
let leap=b(.442,1.004,1.499),bend=b(.012,.428,.849),land=b(1.182,1.543,1.89),win=w(.496,.95,1.253,1.923),wave=w(1.72,2.246,3.548,4.519);
p={jump:.608*leap,down:.356*bend+.31*land,shift:.213*wave,lean:.254*bend-.158*win+.157*land,spread:1.143*win+.29*wave,tilt:.151*win-.213*wave,chin:-.188*win+.138*land,hat:.447*b(.525,1.163,1.828),head:.173*leap+.094*S(t*11)*wave,look:.345*S(5*t)*wave,elbow:.43*wave,rod:wave*(.728+.389*S(8*t)),salute:wave,twirl:T*r(2.056,3.366),step:.609*leap,flutter:win+.393*wave,flash:b(.76,1.423,2.682),grin:wave}
}else if(id===5){
let dash=w(.125,.513,.935,1.392),stop=b(.936,1.185,1.532);
p={shift:-.29*dash+.143*stop,lean:.298*dash-.189*stop,twist:.489*dash,down:.179*dash+.13*stop,flutter:dash,rod:-.477*dash,reach:1.226*dash,chin:-.229*dash+.258*stop,step:.222*dash,tilt:.227*dash,flash:stop,drift:.231*stop}
}
return p}
function animate(mesh,time,id=0,t=0,fade=1,previous=null){
let A=mesh.game&&id===0?{}:variation(mesh.variant,id,t),p=new Proxy({}, {get:(_,key)=>mix(previous?.[key]||0,A[key]||0,fade)});
let M={},g=mesh.game,F=time*PI/4,pulse=S(F*3),sway=S(F),nod=S(F*3-.62),lookAround=g?0:hold(time%8,1.07,1.68,2.57,3.167),lookBack=g?0:hold(time%8,4.21,4.813,5.601,6.25);
let walk=g?.48:1,roll=p.roll-.027*sway;
let sky=!legacy&&(flying.includes(mesh.variant)||mesh.variant===23),hover=sky?(.171+.144*S(4*F)+.07*C(2*F)):0;let root=affine(I4,O,[0,p.turn,0],[0,p.jump+hover,0]);
let hips=M.hips=affine(root,[0,1.97,0],[0,p.twist*.385,roll*.39],[.111*sway+p.shift,.052*pulse-.045-p.down,.028*nod]);
let chest=M.chest=affine(hips,[0,2.03,0],[.032*nod+p.lean,p.twist*.62-.087*sway,roll],[0,.02*nod,0],[1+.017*pulse,1+.022*pulse,1+.029*pulse]);
M.chain=affine(chest,[.421,2.5,.64],[.029*S(3*F-.53),0,.059*S(F*3-.76)+p.flutter*.188],[0,0,.047]);
let palm;
for(let s of [-1,1]){
let l=s<0,step=l?p.step:.136*p.step,foot=M['foot'+s]=affine(root,[s*.69,.23,.11*s],[-.417*step,0,-.264*step],[s*step*.133,.74*step,-step*.372]);
let ankle=[s*.69,.66,.11*s],hip=[s*.51,1.882,.066*s];
let a=point(foot,ankle),b=point(hips,hip),knee=plus(lerp(a,b,.38),[.102*s+.136*p.down*s,.021,.089+1.19*p.down+.133*step]);
function along(x,y,u,v){
let d=unit(sub(y,x)),e=unit(sub(v,u)),right=unit(cross(e,[0,0,1])),back=cross(right,e),r=unit(cross(d,[0,0,1])),f=cross(r,d),len=Math.sqrt(dot(sub(v,u),sub(v,u))/dot(sub(y,x),sub(y,x))),m=[];
for(let ax of AX)m.push(...plus(plus(mul(right,dot(ax,r)),mul(e,dot(ax,d)*len)),mul(back,dot(ax,f))),0);return m.concat(sub(u,vector(m,x)),1)}
let knee0=[s*.676,1.116,.1*s];M['thigh'+s]=along(knee0,hip,knee,b);M['shin'+s]=along(ankle,knee0,a,knee);
M['tail'+s]=affine(hips,[.48*s,2.145,-.41],[.045+.047*S(F*3-.69*s)+.391*p.flutter,-.121*nod,.075*s+.051*S(F*3+s)+.251*s*p.flutter]);
let sh=[s*1.42,3.29,-.008],el=[s*1.95,2.59,.006];
let upper=M['arm'+s]=affine(chest,sh,[-1.078*p.brace+.743*p.lash+(l?-.21-.089*nod-.087*p.reach:-.052+.043*S(F*3-.7)-.416*p.rod),s*.065,s*(-.375*p.brace+.067+.048*S(3*F+.64*s)+.519*p.spread)+(l?-.175-.341*p.reach:.714*p.salute)]);
let low=M['sleeve'+s]=affine(upper,el,l?[1.354*p.brace-.99-.095*S(3*F-.318)-p.elbow+.424*p.spread,-.293-.456*p.reach,-.038]:[.584*p.brace-.147+.063*nod-.432*p.rod,.032,.117*p.rod]);
if(l){
let wrist=[-1.84,1.89,1.052],wp=point(low,wrist);
palm=M['hand-1']=affine(I4,wrist,[1.57*p.brace-1.485+.067*S(3*F-.51)-.176*p.elbow,-.43-.149*p.reach+p.turn+p.twist,.059*S(F*4)+.351*p.snap],sub(wp,wrist));
for(let j=0;j<4;j++)M['finger'+j]=affine(palm,unpolished?[-2.174+j*.204,1.74,1.075]:[-2.173+j*.222,1.743,1.094],[-.134+.169*S(5*F+j*.727)-.472*p.snap,0,(j-1.5)*.053])

if(mesh.rev){
for(let j=0;j<3;j++)M['finger'+j]=affine(palm,[-1.84+(j-1)*.288,1.693,1.093],[-.091+.1*S(4*F+j*.86)-.51*p.snap+.39*p.brace,0,(j-1)*(.048+.031*p.flash)]);
}
}else{
let f=[1.96,2.225,1.03];let hand=point(low,f);let rotHand=[-.12-.067*nod-.16*p.rod,p.turn+.18*p.twist,.07+.114*S(F*2)+.41*p.rod];
M.hand1=affine(I4,f,rotHand,sub(hand,f));
let canePos=point(M.hand1,[1.98,2.225,1.11]);let angle=.113+.061*nod+.19*p.rod+.146*p.spread+p.twirl-.43*p.brace;
let minY=Math.min(2.15,canePos[1]-.05);M.cane=affine(I4,[1.98,2.225,1.11],[-.071-.174*p.rod,p.turn+p.twist,angle],sub(canePos,[1.98,2.225,1.11]),[1,Math.max(.46,minY/2.195),1])}}
let neck=point(chest,[0,3.73,.081]),inAir=1.589+.128*S(F*4-.438)+p.head;
let delta=rot([.156*S(F*2+.61)+p.drift,inAir,.19+.093*S(3*F)+p.front+p.lean*.69],0,p.turn);
let hp=plus(neck,delta),hp0=[0,4.434,.233],head=M.head=affine(I4,hp0,[.046*S(3*F-.81)+p.chin+.121*lookAround,p.turn+(g?.066:.123+.134*S(F*2))+p.look-.64*lookAround+.396*lookBack,-.074*S(F*2-.323)+p.tilt-.119*lookBack],sub(hp,hp0));
if(mesh.tool)holdItem(mesh,M,p,F,nod,hp);let eyeBlink=Math.max(bump(time%8,.81,.893,1.001),bump(time%8,3.3,3.375,3.481),bump(time%8,3.54,3.61,3.743),bump(time%8,6.116,6.23,6.34),p.blink);
for(let s of [-1,1]){
let blink=Math.max(eyeBlink,s<0?p.wink:0);
M['eye'+s]=affine(head,[.48*s,4.442,1.133],[0,0,0],[0,0,.049*blink],[1,1-.951*blink,1]);
M['brow'+s]=affine(head,[.461*s,4.558,1.126],[0,0,.103*s*S(3*F)+s*.146*lookBack],[0,.077*lookBack+.069*p.grin-.043*blink,.035])}
M.mouth=affine(head,[0,4.046,1.11],O,[0,0,.013+.044*p.grin],[1,1+.041*nod+.141*p.grin,1]);
let lockHat=[6,75,52].includes(mesh.variant);let hat=M.hat=lockHat?head:affine(head,[0,5.19,.11],[-.046*S(F*4-.964)-.23*p.hat,-.087*S(F*2-.61),.043*S(F*3-.824)+p.hat*.47],[.09*p.hat,.042+.049*S(F*4-1.329)+p.hat,0]);
for(let i=0;i<4;i++)M['plume'+i]=affine(hat,[-.783,5.48,.54],[.12*S(F*4-i*.391),.068*nod,.094*S(F*4-.344*i-1.21)+.22*p.flutter]);
M.moon=affine(hat,[0,6.228,.14],[.49*S(F*3),2*F,.124],[0,.051*S(5*F),0]);
for(let i=0;i<3;i++)M['mist'+i]=affine(I4,O,[Math.atan2(delta[2],delta[1]),F*4+i*.637,-Math.atan2(delta[0],delta[1])],neck,[.91,Math.max(.41,(Math.hypot(...delta)-.78)/.72),.91]);
let handPoint=point(palm,[-1.86,1.746,1.134]),target=plus(handPoint,[-.096,.964+.114*S(F*4+.324),.063]),circle=p.arc*T;
let orb=lerp(target,plus(hp,rot([-2.31*C(circle),.318+(.37+(mesh.variant%3)*.225)*S(circle*2+.1),2.204*S(circle)],0,p.turn)),p.card);
if(mesh.variant)orb=flight(mesh.variant,orb,handPoint,hp,p,time);if(id===6)orb=lerp(orb,plus(handPoint,[0,.417,0]),hold(t,0,.878,1.92,2.77));if(id===2&&isFive(mesh.variant)){
let u=t/4.8,x=hold(u,.124,.354,.564,.828),d=rise(u,.455,.582),i=picks.indexOf(mesh.variant);
let emit=i===0?point(chest,[0,3.12,1.03+d*4.2]):i===1?point(M.cane,mesh.tool?[1.98,4.555,1.28]:[1.98,4.46,1.11]):i===2?point(M.hand1,[1.96,2.22,1.89+5.3*d]):i===3?[0,1.03+5.11*d,2.28]:plus(hp,[2.11*C(T*2*u),.91*S(T*4*u),2.37*S(T*2*u)]);
orb=lerp(orb,emit,x)}

if(mesh.rev&&typeof clearPalm==='function')orb=clearPalm(orb,handPoint,palm,hp,mesh,p,id,F,t);M.power=affine(I4,O,[.158*S(F*4),p.turn+.52*S(2*F)+(mesh.variant===1?.07:T)*p.arc+(mesh.variant===2?.24:.1),.142*S(3*F)+(mesh.variant===2?F*4:.047)+p.card*PI*2+(mesh.variant===1?-.18:0)],orb,(1+.091*nod+.288*p.flash)*(g?.46:1)*(id===6?1-.997*hold(t,.73,.99,1.863,2.557):1));
for(let i=0;i<11;i++){let a=F*3+i*T/11,r=.734+.119*S(i*4.5+3*F)+.357*p.flash;
let off=rot([r*C(a),r*S(a),.323*S(a*2+i)],.151,.361+p.turn);M['spark'+i]=affine(I4,O,[0,p.turn,a*2],plus(orb,off),(.653+.291*S(a*3)+.327*p.flash)*(g?.2:1))}
for(let i=0;i<8;i++){let a=F*2+i*T/8;
M['ember'+i]=affine(I4,O,[a,a,0],plus(lerp(neck,hp,.257+.174*S(a*2)),[.459*C(a),0,.453*S(a)]),.707+.392*S(a*4))}
M.cape=affine(chest,[0,3.57,-.5],[.074+.048*S(3*F)+.346*p.flutter,-.11*p.twist,.043*S(2*F)]);if(mesh.variant===23)for(let j=0;j<4;j++)M['plume'+j]=affine(hips,[0,1.45-.244*j,0],[.112*S(F*3+j),F*(2+j),.148*S(F*2+j)],[0,.08*C(F*4+j),0]);
M.stinger=affine(hips,[0,2.446,-1.067],[.117*S(3*F)+.419*p.strike,.14*S(2*F),.076*C(3*F)]);for(let s of [-1,1])M['wings'+s]=affine(chest,[s*.996,3.148,-.56],[.124*S(4*F),s*(.29+.28*S(4*F)-.47*p.strike),s*.138*S(4*F)]);if(!legacy){
let k=mesh.variant,aim=.119*S(F*3)+.063*lookBack,spin=F*2;
M.dial=affine(head,[0,4.45,1.54],[0,0,k===6?spin:k===14?F*4:.266*S(2*F)]);
M.orbitFace=affine(head,[0,4.45,1.541],[0,0,-F*2]);
M.pupil=affine(head,[0,4.43,1.68],O,[aim,.067*S(4*F),0],[1,1-.725*eyeBlink,1]);
M.snout=affine(head,[0,4.414,1.402],[.146*S(4*F)+.259*p.strike,.217*S(2*F),.144*C(4*F)]);
for(let s of [-1,1])M['tendril'+s]=affine(head,[s*.411,4.226,1.34],[.181*S(4*F+s),.039*C(3*F),s*(.122*S(4*F)+.29*p.strike)]);
for(let j=0;j<3;j++)M['signal'+j]=affine(head,O,O,[0,0,.038+.081*S(F*7-j*2)]);
for(let j=-6;j<=6;j++)M['meter'+j]=affine(head,[0,4.274,1.32],O,O,[1,.572+.351*S(9*F+j*.87)+.132*S(14*F-j),1]);
for(let s of [-1,1]){M['fin'+s]=affine(chest,[s*1.013,3.192,-.419],[.096*S(4*F),s*(.367+.415*S(F*4)-.3*p.strike),s*.153*S(F*4-.42)]);
M['fringe'+s]=affine(head,[s*.866,4.283,.062],[.116*S(F*4+s),.122*S(4*F),s*.137*S(3*F)])}
for(let j=0;j<10;j++){let f=F*4+j*.973;M['stream'+j]=affine(hips,[0,2.123,-.068],[.136*S(f),[14,43,20].includes(k)?F*(j%2?2:-2):.184*S(f*.5),.133*C(f)],[.053*C(f),.087*S(f),0])}
M.motor=affine(chest,[0,3.004,1.082],[0,0,spin]);
M.nozzle=affine(M.hand1,[1.96,2.225,1.11],[0,0,-spin]);
}

for(let i=0;i<mesh.ids.length;i++){let m=M[mesh.ids[i]];if(!m)throw Error('Grupo sem movimento '+mesh.ids[i]);mesh.matrices.set(m,i*16)}
mesh.face=hp;mesh.left=point(palm,[-1.84,1.706,1.169]);mesh.right=point(M.hand1,[1.96,2.225,1.183]);mesh.magic=orb;if(mesh.rev)mesh.right=point(M.hand1,[1.98,2.225,mesh.variant===6?1.77:1.28]);return mesh}
function deform(o){
let pos=o.bindPos,no=o.bindNorm;
for(let {id,start,n} of o.ranges){
let m=o.matrices.subarray(id*16,id*16+16);
for(let i=start*3;i<(start+n)*3;i+=3){
let x=pos[i],y=pos[i+1],z=pos[i+2],r=no[i],s=no[i+1],t=no[i+2];
for(let j=0;j<3;j++){o.pos[i+j]=x*m[j]+y*m[j+4]+z*m[j+8]+m[j+12];o.norm[i+j]=r*m[j]+s*m[j+4]+t*m[j+8]}
}}
return o}

function webRenderer(canvas){
let gl=canvas.getContext("webgl2",{antialias:true,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:false});
if(!gl)return null;
let prog=gl.createProgram();
function shader(type,source){let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(prog,s)}
shader(gl.VERTEX_SHADER,`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 norm;
layout(location=2) in vec4 mat;
layout(location=4) in float joint; uniform mat4 bone[60]; uniform vec4 cam;
uniform vec4 offset;
uniform vec2 zoom;
out vec3 normalView;
out vec3 localPos;
out vec4 material;
void main(){
mat3 turn=mat3(cam.x,0.,-cam.y,0.,1.,0.,cam.y,0.,cam.x);
mat4 tr=bone[int(joint+0.5)];vec3 x=turn*(tr*vec4(pos,1.)).xyz*offset.w+offset.xyz;
gl_Position=vec4(zoom.x*x.x,zoom.y*(x.y*cam.z-x.z*cam.w),-(x.y*cam.w+x.z*cam.z)*.06,1.);
vec3 n=turn*mat3(tr)*norm;
normalView=vec3(n.x,n.y*cam.z-n.z*cam.w,n.z*cam.z+n.y*cam.w);localPos=pos;material=mat;
}`);
shader(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;
in vec3 normalView;
in vec3 localPos;
in vec4 material;
out vec4 o;
float sat(float x){return clamp(x,0.,1.);}
void main(){
vec3 albedo=material.rgb/255.;
vec3 n=normalize(normalView+vec3(0.,0.,0.00001));
if(n.z<0.)n=-n;
float metal=material.a==1.?1.:0.;
float light=material.a==2.?1.:0.;
float gloss=material.a==3.?1.:0.;
vec3 key=normalize(vec3(-.55,.78,.52));
float cosine=dot(n,key);
float diffuse=sat(.42+.64*cosine);
float fresnel=pow(1.-sat(n.z),3.);
vec3 fill=mix(vec3(.38,.41,.53),vec3(1.12,1.09,1.075),diffuse);
float h=sat(dot(n,normalize(key+vec3(0,0,1))));
float spec=pow(h,24.)*.055+pow(h,58.)*(.099+.42*metal+.27*gloss);
float shade=smoothstep(.7,.85,n.y*.88+n.z*.61-.15*n.x);
vec3 color=albedo*(fill+vec3(.026,.039,.054)*shade);
float density=length(fwidth(localPos));
float weave=sin((localPos.x+localPos.z)*141.)*sin(localPos.y*138.);
float brush=.73*sin(localPos.y*168.+.36*sin(localPos.x*17.))+.27*sin(267.*localPos.y);
color*=1.+mix(weave*.046,brush*.046,max(metal,gloss))*(1.-smoothstep(.007,.021,density));
color+=vec3(.96,.98,1.)*spec+fresnel*vec3(.122,.164,.233)*(.69+.76*metal+.82*gloss);
color+=vec3(.111,.289,.382)*pow(sat(dot(n,normalize(vec3(-1.,.6,.03)))),5.);
color+=vec3(.347,.141,.067)*pow(sat(dot(n,normalize(vec3(.93,.366,.123)))),6.);
color+=vec3(.12,.162,.201)*gloss*smoothstep(.93,.985,n.y*.51+n.z*.813+.28*n.x);
color=mix(color,albedo*1.045+vec3(.034)+.129*spec,light);
o=vec4(color,1.);
}`);
gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);
let U=n=>gl.getUniformLocation(prog,n),A=U("cam"),B=U("offset"),Z=U("zoom"),J=U("bone[0]"),cache=new Map();
function bind(obj){
let vao=gl.createVertexArray();gl.bindVertexArray(vao);let buffers=[];
function put(data,idx,n){let b=gl.createBuffer(),type=idx===3?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER;buffers.push(b);gl.bindBuffer(type,b);gl.bufferData(type,data,gl.STATIC_DRAW);if(idx!==3){gl.vertexAttribPointer(idx,n,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(idx)}}
let colors={},arr=new Float32Array(obj.mat.length*4);
obj.mat.forEach((m,i)=>{if(!colors[m])colors[m]=[...color(m),[gold,bronze,steel,'819bb6','b6d6e9','596b83','556880'].includes(m)?1:[fire,light,sun,'fff6c9','fffafa','ffffff','f1fff9'].includes(m)?2:[black,'09091a','0b0c21','0c142a','07071a','182c57','142340','16112d','040312','e8f3ff','d6ebfa'].includes(m)?3:0];arr.set(colors[m],4*i)});
if(obj.joints)put(new Float32Array(obj.joints),4,1);put(obj.bindPos||obj.pos,0,3);put(obj.bindNorm||obj.norm,1,3);put(arr,2,4);put(obj.idx,3,0);cache.set(obj,{vao,buffers})}
return (scene,yaw,pitch,k,center)=>{
gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
for(let [obj,res] of cache)if(!scene.some(q=>q[0]===obj)){gl.deleteVertexArray(res.vao);res.buffers.forEach(b=>gl.deleteBuffer(b));cache.delete(obj)}
for(let [model,scale,tx,ty,tz,s=0] of scene){if(!cache.has(model))bind(model);gl.bindVertexArray(cache.get(model).vao);
let x=tx-center[0],y=ty-center[1],z=tz-center[2];
gl.uniformMatrix4fv(J,false,model.matrices||I4);gl.uniform4f(A,C(s-yaw),S(s-yaw),C(pitch),S(pitch));gl.uniform4f(B,x*C(yaw)-z*S(yaw),y,x*S(yaw)+z*C(yaw),scale);gl.uniform2f(Z,2*k/canvas.width,2*k/canvas.height);gl.drawElements(gl.TRIANGLES,model.idx.length,gl.UNSIGNED_INT,0)}}
}

const houses=["Cine Íris","Circuito","Mar profundo","Lâminas","Cosmos","Relíquias","Estufa","Frequência","Retalhos","Ateliê","Terras antigas","Palco","Meia-noite","Bestiário","Elementos"];
const book=`Esmeralda|Ás fantasma|19b48b 66ffcc 202637 f3ba52|0 0 0
Carmesim|Rosa de veludo|dd2644 ff826a 271d30 ffcd76|1 1 1
Astral|Espiral celeste|9868ed 86ecff 21203d c7dbff|2 2 2
Vintage|Filme mudo|9c6844 fff1af 3c3638 fde2a2|3 3 3
Puppet|Fios invisíveis|b83c36 ffda7a 6e3825 f3c691|4 4 4
Asfalto|Pneu em brasa|fb6320 ffb946 222731 e4ecff|5 5 5
Overclock|Curto-circuito|1b8ff6 5fffff 141d39 94e5ff|6 6 6
Poligonal|Prisma|8955db 64ffed 402676 f577db|7 7 7
Faraó Digital|Olho de néon|197890 3afbe2 1d244a ffd04a|8 8 8
Arcade|Ficha extra|f03689 77ffff 442380 ffdb4b|9 9 9
Abissal|Pressão zero|197177 49fffc 1b424e dba868|10 10 10
Kraken|Redemoinho|9a42a1 4fffd9 28203f f4a2e0|11 11 11
Corsário|Tesouro maldito|ba3b38 ffd77b 272237 dfa64b|12 12 12
Coral|Maré viva|ef6758 ffc2a1 106674 f9e1b7|13 13 13
Tsunami|Onda gigante|136abc 8efbff 153559 e4ffff|14 14 14
Ronin|Lâmina errante|b52a23 ffc467 351e27 e6a56a|15 15 3
Xogum|Sol partido|bf242f ff8352 59162b ffd155|16 16 8
Dragão Imperial|Pérola do céu|138971 f9ff8a 104236 ffc051|17 10 12
Kitsune|Fogo de raposa|e92842 ff966b dcd7c9 facd56|18 17 4
Tempestade|Corte de raio|4e4de3 97f4ff 332666 bcc6fb|19 6 5
Eclipse|Lua negra|813caa ffa84a 191730 ffb655|20 18 1
Solaris|Labareda|f37b1c ffff9b 92301e ffd058|21 19 6
Astronauta|Órbita baixa|2074cb 74eaff bcc7db e07c38|22 20 10
Singularidade|Horizonte|995bff e9a7ff 140f25 bd9cff|23 2 11
Cometa|Chuva de luz|127fbe 62fdf9 173559 d1ffff|24 21 7
Basalto|Falha sísmica|637980 ffc139 38424e ffca63|25 7 0
Cobalto|Louça fina|1745ac 7dcaff e5e9e9 ecbb5e|26 13 13
Relógio|Tempo roubado|bd6c31 80fccc 4a2a28 ffe390|27 3 2
Monarca|Decreto real|733ac4 ffe86c 441b60 f4bf50|28 22 14
Divindade|Ascensão|dca956 ffffa4 e7dbc9 ffd760|29 8 8
Papoula|Flor carnívora|cf1635 ffa397 264632 f1b75e|30 1 1
Carnívora|Bote venenoso|61bf4c e4ff45 22483e f88156|31 23 5
Micélio|Esporos|7852b7 5bffed 342357 77ffe1|32 24 11
Estiagem|Sol a pino|df8126 ffff8b 774025 f2b441|33 19 9
Toxic|Fuga química|80c91f c8ff39 292645 bfa1f7|34 25 3
Sintonia|Grave máximo|f8be16 31fff3 282535 f6c215|35 5 2
Discoteca|Globo espelhado|fc4dac ff93e8 8d2e89 ffe690|36 10 9
Lua nova|Som da lua|633ab7 da98ff 241f55 f3c15e|37 18 14
Maestro|Acorde final|e8c486 ffcc7b 1d1c25 fffff3|38 26 0
Fole|Valsa torta|31855e feee98 763328 ffd577|39 26 6
Ponto X|Arremate|db2541 ff7194 252133 eadae7|40 4 4
Colheita|Fogo-fátuo|e08022 9aff3d 60432f fab140|41 27 12
Geada|Renda fria|6397db ccffff 708ab7 edf9ff|42 28 7
Zero Absoluto|Núcleo polar|3185b8 68fff9 1b456e abf0ff|43 7 10
Revenant|Alma penada|277656 8fffab 1a252b d1d5b1|44 17 0
Inkborn|Mancha viva|363349 f9f4d2 1b1825 ece3c6|45 23 11
Sketch|Risco livre|f6e9da ffffec e0d4bf 3a3551|46 15 3
Toybox|Cubo mágico|ed3831 ffe661 1456ad fdd341|47 9 9
Origami|Dobra secreta|dd4955 ffb088 f5debe 9d304e|48 21 7
Pixel|Falha de cor|3da842 aaff58 235173 ffed64|49 9 6
Wild West|Laço de ouro|be5427 ffd772 583427 e9b551|50 12 12
Anúbis|Juízo das almas|268c9e 65ffdc 17182b eebe58|51 8 8
Extinção|Último meteoro|e24522 ff9924 322a33 f69750|52 27 5
Obsidiana|Vidro de lava|a5282c ff694d 241b33 d96b38|53 7 10
Escaravelho|Asas de jade|27978a 69ffb2 12425e fdc847|54 22 14
Ás de paus|Carta marcada|198252 94ffa7 1d2f2c fff1bc|55 0 4
Ópera|Cai o pano|b22344 ff91a0 601533 ffd97a|56 1 13
Vazio|Truque infinito|4b3183 ff77e0 160e29 c78aff|57 18 1
Bufão|Riso dobrado|d43150 fff168 533688 f5bd3d|58 4 2
Dados|Dupla sorte|e23845 fffaad 282125 e8dbbf|59 29 6
Espectro|Luz da cripta|78bfb0 86ffff 396175 cfffff|60 17 11
Peste|Último elixir|9c6331 a9fa4b 2c3030 b09b61|61 25 10
Gárgula|Voo de pedra|595e84 fb8162 444759 bcbfc6|62 16 12
Conde|Baile noturno|bf103e ff5a71 301226 e2bb5c|63 23 3
Faroleiro|Facho perdido|e6a333 fffeac 184150 ffcc57|64 19 0
Leão|Grande rugido|d6892c ffde51 7c3320 fdd57b|65 22 5
Mariposa|Pó das asas|bb45ae 68ffe6 37254e e8a4ec|66 13 14
Touro|Investida|985538 ff9326 462624 fbc368|67 16 8
Fênix|Renascimento|e33726 fff15c 992041 ff9e27|68 21 7
Serpente|Hipnose|47965c bafa4d 253e2b eaba46|69 11 13
Ferreiro|Martelo solar|a45127 ff9b38 373947 c89259|70 15 0
Vulcão|Erupção|e23214 ffb034 36232b ff8031|71 27 5
Alquimista|Transmutação|7660b3 fe98fd 3c2964 f6ba53|72 25 4
Aurora|Luzes do norte|2bb4a4 e391ff 263370 72fff2|73 14 1
Arquiteto|Labirinto|279fbd b5fffb 132d47 f7d47e|74 29 6`.split('\n').map((s,i)=>{let [name,power,c,n]=s.split('|'),[key,prop,move]=n.split(' ').map(Number),[base,glow,suit,metal]=c.split(' ');return {name,power,base,glow,suit,metal,key,prop,move,set:Math.floor(i/5)}});
const tiers=['Rara','Épica','Lendária','Mítica'];
const myths=[17,23,29,43,51,52,57,68,74],legends=[2,6,8,11,16,20,21,28,31,37,44,45,48,54,62,66,71,73],rare=[0,3,5,9,12,13,15,24,25,26,30,33,35,38,39,40,41,46,47,49,50,55,59,64];
function tint(v,f){return color(v).map(x=>Math.min(255,Math.round(x*f)).toString(16).padStart(2,'0')).join('')}
book.forEach((s,i)=>{s.rarity=myths.includes(i)?3:legends.includes(i)?2:rare.includes(i)?0:1;
if(i>=3)palettes[i]=[s.base,tint(s.base,.49),s.glow,s.metal,s.base,s.glow,s.suit,tint(s.base,.64)]});

const duo=fn=>{fn(-1);fn(1)},radial=(n,fn)=>{for(let i=0;i<n;i++)place([0,0,0],[0,T*i/n,0],()=>fn(i))};
function frost(p,h,r,m){place(p,[],()=>lat(m,[[0,r*.78],[h*.54,r],[h,.001]],6))}
function cog(p,r,m,n=10){place(p,[PI/2],()=>{ring(m,O,r*.77,r*.77,r*.14,[],18);radial(n,()=>block(m,[0,0,r*.918],r*.23,r*.21,r*.26));drum(m,O,r*.21,r*.22);radial(4,()=>block(m,[0,0,r*.39],r*.113,r*.114,r*.68))})}
function eyeGem(p,r,m){place(p,[],()=>{oval(m,O,[r,r*.69,r*.25]);oval(black,[0,0,r*.22],[r*.32,r*.6,r*.09]);oval(light,[.13*r,.234*r,.32*r],[r*.106,r*.107,r*.028],[],1,8)})}
function crest(k){
let a=aqua,b=deep,g=gold,e=light,c=coat,w=ivory,B=black,h=book[k];
let hat=(m,y=.92,r=.88,d=.74,n=32,K=1)=>drum(m,[0,.035+y/2,0],r,y,d,.87,n,K),
band=(m,y=.417,r=.811)=>ring(m,[0,y,0],r,r*.91,.035),
ball=(m,x,y,z,r,l=r,f=r)=>oval(m,[x,y,z],[r,l,f],[],1,17),
box=(m,x,y,z,dx,dy,dz,turn=[])=>block(m,[x,y,z],dx,dy,dz,turn),
pointed=(m,H=1.12,R=1.26,N=32)=>lat(m,[[0,R],[.11,R*.99],[H,.011]],N),
flare=(s,m,t=0)=>tube(m,[[.5*s,.26,0],[.911*s,.38,.15],[s*1.189,.692,.132],[s*(1.33+t),1.213+t,.023]],[.18,.168,.122,.002],10),
fan=(m,n=7,r=1.122)=>{for(let i=0;i<n;i++)place([0,.278,-.115],[0,0,1.25*(2*i/(n-1)-1)],()=>{oval(i%2?a:m,[0,r*.634,0],[.189,r*.487,.097]);beam(g,[0,.214,.094],[0,r,.083],.021,.008)})},
peaks=(n,r,y,H,m)=>radial(n,i=>frost([0,y,r],H*(i%2?.73:1),r*.255,m)),
spokes=(n,r,m)=>radial(n,()=>beam(m,[0,.18,.61],[0,.208,r],.072,.018,7)),
brim=(m,r)=>drum(m,[0,.021,0],r,.114,r,.86,32),
dish=(m)=>{place([0,.65,-.17],[PI/2],()=>{drum(m,O,1.01,.135,1.06,1,32);ring(g,[0,.08,0],1.038,1.038,.057)})},
ears=(m,t=1)=>duo(s=>place([s*.662,.37,-.031],[0,0,-s*.365],()=>{frost(O,t,.33,m);frost([0,.15,.126],.72*t,.197,g)})),
wing=(s,m)=>{for(let j=0;j<4;j++){let q=j*.167;oval(j%2?a:m,[s*(.83+.12*j),.599+q*.53,-.089],[.176,.597-q*.49,.123],[0,0,-s*(.45+q)],.78,11)}},
leaf=(s,m,y=.615)=>oval(m,[s*.71,y,0],[.306,.85,.198],[0,0,-s*.884],.82),
stripes=(n,m,r=.807)=>radial(n,()=>beam(m,[0,.14,.754],[0,.874,r],.021,.029,7));
switch(k){
case 3:hat(c,.731,.811);band(g);box(B,0,.685,.533,1.406,.438,.457);duo(s=>{cog([s*.446,.96,.672],.417,g,11);ball(B,s*.447,.957,.732,.25,.25,.061)});break;
case 4:hat(c,.412,.7);box(g,0,1.024,0,2.15,.113,.164,[0,0,.194]);box(a,0,1,0,.134,.13,1.24);duo(s=>{beam(w,[s*.931,1+s*.18,0],[s*.862,-.217,.273],.012);ball(g,s*.862,-.217,.273,.085)});break;
case 5:ball(c,0,.277,0,1.051,.636,.894);box(a,0,.577,0,.26,.852,1.27);duo(s=>{tube(a,[[s*.54,.388,0],[s*.82,.99,-.3],[s*.752,1.262,-.66]],[.227,.135,.003]);beam(steel,[s*.83,.34,0],[s*1.268,.876,-.4],.2,.14)});break;
case 6:hat(B,.633,.83,.821,8);duo(s=>{for(let i=0;i<3;i++)box(i===1?e:a,s*(.421+i*.313),.622-i*.058,0,.158,1.145-.226*i,.286,[0,0,-s*.29]);ball(a,s*1.164,.297,0,.247)});band(e,.55,.872);break;
case 7:hat(c,.57,.932,.807,5);gem(a,[0,.744,0],.855);duo(s=>gem(e,[s*.833,.549,.082],.485));break;
case 8:hat(g,.869,.98,.657,8);for(let i=0;i<4;i++)band(i%2?B:e,.393+i*.141,.81+.057*i);duo(s=>{box(g,s*.98,-.466,0,.323,1.759,.338,[0,0,s*.229]);for(let j=0;j<5;j++)box(a,s*(.925+j*.057),.033-j*.224,.18,.348,.109,.09)});eyeGem([0,.711,.89],.31,e);break;
case 9:hat(c,.761,.819,.824,12,.27);for(let i=-2;i<3;i++){box(i%2?g:a,i*.261,.84,.18,.253,i%2?.634:.35,.374);box(e,i*.192,.541,.736,.11,.11,.09)}beam(B,[.814,.27,0],[1.11,.948,0],.082);ball(a,1.125,.995,0,.199);break;
case 10:ball(bronze,0,.106,0,1.166,.884,1);duo(s=>{beam(g,[.72*s,.388,0],[1.229*s,.388,0],.312,.291);ball(e,1.243*s,.388,0,.081,.199,.19)});cog([0,.566,.84],.381,g);break;
case 11:hat(b,.527);for(let i=-2;i<=2;i++)tube(i%2?a:e,series(13,t=>[i*.335*(1+t*.558)+.156*S(9*t+i),.329+t*(1.063-.214*abs(i)),.104+.24*S(t*7)]),series(13,t=>.183*(1-t)+.009));break;
case 12:duo(s=>panel(c,[[0,.117,.482],[s*1.552,.366,0],[s*1.362,.929,.089],[s*.833,.716,.41],[0,1.194,.481]]));tube(g,[[-1.445,.858,.132],[-.858,.738,.48],[0,1.184,.565],[.858,.738,.48],[1.445,.858,.132]],.044);ball(w,0,.66,.692,.216);duo(s=>ball(B,s*.093,.69,.888,.056));wing(-1,a);break;
case 13:hat(c,.57);for(let i=-2;i<=2;i++){let j=i*.471;beam(a,[j,.1,0],[j*1.24,1-.117*abs(i),0],.097);duo(s=>{beam(a,[j,.55,0],[j+.218*s,.728,.142],.067);ball(g,j+.218*s,.73,.147,.119)})}break;
case 14:for(let i=0;i<4;i++){ball(i%2?a:e,(i-1.7)*.47,.25+i*.097,0,.48,.432,.602);tube(i%2?e:a,[[(i-1.7)*.47,.48,0],[(i-1.7)*.48-.19,1.08,.1],[(i-1.7)*.48+.221,1.24,.113]],[.29,.169,.005])}break;
case 15:pointed(c,.849,1.612);spokes(20,1.37,g);band(a,.06,1.585);tube(a,[[1.34,.127,.31],[1.39,-.385,.411],[1.38,-.78,.444]],[.018,.028,.108]);break;
case 16:hat(B,.692);duo(s=>{flare(s,g,.165);for(let j=0;j<3;j++)box(j%2?g:a,s*(.873+j*.091),.126-j*.186,-.197,.407,.184,1.296)});ball(g,0,.712,.652,.323,.302,.096);break;
case 17:hat(a,.492);duo(s=>{flare(s,g);beam(g,[.982*s,.48,0],[1.535*s,.801,0],.119,.009);wing(s,c)});peaks(7,.549,.315,.667,g);break;
case 18:ears(ivory,1.078);hat(w,.536);duo(s=>tube(a,[[s*.612,.695,.39],[s*.369,.436,.676],[s*.17,.765,.725]],.049));break;
case 19:hat(c,.373);for(let i=-2;i<3;i++)ball(i%2?steel:c,.432*i,.586,0,.501,.687-.131*abs(i),.57);duo(s=>tube(e,[[s*.846,.574,.418],[s*1.12,.149,.527],[s*.943,.179,.539],[s*1.175,-.402,.567]],[.104,.067,.071,.004]));break;
case 20:dish(B);ball(g,.325,.689,.032,.709,.731,.089);ball(B,.489,.798,.131,.677,.73,.061);break;
case 21:dish(g);for(let i=0;i<13;i++)place([0,.478,0],[0,0,-1.56+i*.26],()=>frost([0,.752,0],.511+.177*(i%2),.152,i%2?a:e));break;
case 22:ball(suitWhite(),0,.092,-.113,1.165,.798,.99);duo(s=>box(a,1.039*s,.04,0,.272,.823,.694));beam(g,[.833,.37,0],[1.088,1.138,0],.042);ball(e,1.088,1.153,0,.135);break;
case 23:ball(B,0,.61,0,.737);for(let i=0;i<4;i++)ring(i%2?e:a,[0,.64,0],1.181,.976,.033,[.179,0,(i-1.4)*.302]);break;
case 24:hat(b,.435);for(let j=0;j<3;j++)tube(j%2?g:a,[[.563,.331,j*.153],[-.266,.82,j*.15],[-1.638,.849+j*.236,-.434]],[.277,.181,.003]);star([.556,.623,.567],.457,e);break;
case 25:hat(c,.42,1,.88,7);radial(8,i=>block(i%2?c:a,[0,.578,.689],.578,.523+.32*S(i*7),.438,[.16,0,.17]));frost([0,.5,0],.802,.352,c);break;
case 26:lat(w,[[0,.95],[.326,.858],[.605,.496],[.667,.296],[.82,.268],[.917,.511],[.968,.019]]);for(let j=0;j<3;j++)band(a,.26+j*.192,.936-.251*j);duo(s=>ring(a,[s*.629,.66,0],.339,.353,.052,[1.57]));break;
case 27:hat(c,1.017,.905);duo(s=>cog([s*.787,.603,.39],.393,g));cog([0,.761,.754],.488,g,12);ball(w,0,.763,.87,.326,.326,.077);tube(B,[[0,1,.974],[0,.741,.967],[.185,.667,.958]],.021);break;
case 28:hat(a,.667,.945);peaks(9,.801,.423,.859,g);band(g,.59,.93);break;
case 29:duo(s=>wing(s,w));hat(g,.499);ring(g,[0,1.128,0],.966,.966,.048);star([0,.83,.48],.364,ivory);break;
case 30:radial(12,i=>oval(i%2?a:'ee4448',[0,.362,.578],[.5,.243,.806],[-.449,0,0],.818));ball(B,0,.52,0,.511,.352,.511);break;
case 31:ball(a,0,.433,0,1.117,.811,.88);ball('53142c',0,.554,.541,.851,.544,.426);for(let j=-3;j<=3;j++){let x=.217*j;duo(s=>place([x,.54+s*(.434-.49*x*x),.784-.221*x*x],[s===1?PI:0],()=>frost(O,.241,.082,w)))}break;
case 32:for(let i=-2;i<=2;i++)place([i*.474,.223,0],[0,0,-.276*i],()=>{drum(w,[0,.241,0],.108,.668);ball(i%2?e:a,0,.642,0,.618,.342,.577);ball(w,.156,.816,.462,.087)});break;
case 33:fan(g,13,1.146);ball(bronze,0,.473,.266,.593,.567,.286);break;
case 34:hat(b,.577);duo(s=>{place([s*.73,.713,0],[0,0,-s*.246],()=>{drum(e,O,.191,.963);duo(x=>drum(steel,[0,.436*x,0],.241,.113))})});ball(e,0,.474,0,.417);break;
case 35:hat(g,.646,.904);brim(B,1.221);duo(s=>{ball(B,1.101*s,-.155,0,.292,.487,.388);ball(e,s*1.337,-.171,0,.099,.266,.268)});tube(B,series(18,t=>[1.194*C(PI*t),.08+.809*S(PI*t),0]),.088);break;
case 36:for(let j=0;j<9;j++)ball(j%2?a:'ec86de',.804*S(T*j/9),.44,.722*C(T*j/9),.449);ball(a,0,.736,0,.611);duo(s=>star([s*.47,.588,1.08],.333,g));break;
case 37:hat(c,.496);tube(g,series(21,t=>[.758*S((t-.5)*4),.912-.59*C((t-.5)*4),0]),series(21,t=>.162*S(t*PI)+.005));star([.146,.989,0],.243,e);break;
case 38:hat(B,1.104,.904);for(let j=-5;j<=5;j++){let angle=j*.239;place([0,0,0],[0,angle,0],()=>box(j%2?B:w,0,.627,.795,.166,j%2?.363:.55,.143))}break;
case 39:for(let j=0;j<7;j++)hat(j%2?a:c,.184,.85,.744,8,.29),box(j%2?a:c,0,.177+.11*j,0,1.52+(j%2)*.247,.115,1.321);break;
case 40:hat(c,.73);duo(s=>{beam(w,[0,.234,-.321],[s*.831,1.396,-.314],.039);ring(g,[s*.816,1.311,-.311],.077,.116,.031,[PI/2]);tube(a,[[s*.44,.814,.601],[0,.574,.782],[-s*.418,.824,.587]],.04)});break;
case 41:pointed(bronze,.688,1.452,12);spokes(28,1.473,g);leaf(-1,'679449');ball(a,.355,.575,.226,.432);break;
case 42:hat(c,.428);for(let j=0;j<8;j++){let t=j*T/8;ball(w,C(t)*.872,.129,S(t)*.803,.362,.318,.293)}snow([0,.778,.468],.592,g);break;
case 43:peaks(10,.746,.098,1.067,e);frost(O,1.56,.474,a);duo(s=>place([s*.687,.084,0],[0,0,-s*.629],()=>frost(O,1.201,.273,a)));break;
case 44:hat(c,.364);duo(s=>flare(s,b,.206));for(let j=-2;j<=2;j++)tube(j%2?e:a,[[j*.216,.329,0],[j*.259+.192,.771,0],[j*.316-.172,1.21,.077]],[.157,.108,.005]);break;
case 45:hat(B,.927);radial(11,j=>oval(B,[0,.166,.823],[.123,.16+.359*abs(S(j)),.126]));duo(s=>star([s*.475,.68,.667],.173,w));break;
case 46:hat(w,.684,.876,.743,7);duo(s=>place([s*.67,.864,0],[0,0,-s*.725],()=>{drum('f8b349',O,.098,1.189);frost([0,.591,0],.262,.113,B)}));stripes(9,B);break;
case 47:box(a,0,.471,0,1.593,.825,1.276);for(let j=0;j<4;j++)ball(j%2?g:c,(j-1.5)*.378,.953,0,.156);beam(g,[0,1.039,0],[0,1.262,0],.054);duo(s=>box(c,s*.474,1.264,0,.922,.081,.227));break;
case 48:duo(s=>{panel(w,[[0,.171,.639],[s*1.53,.953,.168],[s*.683,.116,.572]]);panel(a,[[0,.118,.691],[s*.79,.292,.603],[0,1.381,0]])});break;
case 49:for(let j=-3;j<=3;j++)box(j%2?a:g,.28*j,.354,0,.277,.539+(3-abs(j))*.286,1.214);break;
case 50:brim(bronze,1.618);hat(c,.856,.756,.99,24,.612);duo(s=>oval(c,[s*1.347,.24,0],[.182,.471,.928],[0,0,-s*.723]));star([0,.514,.797],.345,g,[],5);break;
case 51:ears(B,1.352);hat(b,.38);duo(s=>box(g,.983*s,-.341,0,.202,1.718,.451,[0,0,.207*s]));gem(a,[0,.617,0],.51);break;
case 52:hat(c,.374);peaks(8,.864,.216,.769,w);duo(s=>flare(s,ivory,.104));ball(a,0,.714,0,.387);break;
case 53:hat(B,.281,1,.882,6);duo(s=>place([s*.598,.131,0],[0,0,-s*.588],()=>frost(O,1.183,.424,c)));gem(a,[0,.668,0],.527);break;
case 54:duo(s=>wing(s,g));ball(a,0,.548,.114,.437,.64,.489);duo(s=>flare(s,a,-.187));break;
case 55:hat(b,.663);for(let j=-2;j<=2;j++)place([j*.39,.671,.299],[0,0,-j*.325],()=>{box(w,0,0,0,.513,.85,.046);gem(j%2?b:B,[0,.179,.049],.133)});break;
case 56:hat(a,.792);duo(s=>{leaf(s,w);rose([s*.709,.317,.598],.284)});star([0,.86,.703],.263,g,[],6);break;
case 57:for(let j=0;j<4;j++)place([.131*S(j*2),.331+j*.193,0],[0,j*.693,j%2?.094:-.105],()=>drum(j%2?b:c,O,.93-j*.032,.128,.884,.819,8));eyeGem([0,.866,.729],.239,e);break;
case 58:for(let j=-1;j<=1;j++){let v=[[j*.45,.14,0],[j*.79,1.12,0],[j*1.14,.955,.181],[j*1.344,.612,.33]];if(!j)v=[[0,.24,0],[.143,1.106,0],[.34,1.245,.041],[.55,1.16,.091]];tube(j===1?a:j===0?g:c,v,[.4,.271,.184,.019],10);ball(g,...v[3],.144)}break;
case 59:duo(s=>place([s*.452,.61,0],[.174,.207*s,.217*s],()=>{box(w,0,0,0,.869,.862,.88);for(let j=-1;j<=1;j++)ball(a,.227*j,.213*j,.442,.084)}));break;
case 60:ball(w,0,.412,0,.947,.664,.853);duo(s=>ball(B,s*.292,.543,.778,.148,.199,.069));radial(10,j=>ball(w,0,.05,.907,.238,.283,.218));break;
case 61:hat(c,.827);duo(s=>{ring(g,[s*.35,.54,.759],.252,.252,.051,[PI/2]);ball(e,s*.35,.533,.761,.22,.221,.064)});beam(bronze,[0,.491,.811],[0,.149,1.354],.166,.023);break;
case 62:hat(c,.429,.957,.922,6);duo(s=>{flare(s,c);panel(c,[[s*.669,.46,0],[s*1.652,1.089,-.102],[s*1.273,.191,.074]])});break;
case 63:hat(B,1.14,.81,.739);duo(s=>panel(a,[[0,.491,.671],[1.472*s,1.229,0],[s*1.142,.514,.049],[s*.624,.354,.408]]));break;
case 64:hat(a,.238);drum(e,[0,.657,0],.517,.649);stripes(6,B,.553);place([0,.948,0],[],()=>pointed(c,.343,.797,12));break;
case 65:fan(g,13,1.03);ears(c,.653);break;
case 66:duo(s=>{leaf(s,a);tube(g,[[s*.217,.277,.372],[s*.31,1.023,.491],[s*.626,1.267,.434]],.031);ball(e,s*.626,1.267,.434,.111);eyeGem([s*.794,.678,.2],.188,e)});break;
case 67:hat(c,.49,.945);duo(s=>tube(w,[[s*.654,.421,0],[s*1.24,.388,.041],[s*1.517,.751,.214],[s*1.414,1.042,.303]],[.299,.202,.103,.005],12));break;
case 68:fan(a,9,1.332);duo(s=>wing(s,g));gem(e,[0,.738,.343],.251);break;
case 69:ball(a,0,.688,0,.792,.681,.344);eyeGem([0,.841,.324],.274,e);band(g,.361);break;
case 70:hat(steel,.46,.915);box(c,0,.691,0,1.22,.46,.616);duo(s=>beam(steel,[s*.57,.671,0],[s*1.196,.847,0],.242,.033));break;
case 71:hat(c,.913,.487,1.106,9);band(e,.922,.533);for(let j=-2;j<=2;j++)gem(a,[j*.25,1.176+.128*C(j*4),0],.149);break;
case 72:lat(c,[[0,1.116],[.549,.584],[1,.326,.298,-.17],[1.291,.173,.183,-.608],[1.119,.006,.006,-.995]],24);star([-.949,.949,0],.215,g);break;
case 73:for(let j=0;j<6;j++)tube(j%2?e:a,series(12,t=>[t*2.25-1.12,.199+j*.141+.24*S(t*6+j*.431),.198*C(t*6)]),.065);break;
case 74:for(let j=-2;j<=2;j++){let y=.49+.413*(2-abs(j));box(c,.383*j,y*.5,0,.324,y,.698);for(let i=1;i<y*4;i++)box(e,.383*j,i*.243,.359,.113,.063,.029)}break
}
function suitWhite(){return c}
}
function snow(p,r,m){place(p,[],()=>{for(let j=0;j<6;j++)place(O,[0,0,j*PI/3],()=>{beam(m,O,[0,r,0],.029);duo(s=>beam(m,[0,r*.58,0],[r*.213*s,r*.836,0],.023))})})}

function illusion(k){
let m=book[k].prop,r=.476,q=light,g=gold,a=aqua,b=deep,c=coat;
if(m<3){if(m===0)spell(0);if(m===1)spell(1);if(m===2)spell(2);return}
switch(m){
case 3:cog(O,.546,g);oval(black,[0,0,.071],[.333,.333,.06]);tube(q,[[.189,.165,.172],[0,0,.17],[0,-.141,.17]],.026);break;
case 4:for(let i=-1;i<=1;i++)beam(g,[i*.21,.486,0],[i*.254,-.294,0],.012);block(g,[0,.465,0],.846,.076,.079);gem(q,[0,-.116,.093],.296);break;
case 5:ring(black,O,.413,.423,.113,[PI/2]);ring(g,O,.307,.306,.03,[PI/2]);cog(O,.315,a,7);break;
case 6:panel(q,[[-.118,.481,0],[.374,.497,0],[.034,.091,0],[.341,.036,0],[-.198,-.612,0],[-.103,-.092,0],[-.357,-.153,0]]);break;
case 7:gem(q,O,.594);ring(g,O,.433,.454,.021,[0,0,.365]);break;
case 8:eyeGem(O,.507,q);ring(g,O,.512,.53,.024,[PI/2]);break;
case 9:for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)block([q,a,g][(i+j+3)%3],[i*.257,j*.257,0],.24,.24,.661,[.06,.077]);break;
case 10:oval(q,O,[.399,.393,.4]);duo(s=>ring(g,O,.534,.495,.021,[0,0,.619*s]));break;
case 11:for(let i=0;i<4;i++)tube(i%2?q:g,series(22,t=>[t*.518*C(5*t+i*PI/2),t*.493*S(5*t+i*PI/2),.108*C(t*4)]),series(22,t=>.074*(1-t)+.006));break;
case 12:drum(g,O,.477,.117,.477,1,27,1,[PI/2]);star([0,0,.08],.358,b,[],5);break;
case 13:radial(8,i=>oval(i%2?g:a,[0,.069,.208],[.184,.206,.317],[-.69,0,0]));gem(q,[0,.146,0],.344);break;
case 14:for(let i=-1;i<2;i++)tube(i%2?q:g,series(14,t=>[t-.5,i*.224+.117*S(6*t),0]),.051);break;
case 15:place(O,[0,0,-.614],()=>{beam(g,[0,-.632,0],[0,-.241,0],.072);block(a,[0,-.223,0],.425,.093,.073);frost([0,-.196,0],.981,.104,q)});break;
case 16:duo(s=>place([0,0,.022*s],[0,0,s*.659],()=>{beam(g,[0,-.524,0],[0,.407,0],.055);frost([0,.099,0],.589,.109,ivory)}));break;
case 17:oval(q,O,[.408,.46,.298]);duo(s=>oval(black,[s*.151,.109,.262],[.081,.106,.059]));for(let j=-1;j<=1;j++)block(q,[j*.167,-.422,0],.104,.142,.134);break;
case 18:oval(g,O,[.459,.459,.169]);oval(black,[.168,.153,.103],[.414,.429,.183]);star([.153,.14,.328],.182,q);break;
case 19:star(O,.581,g,[0,0,.121],10);oval(q,[0,0,.077],[.3,.3,.3]);break;
case 20:oval(b,O,[.357,.347,.357]);ring(q,O,.557,.564,.052,[.257,0,.381]);break;
case 21:star(O,.511,q,[],5);break;
case 22:drum(g,[0,-.151,0],.436,.334,.308);radial(6,()=>frost([0,.014,.325],.343,.116,g));gem(a,[0,-.068,.412],.139);break;
case 23:oval(b,O,[.432,.426,.413]);duo(s=>oval(q,[s*.156,.111,.392],[.081,.053,.041],[0,0,s*.421]));break;
case 24:drum(warm(),[0,-.181,0],.143,.504);oval(q,[0,.123,0],[.511,.328,.459]);break;
case 25:oval(q,[0,-.163,0],[.339,.336,.339]);drum(a,[0,.226,0],.144,.39);drum(g,[0,.391,0],.182,.139);break;
case 26:duo(s=>{beam(g,[s*.236,-.277,0],[s*.236,.42,0],.037);oval(q,[s*.236-.107,-.27,0],[.16,.119,.102])});block(g,[0,.406,0],.526,.113,.099);break;
case 27:for(let i=0;i<5;i++)tube(i%2?q:a,[[.127*i-.25,-.292,0],[.147*i-.301,-.079,.05],[i*.149-.213,.547-.036*i,.054]],[.151,.133,.001]);break;
case 28:snow(O,.551,q);break;
case 29:block(ivory,O,.721,.721,.683);for(let i=-1;i<2;i++)oval(b,[i*.207,i*.214,.341],[.065,.065,.031]);break}
function warm(){return ivory}
}
function outfit(k){
let m=book[k],j=m.set,r=m.key%5,g=gold,q=light,a=aqua,c=coat,b=deep;
group='chest';
if([2,3,5,6,10,12,13].includes(j)){
for(let i=0;i<3;i++)drum(i===1?b:a,[0,3.656+i*.086,.025],.811-.057*i,.13,.823-.058*i,.705,22,1,[0,0,i*.051-.051]);
}
if(j===1||j===9||j===14)for(let i=-1;i<=1;i++)block(i?b:q,[i*.116,2.881,.88],.087,.31-.099*abs(i),.073);
duo(s=>{
group='chest';
let wing=(wide,h,M,N=5)=>{for(let i=0;i<N;i++){
let t=i/(N-1);let root=[s*.574,2.69+t*.585,-.616],tip=[s*(1.34+wide*t),1.611+h*t,-.994-.341*S(t*3)];
tube(i%2?M:a,[root,lerp(root,tip,.517),tip],[.105,.228,.011],8);
tube(g,[plus(root,[0,0,-.071]),plus(lerp(root,tip,.534),[0,0,-.205]),tip],.011,5)}};
if([17,29,54,62,63,65,66,68,73,74,21,23,44,48].includes(k))wing(.582+.449*(k%4)/3,2.461+.114*r,k%2?q:g,4+r);
else if([8,15,16,18,27,28,37,41,50,51,56,58,61,67,70].includes(k)){
let cloth=(u,t)=>[s*(.107+.925*u+.484*t),3.576-2.481*t+.139*S(PI*4*u)*t,-.644-.116*S(u*12)-.354*t];
grid(b,16,6,cloth,false,s<0);tube(g,series(20,x=>cloth(x,1)),.041);tube(a,series(10,x=>cloth(.94,x)),.043);
star([s*.851,2.337,-1.004],.279,g,[0,PI],4+r)
}else if(k!==4){
let v=(m.flat||r<3)?1:-1;
beam(b,[.32*s,1.88,-.736],[1.077*s,3.317,-.77],.112,.112);
for(let i=0;i<3;i++)beam(g,[s*(.766+i*.082),2.709+.161*i,-.78],[s*(.815+i*.082),2.79+.161*i,-.78],.133);
if(j===2||j===1||j===14){block(steel,[s*.771,2.917,-.801],.367,1.434,.424);for(let i=-1;i<=1;i++)block(q,[s*.771,2.87+i*.244,-1.017],.374,.082,.042)}
else frost([s*1.079,3.31,-.77],.565,.162,q)}
group='tail'+s;
if(k%3===1)tube(a,[[s*.693,2.124,-.243],[s*1.068,1.373,-.488],[s*1.475,.69,-.936]],[.132,.191,.004],7);
group='arm'+s;
place([s*1.537,3.691,0],[0,0,-s*.315],()=>{
let type=(j+r*3)%13;
if(j===3||k===51||k===70)type=3;
if(j===6)type=6;
if(j===9&&r>1)type=8;
switch(type){
case 0:cog([0,.071,.635],.306,g,9);drum(b,O,.586,.228);break;
case 1:for(let i=0;i<3;i++)ring(i%2?q:g,[0,.076+i*.088,0],.67-.065*i,.662-.072*i,.042);break;
case 2:for(let i=-1;i<=1;i++)tube(i?b:a,[[s*.135,0,.215*i],[s*.593,.358,.347*i],[s*.819,.574,.414*i]],[.188,.148,.008],8);break;
case 3:for(let i=0;i<3;i++)block(i%2?g:a,[s*(.316+i*.146),.153-i*.145,0],.703,.22,1.042,[0,0,-s*.244]);break;
case 4:for(let i=0;i<4;i++)tube(i%2?b:g,[[s*.307,0,.277*i-.411],[s*.619,-.267,.218*i-.352],[s*.658,-.661,.213*i-.359]],[.103,.078,.009]);break;
case 5:for(let i=-1;i<=1;i++)gem(i?q:a,[s*.121,.238,.336*i],.386-.076*abs(i));break;
case 6:radial(8,i=>oval(i%2?g:a,[0,.171,.23],[.183,.114,.43],[-.417,0,0]));oval(b,[0,.363,0],[.275,.232,.256]);break;
case 7:ring(g,[0,.155,0],.817,.802,.043,[0,0,s*.367]);oval(q,[0,.233,0],[.26,.236,.245]);break;
case 8:for(let i=0;i<3;i++)block(i===1?q:b,[s*.286*i,.272-.124*i,0],.312,.264,.843);break;
case 9:oval(c,[0,.041,0],[.71,.375,.728],[],.86,17);eyeGem([0,.078,.706],.268,q);break;
case 10:radial(7,i=>frost([0,.099,.459],.409,.114,i%2?a:g));break;
case 11:duo(t=>tube(t<0?g:a,[[0,.118,.246*t],[s*.435,.343,.271*t],[s*.609,.764,.239*t]],[.17,.167,.016]));break;
case 12:for(let j=-2;j<=2;j++)oval(j%2?ivory:c,[.327*S(j),.172,.466*C(j)],[.327,.264,.301]);break;
}});
group='foot'+s;place([s*.692,.76,s*.115],[0,.23*s],()=>{drum(b,[0,.099,0],.439,.187,.433,1.07,16,.71);ring(g,[0,.182,0],.437,.463,.027);gem(q,[0,.043,.485],.099);if(r===2||r===4)frost([.353*s,.001,.136],.486,.147,a)});
});
group='cane';
let tip=[1.98,2.927,1.11];
place(tip,[],()=>{
switch(r){
case 0:ring(g,O,.373,.373,.039,[PI/2]);duo(s=>star([.372*s,.097,.076],.113,q));break;
case 1:duo(s=>tube(g,[[0,-.316,0],[s*.239,.09,0],[s*.297,.421,.076]],[.044,.057,.01]));frost([0,.168,0],.376,.155,q);break;
case 2:cog([0,0,.081],.357,g,7);break;
case 3:oval(q,O,[.29,.293,.285]);ring(b,O,.382,.372,.033,[.25,0,.421]);break;
case 4:star([0,.086,.204],.376,q,[0,0,0],j%2?6:5);break
}
});
group='head';
duo(s=>{
if(j===1||j===9)block(a,[s*1.197,.047,.318],.212,.594,.447,[.073,0,.159*s]);
if(j===2||j===10||j===12)ring(g,[s*1.123,-.467,.099],.176,.223,.037,[1.57,.411*s,0]);
if(k===67||k===17||k===69)tube(ivory,[[s*.875,-.38,.616],[s*1.156,-.397,.889],[s*1.256,-.09,1.042]],[.119,.104,.012]);
if(k===50||k===15||k===61)tube(b,[[s*.856,.094,.571],[s*1.091,.15,.731],[s*1.269,.036,.783]],[.092,.073,.002])
});
}

const styles=['passo pesado','órbita suspensa','contratempo','saudação de aba','fios de marionete','golpe de ombro','travas mecânicas','flutuação','reverência','salto duplo','balanço de sino','onda sinuosa','saque rápido','abertura em flor','voo em espiral'];
const signatures=['aceno','inclinação','passe de bengala','pisada','olhar de lado','toque na cartola','giro de pulso','passo cruzado','esticada','chamada','salto curto','piscada'];
const sigIndex=k=>(k*7+Math.floor(k/5)*4)%12;
function brake(k,t){
let u=cl(t/1.65),i=picks.indexOf(k),wind=bump(u,0,.116,.235),fly=hold(u,.116,.245,.405,.542),thrust=hold(u,.356,.534,.625,.805),crush=bump(u,.543,.618,.735),spring=bump(u,.62,.755,.901),bob=bump(u,.782,.873,.976),after=bump(u,.876,.94,1);
let heavy=i===3,air=i===4,j=heavy?.48:air?1.32:1,side=i===1?-1:1;
return {down:.37*wind-.061*fly+(heavy?.57:.416)*crush+.16*bob,lean:-.17*wind+.316*fly-.15*thrust+.27*crush-.228*spring+.072*bob,twist:side*(.33*wind-.24*fly+.107*crush+(i===1?.63:.249)*spring),roll:side*(.07*fly-.12*spring+.051*bob),shift:side*(.086*wind-.099*fly+.2*spring),jump:j*(.155*fly+.212*spring),step:fly*.553+spring*(i===0?.78:.41),brace:thrust-.36*crush,lash:fly*.82+.43*wind,spread:.27*wind+.34*fly+(air?.98:.69)*spring,elbow:.27*wind-.38*fly-.22*spring,rod:i===1?1.14*spring:.38*spring,salute:i===0?1.22*spring:0,
front:-.372*fly+.467*crush-.243*spring+.136*bob,head:-.185*wind+.172*fly-.226*crush+j*(air?.62:.47)*spring-.123*bob+.049*after,drift:side*(-.186*fly+.247*spring),tilt:side*(.147*wind-.084*fly-.272*spring+.14*bob),chin:.13*wind-.156*fly+.26*crush-.189*spring+.093*bob,look:side*(.093*wind-.154*spring),blink:hold(u,.531,.557,.602,.676),wink:i===2?0:bob,grin:thrust+.58*spring,hat:.16*fly+.594*bump(u,.566,.718,.866)+.079*after,flutter:1.24*fly+.643*thrust-.53*spring+.31*bob,flash:crush,snap:wind*.42-.24*thrust}
}
function variation(k,id,t){if(id===6)return finishPose(k,t);if(id===5)return brake(k,t);
if(!k)return intent(id,t);
const entry=book[k],j=entry.move,u=t/clips[id][1],stamp=sigIndex(k),a=(k%5)*.25,l=(k%2?1:-1),phase=(k*.618034%1),n=1+(k%3),d=clips[id][1];
const warp=u+(.033+.057*phase)*Math.sin(2*PI*u)*l;
let p=intent(id,warp*d);
const add=(name,v)=>p[name]=(p[name]||0)+v;
let beat=id===0?u:u*.915+.042,breath=hold(u,0,.14,.821,1);
let q=hold(u,.028,.251,.719,.985),h=bump(u,.058,.293+.115*phase,.724),end=bump(u,.474,.749+.076*phase,.991);
let swing=S(T*(beat*(1+n*.5)+phase))*breath,step=S(PI*beat*(2+n))**2*breath;
let level=[1,.64,.77,.73,.66,.72][id],pitch=1+.1*l*a;
function plusP(pose,x=1){for(let name in pose)add(name,pose[name]*level*x)}
if(id===1){
p.turn*=j===1||j===14?-1:[3,8,10].includes(j)?0:(k%3?-1:1);
if(j===7||j===1){p.jump*=.44;p.head*=.57}
if(j===4||j===6){p.turn=0;p.hat*=.5}
}
if(id===2){
let x=hold(u,.132,.271,.684,.919);
p.twist*=l;p.reach*=.83;p.look*=.729;p.card=hold(u,.186,.337,.699,.837);p.arc=rise(u,.338,.698);
plusP({rod:.336*l*x,tilt:-.121*l*x,look:.271*x*S(T*p.arc),salute:.32*end})
}
if(id===3){
p.drift*=l*(.48+.462*phase);p.tilt*=l;p.front*=.492+.432*a;
plusP({salute:h*.292,step:.318*end,chin:.139*swing})
}
if(id===4){
if(k%3===1)p.twirl*=-1;
if(k%3===0){p.twirl=0;p.salute*=.685;plusP({rod:swing*.43,spread:.33*end})}
p.jump*=.79+.16*a
}
if(id===5){p.reach*=.48+.34*a;p.shift*=l;p.twist*=l*.77;p.step*=.71;plusP({lean:h*.226,elbow:.185*swing,head:end*.24,twig:.12*swing})}
switch(j){
case 0:plusP({down:.179*step,step:.263*h,lean:.156*h,shift:-.19*h+.198*end,rod:.433*end,chin:.22*step,elbow:.196*h,spread:.215*end});break;
case 1:plusP({head:.246*step,tilt:.258*swing,drift:.341*swing,look:-.29*h,elbow:.34*end,spread:.365*q,rod:.45*h,twist:.241*swing,jump:.154*h});break;
case 2:plusP({step:.446*step,shift:.261*swing,roll:.109*swing,elbow:.296*step,rod:.445*swing,head:.136*step,tilt:-.236*swing,hat:.203*step});break;
case 3:plusP({lean:.312*h,chin:.338*h,hat:.277*h,look:.48*end*l,reach:-.293*h,rod:.323*h,elbow:.296*end,twist:-.249*end,step:.198*end});break;
case 4:{let pull=hold(u,.135,.19,.31,.48)+hold(u,.534,.61,.693,.778);plusP({head:.269*pull,tilt:.275*swing,down:.227*(q-pull),rod:.67*pull,spread:.288*q,elbow:-.34*pull,step:.419*pull,roll:.135*swing});break}
case 5:plusP({down:.292*h,lean:.226*h-.156*end,tilt:.158*end,shift:.243*end,spread:.474*end,reach:-.491*h,elbow:.287*end,rod:.481*end,chin:-.196*end,hat:.141*end});break;
case 6:{let snap=hold(u,.089,.171,.31,.375)-hold(u,.532,.609,.7,.785);
plusP({twist:.27*snap,look:.535*snap,roll:.071*snap,rod:.514*snap,step:.33*abs(snap),elbow:.291*snap,chin:.166*step,down:.101*step});break}
case 7:plusP({jump:h*.246,flutter:.583*q,spread:.47*q,head:.181*swing,hat:.138*end,rod:.269*step,twist:-.244*h,step:.254*end,tilt:.261*swing});break;
case 8:plusP({lean:.409*h,chin:.237*h,head:.178*end,spread:.345*end,elbow:-.255*h,twist:.241*h,step:.149*end,rod:.476*h,reach:-.451*h});break;
case 9:{let hop=bump(u,.178,.312,.463)+.688*bump(u,.501,.62,.754);plusP({jump:.28*hop,down:.17*step,hat:.212*hop,elbow:.196*swing,spread:.526*hop,roll:.118*swing,chin:.149*swing,rod:.285*hop,step:.293*hop});break}
case 10:plusP({drift:.413*swing,tilt:-.323*swing,shift:.158*swing,down:.157*step,rod:.507*swing,elbow:-.297*swing,lean:.187*q,head:.094*h});break;
case 11:plusP({roll:.126*swing,tilt:.224*S(T*beat*2+.361)*q,head:.192*step,look:.359*swing,shift:.197*S(T*beat*1.5)*q,reach:.293*swing,rod:.512*step,down:.088*step});break;
case 12:plusP({twist:-.436*h+.233*end,down:.177*h,rod:-.203*h+.656*end,lean:.211*h,reach:.295*end,spread:.438*end,look:.341*end,head:.157*end});break;
case 13:plusP({lean:.141*h-.092*end,elbow:-.294*h+.341*end,spread:.668*end,rod:.339*end,chin:.152*h-.187*end,hat:.186*end,flutter:.695*end,twist:.174*swing});break;
case 14:plusP({flutter:.731*q,jump:.223*h,step:.172*h,spread:.482*step,tilt:.198*swing,twist:.345*swing,elbow:.241*h,chin:-.16*end});break
}
let strike=bump(u,.269,.461+.241*phase,.924),flick=hold(u,.43,.49,.515,.61);
let sig=[{salute:.471,rod:.26},{roll:.106*l,tilt:.141*l},{rod:.541,twist:.162*l},{step:.401,shift:.205},{look:.644*l,tilt:.164},{hat:.332,chin:.164},{twirl:.589*l,elbow:.24},{shift:-.228,step:.321},{reach:.431,head:.185},{rod:.364,spread:.297},{jump:.192,step:.251},{grin:.433,tilt:.209*l}][stamp];
plusP(sig,strike*pitch);if(stamp===11)add('wink',flick);
if(id===0)plusP({grin:.331*end,chin:.077*swing,twist:.113*end*l,drift:.109*swing});
if(id===1||id===4){p.jump=Math.min(.706,p.jump||0);p.hat=Math.min(.491,p.hat||0)}
if(isFive(k)){
let a=hold(u,.08,.232,.34,.56),f=hold(u,.313,.415,.553,.711),recoil=bump(u,.428,.49,.617),z=hold(u,.472,.55,.65,.918);
if(id===0){
if(k===75)plusP({salute:1.28*a,rod:.81*a,lean:-.137*a,twist:.25*a,flutter:.75*a,chin:-.16*a,grin:.92*a,wink:bump(u,.26,.276,.304)});
if(k===15)plusP({down:.127*a,lean:.278*a,twist:-.38*a,chin:.272*a,rod:.534*f,twirl:-.68*f,shift:-.16*a});
if(k===6)plusP({rod:.72*f,look:.49*f,chin:.183*f,head:.143*S(8*T*u)*f,flash:.58*S(8*T*u)**2*f});
if(k===52)plusP({shift:.194*swing,lean:.27*a,down:.31*a,head:-.172*a,jump:.273*z,spread:.45*z,grin:z});
if(k===23)plusP({jump:.29+.24*C(T*u*2),spread:.35*z,roll:.113*S(T*u*2),drift:.173*S(T*u*2-.39),tilt:.127*swing});
}
if(id===2){
p.turn=0;p.twirl=0;
if(k===75)Object.assign(p,{jump:.53*f,flutter:1.28*f,brace:.93*f,lean:.139*f-.227*recoil,head:.134*f,twist:-.24*a+.15*f,flash:f});
if(k===15)Object.assign(p,{twirl:.83*a-1.022*f,twist:.73*a-.93*f,lean:.37*f,rod:1.17*a-.34*f,look:.42*a-.35*f,shift:-.36*a+.31*f,down:.303*a,step:.44*f});
if(k===6)Object.assign(p,{brace:.89*f-.49*recoil,lean:-.338*recoil,twist:-.283*f,head:.278*recoil,blink:recoil,jump:.249*recoil,flash:recoil});
if(k===52)Object.assign(p,{jump:.67*a,down:.52*recoil,lean:.37*recoil,head:-.294*recoil+.53*z,spread:1.04*a,rod:1.16*a-.33*recoil,elbow:.42*a-.87*recoil,flash:z});
if(k===23)Object.assign(p,{turn:T*rise(u,.222,.773),jump:.65*f,head:.296*f,spread:1.21*f,lean:-.127*f,flutter:f,step:0,drift:.25*S(T*u)*z});
}
}

p.down=Math.min(.374,p.down||0);p.lean=Math.min(.553,p.lean||0);p.head=Math.min(.499,p.head||0);
p.step=Math.min(.573,p.step||0);p.rod=Math.max(-.543,Math.min(1.219,p.rod||0));p.spread=Math.min(1.366,p.spread||0);return p
}
function flight(k,orb,hand,hp,p,time){
let mode=book[k].move,angle=p.arc*T,dec=k%5,handed=k%2?1:-1;
if(p.card>0){
let x=2.24*C(angle),z=2.22*S(angle)*handed,y=.24+.52*S(2*angle),h=hp[1];
switch(mode%5){
case 0:x=2.37+.367*S(2*angle);y=-.73+1.54*S(angle);z=1.39*C(angle);break;
case 1:y=.672*S(2*angle);z*=1.15;break;
case 2:x=2.33*C(angle);y=-.257+.89*S(3*angle);z*=1.13;break;
case 3:x=2.32+.293*C(angle);z=.998+.901*S(2*angle);y=-.153+1.16*S(angle);break;
case 4:x=2.201*C(angle);z=2.228*S(angle);y=.659*C(angle)+.43*S(2*angle);break}
let from=plus(hand,[-.073,.961,.064]);
orb=lerp(from,plus(hp,rot([-x,y,z],0,p.turn)),p.card)
}
let phase=PI*time/4;
return plus(orb,rot([.083*S((2+dec)*phase),.124*C((3+mode%3)*phase),.099*S(phase*3)],0,p.turn))
}

const tailoring=[0,0,0,0,4,1,1,2,3,1,1,6,5,6,7,8,8,8,7,6,9,9,1,9,2,2,3,1,5,9,6,6,6,7,1,1,0,9,0,4,4,4,6,2,5,7,4,1,7,2,7,3,8,2,3,0,0,9,4,0,5,5,2,5,1,5,6,8,9,3,8,2,5,6,1];
function cuirass(k){
let style=tailoring[k];if(!style)return;
let s=book[k],b=deep,m=gold,a=aqua,c=coat,l=light,t=k%5;
group='chest';
const plate=(material,pts,v=.028)=>{panel(material,pts,v);tube(m,pts.concat([pts[0]]),.018)};
const coatFront=(material,y1,r1,y2,r2)=>lat(material,[[y1,r1,.771],[y1+.14,r1+.04,.807],[y2-.13,r2,.821],[y2,r2*.85,.686]],24,.829);
const studs=(r,y,count,material)=>{for(let j=0;j<count;j++){let x=r*(j-(count-1)/2);oval(material,[x,y,.838-.15*x*x],[.053,.05,.051],[],1,9)}};
const fond=(z,mtr)=>oval(mtr,[0,3.019,z],[.575,.604,.151],[],.83,16);
const knot=(y)=>{duo(d=>{tube(m,series(14,v=>[d*.363*S(T*v),y+.169*S(T*2*v),.916+.041*C(T*v)]),.041);tube(a,[[d*.064,y,.896],[d*.159,y-.376,.919],[d*.158,y-.549,.866]],[.047,.039,.095])});gem(m,[0,y,.934],.125)};
switch(style){
case 1:
coatFront(c,2.225,.873,3.551,1.216);
duo(d=>{block(b,[.736*d,3.093,.702],.243,1.132,.193,[0,0,-.257*d]);for(let i=0;i<4;i++)block(i===t%4?l:m,[(.616+i*.066)*d,2.716+i*.235,.817],.299,.054,.112,[0,0,-.257*d])});
block(black,[0,2.961,.807],1.101,.991,.193,[],.449);
if(k===10||k===27||k===70){cog([0,2.985,.955],.436,m,12);oval(k===27?ivory:l,[0,2.985,.963],[.273,.273,.053]);if(k===27)tube(black,[[-.173,3.079,1.052],[0,2.993,1.048],[.145,3.202,1.041]],.027)}
else{for(let i=0;i<3;i++)block(i===0?l:a,[0,2.721+i*.248,.935],.409+i*.196,.118,.069);studs(.184,2.322,5,m)}
break;
case 2:
coatFront(b,2.155,.871,3.58,1.324);
duo(d=>{for(let i=0;i<3;i++){let y=2.068+.338*i;plate(i===1?a:c,[[0,y,.878],[d*(.821+.146*i),y+.286,.653],[d*(.916+.203*i),y+.729,.526],[0,y+.451,.992]])}
for(let i=0;i<3;i++)gem(i===1?l:m,[d*(.651+i*.133),3.419,.853-.128*i],.153)});
gem(m,[0,3.227,.974],.441);gem(l,[0,3.242,1.138],.253);break;
case 3:
coatFront(c,2.11,.78,3.587,1.303);
for(let j=0;j<5;j++){let r=1.24-j*.107;tube(j%2?m:a,series(23,v=>{let x=(v-.5)*2;return [x*r,2.714+.174*j+.636*x*x-.08*j*x*x,.893-.264*x*x]}),.092)}
eyeGem([0,2.99,1.008],.313,l);duo(d=>{for(let i=0;i<3;i++)gem(m,[d*(i*.164+.092),2.325+.071*i,.827],.083)});
break;
case 4:
coatFront(b,2.116,.93,3.527,1.218);
duo(d=>{tube(a,[[d*.639,2.136,.688],[d*.643,2.594,.783],[d*.889,3.254,.693],[d*.881,3.588,.562]],.143);for(let j=0;j<5;j++)beam(ivory,[d*(.604+.062*j),2.406+j*.213,.917],[d*(.739+.059*j),2.47+j*.213,.905],.022)});
for(let i=0;i<3;i++){let y=2.461+.368*i;oval(m,[0,y,.845],[.112,.119,.051]);duo(d=>beam(black,[d*.055,y-.059,.898],[-d*.055,y+.059,.898],.014))}
drum(a,[0,3.597,0],.974,.251,.907,.92,22);break;
case 5:
coatFront(c,2.216,.838,3.479,1.32);
duo(d=>{plate(b,[[d*.024,2.237,.885],[d*.661,2.888,.939],[d*1.367,3.312,.611],[d*1.268,3.871,.219],[d*.371,3.418,.822]]);for(let i=0;i<3;i++)gem(m,[d*.319,2.38+i*.23,.917],.072)});
knot(3.427);if(k===12||k===28||k===65)for(let i=0;i<9;i++)oval(k===12?ivory:'e9d7ad',[(i-4)*.222,3.623-.121*C(i-4),.859-.022*(i-4)**2],[.193,.185,.176],[],1,9);
break;
case 6:
coatFront(b,2.171,.88,3.415,1.18);
duo(d=>{for(let i=0;i<5;i++)oval(i%2?a:c,[d*(.682-.051*i),3.488-.228*i,.713-.022*i],[.587,.173,.22],[.146,0,d*(.623-.055*i)],.867,14)});
if(k===30||k===13)rose([0,3.231,.932],.379);else{fond(.832,b);star([0,3.021,1.012],.491,m,[0,0,.19],4+t);gem(l,[0,3.018,1.071],.214)}
break;
case 7:
lat(a,[[2.419,1.279,.862],[2.506,1.318,.906],[3.408,1.216,.767],[3.679,.721,.636]],27,.826);
for(let i=0;i<3;i++)tube([m,b,c][i],series(27,v=>{let x=(v-.5)*2;return [1.252*x,2.221+.252*i+.49*abs(x),.936-.322*x*x]}),.086);
drum(b,[0,3.595,0],1.046,.31,.88,.82,23);gem(m,[0,3.284,.922],.258);
break;
case 8:
for(let i=0;i<4;i++){let y=2.209+i*.32,r=.939+i*.127;drum(i%2?c:b,[0,y,0],r+.027,.366,r,.831/r,24,.672);tube(m,series(20,t=>{let x=t*2-1;return [x*r,y-.104+.078*x*x,.869-.275*x**4]}),.031);
for(let d of [-1,1])for(let j of [1,2])gem(a,[j*.284*d,y+.038,.837],.083)}
knot(3.392);break;
case 9:
coatFront(b,2.154,.887,3.523,1.184);fond(.783,black);
for(let j=0;j<3;j++)ring(j===1?l:m,[0,3.057,.876],.519+j*.074,.519+j*.075,.021,[PI/2,.438*j-.431,.259*j]);
star([0,3.057,.979],.499,l,[0,0,0],5+t);gem(m,[0,3.044,1.033],.174);
duo(d=>tube(m,[[d*.365,2.197,.811],[d*.927,3.179,.664],[d*1.173,3.591,.512]],.045));break
}
group='hips';
if([5,7,8,3,9].includes(style)){
duo(d=>{for(let i=0;i<3;i++){
let x=d*(.252+i*.294),y=1.641+.06*i;
block(i===0?a:b,[x,y,.681-.068*i],.284,.718-.141*i,.13,[0,0,.181*d]);
gem(m,[x+.057*d,1.391+.127*i,.755-.068*i],.088)}})}
group='chest'}


const picks=[75,15,6,52,23],isFive=k=>picks.includes(k);
book.push({name:"Original",power:"Pulso solar",set:15,key:75,move:14,rarity:0,prop:21,glow:"ffde65",base:"de3031",suit:"123de0",metal:"ffbd39"});
houses.push("Os cinco");
const editions=[
["Super-herói clássico","Pulso solar","Uma capa de duas camadas acompanha o salto. O brasão no peito vira um projétil de luz.","POW"],
["Samurai mascarado","Lua de aço","A lâmina curva acompanha o saque. As placas da armadura se abrem e as pontas da faixa ficam no ar.","TAC"],
["Ciborgue futurista","Canhão de íons","Os propulsores nas costas entram em ação. O núcleo do canhão pulsa antes do disparo.","ZAP"],
["Monstro vulcânico","Ruptura","Placas de basalto cercam um núcleo de magma. Os punhos pesados fazem a cabeça saltar na freada.","BUM"],
["Entidade cósmica","Dobra espacial","O corpo termina num vórtice de estrelas. Os anéis continuam girando depois que o personagem para.","VUP"]];
const suitColors=[
['eb3430','9a1532','ffdd46','ffbc32','fb5124','fff482','184dea','1033a2'],
['d9322c','710f21','ff7357','ffb853','ff3822','ffb22b','241b2a','4a1925'],
['2968ed','192a48','9aff46','c5dcff','32fd75','acff44','d6ebfa','32465e'],
['fa4e0c','681c22','ff9a0a','ffba27','ff4111','ffff62','352636','160f1b'],
['843bfc','310a6e','60f9ff','f4aaff','9925ff','89ffff','17112c','381382']];
picks.forEach((k,i)=>{palettes[k]=suitColors[i];book[k].power=editions[i][1]});
const bone=(name,fn)=>{let g=group;group=name;fn();group=g};
function curve(m,path,r=.035,n=8){tube(m,path,r,n)}
function facet(m,p,d,turn=[],n=6,rough=.19){
place(p,turn,()=>{
let V=[],F=[];for(let j=0;j<4;j++)for(let i=0;i<n;i++){
let theta=T*(i+.15*(j%2))/n,rr=(j===0||j===3?.55:1)*(1+rough*S(23*i+j*8));V.push([d[0]*rr*S(theta),d[1]*([-1,-.38,.52,1][j]+rough*.55*S(i*3+j*17)),d[2]*rr*C(theta)])}
for(let j=0;j<3;j++)for(let i=0;i<n;i++){let a=i+j*n,b=(i+1)%n+j*n;F.push([a,b,a+n],[b,b+n,a+n])}
for(let j=1;j<n-1;j++)F.push([0,j+1,j],[3*n,3*n+j,3*n+j+1]);
for(let f of F)mesh(m,f.map(i=>V[i]),[0,1,2])
})}
function trim(m,pts,edge,r=.024,b=.046){panel(m,pts,b);if(edge)curve(edge,pts.concat([pts[0]]),r)}
function halo(p,r,m,n=6){
ring(m,p,r,r,.029,[PI/2],48);
place(p,[0,0,0],()=>{for(let i=0;i<n;i++)place([0,0,0],[0,0,T*i/n],()=>{star([0,r,0],.084,m);beam(m,[0,r-.128,0],[0,r+.155,0],.016,.006,6)})})
}
function comet(p,r){
place(p,[],()=>local(q=>mul(q,r),()=>{
let pts=[[0,.696,.075],[-.18,.256,.051],[-.875,.508,0],[-.54,.048,.017],[-.172,-.104,.048],[0,-.712,.081],[.182,-.102,.038],[.554,.038,.012],[.896,.529,0],[.209,.256,.061]];
for(let j=0;j<10;j++)mesh(j%2?gold:light,[pts[j],pts[(j+1)%10],[0,0,.183]],[0,2,1]);
gem('fff6c9',[0,.058,.223],.198)
}))}
function bespoke(k,g){
palette(k);group='chest';pieces=[];let i=picks.indexOf(k),a=aqua,b=deep,c=coat,m=gold,l=light,ink=black,alloy='384158',flake='edf9ff',lava='ff4c09',coal='281d2c',onyx='160f20',jade='39ecf7',purple='b359ff';
const hot=i===3,cosmic=i===4,cyber=i===2,war=i===1,hero=i===0;
function headgear(){
group='head';
oval(ink,[0,-.021,-.034],[1.063,.951,.917],[],.84,36);
if(hero){
oval(c,[0,.074,-.147],[1.106,.969,.995],[],.913,38);
duo(s=>{
let pts=[[.054,.584,1.006],[.46,.839,.667],[s>0?.98:.98,.63,.338],[1.056,.353,.328],[.716,.493,.819]].map(([x,y,z])=>[s*x,y,z]);
trim(m,pts,null);
beam('0a2766',[s*.903,.023,.019],[s*1.15,.023,.019],.332,.28);beam(m,[s*1.134,.023,.019],[s*1.222,.023,.019],.246,.215);
for(let j=0;j<3;j++)trim(j===1?m:light,[[1.029*s,-.237+.148*j,.15],[s*(1.499+.136*j),.17+.334*j,-.408],[s*1.112,.057+.133*j,-.147]],null,.02,.075)
});comet([0,.706,.837],.399);
bone('hat',()=>{for(let j=0;j<3;j++)curve(j===1?m:c,[[-.583+j*.171,.637,.411],[-.441+j*.22,1.091,.03],[-.53+j*.31,1.207,-.376],[-.953+j*.462,1.048,-1.09]],[.202,.217,.143,.006],10)})
}else if(war){
oval(b,[0,.124,-.197],[1.148,.961,.96],[],.72,30);
duo(s=>{
for(let j=0;j<4;j++)place([s*(.909+j*.069),.197-j*.224,-.134],[0,0,s*.243],()=>{
block(j%2?ink:'3d222a',O,.584,.304,1.529,[],.21);block(a,[0,-.091,.759],.521,.062,.048);oval(m,[.093*s,.02,.794],[.046,.046,.024],[],1,8)});
curve(ivory,[[s*.85,-.436,.575],[s*.914,-.305,.793],[s*.906,-.043,.978]],[.125,.095,.002],9);
curve(m,[[s*.763,-.722,.457],[s*.582,-.804,.687],[s*.347,-.799,.742]],.04)
});
bone('hat',()=>place([0,.647,-.163],[-.133,0,.065],()=>{
lat('301c22',[[0,1.732,1.494],[.128,1.688,1.463],[.627,.514,.476],[.736,.121],[.738,.006]],36);
for(let n=0;n<3;n++)ring(n===1?a:m,[0,n*.062,0],1.719-.018*n,1.485-.014*n,n===1?.041:.018,[],40);
radial(32,j=>{curve(j%4===0?'c17545':'754838',[[0,.721,.146],[0,.624,.49],[0,.131,1.641]],.016,5)});
drum(a,[0,.746,0],.219,.121,.24);
duo(s=>curve(m,[[0,.114,1.551],[s*.343,.204,1.489],[s*.73,.482,1.332],[s*1.012,.925,1.043],[s*1.091,1.164,.947]],[.112,.151,.121,.052,.002],9));
gem(a,[0,.21,1.63],.177)
}));
}else if(cyber){
oval(c,[0,.039,-.169],[1.188,.982,.99],[],.52,28);
block(b,[0,.936,-.092],.958,.186,1.257);for(let j=-2;j<=2;j++)block(l,[j*.146,1.037,-.132],.067,.028,.696);
duo(s=>{
block(b,[s*1.096,-.024,-.093],.451,1.075,.981,[],.434);
beam(steel,[s*1.13,0,0],[s*1.388,0,0],.438,.412,12);
ring(l,[s*1.394,0,0],.307,.307,.04,[0,0,PI/2],12);
for(let j=0;j<3;j++)block(j===1?l:c,[s*1.119,.199-j*.187,.437],.298,.103,.069);
block(a,[s*.89,.636,.344],.428,.517,.688,[.023,.081,s*.45]);
bone('hat',()=>{place([s*1.152,.845,-.28],[-.303,0,-s*.24],()=>{
block(ink,O,.236,1.249,.326);block(l,[0,.414,.176],.137,.36,.053);block(c,[s*.193,-.282,.019],.19,.635,.338)})})
});
block(c,[0,.706,.703],1.234,.27,.225,[.184,0,0]);block(ink,[0,.699,.839],.881,.146,.086);block(l,[0,.707,.889],.646,.052,.017)
}else if(hot){
facet(coal,[0,.174,-.239],[1.19,.898,.94],[],11,.08);
duo(s=>{
curve(coal,[[s*.723,.161,-.13],[s*1.326,.516,-.128],[s*1.581,.945,.035],[s*1.514,1.449,.221],[s*1.389,1.716,.349]],[.377,.326,.221,.093,.006],8);
for(let j=0;j<3;j++)facet(j===1?lava:onyx,[s*(1.071+.111*j),.251-.269*j,.107],[.267,.279,.362],[0,0,s*.317],6);
curve(lava,[[s*.976,-.342,.391],[s*1.199,-.108,.418],[s*1.071,.141,.466],[s*1.282,.54,.144],[s*1.52,.903,.218]],[.009,.067,.044,.043,.006]);
for(let j=0;j<4;j++){let t=.913-j*.22;facet(coal,[s*t,.647+.16*C(j*2),.444+.147*j],[.266,.294,.161],[0,0,-s*.16],6);curve(l,[[s*t,.651,.709+.101*j],[s*(t-.067),.842,.632+.097*j]],[.041,.002])}
});
bone('hat',()=>{for(let j=-3;j<4;j++)curve(j%2?lava:l,[[j*.183,.762,-.331],[j*.224+.105,1.243-.115*abs(j),-.327],[j*.215-.156,1.515-.133*abs(j),-.55],[j*.279+.2,1.815-.203*abs(j),-.524]],[.199,.154,.093,.002],8)});
gem(l,[0,.792,.899],.197)
}else{
oval('13082a',O,[1.108,1.074,1.082],[],1,34);
halo([0,.057,-.374],1.379,purple,8);halo([0,.047,-.344],1.525,l,4);
bone('hat',()=>{ring('ffc7ff',[0,.789,-.05],1.749,1.671,.043,[-.071,0,.294],64);ring(a,[0,.822,-.05],1.92,1.695,.018,[-.067,0,.294],64);gem(m,[0,1.641,0],.297);gem(l,[0,1.65,.117],.158)});
duo(s=>{for(let j=0;j<5;j++)star([s*(.275+.107*j),.795-.072*j,.713],.08-j*.006,ivory);gem(a,[s*1.294,-.365,.22],.289)})
}}
function robe(){
group='chest';
lat(c,[[1.694,.021],[1.754,.86,.529],[2.136,.777,.524],[2.652,.971,.649],[3.247,1.461,.697],[3.526,1.304,.596],[3.737,.56,.409],[3.748,.006]],32,.935);
if(hero){
duo(s=>{
oval(c,[s*.584,3.123,.418],[.831,.567,.419],[0,0,s*.13],.813,22);
for(let j=0;j<3;j++)oval('1642b8',[s*.238,2.303+j*.199,.572],[.242+.022*j,.149,.136],[],.796);
curve(l,[[s*.741,2.218,.221],[s*.903,2.701,.315],[s*1.159,2.953,.544]],.053);
oval(a,[s*1.064,3.551,.302],[.459,.217,.438],[0,0,s*.21]);beam(m,[s*1.055,3.469,.625],[s*1.055,3.469,.757],.171,.155,19);
});
comet([0,3.154,.884],.954);drum(a,[0,3.673,0],.698,.172,.773,.894);
bone('cape',()=>{
function cape(u,v){let t=u*2-1;return [t*(1.333+.839*v+.121*S(5*v)),3.635-v*(3.196-.243*S(t*8)**2-.216*t*t)-.066*t*t,-.552-.373*(1-t*t)-.824*v+.232*S(13*t+v)*(.48+v)]}
grid(a,36,17,cape,false,true);for(let j of [0,1])curve(m,series(22,t=>cape(j,t)),.026);curve(m,series(42,t=>cape(t,1)),.041);
for(let j=-2;j<=2;j++)curve('9c1231',series(17,t=>plus(cape(.45+j*.18,t),[0,0,-.031])),series(17,t=>.009+.039*t),5);
place([0,2.366,-1.614],[.16,PI,0],()=>comet(O,.616))})
}else if(war){
for(let j=0;j<5;j++){
let y=2.216+j*.251,r=.875+j*.095;
drum(j%2?ink:'39242d',[0,y,0],r+.12,.329,r,.729/r,22,.68);
curve(j===4?m:a,series(27,t=>{let x=2*t-1;return [x*r,y-.096+.112*x*x,.858-.272*x**4]}),.041);
for(let x of [-.677,-.517,.517,.677])block(m,[x,y+.03,.831],.066,.091,.048)
}
duo(s=>{curve('5e4439',[[s*.119,2.165,.861],[s*1.142,3.537,.781]],.092);tube(m,[[s*.119,2.165,.947],[s*1.143,3.537,.879]],.018)});
for(let j=0;j<3;j++)drum(j===2?'f44234':a,[0,3.458+j*.151,0],.97-j*.082,.22,1-j*.077,.84,28,1,[0,0,j%2?.116:-.112]);
bone('cape',()=>{for(let j=0;j<2;j++)grid(j?b:a,18,4,(u,v)=>[-.431-2.291*u-j*.211,3.598+.222*S(u*6)+v*(.299-.14*u)-.482*u-j*.353,-.529-.719*u+.21*C(u*6)],false,true)});
ring(m,[0,3.037,.977],.258,.261,.035,[PI/2]);gem(a,[0,3.041,1.009],.193);
duo(s=>{let p=[s*1.397,4.019,-.855],v=[-s*.968,1.485,-.728];beam(ink,v,p,.098);beam(b,p,lerp(p,v,.246),.135);beam(m,lerp(p,v,.201),lerp(p,v,.222),.226)})
}else if(cyber){
for(let s of [-1,1]){
block(b,[.564*s,3.035,.416],1.04,1,.754,[.09,0,s*.133],.4);
trim(c,[[s*.048,3.338,.922],[s*.432,3.675,.611],[s*1.364,3.472,.718],[s*1.083,2.922,.791],[s*.301,2.756,.943]],steel);
curve(a,[[s*.267,3.171,1.011],[s*.976,3.378,.895]],.069);
block(alloy,[s*.845,3.164,-.719],.707,1.658,.725,[0,0,-.121*s]);block(c,[s*.845,3.166,-1.061],.526,1.067,.341);
drum(ink,[s*.764,2.377,-.899],.277,.611,.358,1,9);drum(l,[s*.764,2.037,-.899],.291,.111,.22);
for(let j=0;j<3;j++)block(l,[s*.845,3.168+j*.156,-1.25],.43,.066,.046)
}
for(let j=0;j<3;j++)block(steel,[0,2.22+j*.16,.517],1.282,.141,.299);
for(let [r,z,color] of [[.437,.974,ink],[.339,1.063,a],[.269,1.121,l],[.137,1.164,ivory]])beam(color,[0,3.004,z-.132],[0,3.004,z],r,r,6)
}else if(hot){
lat(a,[[1.858,.87,.624],[2.749,1.107,.776],[3.214,1.539,.862],[3.526,1.379,.694],[3.671,.916,.588]],12);
for(let s of [-1,1]){
for(let j=0;j<4;j++){let p=[s*(.424+.144*j),2.17+j*.328,.573+.061*j];facet(j%2?coal:'422232',p,[.439+.046*j,.236,.275],[0,0,s*.195],7)}
for(let j=0;j<3;j++)facet(coal,[s*(.446+.293*j),3.287,-.524],[.529,.612,.491],[.33,0,-s*.275],6);
curve(l,[[s*.187,2.307,.796],[s*.371,2.642,.914],[s*.231,2.823,.927],[s*.836,3.038,1.034],[s*.76,3.216,1.064],[s*1.38,3.391,.711]],[.008,.046,.043,.064,.042,.009])
}gem(lava,[0,3.101,.811],.625);gem(l,[0,3.138,.992],.401);gem('fff6c9',[0,3.183,1.148],.221)
}else{
for(let j=0;j<5;j++)ring(j%2?a:m,[0,2.043+j*.157,0],.823+j*.102,.681+j*.043,.033,[0,0,.071*j-.15]);
duo(s=>{
trim(a,[[s*.191,2.446,.534],[s*1.32,3.215,.733],[s*1.899,4.061,-.345],[s*.428,3.582,.211]],m);
for(let j=0;j<10;j++)star([s*(.421+.66*abs(S(j*13))),2.831+.603*C(j*11),.845-.148*S(j*5)],.031+.066*abs(S(j*7)),l)});
oval(ink,[0,3.078,.681],[.644,.628,.435],[],1,23);
halo([0,3.074,.963],.576,m,7);halo([0,3.074,1],.49,l,4);
ring(a,[0,3.093,1.098],.847,.406,.055,[.357,0,.408],40)
}
}
function baseParts(s){
if(cosmic){
bone('tail'+s,()=>{
for(let j=0;j<3;j++)curve(j%2?m:a,series(18,t=>[s*(.836-.548*t)*C(t*3.8+j*.22),2.087-1.69*t+.094*j,s*(.728-.547*t)*S(t*3.8+j*.22)]),series(18,t=>.127*(1-t)+.011));
for(let j=0;j<6;j++)gem(j%2?l:a,[s*(.302+.437*abs(S(j*7))),.49+j*.232,.49*C(j*8)],.121)});
return}
place([s*.69,0,s*.115],[0,.23*s],()=>{
group='thigh'+s;
oval(hot?lava:war?b:c,[-.147*s,1.425,0],[.461,.648,.472],[0,0,-s*.21],war?.715:.889);
if(hot)facet(coal,[-.147*s,1.506,0],[.538,.537,.522],[],7);
if(war)for(let j=0;j<3;j++){block(j%2?ink:b,[.293*s,1.321+.209*j,.21],.626,.262,.66,[0,0,-s*.314]);block(m,[.293*s,1.268+.209*j,.555],.615,.037,.046)}
group='shin'+s;oval(hot?a:war?c:hero?b:alloy,[0,.921,.028],[.369,.496,.431],[],.742);
if(hot)facet(coal,[0,1.082,.098],[.472,.334,.536],[],6);
if(cyber){block(c,[0,.973,.384],.624,.773,.445,[.096,0,.17*s],.354);block(l,[0,1.048,.631],.329,.136,.065)}
group='foot'+s;
let sole=hot?onyx:war?ink:hero?b:alloy;
drum(sole,[0,.139,.188],.449,.235,.476,1.509,19,.602);
oval(hero?a:war?ink:c,[0,.364,.219],[.464,.277,.652],[],.626);
if(hero){drum(a,[0,.734,.045],.427,.691,.386,1.083,22);ring(m,[0,1.041,.042],.426,.477,.048);gem(m,[0,.911,.51],.194)}
if(war){for(let j=0;j<4;j++)drum(j%2?a:bronze,[0,.482+j*.121,.018],.409,.076,.399,1.133,16);block(bronze,[0,.214,.778],.569,.137,.164)}
if(hot)for(let j=-1;j<=1;j++){facet(coal,[.298*j,.358,.467],[.234,.299,.421],[],5);frost([.285*j,.283,.825],.191,.097,l)}
if(cyber){block(a,[0,.326,.536],.867,.34,.633,[],.323);block(l,[0,.333,.843],.66,.075,.077)}
})}
function arms(s){
let sh=[1.42*s,3.29,-.008],el=[1.95*s,2.59,.006],wr=s<0?[-1.94,2.07,.78]:[1.99,2.18,.79];
group='arm'+s;
if(!cosmic){oval(hot?a:c,lerp(sh,el,.58),[.506,.691,.514],[0,0,.54*s],.884);
oval(hot?lava:c,sh,[.63,.565,.603],[0,0,-.25*s],.908);
oval(hot?a:ink,el,[.395,.389,.406])}
if(war)for(let j=0;j<4;j++)place([s*(1.51+.112*j),3.718-.183*j,0],[0,0,-s*.319],()=>{
block(j%2?ink:b,O,.927,.243,1.204,[],.282);block(a,[0,-.084,.589],.958,.05,.051);
for(let n=-1;n<2;n++)oval(m,[.245*n,.03,.601],[.038,.046,.026],[],1,8)});
if(cyber){place([s*1.624,3.466,0],[0,0,-s*.32],()=>{block(c,O,1.207,.822,1.306,[],.29);block(a,[s*.13,.06,.629],.659,.433,.151);for(let p=-1;p<2;p++)block(l,[p*.169,.051,.716],.083,.24,.046,[0,0,-.246])})}
if(hot){
facet(coal,[1.696*s,3.361,0],[.788,.687,.792],[0,0,-.38*s],8);
place([s*1.797,3.658,0],[0,0,-s*.491],()=>{
drum(coal,O,.443,.681,.752,1,8);drum(lava,[0,.337,0],.397,.062,.452,1,9);
for(let j=-1;j<=1;j++){facet(l,[.205*j,.562,.026],[.099,.28-.12*abs(j),.107],[],5);gem(a,[.223*j,.994-.179*abs(j),.057],.081)}
curve(lava,[[-.397,.334,.229],[-.393,.148,.43],[-.13,-.005,.594],[-.217,-.275,.653]],.049)})
}
if(cosmic){
gem(a,[s*1.586,3.244,0],.583);ring(l,[s*1.586,3.247,0],.614,.594,.034,[0,0,-s*.647]);
for(let j=0;j<4;j++)gem(j%2?l:m,[s*(1.782+j*.064),3.017-.163*j,.011],.115)}
group='sleeve'+s;
if(!cosmic)beam(hot?lava:war?c:hero?a:alloy,el,wr,.413,cyber?.571:.462,18);
if(hot)facet(coal,lerp(el,wr,.491),[.551,.611,.679],[.297,0,.113*s],7);
for(let j=0;j<3;j++){let t=.375+j*.224,r=cosmic?.295+j*.058:cyber?.588:.465;
beam(cosmic?(j===0?l:a):hero?(j===0?m:a):war?(j%2?a:m):cyber?(j%2?l:c):coal,lerp(el,wr,t),lerp(el,wr,t+(cyber?.148:.081)),r,r+.016,16)}
group='hand'+s;
let f=s<0?[-1.84,1.89,1.052]:[1.96,2.225,1.03];
if(cyber&&s===1){
place(f,[-.096,.052,0],()=>{
for(let [r,z,h,col] of [[.601,.151,.638,c],[.641,.426,.19,a],[.554,.735,.53,ink],[.428,1.009,.04,l],[.306,1.029,.044,'f1fff9']])drum(col,[0,0,z],r,h,r,1,legacy?10:42,1,[PI/2]);
for(let j=0;j<6;j++)place(O,[0,0,T*j/6],()=>{block(c,[0,.544,.655],.261,.123,.59);block(l,[0,.613,.693],.091,.018,.394)})});return}
place(f,[-.089,-.124*s,-.11*s],()=>{
if(s<0&&!hot){glove();return}
if(hot){facet(coal,O,[.631,.545,.592],[],8);for(let j=-1;j<3;j++){let x=(j-.5)*.307;facet(j%2?onyx:coal,[x,-.02,.425],[.155,.33,.25],[],6);curve(l,[[x,.223,.633],[x-.02,.023,.702],[x+.071,-.09,.676]],[.008,.034,.003])}return}
let u=hero?a:war?c:purple;
oval(u,O,[.464,.452,.421],[],.693);
for(let j=0;j<4;j++)oval(hero?a:ink,[(j-1.5)*.217,.079,.277],[.131,.267,.216],[],.591,12);
oval(u,[-.356,.077,.238],[.223,.217,.22]);gem(m,[0,.082,.517],.097)
})}
function energy(){
group='power';
if(hero)comet(O,.681);
if(war){ring(m,O,.455,.451,.022,[PI/2]);tube('fff1b1',series(20,t=>[-.09-.269*C(t*4.881-2.441),.421*S(t*4.881-2.441),0]),series(20,t=>.125*S(PI*t)+.003));star([.186,.045,0],.164,a)}
if(cyber){oval(l,O,[.309,.317,.318],[],1,19);ring(a,O,.459,.459,.041,[PI/2],6);ring(l,O,.591,.59,.023,[PI/2],6)}
if(hot){facet(lava,O,[.413,.413,.442],[],7);for(let j=0;j<5;j++)facet(coal,[.274*C(j*1.257),.27*S(j*1.257),.252],[.149,.149,.107],[],6)}
if(cosmic){oval(black,O,[.394,.405,.401],[],1,22);halo([0,0,.014],.418,l,5);ring(m,O,.723,.67,.034,[.239,0,.439])}
for(let j=0;j<8;j++){group='spark'+j;if(hot||cyber)gem(j%2?l:a,O,.081);else star(O,.091,j%2?m:l)}
for(let j=0;j<3;j++){group='mist'+j;curve(j===0?l:a,series(14,t=>[.168*C(j*2.09+3.3*t),.806*t,.164*S(j*2.09+3.3*t)]),series(14,t=>.039*S(t*PI)+.005))}
}
robe();for(let s of [-1,1]){baseParts(s);arms(s)}
if(!cosmic){group='hips';drum(hot?coal:war?b:hero?m:ink,[0,2.018,0],.894,.204,.909,.791,23);
if(hot)gem(lava,[0,2,.787],.191);else{block(war?a:hero?b:alloy,[0,2.024,.757],.573,.286,.163);gem(l,[0,2.018,.867],.149)}}
else{
group='chain';lat(c,[[.544,.042],[1.166,.404],[1.764,.711],[2.167,.881]],21);
for(let n=0;n<8;n++){group='ember'+n;star(O,.096,n%2?m:l)}
for(let j=0;j<4;j++){group='plume'+j;ring(j%2?a:l,[0,1.487-.244*j,0],.851-.127*j,.806-.126*j,.036,[.057*j,0,.287*(-1)**j])}
}
if(war){group='cane';place([1.98,2.225,1.11],[.153,.081,-.562],()=>{
beam(b,[0,-.696,0],[0,.539,0],.079);for(let y=-.66;y<.53;y+=.174)drum(m,[0,y,0],.087,.041);drum(m,[0,.553,0],.231,.116,.254,.742,10);
let blade=(u,t)=>[.183*t*t+.094*(1-t*t)*u,.609+2.016*t+.136*t*u,.072*u];
grid(flake,3,15,blade,false);curve(m,series(16,t=>blade(0,t)),.031);curve('ff6742',series(16,t=>blade(1,t)),.026)})}
group='head';place([0,4.434,.233],[g?-.106:-.054,-.067,-.057],()=>{
headgear();group='head';applySmile(k) });
energy();return puppetPack(k,g)
}

function applySmile(k){if(!legacy)return faceArt(k);const visor=(u,v,d=.008)=>{let a=1.31*u,b=v*(.95-.29*Math.pow(abs(u),2));return [(1.106+d)*S(a)*C(.72*b),.818*b-.039,(1.056+d)*C(a)*C(.93*b)+.023]};
grid('09091a',40,16,(u,t)=>visor(2*u-1,1.54*t-.82),false);
for(let v of [-.82,.72])tube(gold,series(40,t=>visor(t*2-1,v,.025)),.026); visorTrim(visor,k);
for(let s of [-1,1]){
group='eye'+s;let eye=(u,t,d)=>{let h=Math.pow(Math.max(0,S(PI*u)),.82),v=-.015+.405*Math.pow(u,1.45);return visor(s*(.105+u*.527),v-(1-t)*.238*h+d*.1,.047+d*.21)};
grid(fire,18,5,(u,t)=>eye(u,t,0),false,s<0);
grid('fff6c9',18,5,(u,t)=>eye(.053+.872*u,.16+.741*t,.047),false,s<0);
group='brow'+s;tube(black,series(14,t=>visor(s*(.045+.745*t),.039+.436*t**1.37,.046)),[.02,.04,.061,.076,.084,.09,.09,.09,.086,.078,.066,.055,.04,.024,.004]);
}
group='mouth';let grin=(u,t,d)=>visor(.667*u,-.672+.57*u*u+t*.32*(1-u*u),d+.019);
grid(fire,36,6,(u,t)=>grin(u*2-1,t,.026),false);
for(let i=0;i<13;i++){let x=-1+2*i/13,w=2/13;
grid('fff6c9',4,3,(u,t)=>grin(x+w*(.5+(u-.5)*(.03+.925*t)),.089+.849*t,.04),false);
grid(sun,4,3,(u,t)=>grin(x+w*(.07+(u-.5)*.865*(1-t)),.021+t*.542,.039),false)}
}
const glyphs={
P:[[[0,10],[0,0],[5,0],[6,1],[6,4],[5,5],[0,5]]],
O:[[[0,1],[1,0],[5,0],[6,1],[6,9],[5,10],[1,10],[0,9],[0,1]]],
W:[[[0,0],[.7,10],[3,5.5],[5.3,10],[6,0]]],
T:[[[0,0],[6,0]],[[3,0],[3,10]]],
A:[[[0,10],[2,0],[4,0],[6,10]],[[1,6.7],[5,6.7]]],
C:[[[6,1.6],[5,0],[1,0],[0,1],[0,9],[1,10],[5,10],[6,8.4]]],
Z:[[[0,0],[6,0],[0,10],[6,10]]],
B:[[[0,10],[0,0],[5,0],[6,1],[6,4],[5,5],[0,5],[5,5],[6,6],[6,9],[5,10],[0,10]]],
U:[[[0,0],[0,9],[1,10],[5,10],[6,9],[6,0]]],
M:[[[0,10],[0,0],[3,5],[6,0],[6,10]]],
V:[[[0,0],[3,10],[6,0]]],
I:[[[3,0],[3,10]]],
F:[[[0,10],[0,0],[6,0]],[[0,5],[5,5]]],
'!':[[[1,0],[1,6]],[[1,9.7],[1,10]]]};
function comic(buffer,w,h,skin,age,pos,magic=false,show=false){
if(!(age>=0&&age<.518))return;
let k=Math.min(w/9.72,h/8.64),i=picks.indexOf(skin),word=(magic?'PUF':i<0?'TUM':editions[i][3])+'!',out=rise(age,.329,.517),e=rise(age,0,.047),b=bump(age,.007,.073,.164);
let x=w*.5+k*(pos[0]*C(.457)-pos[2]*S(.457)),y=h*.5+k*(.38*C(.85)+(pos[0]*S(.457)+pos[2]*C(.457))*S(.85));
let sc=Math.min(w/142,h/151),size=sc*(.54+.46*e+.23*b-.846*out);
if(show){x=w*.794;y=h*.195;sc*=.734;size*=.734}
else{y-=sc*29.5;x+=sc*5;sc*=.552;size*=.552}
x=Math.max(sc*26,Math.min(w-sc*26,x));y=Math.max(sc*17,Math.min(h-sc*16,y-sc*(age*11+out*4)));
let tilt=-.163-.083*b+.069*out,cs=C(tilt)*size,sn=S(tilt)*size,ink=0xff190f19,white=0xffeeffff,hot=magic?0xffa9ff59:[0xff4344ff,0xff2623f7,0xff43ff98,0xff1776ff,0xffff73cb][i]||0xff4586ff,gold=magic?0xfffbffcd:0xff4be5ff;
let pixels=new Uint32Array(buffer.buffer,buffer.byteOffset,w*h);
function polygon(points,col){
let v=points.map(([a,b])=>[x+a*cs-b*sn,y+a*sn+b*cs]),ys=v.map(p=>p[1]),lo=Math.max(0,Math.ceil(Math.min(...ys))),hi=Math.min(h,Math.ceil(Math.max(...ys)));
for(let r=lo;r<hi;r++){
let cuts=[];for(let j=0;j<v.length;j++){let [a,b]=v[j],[c,d]=v[(j+1)%v.length];if((b>r)!=(d>r))cuts.push(a+(c-a)*(r-b)/(d-b))}
cuts.sort((a,b)=>a-b);for(let j=0;j<cuts.length;j+=2){let l=Math.max(0,Math.ceil(cuts[j])),u=Math.min(w,Math.ceil(cuts[j+1]));if(u>l)pixels.fill(col,r*w+l,r*w+u)}}}
let burst=Array.from({length:30},(_,j)=>{let a=j*T/30,d=j%2?.617:1+.209*S(22*j);return [d*25*C(a),d*15.7*S(a)]});
for(let [r,off,col] of [[1.126,.75,ink],[1.067,0,white],[1,0,hot],[.81,0,gold]])polygon(burst.map(([a,b])=>[r*a,r*b+off]),col);
for(let j=0;j<7;j++){let z=T*j/7+.177,r=1+.27*age;let a=26*r*C(z),b=17*r*S(z);polygon([[a,b],[a*1.17+S(z),b*1.17-C(z)],[a*1.39,b*1.39],[a*1.17-S(z),b*1.17+C(z)]],j%2?gold:white)}
for(let [r,off,col] of [[2.37,.91,ink],[2.13,0,ink],[1.117,0,white]]){
for(let j=0;j<word.length;j++)for(let stroke of glyphs[word[j]]){
let path=stroke.map(([a,b])=>[a-15.65+j*9.153-.179*(b-5),b-5+off+.319*S(4*j)]);
for(let h=0;h<path.length;h++){
let [a,b]=path[h];polygon([[a-r,b-r],[a+r,b-r],[a+r,b+r],[a-r,b+r]],col);
if(h){let [c,d]=path[h-1],z=Math.atan2(d-b,c-a),e=r*S(z),f=-r*C(z);polygon([[a+e,b+f],[c+e,d+f],[c-e,d-f],[a-e,b-f]],col)}
}}}
}

const transformations=[
['Barbatana','Tubarão de convés','Mordida da maré','216d9f 142442 49efff ffb641 16abfa fff19d 295091 9eddea','Um tubarão de casaco naval. A âncora puxa a sombra para o redemoinho.'],
['Glacê','Rei da confeitaria','Chuva de confeitos','ff4f9d ae2e73 fff995 ffd044 fd6264 ffd1fb ff9dc7 56f6cd','Coroa de biscoito e um pirulito gigante. A sombra quica e estoura em confeitos.'],
['Ferrão','Escorpião do deserto','Picada real','edac24 74421f 91ff4c ffd54b 97ef12 eaffaa 42304d 141a32','Pinças de ouro e uma cauda articulada. O veneno faz a sombra tremer e encolher.'],
['Vitral','Serafim de cristal','Prisma celeste','2ccddd 233488 ffffff ffd282 665bff dffffe f2edff d146bb','Seis asas de vidro colorido projetam um prisma que levanta a sombra.'],
['Demolidor','Máquina de obras','Prensa hidráulica','ffa013 924117 ffff6d ffd14b f57822 fff3ab 455069 212636','Esteiras, pistões e uma garra de escavadeira. A prensa achata a sombra como uma sanfona.'],
['Abóbora','Espantalho da meia-noite','Ceifa da colheita','f67717 96341e d9ff59 ffb542 ffb519 fff691 49305e 739323','Chapéu torto, palha e foice. Uma lua cortante leva a sombra num rodopio.'],
['Reverb','Guitarrista punk','Solo supersônico','e32b89 441446 53fcfc ffcc30 20ebff eaffff 24202f 8c36e5','Crista neon e caixas de som nos ombros. O acorde final arremessa a sombra.'],
['Florada','Guardião da cerejeira','Vendaval de pétalas','ef6198 48302e fff6da ffa880 ec518a fff6bf 874336 6ea04d','Ramos floridos, patas de raiz e brotos nas mãos. A sombra se desfaz em pétalas.'],
['Marfim','Mamute das geleiras','Avalanche','51bcef 234079 c9ffff fff0ca 46cafe ffffff 724844 9edaff','Presas de marfim e armadura de gelo. A sombra congela antes de se partir em cristais.'],
['Miragem','Gênio da lâmpada','Selo dos desejos','10cdc7 342279 ffdd67 ffad35 b331fc fffcb9 6732ca 197fca','Um gênio com turbante que sai de uma lâmpada. A sombra entra em espiral e é sugada para o selo.']
];
houses.push('Metamorfoses I','Metamorfoses II');
transformations.forEach(([name,type,power,pal,detail],i)=>{
let k=76+i;palettes[k]=pal.split(' ');book.push({name,type,power,detail,set:16+(i>=5?1:0),key:k,move:[4,8,1,14,7,6,3,12,10,2][i],prop:i,rarity:[2,1,3,3,2,2,2,3,2,3][i]})});
const extra=k=>k>=76,ten=transformations.map((_,i)=>76+i);
function morph(k,g){
palette(k);pieces=[];let i=k-76,a=aqua,b=deep,l=light,m=gold,c=coat,d=liner,w='fff5da',ink='141328',f='f7494b';
const ball=(col,p,x,y=x,z=x,r=[])=>oval(col,p,[x,y,z],r,.93,15),
spike=(col,p,q,r=.18)=>beam(col,p,q,r,.008,9),
pl=(col,pts,edge=m,size=.022)=>trim(col,pts,edge,size,.062),
bud=(p,size)=>place(p,[],()=>{for(let j=0;j<5;j++){let v=T*j/5;ball(j%2?a:'ffacc4',[size*.64*S(v),size*.64*C(v),0],size*.5,size*.51,size*.38)}ball(m,[0,0,size*.21],size*.36)}),
stripe=(p,rad,h,col)=>drum(col,p,rad,h,rad,.82,18),
husk=(s,pts)=>pts.map(([x,y,z])=>[s*x,y,z]),
leaf=(p,r,t,col)=>place(p,[0,0,t],()=>pl(col,[[0,0,0],[-r*.27,r*.54,0],[0,r,.08],[r*.27,r*.54,0]],null));
group='head';place([0,4.434,.233],[g?-.106:-.054,-.067,-.057],()=>{
ball(ink,[0,0,-.02],1.07,.94,.94);ball(i===5||i===0?a:c,[0,.01,-.16],1.14,1.01,.99);
switch(i){
case 0:
ball(a,[0,.37,.046],1.247,.686,1.012);ball(d,[0,-.621,.026],1.099,.39,.933);
curve(a,[[0,.74,.09],[0,1.34,-.28],[0,1.735,-.91]],[.39,.238,.002],8);
duo(s=>{pl(a,husk(s,[[.77,.264,-.37],[1.89,.52,-.728],[1.19,-.283,.31]]),null);for(let j=0;j<3;j++)curve(b,[[s*1.147,.34,.35-j*.185],[s*1.14,.05,.24-j*.185]],.039);for(let j=0;j<3;j++)spike(w,[s*(.76+j*.126),-.673+j*.112,.764-j*.084],[s*(.752+j*.111),-.39+j*.131,.86-j*.086],.115)});break;
case 1:
duo(s=>{drum(w,[s*1.089,.016,.05],.508,.32,.508,1,20,1,[0,0,PI/2]);curve(a,series(43,t=>[s*1.262,.42*t*S(15*t),.42*t*C(15*t)]),.053)});
for(let j=0;j<11;j++)ball(j%2?'fff6d8':'ffedf5',[.867*S(j*T/11),.692+.082*S(j*2.5),.733*C(j*T/11)],.331,.299,.304);
bone('hat',()=>place([0,.836,0],[0,0,-.127],()=>{drum(m,O,.667,.334,.54);for(let j=0;j<7;j++){let r=j*T/7;spike(m,[.47*S(r),.037,.47*C(r)],[.75*S(r),.63,.75*C(r)],.241);ball(j%2?d:f,[.75*S(r),.63,.75*C(r)],.087)}ball(f,[0,.583,0],.33);curve('743324',[[0,.82,0],[.16,1.095,-.133],[.322,1.137,-.16]],.04)}));break;
case 2:
duo(s=>{for(let j=0;j<4;j++)facet(j%2?a:m,[s*(.42+j*.213),.723-j*.218,.193],[.398,.36,.58],[0,0,s*.54],6);
curve(m,husk(s,[[.75,.62,.12],[1.176,.988,-.092],[1.25,1.345,-.437],[1.039,1.54,-.667]]),[.26,.162,.085,.006]);
curve(a,husk(s,[[.966,-.21,.367],[1.051,-.555,.827],[.698,-.977,1.013],[.537,-.816,1.121]]),[.194,.136,.068,.004])});gem(l,[0,.72,.821],.276);break;
case 3:
halo([0,.11,-.464],1.403,m,12);ring(l,[0,1.271,0],1.111,1.102,.079,[0,0,-.17]);ring(m,[0,1.319,0],1.288,1.267,.024,[0,0,-.17]);
duo(s=>{for(let j=0;j<3;j++)pl([d,w,a][j],husk(s,[[.747,.478-j*.241,.49],[1.744-j*.108,1.137-j*.539,-.29],[1.014,.065-j*.261,.262]]))});gem(m,[0,.693,.853],.296);gem(a,[0,.706,.983],.175);break;
case 4:
block(c,[0,.051,-.224],2.28,1.93,1.74,[],.41);ball(a,[0,.596,-.16],1.284,.588,1.177);block(a,[0,.579,.412],2.636,.168,1.821);block(m,[0,1.091,-.161],.394,.254,1.526);block(b,[0,.872,.934],.597,.418,.153);block(l,[0,.883,1.033],.388,.217,.12);
duo(s=>{block(d,[s*1.17,-.085,-.11],.41,.91,.99);for(let j=0;j<3;j++)block(a,[s*1.164,.177-.208*j,.416],.233,.084,.06,[0,0,.27])});break;
case 5:
for(let j=0;j<10;j++){let v=j*T/10;ball(j%2?a:'f05011',[.77*S(v),.019,.724*C(v)-.131],.463,.94,.413)}
bone('hat',()=>place([0,.759,0],[.058,.2,-.127],()=>{drum(c,O,1.599,.117,1.769,.89);curve(c,[[0,0,0],[.02,.448,0],[.285,.975,0],[.815,1.167,-.053],[1.314,.953,.003]],[.917,.654,.36,.162,.007],16);stripe([0,.276,.022],.796,.236,b);block(m,[0,.263,.702],.383,.298,.134);block(ink,[0,.269,.777],.238,.178,.036);leaf([-.882,.143,.155],.867,1.05,d)}));break;
case 6:
for(let j=0;j<8;j++)spike(j%2?a:d,[0,.77-j*.049,.595-j*.219],[.17*S(j*2),1.81-.092*j,.618-j*.36],.269);
duo(s=>{beam(ink,[s*.99,0,0],[s*1.408,0,0],.569,.554);ring(l,[s*1.33,0,0],.526,.526,.063,[0,0,PI/2]);block(a,[s*1.228,.025,.485],.431,.55,.157);for(let j=0;j<3;j++)block(w,[s*1.218,.164-j*.146,.592],.247,.044,.051)});break;
case 7:
duo(s=>{curve(c,husk(s,[[.731,.21,0],[1.137,.946,-.108],[1.712,1.24,-.247],[1.986,1.691,-.45]]),[.263,.169,.107,.026]);curve(b,husk(s,[[1.206,.916,-.16],[1.159,1.514,-.214],[.887,1.809,-.25]]),[.112,.078,.02]);
for(let j=0;j<7;j++)leaf([s*(.511+.221*j),.86+.086*j,0],.522,s*(-1.154+.328*S(j)),d);
for(let [x,y,r] of [[1.844,1.501,.275],[1.422,1.231,.363],[1.177,1.745,.226],[.744,.912,.284],[1.157,.733,.25]])bud([x*s,y,.132],r)});
leaf([0,.763,.558],.966,-.326,d);bud([-.071,.954,.564],.252);break;
case 8:
duo(s=>{ball(c,[s*1.125,.06,-.209],.677,.777,.342);ball('b86c69',[s*1.239,.019,.014],.411,.473,.162);curve(w,husk(s,[[.779,-.524,.52],[1.092,-.723,1.035],[1.508,-.359,1.372],[1.588,.321,1.537],[1.481,.679,1.572]]),[.254,.222,.157,.091,.002],11);for(let j=0;j<4;j++)spike(j%2?a:d,[s*(.161+.261*j),.655,.195],[s*(.267+.364*j),1.635-.17*j,-.317],.253)});
for(let j=-2;j<=2;j++)facet(c,[j*.286,.776,.547],[.26,.216,.254],[],7);gem(l,[0,.817,.827],.266);break;
case 9:
duo(s=>{ball(a,[s*.304,.784,-.04],.951,.453,1.11,[0,0,.286*s]);curve(m,husk(s,[[.042,.673,1.035],[.645,.964,.813],[1.122,1.057,.147],[1.121,1.015,-.638]]),.055);ring(m,[s*1.229,-.442,.007],.271,.32,.061,[PI/2])});
ball(c,[0,1.064,-.241],1.052,.432,.92);gem(m,[0,.831,1.013],.357);gem('ff49a6',[0,.825,1.169],.263);
bone('hat',()=>{leaf([0,1.071,.634],1.089,-.553,a);leaf([0,1,.585],.945,.072,d)});break;
}
group='head';applySmile(k)});
group='chest';
if(i===4){
block(a,[0,2.904,0],2.658,1.658,1.438,[],.24);block(d,[0,3.113,.757],1.712,.712,.147);
for(let j=-3;j<=3;j++)block(j%2?m:c,[j*.208,3.118,.84],.137,.525,.109,[0,0,-.236]);
duo(s=>{beam(d,[s*1.091,3.454,-.512],[s*1.166,4.423,-.569],.144);stripe([s*1.157,4.337,-.569],.187,.126,c);ball(l,[s*1.094,3.364,.717],.144)})}
else if(i===1){ball(c,[0,2.765,0],1.34,1.111,1.067);stripe([0,2.207,0],1.252,.397,b);for(let j=0;j<17;j++){let t=T*j/17;ball(j%2?w:'fff4f5',[1.096*S(t),3.264,.808*C(t)],.267,.221+.168*S(j*7)**2,.266);block(j%3?d:a,[1.31*S(t),2.813+.167*S(j*8),1.068*C(t)],.076,.212,.093,[.15,t,.65*S(j*5)])}star([0,2.265,1.057],.286,m)}
else if(i===7){lat(c,[[1.72,.721],[2.228,.675],[3.255,1.16,.618],[3.589,.68],[3.698,.1]],11);
for(let j=0;j<9;j++)curve(b,series(10,t=>[(.694+.348*t)*S(T*j/9+.248*S(t*4)),1.792+1.53*t,.658*C(T*j/9+.248*S(t*4))]),.065);bud([0,2.875,.747],.452)}
else{
lat(c,[[1.74,.44],[1.993,.962,.626],[2.349,.819,.559],[3.29,1.421,.737],[3.595,1.114,.591],[3.71,.319]],22,.85);
duo(s=>{
if(i===0||i===6){pl(i===0?b:ink,husk(s,[[1.173,3.629,.489],[.353,3.611,.693],[.109,2.229,.56],[.967,2.49,.441],[1.369,3.169,.301]]),i===6?a:m);for(let j=0;j<3;j++)ball(m,[s*.446,3.223-.244*j,.698-.041*j],.074)}
if(i===2)for(let j=0;j<3;j++)pl(j%2?m:a,husk(s,[[.059,3.44-.33*j,.78],[1.486-.177*j,3.774-.393*j,.28],[1.121-.151*j,3.351-.39*j,.49],[.054,3.024-.306*j,.826]]),b);
if(i===3||i===9){pl(i===3?d:a,husk(s,[[0,2.327,.739],[1.376,3.577,.497],[.671,3.677,.667],[0,3.024,.847]]));for(let j=0;j<5;j++)ball(m,[s*(.16+.199*j),2.87+j*.116,.83-j*.025],.077)}
if(i===5)for(let j=0;j<4;j++)spike(m,[.128*s,3.55,.369],[s*(.369+.328*j),2.978+.167*j,.89],.131);
if(i===8)for(let j=0;j<5;j++)facet(j%2?w:'d8dde8',[s*(.109+.261*j),3.173+.078*j,.621-.041*j],[.217,.393,.27],[0,0,-.367*s],6)
});stripe([0,2.136,0],.973,.231,i===5?a:b);gem(m,[0,2.139,.804],.257);gem(l,[0,2.131,.955],.112);
if(i===3||i===2||i===9)gem(i===3?a:l,[0,3.037,.883],.386);
if(i===5){block(a,[0,2.715,.693],.668,.571,.116,[0,0,.176]);for(let j=0;j<4;j++)block(w,[-.226+j*.151,2.896,.765],.034,.153,.042,[0,0,.41])}
if(i===6)star([0,3.106,.792],.308,l,[],5)
}
if(i===0)bone('cape',()=>{curve(a,[[0,2.93,-.6],[-.245,1.799,-1.07],[-1.093,1.018,-1.273],[-2.24,1.123,-1.416]],[.574,.396,.334,.128]);duo(s=>pl(a,[[-1.698,1.007,-1.466],[-2.857,1.19+s*.977,-1.47],[-2.269,1.182,-1.468]],null))});
if(i===2)bone('stinger',()=>{let sp=series(13,t=>[2.798*S(t*2.485),2.446+4.215*t,-1.067-.587*S(PI*t)]);curve(ink,sp,.176);
sp.forEach((p,j)=>{if(j%2===0)facet(j%4?a:m,p,[.359,.421,.39],[0,0,-.518*C(j*.21)],7)});curve(l,[sp[12],[1.432,6.879,-.694],[1.367,6.516,-.257],[1.539,6.203,.014]],[.211,.162,.102,.003])});
if(i===9){bone('hips',()=>{curve(c,[[0,1.99,0],[-.33,1.553,0],[-.676,1.408,0],[-.922,1.048,0],[-.854,.811,0]],[.733,.436,.257,.144,.04],15);for(let j=0;j<4;j++)ball(j%2?a:d,[-.223*j,1.831-.281*j,.144],.376-.064*j)});
bone('foot1',()=>{ball(m,[0,.487,0],.661,.341,.469);stripe([0,.213,0],.414,.092,b);stripe([0,.746,0],.482,.107,m);gem(a,[0,.876,0],.153);curve(m,[[-.394,.479,0],[-.881,.461,0],[-1.128,.728,0],[-1.13,.866,0]],[.244,.179,.069,.115]);ring(m,[.643,.597,.031],.32,.292,.066,[PI/2])})}
duo(s=>{
if(i===3)bone('wings'+s,()=>{for(let j=0;j<3;j++)place([s*.996,3.148,-.56],[0,-s*.16,s*(.871-j*.683)],()=>{
let h=2.92-.34*j;pl(j===1?a:d,husk(s,[[0,0,0],[.808,.36,.051],[h,.406,.093],[h*.626,-.245,.095],[.671,-.357,0]]));
pl(w,husk(s,[[.771,.029,.134],[h*.61,.336,.142],[h-.132,.381,.139],[h*.612,-.072,.141]]));gem(l,[s*.65,.007,.146],.119)})});
if(i!==9){
group='thigh'+s;ball(i===1?d:i===4?ink:b,[s*.558,1.58,.084*s],.436,.661,.461,[0,0,s*.26]);
group='shin'+s;
if(i===4){block(d,[s*.684,.877,.07],.802,1.187,.824);block(a,[s*.684,.988,.513],.742,.659,.386)}
else{ball(i===8?c:a,[s*.68,.906,.091*s],.419,.541,.441);stripe([s*.68,1.106,.091*s],.491,.155,i===5?d:m);gem(i===7?d:l,[s*.68,1.137,.456+s*.091],.152)}
group='foot'+s;
if(i===4){block(ink,[s*.741,.382,.139],1.125,.684,1.842,[],.34);for(let j=-3;j<=3;j++)block(c,[s*.746,.272,.173+j*.272],1.173,.472,.178);block(m,[s*.746,.411,1.033],.99,.191,.109)}
else{ball(i===1?w:i===3?m:i===7?c:b,[s*.711,.381,.271+.097*s],.523,.371,.723);
if([2,7,8,0].includes(i))for(let j=-1;j<=1;j++)spike(i===7?c:w,[s*.71+j*.234,.363,.659+.097*s],[s*.73+j*.346,.156,1.126+.097*s],.183);
if(i===5)curve(b,[[s*.79,.382,.65],[s*.769,.441,1.127],[s*.79,.657,1.297]],[.317,.16,.015])}}
let sh=[1.42*s,3.29,-.008],el=[s*1.95,2.59,.006],wr=s<0?[-1.84,1.89,1.052]:[1.96,2.225,1.03];
group='arm'+s;if(unpolished){beam(i===4?ink:c,sh,el,.476,.339);ball(b,el,.388)}
place(sh,[0,0,-.316*s],()=>{
if(i===6||i===4){block(i===4?a:ink,O,1.239,1.186,1.257);if(i===6){ring(a,[0,0,.661],.461,.461,.074,[PI/2]);ball(d,[0,0,.669],.312,.312,.184);ball(l,[0,0,.866],.159);for(let j=-1;j<=1;j++)spike(w,[j*.311,.51,0],[j*.439,1.012,0])}else for(let j=-1;j<=1;j++)block(ink,[.312*j,0,.681],.146,.777,.104,[0,0,-.43])}
else if(i===8||i===2){facet(i===8?d:m,O,[.716,.566,.613],[],9);for(let j=-1;j<=1;j++)spike(i===8?l:b,[.341*j,.318,.027],[j*.667,1.027-.234*abs(j),0],.245)}
else if(i===7){ball(d,O,.694,.544,.592);bud([s*.101,.181,.579],.439);for(let j=0;j<3;j++)leaf([s*.396,.14,.1],.884,-s*(.677+j*.389),d)}
else if(i===5){ball(b,O,.544);for(let j=-2;j<=2;j++)spike(m,[s*.183,.126,.05],[s*(.902-.071*j),.322*j,.246],.107)}
else{ball(i===3||i===0?m:a,O,.651,.513,.654);stripe([0,-.129,0],.688,.149,i===1?d:b);if(i===1)ball(w,[0,.224,0],.548,.419,.529);if(i===0)for(let j=-2;j<=2;j++)beam(m,[j*.183,-.127,.476],[j*.183,-.516,.551],.051);if(i===9)gem(m,[0,0,.638],.209)}});
group='sleeve'+s;beam(i===1?w:i===5?m:c,el,wr,.315,.412);for(let j=1;j<=2;j++)beam(j===1?b:m,lerp(el,wr,.57+.133*j),lerp(el,wr,.691+.13*j),.46,.467);
group='hand'+s;place(wr,[],()=>{
if(i===2){facet(a,O,[.569,.518,.493],[],7);duo(r=>curve(m,[[r*.29,.13,.194],[r*.458,.458,.397],[r*.377,.89,.535],[r*.088,1.243,.534]],[.271,.238,.151,.005]));return}
if(i===4){block(a,O,1.036,.741,.861);for(let j=-1;j<=1;j++)curve(d,[[j*.322,.103,.157],[j*.322,.251,.566],[j*.322,-.208,.761],[j*.322,-.509,.66]],[.164,.147,.146,.057]);return}
if(s===-1){glove();return}
ball(i===1?d:i===7?c:b,O,.496,.479,.415);for(let j=-1;j<=1;j++)ball(i===8?w:i===7?d:a,[j*.256,.009,.309],.153,.263,.186);ball(c,[-.312,.151,.221],.208)
})});
if([0,1,5,6,8].includes(i))bone('cane',()=>place([1.98,2.225,1.11],[0,0,-.305],()=>{
beam(i===1?w:i===5?b:ink,[0,-1.168,0],[0,1.899,0],.092);
if(i===0){ring(m,[0,1.87,0],.295,.295,.091,[PI/2]);block(m,[0,.821,0],1.176,.169,.195);duo(s=>{curve('b2c7db',[[0,-1.153,0],[s*.482,-.98,0],[s*.894,-.456,0]],[.204,.122,.04]);pl('b2c7db',[[s*.515,-.61,.073],[s*.918,-.229,.075],[s*1.003,-.849,.071]],null)})}
if(i===1){ball(a,[0,1.733,0],.895,.895,.223);curve(w,series(60,t=>[.816*t*C(16*t),1.733+.816*t*S(16*t),.197-.107*t*t]),.089);ring(d,[0,1.734,0],.894,.891,.054,[PI/2])}
if(i===5){curve('d6dcf0',[[0,1.784,0],[.694,1.657,0],[1.106,1.211,0],[1.088,.615,0],[.648,.197,0]],[.227,.177,.141,.089,.003]);gem(l,[0,1.764,.091],.167)}
if(i===6){pl(a,[[0,.336,.12],[.833,.578,.106],[.428,-.418,.108],[.807,-1.295,.115],[0,-.793,.133],[-.631,-1.311,.096],[-.401,-.387,.11],[-.508,.249,.111]],l);block(ink,[0,.607,.184],.29,2.636,.136);for(let j=-1;j<=1;j++)beam(w,[.077*j,-.619,.278],[.077*j,1.872,.278],.012);block(a,[.062,1.976,.226],.496,.625,.154,[0,0,-.24])}
if(i===8){facet(a,[0,1.609,0],[.847,.529,.435],[],7);block(d,[0,1.586,.429],.892,.621,.155);gem(l,[0,1.661,.539],.263);duo(s=>spike(l,[s*.609,1.633,0],[s*1.203,1.687,0],.296))}
}));
group='power';
switch(i){
case 0: ball(a,O,.382);ring(l,O,.524,.426,.033,[.24,0,.084]);break;
case 1: ball(f,O,.383);leaf([0,.296,0],.459,-.936,d);break;
case 2:gem(l,O,.473);break;
case 3:halo(O,.497,m);gem(d,O,.321);break;
case 4:cog(O,.46,m);break;
case 5:ball(a,O,.43,.382,.396);spike(d,[0,.326,0],[.146,.631,0],.093);break;
case 6:beam(l,O,[0,.69,0],.057);ball(a,[-.128,.012,.01],.244,.161,.099);block(l,[.142,.632,.014],.362,.177,.114,[0,0,-.33]);break;
case 7:bud(O,.465);break;
case 8:gem(l,O,.586);break;
case 9:star(O,.419,m,[],5);ring(l,O,.525,.521,.029,[PI/2]);break}
for(let j=0;j<7;j++){group='spark'+j;star(O,.087,j%2?m:l)}
for(let j=0;j<3;j++){group='mist'+j;curve(j===0?l:a,series(12,t=>[.17*C(j*2.09+3.3*t),.804*t,.17*S(j*2.09+3.3*t)]),.018)}
return puppetPack(k,g)}

const finishNames=['Truque do ás','Mordida da maré','Chuva de confeitos','Picada real','Prisma celeste','Prensa hidráulica','Ceifa da colheita','Solo supersônico','Vendaval de pétalas','Avalanche','Selo dos desejos','Pulso solar','Lua de aço','Canhão de íons','Ruptura','Dobra espacial'];
const styleOf=k=>extra(k)?k-75:isFive(k)?11+picks.indexOf(k):!k?0:(k*11)%16;
function finishPose(k,t){
let i=styleOf(k),u=cl(t/2.8),wind=hold(u,.023,.226,.302,.392),jab=hold(u,.276,.418,.477,.622),bounce=bump(u,.442,.554,.673),settle=bump(u,.566,.708,.828),gloat=bump(u,.668,.824,1),sweep=hold(u,.239,.37,.499,.673),punch=hold(u,.349,.448,.46,.589);
let p={strike:jab,shift:-.131*wind+.183*jab,lean:-.155*wind+.249*jab-.141*bounce+.085*settle,roll:.12*wind-.104*jab,down:.331*wind+.18*punch+.103*settle,twist:.464*wind-.522*jab+.23*bounce,step:.428*jab,lash:.658*wind,brace:jab,head:-.144*wind+.257*bounce,chin:.153*wind-.117*jab+.111*settle,tilt:-.17*wind+.225*gloat,look:-.181*wind-.355*gloat,hat:.24*bounce,spread:.36*wind+.47*bounce,front:-.293*wind+.234*jab,flutter:1.07*jab,grin:jab+gloat,wink:bump(u,.747,.795,.856),blink:bump(u,.421,.448,.51),flash:punch,rod:.39*gloat};
switch(i){
case 0:p.snap=wind-.7*jab;p.brace=.86*jab;p.reach=.664*sweep;p.salute=.86*gloat;p.twirl=T*rise(u,.51,.885);break;
case 1:p.twirl=-1.36*wind+1.14*jab;p.rod=.756*wind;p.lean+=.29*jab;p.twist+=.59*wind-.18*jab;break;
case 2:p.jump=.61*bump(u,.168,.325,.456)+.3*bounce;p.twirl=-.77*wind+1.43*jab;p.rod=1.1*wind-.21*jab;p.down+=.2*punch;break;
case 3:p.strike=1.52*jab;p.down+=.25*jab;p.spread+=.65*sweep;p.lean+=.207*jab;break;
case 4:p.jump=.77*sweep;p.spread=.945*sweep;p.rod=1.18*jab;p.head=.39*sweep;p.tilt=.077*gloat;break;
case 5:p.jump=.69*bump(u,.14,.316,.465);p.down=.45*wind+.519*punch;p.rod=1.23*wind;p.elbow=.641*wind-.471*punch;p.lean+=.289*punch;break;
case 6:p.twist=.992*wind-1.034*jab;p.twirl=.86*wind-1.64*jab;p.step=.627*sweep;p.rod=.918*sweep;break;
case 7:p.rod=.431*wind+.367*jab;p.chin+=.308*S(42*u)*sweep;p.twirl=.712*sweep;p.head+=.22*S(38*u)*sweep;p.jump=.32*bounce;break;
case 8:p.spread=1.09*sweep;p.roll=.327*wind-.312*jab;p.turn=T*rise(u,.05,.417);p.jump=.284*sweep;break;
case 9:p.twirl=1.082*wind-1.19*jab;p.rod=1.226*wind;p.down+=.242*jab;p.salute=.633*wind;break;
case 10:p.jump=.314*sweep;p.lean=-.241*wind+.285*jab-.196*settle;p.head=.35*sweep;p.reach=.41*settle;p.elbow=.58*settle;break;
case 11:p.jump=.545*sweep;p.rod=.576*wind;p.salute=.968*gloat;break;
case 12:p.twist=1.01*wind-1.14*jab;p.twirl=-1.202*wind+.918*jab;break;
case 13:p.lean-=.34*bounce;p.rod=.55*jab;p.brace=1.176*jab-.18*bounce;break;
case 14:p.jump=.82*bump(u,.202,.327,.457);p.down+=.332*punch;p.spread+=.44*wind;break;
case 15:p.jump=.292*sweep;p.spread+=.497*sweep;p.head+=.353*settle;break}
return p}
function foeMesh(k){
let i=styleOf(k),a=aqua,b=deep,l=light,m=gold,w='fffad9',mauve='b488fc',dark='2e1845',pink='ff568e';
pieces=[];group='boss';
lat(mauve,[[-1.14,.498],[-.91,.984,.77],[-.43,1.16,.929],[.21,1.144,.986],[.707,1.029,.918],[1.026,.727,.672],[1.173,.024]],23);
for(let j=0;j<7;j++)oval(mauve,[.842*S(j*T/7),-.946,.64*C(j*T/7)],[.406,.363,.368],[],1,11);
for(let s of [-1,1]){
curve('512378',[[s*.677,.749,0],[s*1.041,1.036,-.039],[s*1.125,1.487,-.145]],[.341,.203,.008]);
oval('f279b0',[s*.803,-.209,.674],[.181,.097,.084]);
group='bossArm'+s;oval('9561e5',[s*1.163,-.334,-.02],[.325,.569,.407],[0,0,s*.67]);
group='boss'}
gem('764cba',[0,.825,.864],.188);gem('f5acfb',[0,.824,.946],.118);
group='eyes';for(let s of [-1,1]){oval(dark,[s*.418,.18,.903],[.278,.362,.118],[0,0,.258*s]);oval(w,[s*.418-.059,.277,1.004],[.081,.112,.035]);curve(dark,[[s*.131,.424,1.052],[s*.671,.695,.839]],.089)}
group='daze';duo(s=>{for(let t of [-1,1])beam(dark,[s*.419-.218,.206+t*.219,.993],[s*.419+.218,.206-t*.219,.981],.077)});
group='gasp';oval(dark,[0,-.357,.929],[.273,.264,.099]);oval(pink,[0,-.467,1.008],[.138,.077,.033]);
group='bolt';
if(!i){block(w,O,1.059,1.469,.112,[],.086);block(b,[0,0,.065],.931,1.326,.021);gem(l,[0,0,.094],.341);for(let j of [-1,1])star([.295*j,.465*j,.11],.11,m)}
else if(i===1){for(let j=-2;j<=2;j++)for(let s of [-1,1])beam(w,[j*.38,s*.625,0],[j*.38,s*.055,0],.216,.008);ring(a,O,1.235,.807,.153,[PI/2])}
else if(i===2){oval(a,O,[.884,.884,.216]);curve(w,series(48,t=>[.812*t*C(t*16),.812*t*S(t*16),.223-t*t*.117]),.081)}
else if(i===3||i===9||i===4){gem(l,O,.986);ring(m,O,1.081,1.026,.047,[PI/2])}
else if(i===5){block(a,O,2.487,.57,1.94);for(let j=-2;j<=2;j++)block('201729',[j*.434,0,.995],.212,.481,.07,[0,0,-.35]);beam('9893a7',[0,.273,0],[0,1.289,0],.283)}
else if(i===6||i===12){curve(w,series(23,t=>[1.323*S(3.8*t-1.9),1.226*C(3.8*t-1.9),0]),series(23,t=>.185*S(t*PI)+.004));}
else if(i===7){for(let j=-1;j<=1;j++)ring(j===0?l:a,[0,0,j*.424],.95+j*.154,.95+j*.154,.088,[PI/2])}
else if(i===8){for(let j=0;j<5;j++)oval(a,[.449*S(T*j/5),.449*C(T*j/5),0],[.37,.379,.154]);gem(w,O,.248)}
else if(i===10||i===15){oval(dark,O,[.76,.76,.76]);ring(l,O,1.044,1.044,.071,[PI/2]);ring(m,O,1.316,1.291,.05,[1,0,.473])}
else{star(O,.995,l,[],6);gem(m,O,.521)}
group='wave';ring(l,O,1,1,.042,[PI/2]);ring(a,O,1.07,1.07,.017,[PI/2]);
group='ring2';ring(m,O,1,1,.038);
for(let j=0;j<16;j++){group='piece'+j;let col=[l,a,m,w][j%4];
if(i===2)block(col,O,.21,.437,.138);
else if(i===7&&j%2){beam(col,O,[0,.611,0],.057);oval(col,[-.126,-.061,0],[.168,.122,.064]);block(col,[.112,.564,0],.296,.122,.091)}
else if(i===8)oval(j%2?'ffb2db':a,O,[.154,.313,.054],[],1,9);
else if(i===9||i===3||i===4)gem(col,O,.313);
else if(i===0&&j%3===1){block(w,O,.367,.528,.036);gem(j%2?a:b,[0,0,.037],.157)}
else star(O,j%2?.335:.169,col,[],j%3?4:5)}
return puppetPack(k,false)}
function foePose(enemy,k,u,t,map=false){
let i=styleOf(k),M={},show=map?1:rise(u,.01,.152),fear=hold(u,.19,.345,.417,.46),hit=bump(u,.435,.482,.56),r=rise(u,.45,.771),late=rise(u,.596,.857),vanish=1-rise(u,.659,.83),turn=0,roll=.179*S(13*t)*fear+.24*hit,stretch=1+.212*fear-.345*hit,width=1+.375*hit-.133*fear;
let x=-.183*fear+.48*r,y=1.659+.129*S(t*5)+.26*fear-.194*hit+.74*S(PI*r),z=0;
let burst=.535;
switch(i){
case 0:x+=.648*S(T*r);turn=T*r;y+=.91*r;roll+=r*1.17;break;
case 1:turn=-T*1.5*r;x-=1.24*r;y-=.942*r;roll-=r*1.74;break;
case 2:y+=1.53*abs(S(2*PI*r))*(1-r*.64);stretch+=.3*S(T*2*r);roll-=r*3.14;break;
case 3:x+=.198*S(122*u)*r;stretch+=.297*S(88*u)*r;y+=1.008*r;turn=.277*S(91*u)*r;break;
case 4:y+=2.47*r;turn=2*T*r;stretch+=.642*r;width-=.41*r;break;
case 5:stretch*=1-.86*hold(u,.436,.507,.627,.743);width+=.54*hold(u,.445,.511,.616,.73);y=1.651*stretch+2.815*late;roll+=4.21*late;burst=.616;break;
case 6:turn=T*2*r;roll+=T*r;y+=.91*r;break;
case 7:x+=1.182*r+.23*S(t*61)*r;y+=.669*r;roll-=3.321*r;break;
case 8:x+=1.14*S(T*r);y+=1.93*r;z=.896*S(T*r);turn=T*r;break;
case 9:y=1.603+.108*S(t*6)*fear+.059*S(t*59)*r;roll=.053*S(t*76)*r;vanish=1-rise(u,.627,.711);burst=.624;break;
case 10:case 15:turn=-T*1.8*r;roll-=r*4;x-=r*2.264;y+=.57*S(T*r);stretch+=.478*r;width-=.486*r;break;
case 11:y+=2.093*r;roll-=r*2;break;
case 12:turn=-2*T*r;x+=.862*r;break;
case 13:x+=1.23*r;roll-=4.13*r;break;
case 14:stretch*=1-.58*hit;y+=1.798*r;roll+=2.06*r;break}
let st=Math.max(.0001,show*vanish);
let body=M.boss=affine(I4,O,[0,(map?0:-.46)+turn,roll],[x,y,z],[width*st,stretch*st,st]);
for(let s of [-1,1])M['bossArm'+s]=affine(body,[s*.94,-.17,0],[.135*S(t*12),0,s*(.359+.32*S(t*8)+fear*1.58+1.676*r)]);
M.gasp=affine(body,[0,-.367,.933],O,O,[1,.421+.83*fear+.486*r,1]);
M.eyes=affine(body,O,O,O,u<.457?1:.0001);M.daze=affine(body,O,O,O,u>=.457?1:.0001);
let q=rise(u,.293,.454),pulse=hold(u,.293,.385,.46,.571),bx=(map?-1.41:-3.39)*(1-q),by=2.267+.54*S(q*PI),bz=.901,spin=.24+q*T;
if(i===5){bx=0;by=5.33-4.552*q+4*late;pulse=hold(u,.265,.396,.596,.709);spin=0}
if(i===9){bx=0;by=1.544;pulse=2.022*hold(u,.416,.488,.635,.692);spin=.11}
if(i===10||i===15){bx=-1.521;by=1.83;pulse=1.162*hold(u,.301,.443,.701,.844);spin=t*6}
if(i===6||i===12)spin=q*4.73;
M.bolt=affine(I4,O,[.036,.176,spin],[bx,by,bz],Math.max(.0001,pulse));
let wave=rise(u,.432,.623);
M.wave=affine(I4,O,[.25,.234,.314],[0,1.88,.857],.0001+2.23*wave*(1-rise(u,.586,.621)));
M.ring2=affine(I4,O,[.162,0,.146],[0,.16+rise(u,.475,.739)*(i===4?4.35:.487),0],.0001+1.741*hold(u,.417,.548,.631,.756));
for(let j=0;j<16;j++){
let f=cl((u-burst-(j%4)*.018)/.317),h=1-(1-f)**2,angle=j*T/16+(i===8||i===10?h*2.38:0),rad=(1.462+.981*S(j*634)**2)*h;
let p=[x*.43+rad*C(angle),1.856+.183*(i===4?6:1)+rad*S(angle)+1.137*h-.944*f*f,.558+.851*C(3*angle)*h];
if(i===8||i===4)p[1]+=1.03*h;if(i===10||i===15)p[0]-=1.03;
M['piece'+j]=affine(I4,O,[angle,h*6,j+8*h],p,.0001+(1.14+.174*C(j))*hold(f,0,.149,.541,1))}
enemy.ids.forEach((id,j)=>enemy.matrices.set(M[id],16*j));return enemy}
function duel(hero,enemy,pod,k,time,clock,w,h,yawOff=0,elOff=0,mag=1){
let u=cl(time/2.8),f=hold(u,.18,.418,.602,.866),shake=bump(u,.443,.472,.547),yaw=-.129+.16*rise(u,.04,.76)+yawOff;
foePose(enemy,k,u,clock);
let scene=[[pod,1.481,0,-.127,0],[hero,1,-1.918,.022,-.688,.897+.077*f],[enemy,1,2.464,.016,1.022,0]];
return {scene,yaw,pitch:.147+elOff-.06*f,size:Math.min(w/11.89,h/9.733)*(1+.056*f)*mag,center:[.035+.091*shake,3.247-.16*f+.112*S(115*u)*shake,0]}}

let legacy=false;
const groupsPlus=[[6,23,52,15,75],[68,11,10,66,69],[14,43,60,20,37],[76,77,78,79,80],[81,82,83,84,85]],focusList=groupsPlus.flat(),flying=[68,11,10,66,69,14,43,60,20,37],formNames=['Armaduras e energia','Criaturas em voo','Formas etéreas','Metamorfoses I','Metamorfoses II'];
const notes={
0:"Traje padrão. A cartola, a carta flutuante e o sorriso original continuam aqui.",
6:"A íris mecânica gira dentro da lente. Aproxime o rosto para ver os parafusos, as ranhuras e o reflexo no vidro.",
23:"Um horizonte de eventos ocupa o lugar do rosto. Dois arcos de luz cruzam o núcleo em órbitas opostas.",
52:"A lava escorre entre as placas de basalto. Quatro olhos incandescentes vigiam a fornalha.",
15:"Uma máscara de guerra com presas de marfim protege a boca. Só o olhar atravessa as fendas.",
75:"Máscara azul com lentes brancas, queixo à mostra e um sorriso de canto.",
11:"Tentáculos no lugar das pernas e uma barba de ventosas. Os braços de baixo ondulam em tempos diferentes.",
10:"Uma isca bioluminescente atrai a presa. A campânula se contrai para impulsionar os filamentos.",
66:"Olhos de inseto, antenas e asas com nervuras. O corpo sobe a cada batida.",
68:"Bico curvo e penas de fogo. O impulso das asas levanta o corpo e abre a cauda.",
69:"Uma naja de capuz aberto. O corpo desenha curvas até a ponta da cauda, sem tocar o chão.",
14:"O rosto se esconde atrás da espuma. A água sobe em espiral da base até o peito.",
43:"Uma coroa de gelo cobre o olhar. Fragmentos de cristal flutuam em torno do corpo suspenso.",
60:"Uma chama fria flutua dentro do capuz vazio. As pontas do manto oscilam no ar.",
20:"Uma metade solar e outra lunar. A coroa de raios gira atrás da máscara dividida.",
37:"A lua embala o personagem adormecido. O manto forma uma cauda de estrelas.",
76:"Focinho de tubarão, olhos laterais e uma fileira de presas curvas.",
77:"Bochechas de glacê, olhos de chocolate e um sorriso de confeitaria.",
78:"Seis olhos verdes e mandíbulas douradas se armam sob a carapaça.",
79:"Uma máscara de porcelana com filetes de ouro e pedras em forma de lágrima.",
80:"Um painel de sinalização pisca atrás da grade de metal. A viseira substitui os olhos.",
81:"Cortes triangulares iluminam a casca. O sorriso costurado acompanha o movimento da cabeça.",
82:"O visor vira um equalizador animado. A grade do respirador repete o desenho das caixas de som.",
83:"Uma máscara de madeira com veios, flores e um olhar sereno.",
84:"Uma tromba articulada se move entre as presas. A pelagem cobre parte dos olhos.",
85:"Um terceiro olho se abre no turbante. O bigode acompanha o sorriso do gênio."};
function faceArt(k){
let A=aqua,B=deep,G=gold,L=light,R=fire,W='fff8dc',D='0b0c21',K='07071a',H='412130',metal='556880',iv='f7efe0';
group='head';
const dot=(m,x,y,z,r,ry=r,rz=r,rot=[])=>oval(m,[x,y,z],[r,ry,rz],rot,1,18),
arc=(m,fn,r=.022,n=28)=>tube(m,series(n,fn),r,9),
mirror=(s,pts)=>pts.map(([x,y,z])=>[x*s,y,z]),
rim=(m,x,y,z,r,w,ry=r)=>ring(m,[x,y,z],r,ry,w,[PI/2],52),
front=(m,x,y,z,r,d=.066,n=36)=>beam(m,[x,y,z-d],[x,y,z],r,r,n),
skinPoint=(x,y,d=0)=>[1.154*S(x)*C(y*.783),y,1.109*C(x)*C(y*1.12)+.104+d],
plate=(m,h=.76,top=.7,side=1.32,trimCol=null)=>{
let at=(u,v,add=0)=>skinPoint(side*(u*2-1),(-h+v*(top+h))*(1-.222*(2*u-1)**2),add);
grid(m,48,23,(u,v)=>at(u,v),false);if(trimCol)for(let v of [0,1])arc(trimCol,t=>at(t,v,.017),.027,40)},
at=(s,x,y,z,m,r,pupil=false)=>bone('eye'+s,()=>{
dot(D,s*x,y,z,r*1.152,r*1.187,.122);dot(m,s*x,y,z+.074,r,r*1.05,.118);
if(pupil)dot(K,s*x,y,z+.17,r*.52,r*.777,.059);dot('ffffff',s*x-.048,y+.076,z+.217,r*.229,r*.24,.024)}),
slit=(s,m,y=.101,r=.209,reverse=1)=>bone('eye'+s,()=>{
let fn=(u,v,d)=>skinPoint(s*(.116+.782*u),y+reverse*(u-.42)*.263+(v-.51)*r*Math.pow(Math.max(.001,S(PI*u)),.612),d);
for(let [col,d,q] of [[D,.023,1.48],[m,.064,1],[W,.083,.41]])grid(col,28,6,(u,v)=>fn(u,(v-.5)*q+.5,d),false)}),
smallSmile=(m,y=-.28,w=.346,amt=.096)=>bone('mouth',()=>arc(m,t=>skinPoint(w*(2*t-1),y-amt*S(PI*t),.064),.032)),
lash=(s,m,y,r,dir=1)=>bone('eye'+s,()=>{arc(m,t=>skinPoint(s*(.202+.566*t),y+dir*r*S(t*PI)+.074*t,.077),series(28,t=>.012+.034*S(PI*t)));for(let j=0;j<2;j++)arc(m,t=>skinPoint(s*(.636+.078*j+.133*t),y+dir*r*.54+.054+j*.037+.079*t,.072),.019,7)}),
fang=(p,q,m=W,r=.102)=>beam(m,p,q,r,.004,12),
dots=(m,n,r,z,size)=>{for(let j=0;j<n;j++){let v=j*T/n;dot(m,r*C(v),r*S(v),z,size,size,.021)}};
if(k===6){
plate('142340',.701,.575,1.336,'819bb6');
duo(s=>{
for(let j=0;j<4;j++){let x=.784+.081*j;arc(j===1?L:metal,t=>skinPoint(s*x,-.34+.45*t+.045*j,.055),.021,9)}
for(let j=0;j<3;j++)arc(j%2?A:'90a5be',t=>skinPoint(s*(.18+.53*t),-.646+j*.081+.097*t,.08),.021);
for(let j of [-1,1]){let p=skinPoint(1.075*s,j*.319,.103);dot('7c8ca3',...p,.055);dot(K,p[0],p[1],p[2]+.042,.021)}});
for(let [z,r,col] of [[1.193,.605,D],[1.25,.554,metal],[1.297,.508,'0c142a'],[1.343,.397,A],[1.376,.317,K]])front(col,0,0,z,r,.114,52);
rim('b6d6e9',0,0,1.282,.532,.019);rim(L,0,0,1.366,.366,.027);
bone('dial',()=>{for(let j=0;j<32;j++){let a=T*j/32;beam(j%4===0?L:'68849e',[.424*C(a),.424*S(a),1.325],[.474*C(a),.474*S(a),1.325],j%4===0?.019:.011)}});
bone('pupil',()=>{dot('182c57',0,0,1.372,.288,.288,.149);rim(A,0,0,1.483,.18,.028);dot(L,0,0,1.51,.128,.128,.06);dot(W,-.096,.094,1.548,.067);dot('d4ffff',.117,-.124,1.505,.034)});
return}
if(k===23||k===20){
plate(K,.776,.788,1.34);
for(let j=0;j<44;j++){let p=skinPoint(1.173*S(23.121*j),.593*C(35.81*j),.03);dot(j%3?L:W,...p,.01+.016*(j%5===0))}
for(let j=0;j<4;j++)rim([A,G,L,W][j],0,0,1.233+j*.014,.621-j*.029,.017);
dot('040312',0,0,1.18,.537,.537,.299);
if(k===23){
bone('dial',()=>{ring(L,[0,0,1.453],1.273,.416,.043,[.072,.049,.33],80);ring('e486fc',[0,0,1.453],1.243,.477,.028,[.116,.049,.34],80);for(let n=0;n<20;n++)star([1.115*C(T*n/20),.34*C(T*n/20)+.089*S(n*11),1.513],n%6?.033:.079,W)});
bone('orbitFace',()=>{for(let j=0;j<4;j++)star([.607*C(j*PI/2),.607*S(j*PI/2),1.298],j%2?.071:.119,L)});
}else{
bone('orbitFace',()=>{for(let j=0;j<20;j++){let u=T*j/20;fang([.653*C(u),.653*S(u),1.203],[.854*C(u),.854*S(u),1.181],j%2?G:L,.051)}});
dot('131229',.119,.047,1.374,.531,.531,.173);star([.144,.092,1.565],.173,L)}
return}
if(k===52){
plate('361c27',.77,.69);duo(s=>{
for(let j=0;j<3;j++)arc(j===2?'ffb538':'fa500d',t=>skinPoint(s*(.35+.19*j+.083*S(7*t+j)),.235+.332*t,.071),.029,9);
for(let j=0;j<2;j++)bone('eye'+s,()=>{let x=.343+.341*j,y=.077+.147*j;dot('0e0a16',x*s,y,1.181-j*.156,.257,.174,.101,[0,0,s*.436]);dot('ff5317',x*s,y,1.25-j*.156,.218,.127,.073,[0,0,s*.436]);dot('ffed71',x*s,y,1.308-j*.156,.105,.099,.035);dot(K,x*s,y,1.347-j*.156,.029,.083,.011)});
for(let j=0;j<3;j++)facet(j%2?'381d25':'211421',[s*(.342+.302*j),.39+.105*j,1.072-j*.127],[.309,.156,.16],[0,.225*s,.42*s],7,.1);
for(let j=0;j<3;j++)facet('2d1c2a',[s*(.767+.11*j),-.387+.159*j,.891-.152*j],[.241,.223,.166],[],7)});
bone('mouth',()=>{let fn=(t,v)=>skinPoint(.81*(2*t-1),-.41+.07*Math.abs(2*t-1)+.056*S(t*39)+v*.14*S(t*PI)**.6,.106);grid('ff4700',55,6,(u,v)=>fn(u,2*v-1),false);arc('fff482',t=>fn(t,0),.034,52);for(let j=-3;j<=3;j++)fang(fn(.5+.122*j,-.67),skinPoint(j*.19,-.301+.064*C(j*3),.183),'502635',.067)});return}
if(k===15){
plate('100e20',.788,.664,1.299);duo(s=>{slit(s,'ff4326',.169,.124);arc(G,t=>skinPoint(s*(.1+.883*t),.237+.253*t,.098),.028);
for(let j=0;j<3;j++){let path=t=>skinPoint(s*(.013+.991*t),-.495+.163*j+.212*t*t,.139-.017*j);arc(j===1?'9d131b':'6b1923',path,.116);arc('e94132',t=>plus(path(t),[0,.047,.094]),.021)}
curve(iv,[skinPoint(s*.544,-.481,.276),skinPoint(s*.699,-.241,.377),skinPoint(s*.819,.051,.304)],[.136,.069,.003],14);
arc(G,t=>skinPoint(s*(.045+.37*t),-.649+.051*t,.129),.022)});
for(let j=-2;j<=2;j++)arc(D,t=>skinPoint(.113*j,-.443+.196*t,.287),.034,7);
oval('ca251e',[0,-.093,1.361],[.239,.149,.152],[],.71,22);return}

if(k===9||k===49){
plate(k===9?'151045':'131f33',.691,.632,1.287,k===9?A:L);
let bits=k===9?['01100101100110','11111101111111','11111101111111','01111000111110','00110000011100','00000000000000','00000111100000']:['00000000000000','00110000001100','00110000001100','00110000001100','00000000000000','01000000000010','00111111111100'];
bits.forEach((v,j)=>[...v].forEach((cell,n)=>{if(cell==='1')block(k===9?(j<4?'ff579a':L):j<5?L:A,skinPoint((n-6.5)*.112,.334-.121*j,.052),.103,.106,.057,[0,(n-6.5)*.112,0],.186)}));
duo(s=>arc(k===9?L:G,t=>skinPoint(s*.933,-.251+t*.518,.058),.023,12));return}
if(k===34||k===26){
plate(k===34?'132126':B,.721,.64,1.276,metal);duo(s=>{
let x=s*.503;front(K,x,.159,1.116,.327);rim(metal,x,.159,1.126,.318,.036);
front(k===34?L:A,x,.159,1.181,.242);rim(W,x,.159,1.192,.222,.012);
arc(W,t=>[x-.137+.216*t,.212+.104*t,1.196],.025,7);dot(D,s*.668,-.351,1.028,.207,.195,.132);
for(let j=-1;j<=1;j++)block(G,[s*.666,-.339+j*.065,1.149],.22,.027,.043)});
front(metal,0,-.354,1.269,.322,.282);front(D,0,-.354,1.343,.258);
for(let j=-2;j<=2;j++)block(k===34?A:L,[.083*j,-.353,1.357],.031,.353-.035*abs(j),.029);return}
if(k===8||k===51){
plate(k===8?'122548':K,.75,.684,1.277,G);duo(s=>{slit(s,L,.092,.195);
arc(G,t=>skinPoint(s*(.092+1.013*t),.218+.135*t+.054*S(PI*t),.055),.038);
arc(G,t=>skinPoint(s*(.488+.197*t),.019-.458*t,.052),.028);
for(let j=0;j<4;j++)arc(j%2?A:G,t=>skinPoint(s*(.033+.318*t),-.278-.081*j+.087*t,.061),.022)});
if(k===51){dot(inkColor(),0,-.242,1.241,.298,.189,.307);function inkColor(){return '181426'}duo(s=>fang([s*.186,-.398,1.31],[s*.159,-.647,1.343]))}
else{gem(L,[0,.441,1.163],.173);for(let j=-1;j<=1;j++)block(G,[j*.109,-.712,1.006],.074,.263,.159,[0,0,-j*.166])}return}
if(k===36||k===35){
plate(k===35?B:'210a3a',.7,.607,1.274,A);
duo(s=>{let x=s*.46;
if(k===36){front(D,x,.099,1.19,.367);rim(G,x,.099,1.208,.354,.034);star([x,.101,1.227],.309,s>0?L:A,[],5)}
else{for(let j=0;j<4;j++)rim(j%2?L:A,x,.112,1.166+.031*j,.307-j*.078,.018);
dot(W,x,.109,1.304,.087)}});smallSmile(W,-.321,.294,.087);return}
if(k===12||k===50||k===55||k===64){
plate(k===12?B:'392035',.745,.71,1.302);
at(-1,.448,.109,1.13,L,.183,true);
arc(K,t=>skinPoint(-1.243+t*2.48,.542-.738*t,.072),.079);
dot(D,.484,.046,1.16,.326,.321,.078);rim(G,.485,.043,1.222,.266,.014);
if(k===55)gem(A,[.488,.05,1.261],.145);else star([.48,.056,1.269],.144,G);
smallSmile(W,-.281,.316,.081);return}
if(k===4||k===40){plate(k===4?'f8d5ab':'773251',.668,.669,1.291,G);duo(s=>{front(B,.471*s,.119,1.162,.241);rim(D,.471*s,.119,1.189,.221,.032);
for(let v of [-1,1])beam(W,[s*.47-.111,.125-v*.107,1.219],[s*.47+.111,.125+v*.107,1.239],.024);
arc(H,t=>skinPoint(s*.29,-.31-.287*t,.044),.022)});arc(H,t=>skinPoint(-.317+t*.634,-.324,.048),.031);return}
if(k===44||k===62||k===16){
plate(K,.722,.667,1.302,G);duo(s=>{slit(s,L,.131,.13);
for(let j=0;j<3;j++)arc(j%2?G:A,t=>skinPoint(s*(.055+1.016*t),-.507+.134*j+.307*t,.099),.062)});
for(let j=-3;j<=3;j++)block(D,skinPoint(j*.109,-.364,.153),.049,.367,.074,[0,.069*j,.061*j]);return}
if(k===2||k===24||k===57||k===73){
plate('121327',.749,.715,1.311);
for(let j=0;j<22;j++)star(skinPoint(1.108*S(j*7),.491*C(j*16.3),.039),.033+.027*S(j)**2,j%2?G:L);
if(k===2)duo(s=>star(skinPoint(.429*s,.093,.145),.211,L));
else if(k===24)for(let j=0;j<3;j++)arc(j===2?L:A,t=>skinPoint(t*1.977-.946,-.498+.18*j+.609*t,.063),series(28,t=>.009+.044*t));
else if(k===73)for(let j=0;j<4;j++)arc(j%2?L:A,t=>skinPoint(t*2.187-1.094,-.297+.112*j+.143*S(t*6+j*.216),.071),.037);
else front(K,0,.04,1.222,.451);
return}

if([76,10,31,63,17,65].includes(k)){
let fish=k===76,deepSea=k===10;plate(fish?'5fadd4':deepSea?'183056':B,.728,.68);
let lip=(u,v,d=0)=>{let x=u*2-1;return skinPoint(x*.954,-.351+.323*x*x+(v-.5)*(.595-.391*x*x),d)};
grid('391027',40,12,(u,v)=>lip(u,v,.041),false);for(let v of [0,1])arc(v?D:fish?'bdfcff':A,t=>lip(t,v,.063),.053);
bone('mouth',()=>{for(let j=0;j<10;j++){let u=.05+j*.1;fang(lip(u,1,.111),lip(u-.015,j%2?.43:.32,.172),W,.096);if(j<9)fang(lip(u+.047,0,.09),lip(u+.061,.455,.153),iv,.084)}});
duo(s=>{at(s,.723,.284,.947,deepSea?L:W,.149,true);arc(D,t=>skinPoint(s*(.25+t*.648),.277+.226*t,.09),.046)});
if(fish){dot('469bc4',0,.214,1.115,.544,.193,.31);duo(s=>dot(D,.219*s,.189,1.398,.036,.061,.024,[0,0,-s*.461]))}
if(deepSea){tube(B,[[0,.76,.044],[.063,1.332,.316],[.214,1.65,.862],[.286,1.52,1.379],[.274,1.11,1.644]],.059);dot(L,.274,1.053,1.642,.224);rim(W,.274,1.052,1.632,.274,.025)}return}
if(k===77||k===47||k===30||k===4||k===32||k===59){
plate(k===77?'fff0ce':iv,.729,.668,1.21,G);duo(s=>{dot(k===77?'ff819a':A,s*.653,-.165,1.042,.178,.088,.054);
if(k===77&&s>0)lash(s,H,.047,.121);else at(s,.424,.089,1.168,H,.171);
for(let j=0;j<3;j++)dot(W,s*(.609+j*.053),-.168+.016*S(5*j),1.103,.017)});
bone('mouth',()=>{dot(H,0,-.27,1.253,.186,.166,.064);dot('fc708b',0,-.334,1.312,.121,.066,.011)});
if(k===77)for(let j=0;j<8;j++)arc(j%2?A:'34cabe',t=>skinPoint(.189*(j-3.5)+.046*t,.39+.078*C(3*j)+.088*t,.06),.026,5);return}
if(k===78||k===11||k===54){
plate(k===11?B:D,.736,.693,1.223,G);
duo(s=>{
if(k===11){at(s,.485,.177,1.14,L,.239,true);arc(G,t=>skinPoint(s*(.115+.78*t),.267+.268*t,.067),.048)}else for(let j=0;j<3;j++)at(s,.223+.281*j,.072+.191*j,1.177-.121*j,L,.154-.022*j);
if(k===11){for(let j=0;j<3;j++){
let path=t=>[s*(.103+.212*j+.132*S(6*t)+t*.123),-.119-(1.204-.201*j)*t,1.191-.064*j+.265*S(4.5*t)];
bone('tendril'+s,()=>{arc(j%2?B:A,path,series(28,t=>.169*(1-t)+.019));for(let n=1;n<6;n++){let v=path(n/7);rim(G,v[0],v[1],v[2]+.141-.014*n,.061-.006*n,.014)}})}
}else{bone('tendril'+s,()=>{curve(G,mirror(s,[[.61,-.168,.98],[.571,-.481,1.199],[.251,-.719,1.368],[.059,-.482,1.526]]),[.211,.162,.104,.004],13)})}
});return}
if(k===79||k===83||k===37||k===56||k===18||k===73||k===29||k===48){
let tree=k===83;plate(tree?'cf8b61':k===37?'252354':'fff5da',.765,.743,1.29,G);duo(s=>{
lash(s,k===37?L:D,.098,.128,-1);arc(G,t=>skinPoint(s*(.211+.554*t),.257+.082*S(PI*t),.043),.019);
if(tree)for(let j=0;j<4;j++)arc('8a4331',t=>skinPoint(s*(.59+.139*j+.052*S(7*t)),-.536+.391*t,.046),.012);
else{arc(G,t=>skinPoint(s*.483,-.064-.307*t,.062),.017);gem(A,skinPoint(s*.483,-.387,.073),.098);star(skinPoint(s*.787,-.109,.075),.07,G)}
});gem(G,skinPoint(0,.369,.05),.179);gem(A,skinPoint(0,.369,.146),.093);if(tree)smallSmile(H,-.296,.189,.048);return}
if(k===80||k===82||k===9||k===35||k===36||k===49||k===8||k===26||k===34){
plate(D,.686,.542,1.33,metal);
duo(s=>{for(let j=0;j<3;j++)arc(metal,t=>skinPoint(s*(.076+.552*t),-.568+j*.086+.076*t*t,.041),.033);
for(let j=0;j<2;j++)arc(G,t=>skinPoint(s*(.766+.201*t),-.507+.146*j+.05*t,.059),.027)});
if(k===80){for(let j=0;j<3;j++)bone('signal'+j,()=>{let x=.384*(j-1);let [X,Y,Z]=skinPoint(x,.091,.099);front(metal,X,Y,Z,.188);front(['ff6145','ffb029',L][j],X,Y,Z+.041,.129);dot(W,X-.035,Y+.037,Z+.07,.026)})}
else{for(let j=-6;j<=6;j++)bone('meter'+j,()=>{for(let n=0;n<5;n++){let v=skinPoint(.147*j,-.148+n*.114,.059);block(n>3?A:n<2?L:G,v,.108,.079,.067,[0,.147*j,0],.287)}})}
return}
if(k===81||k===41||k===40||k===45){
plate(k===81?'f77911':A,.695,.665,1.31);
duo(s=>{bone('eye'+s,()=>{let p=mirror(s,[[.106,.008,1.259],[.565,.472,1.147],[.843,-.012,1.063]]);panel(D,p,.069);panel(L,p.map(v=>plus(lerp(v,[.51*s,.147,1.174],.294),[0,0,.052])),.044)});
for(let j=0;j<2;j++)arc(B,t=>skinPoint(s*(.795+j*.18+.049*S(PI*t)),.564-1.113*t,.034),.017)});
bone('mouth',()=>{arc(D,t=>skinPoint((2*t-1)*.971,-.182-.275*S(t*PI)+.035*S(36*t),.083),.043);for(let j=-4;j<=4;j++){let x=j*.188;arc(H,t=>skinPoint(x+.059*t,-.524+.233*x*x+.156*t,.122),.026,6)}});return}
if(k===84||k===68||k===61||k===64){
plate(k===68?'a72228':k===84?'714744':B,.747,.691,1.26);
duo(s=>{if(k===84)at(s,.562,.082,1.061,'558ad3',.169,true);else slit(s,L,.157,.169);arc(k===84?'dda879':G,t=>skinPoint(s*(.106+.806*t),.175+.29*t,.092),.071)});
if(k===84){bone('snout',()=>{let path=t=>[.223*S(4.91*t),.142-1.561*t,1.146+.846*t+.156*S(6.5*t)];arc('96625d',path,series(28,t=>.358-.169*t));for(let j=0;j<8;j++)ring('693e42',path(.237+.086*j),.319-j*.014,.296-j*.012,.021,[-.23]);dot('542b39',...path(1),.183,.096,.201)})}
else{bone('mouth',()=>curve(k===68?'ffb72c':G,[[0,.153,1.061],[0,-.087,1.316],[0,-.29,1.64],[0,-.677,1.701]],[.332,.345,.177,.008],16));duo(s=>dot(D,s*.132,-.028,1.653,.041,.079,.012,[0,0,-s*.36]))}return}
if(k===85||k===3||k===38||k===50||k===28||k===70){
plate(B,.766,.722);duo(s=>{at(s,.468,.059,1.13,L,.159,true);bone('tendril'+s,()=>curve(k===85?'181334':G,mirror(s,[[0,-.229,1.262],[.279,-.338,1.316],[.624,-.416,1.214],[.916,-.309,1.061],[.996,-.042,1.199],[.841,-.123,1.192]]),[.062,.142,.11,.076,.046,.002],14))});
smallSmile(W,-.464,.194,.058);if(k===85){rim(G,0,.461,1.096,.206,.031,.129);dot(L,0,.458,1.107,.178,.118,.102);dot(D,0,.45,1.208,.034,.092,.03)}return}
if(k===66||k===7||k===57||k===27||k===22||k===53||k===72){
plate(D,.724,.725,1.274);
if(k===66){duo(s=>{dot(B,s*.542,.104,.984,.457,.63,.351,[0,0,-.325*s]);dot('16112d',s*.537,.104,1.109,.406,.59,.331,[0,0,-.325*s]);for(let j=0;j<18;j++){let t=j*2.397,d=.286*Math.sqrt(j/18);dot(j%3?A:L,s*(.564+d*C(t)),.111+1.59*d*S(t),1.444-.106*j/18,.046,.058,.036)}dot(W,.44*s,.311,1.438,.087)})}
else{for(let j=0;j<3;j++)rim(j===1?G:L,0,0,1.163+j*.038,.548-.068*j,.023);bone('pupil',()=>{dot(A,0,0,1.25,.347,.347,.115);dot(D,0,0,1.375,.164,.21,.038);dot(W,-.062,.084,1.419,.067)})}return}
if(k===60||k===14||k===43){
plate(k===14?B:'09091a',.773,.751,1.322);
if(k===60){bone('pupil',()=>{curve(A,[[0,-.421,1.29],[0,-.131,1.323],[-.096,.171,1.329],[.139,.539,1.319]],[.018,.264,.151,.006],16);dot(L,0,-.146,1.531,.149,.233,.087)})}
if(k===14)bone('dial',()=>{arc(L,t=>[.668*t*C(t*14),.659*t*S(t*14),1.319-.301*t*t],series(28,t=>.019+.048*t),28);dot(W,0,0,1.339,.116)});
if(k===43){for(let j=-4;j<=4;j++){let x=.215*j;let y=.111+.124*C(j*2.9);curve(j%2?L:A,[skinPoint(x,.59,.029),skinPoint(x,.292,.168),skinPoint(x,-y-.194,.221)],[.156,.149,.003],8)}}
return}
if(k===69){plate(B,.7,.689);duo(s=>{dot(G,s*.478,.077,1.103,.33,.256,.159,[0,0,.27*s]);dot(K,s*.477,.077,1.26,.039,.206,.016);dot(W,s*.434,.185,1.274,.052);fang(skinPoint(s*.431,-.338,.153),skinPoint(s*.334,-.698,.376),W,.097);arc(A,t=>skinPoint(s*(.08+.79*t),.236+.173*t,.124),.077);bone('snout',()=>curve('fe415e',[[0,-.43,1.24],[0,-.573,1.56],[s*.17,-.61,1.894]],[.048,.029,.001]))});return}
if(k===75){plate('ffc197',.78,.561);grid('0a259a',40,12,(u,v)=>skinPoint((2*u-1)*1.34,-.19+.843*v+.088*C(u*11),.034),false);duo(s=>{slit(s,W,.117,.424);arc(G,t=>skinPoint(s*(.047+.93*t),.293+.251*t,.088),.033)});bone('mouth',()=>{arc(H,t=>skinPoint(-.297+.711*t,-.444+.176*t*t,.056),.046);arc(W,t=>skinPoint(-.189+.525*t,-.427+.113*t*t,.107),.022)});return}
plate(k%2?B:D,.736,.688,1.286,G);
duo(s=>{if([19,16,21,25,42,44,55,51,67].includes(k))slit(s,L,.082,.166);else at(s,.43,.098,1.14,k%3?L:iv,.146+.048*(k%3),true);
if(k%2===0)arc(G,t=>skinPoint(s*(.107+.757*t),.263+.156*S(t*2.33),.043),.024);if(k%3===2)star(skinPoint(s*.677,-.206,.046),.097,A)});
if(k%4===1)smallSmile(W,-.257,.323,.083);
if(k%4===2)for(let j=-2;j<=2;j++)arc(G,t=>skinPoint(.128*j,-.319-.197*t,.066),.021);
if(k%4===3)gem(G,skinPoint(0,-.287,.077),.164)
}

function airform(k,g){
palette(k);pieces=[];let a=aqua,b=deep,l=light,m=gold,c=coat,d=liner,w='fff7dd',ink='14112b',bird=k===68,moth=k===66,snake=k===69,oct=k===11,jelly=k===10,wave=k===14,ice=k===43,shade=k===60,sol=k===20,moon=k===37;
const pad=(col,x,y,z,r,h=r,q=r,rz=0,n=18)=>oval(col,[x,y,z],[r,h,q],[0,0,rz],.988,n);
function line(col,fn,r,n=24){tube(col,series(n,fn),typeof r==='function'?series(n,r):r,8)}
function blade(col,p,q,r,angle=0,ridge=m){
let dv=sub(q,p),e=unit([dv[1],-dv[0],0]);
function surf(u,v){let t=u*2-1,f=Math.pow(Math.max(0,S(v*PI)),.748);return plus(lerp(p,q,v),plus(mul(e,(r*t+angle*v)*f),[0,0,(1-abs(t))*r*.427*f]))}
grid(col,6,18,surf,false);line(ridge,v=>surf(.5,v),t=>.018*(1-t)+.004,13)}
function fall(s,j,r){let path=t=>[s*(.41+j*.183+.379*S(4.31*t+j*.769)*t+j*t*.144),2.194-1.764*t+.262*S(t*6.28+j),.408*C(j*2.13+t*4.91)+.173*t];
bone('stream'+(j*2+(s>0)),()=>{line(j%2?a:c,path,t=>r*(1-t*.912),20);for(let f=1;f<=6;f++){let t=f/7,p=path(t);ring(l,plus(p,[0,0,r*(1-t)]),.051*(1-.5*t),.064*(1-.5*t),.012,[PI/2],11)}})}
group='head';place([0,4.434,.233],[g?-.106:-.054,-.067,-.057],()=>{
pad(ink,0,0,-.05,1.117,1.006,1.003,0,32);
if(oct||jelly){
pad(oct?c:b,0,.394,-.243,1.243,1.088,1.229,0,32);
for(let j=0;j<18;j++){let u=T*j/18;line(j%3?oct?a:b:l,t=>[1.249*S(u)*C(1.414*t),.453+1.065*S(t*1.41),-.245+1.231*C(u)*C(t*1.414)],.023,16);pad(j%2?l:m,1.242*S(u),.512,-.244+1.221*C(u),.062)}
if(jelly)duo(s=>{bone('fringe'+s,()=>{for(let j=0;j<4;j++)line(j%2?a:l,t=>[s*(1.041+.109*j+.146*S(t*6+j)),.352-1.587*t,.174-.266*j+.198*t],t=>.079*(1-t)+.009)})});
if(oct){ring(m,[0,.565,-.018],1.184,1.121,.062);gem(l,[0,.786,.935],.199)}
}else if(bird||moth||snake){
duo(s=>{if(moth){line(m,t=>[s*(.403+t*.722),.687+.948*t+.19*S(3.14*t),.095-.908*t],t=>.071-.04*t);pad(l,1.121*s,1.631,-.813,.111)}
if(snake){pad(a,1.05*s,.149,-.364,.741,1.326,.361,-.231*s);pad(b,1.226*s,.236,-.127,.431,.994,.216,-.23*s);
for(let j=0;j<10;j++)line(j%3?m:l,t=>[s*(1.019+.57*t),.886-j*.176+.168*t,-.005+.092*S(PI*t)],.024,9)}
if(bird)for(let j=0;j<6;j++)blade(j%2?a:c,[s*.242,.371-j*.123,.491],[s*(1.086+j*.126),1.537-.405*j,-.316],.288,-s*.282,j%2?m:l)});
if(bird)for(let j=-2;j<=2;j++)blade(j%2?a:l,[0,.455,.578],[j*.381,1.788-abs(j)*.117,-.567],.24,.113*j,m);
gem(m,[0,.661,.834],.219);gem(l,[0,.665,.946],.142)
}else if(sol||moon){halo([0,0,-.212],1.441,m,12);
if(sol)for(let j=0;j<18;j++){let u=T*j/18;blade(j%2?m:a,[1.019*S(u),1.019*C(u),-.422],[1.748*S(u+.12),1.748*C(u+.12),-.481],.129,.117,l)}
else{bone('hat',()=>{curve(c,[[0,.574,0],[-.082,1.094,0],[.369,1.589,-.146],[1.006,1.501,-.267],[1.325,.763,-.043]],[.913,.684,.446,.231,.044],24);
ring(m,[0,.717,0],1.099,.969,.094);star([1.313,.673,.064],.231,l,[],5);for(let j=0;j<5;j++)star([-.431+.238*j,1.063+.134*S(j),.599-.053*j],.082,m)})}
}else if(ice){for(let j=-4;j<=4;j++){let t=j*.316;curve(j%2?l:a,[[.838*S(t),.339,.636*C(t)],[1.22*S(t),.884,.477*C(t)],[1.862*S(t),1.838-.153*abs(j),-.288]],[.214,.178,.001],7)}}
else if(shade){pad(c,0,.054,-.267,1.369,1.341,.921,0,32);for(let j=0;j<3;j++)ring(j===0?a:c,[0,.011,.31-.09*j],1.149+.082*j,1.098+.082*j,j?.096:.046,[PI/2],45);gem(l,[0,.981,.544],.142)}
else{for(let j=-3;j<=3;j++){let path=t=>[j*.291+.428*S(t*3.4),.591+.909*t+.16*C(j),.529-1.152*t];line(j%2?a:l,path,t=>.217-.196*t);pad(w,...path(.951),.098)}}
faceArt(k)});
group='chest';
lat(c,[[1.807,.196],[2.034,.653,.491],[2.468,.781,.529],[3.166,1.263,.736],[3.446,1.397,.704],[3.65,.677,.496],[3.684,.117]],32);
for(let j=0;j<3;j++)drum(j===1?a:m,[0,2.162+.107*j,0],.769+j*.063,.095,.786+j*.065,.792,32);
duo(s=>{
for(let j=0;j<4;j++)blade(j%2?b:a,[.023*s,2.434+.173*j,.586+j*.048],[s*(.975+.127*j),2.78+.311*j,.317],.129,-.226*s,m);
if(shade||moon){for(let j=0;j<3;j++)blade(j%2?b:c,[.133*s,2.777,.64],[s*(1.474+j*.141),4.193-.297*j,-.509],.241,.124*s,m)}
if(bird||moth)bone('fin'+s,()=>{let root=[s*1.064,3.199,-.496];
if(bird){for(let j=0;j<10;j++){let q=[s*(2.873+1.089*S(.339*j)),5.783-j*.524,-.931-.116*j];blade(j%2?c:a,root,q,.361,-s*.455,j%3?m:l);blade(j%2?m:a,plus(root,[0,0,.137]),plus(lerp(root,q,.651),[0,0,.151]),.248,.076,l)}}
else{for(let section=0;section<2;section++){let n=section?7:9;
let at=(u,v)=>[s*(1.032+(section?2.118:2.571)*v*(.794+.21*S(PI*u))+.081*S(6*PI*u)*v),3.209+v*(section?-.246-1.638*u:2.738-2.934*u)+.16*S(2*PI*u)*v,-.621-.598*v+.168*S(PI*u)*v];
grid(b,38,13,at,false);for(let j=0;j<n;j++){let mid=(j+.5)/n;grid(j%3?a:d,8,10,(u,v)=>plus(at(mid+.406*(2*u-1)*Math.pow(Math.max(0,S(v*PI)),.52)/n,.121+.805*v),[0,0,.031]),false);
line(m,t=>at(j/n,t),.018,12);pad(l,...plus(at(mid,.944),[0,0,.059]),.051)}
line(m,t=>at(t,1),.046,36);let p=at(.519,.588);pad(ink,...plus(p,[0,0,.076]),.312,.389,.076);pad(a,...plus(p,[0,0,.145]),.218,.286,.055);pad(l,...plus(p,[0,0,.188]),.139,.188,.038)}
}});
});
ring(m,[0,3.092,.744],.414,.418,.067,[PI/2]);pad(b,0,3.09,.79,.365,.369,.166);star([0,3.096,.947],.277,l,[],bird?6:4);
if(snake){
group='hips';let path=t=>[1.259*S(t*6.15)*S(Math.PI*t*.886),2.083-1.852*t+.202*S(12*t),.904*S(10*t)];
line(c,path,t=>.68*(1-t)+.013,60);
for(let j=0;j<19;j++){let t=j/20,v=path(t);pad(j%4?a:m,...plus(v,[0,0,.472*(1-t)]),.451*(1-t),.216*(1-t),.235*(1-t),.263*S(j));}
}else if(oct||jelly){duo(s=>{for(let j=0;j<4;j++)fall(s,j,oct?.319:.129)})}
else if(wave||sol||ice){
for(let j=0;j<8;j++){group='stream'+j;let u=j*T/8;
if(ice){let p=[S(u)*1.108,1.113+.296*C(5*u),C(u)*1.117];curve(j%2?a:l,[plus(p,[0,.642,0]),p,plus(p,[.29*S(u),-.705,.29*C(u)])],[.026,.256,.002],7);gem(w,plus(p,[.202,.793,.036]),.096)}
else{let path=t=>[(1.041-.676*t)*S(u+3.823*t),2.04-1.882*t,(.831-.653*t)*C(u+3.823*t)];
line(j%2?a:l,path,t=>(sol?.098:.266)*(1-t*.742));if(wave)for(let n=0;n<6;n++)pad(w,...plus(path(n*.15),[.116,.159,.108]),.063);else star(path(.769),.125,m)}}
if(ice){group='hips';curve(b,[[0,2.07,0],[0,1.347,0],[0,.245,0]],[.774,.587,.014],11)}
}else {
if(moon){group='hips';line(m,t=>[1.968*S(3.481*(t-.5)),2.106-1.819*C(3.481*(t-.5)),-.37],t=>.363*S(t*PI)+.009,48)}
for(let j=0;j<10;j++){group='stream'+j;let u=T*j/10;
let at=(t,v)=>{let r=.703+(bird?.387:1.074)*v+.096*S(v*8+u);return [r*S(u+.427*(2*t-1)+.213*v),2.209-v*(1.669-.313*C(u*3))+.28*v*(2*t-1)**2,r*C(u+.427*(2*t-1)+.213*v)*.761-.396*v]};
grid(j%2?c:b,9,17,at,false);line(j%2?m:a,t=>at(t,1),.026,13);line(j%2?m:a,v=>at(.5,v),.019,14);
if(bird||moon)star(plus(at(.5,.751),[0,0,.031]),.092,l)}}
duo(s=>{let sh=[s*1.421,3.29,0],el=[s*1.95,2.59,.006],wr=s<0?[-1.84,1.89,1.052]:[1.96,2.225,1.03];
group='arm'+s;if(unpolished){beam(c,sh,el,.426,.32,20);pad(b,...el,.347)}
if(unpolished)pad(a,...sh,.568,.523,.571,-s*.214);
for(let j=0;j<3;j++)blade(j%2?a:b,[s*(1.118+j*.118),3.345,.477],[s*(1.567+j*.237),3.884-j*.215,-.156],.201,.167*s,m);
group='sleeve'+s;beam(c,el,wr,.315,.436,21);for(let j=0;j<3;j++)beam(j===1?a:m,lerp(el,wr,.491+.116*j),lerp(el,wr,.571+.116*j),.459,.476,19);
group='hand'+s;place(wr,[],()=>{if(s===-1)glove();else{pad(c,0,0,0,.464,.414,.387);for(let j=-1;j<=1;j++){pad(b,j*.231,0,.328,.139,.269,.146);gem(m,[.234*j,.032,.466],.074)}pad(c,-.31,.156,.311,.214)}});
});
group='power';if(ice)gem(l,O,.53);else if(moon)line(m,t=>[.442*C(PI*1.55*(t-.5)),.446*S(PI*1.55*(t-.5)),0],t=>.139*S(PI*t)+.003);else{pad(ink,0,0,0,.341);ring(m,O,.446,.445,.022,[1.12,0,.382]);star([0,0,.369],.227,l)}
for(let j=0;j<7;j++){group='spark'+j;star(O,.086,j%2?m:l)}
for(let j=0;j<3;j++){group='mist'+j;curve(j===0?l:a,series(12,t=>[.17*C(j*2.09+3.3*t),.804*t,.17*S(j*2.09+3.3*t)]),.018)}
return puppetPack(k,g)}

function detail(k,game){
let a=aqua,b=deep,l=light,m=gold,c=coat,w='e8f3ff',d='142033',z='596b83';
const hoop=(color,p,r,t=.024)=>ring(color,p,r,r,t,[PI/2],40);
function pin(x,y,h,r=.052){beam(z,[x,y,h-.067],[x,y,h],r*1.32,r*1.32,14);beam(d,[x,y,h],[x,y,h+.012],r*.689,r*.689,6)}
if(k===6){
group='chest';hoop(d,[0,3.005,1.071],.426,.043);hoop(w,[0,3.005,1.085],.376,.013);
bone('motor',()=>{for(let j=0;j<20;j++){let u=T*j/20;beam(j%5?z:l,[.288*C(u),3+.288*S(u),1.143],[.353*C(u),3+.353*S(u),1.143],.017)}});
duo(s=>{group='chest';
for(let j=0;j<3;j++){let y=3.006-.093*j;curve(d,[[s*.611,y,.961],[s*.912,y+.088,.895],[s*1.047,y+.153,.828]],.019)}
curve('5a7099',[[s*.165,3.374,.914],[s*.439,3.586,.749],[s*1.183,3.462,.777]],.019);
pin(s*.461,3.45,.889);pin(s*1.079,3.354,.846);
for(let j=0;j<4;j++){let x=s*(.361+.099*j);curve(j===1?l:d,[[x,2.71,.49],[x+s*.121,2.54,.717],[x+s*.089,2.226,.716],[x,2.158,.563]],.034)}
for(let j=0;j<3;j++){let x=s*(.613+.184*j);curve(j===1?a:d,[[x,3.649,-.859],[x,3.783,-.99],[x,3.689,-1.223],[x,3.337,-1.22]],.045)}
group='arm'+s;
place([s*1.624,3.466,0],[0,0,-s*.32],()=>{
for(let j of [-1,1]){pin(.427*j,-.194,.684,.038);pin(.427*j,.217,.67,.038)}
for(let j=0;j<4;j++)block(j===0?l:d,[s*.609,.201-j*.108,.043],.047,.053,.546,[.15,0,0]);
for(let j=0;j<3;j++)block(j===1?z:a,[.161*(j-1),.421,-.048],.072,.062,.649)});
group='shin'+s;for(let j=0;j<3;j++)block(j===0?l:d,[s*.692,1.107-.121*j,.677+s*.11],.347,.043,.088,[0,.23*s,0]);
group='foot'+s;for(let j=0;j<3;j++)block(d,[s*1.107,.247,s*.11+.031+j*.169],.114,.132,.034,[.257,.23*s,0]);
group='head';
for(let j=0;j<8;j++){let t=T*j/8;beam(j%2?l:z,[1.382*s,4.461+.352*C(t),.232+.349*S(t)],[1.433*s,4.461+.352*C(t),.232+.349*S(t)],.039)}
});
group='nozzle';place([1.96,2.225,1.03],[-.096,.052,0],()=>{
for(let [r,h,col] of [[.536,1.037,z],[.441,1.069,d],[.31,1.093,a],[.241,1.123,l],[.132,1.133,w]])hoop(col,[0,0,h],r,.026);
for(let j=0;j<16;j++){let u=T*j/16;beam(j%2?z:m,[.448*C(u),.448*S(u),1.087],[.501*C(u),.501*S(u),1.087],.022)};
beam(d,[0,0,1.048],[0,0,1.121],.202,.202,32);beam(l,[0,0,1.118],[0,0,1.138],.104,.104,32)});
}
if(k===52){duo(s=>{group='arm'+s;
for(let j=0;j<4;j++){let x=s*(1.388+j*.194);curve(j%2?'fc5919':'ffb535',[[x,3.759,.66],[x+.064,3.542,.787],[x-.038,3.401,.856],[x+.041,3.211,.674]],[.004,.032,.016,.003])}
group='chest';for(let j=0;j<4;j++){curve('ff8d1b',[[s*.265,2.299+j*.324,.978],[s*.508,2.193+j*.324,.887],[s*.771,2.302+j*.324,.833]],[.009,.025,.003])}})}
if(k===23){for(let j=0;j<9;j++){group='stream'+j;let t=T*j/9;star([1.507*S(t),1.978+.622*C(t*2),1.076*C(t)],.058+.047*S(j)**2,j%2?l:m);star([1.321*S(t),2.253+.117*C(t*2),1.219*C(t)],.032,w)}}
if(k===75){group='chest';duo(s=>{for(let j=0;j<6;j++)beam(w,[s*(.614+j*.062),3.487-.032*j,.861],[s*(.639+j*.062),3.491-.032*j,.863],.01)})}
if(k===80||k===82)duo(s=>{group='arm'+s;place([1.42*s,3.29,-.008],[0,0,-.316*s],()=>{for(let u of [-1,1])for(let v of [-1,1])pin(.488*u,.438*v,.684,.04);for(let j=-2;j<=2;j++)block(d,[j*.138,.611,0],.061,.046,.727)})})
}

function exportMotion(model){
let doc={asset:{version:'2.0',generator:'Conscious Knowledge / NightFliCK'},scene:0,scenes:[{nodes:[0]}],nodes:[{name:"Personagem",children:[]}],meshes:[],materials:[],animations:[],buffers:[{byteLength:0}],bufferViews:[],accessors:[]},chunks=[],total=0;
function put(values,type,index=false,geo=false){
let a=index?new Uint32Array(values):new Float32Array(values),n={SCALAR:1,VEC3:3,VEC4:4}[type],min=Array(n).fill(Infinity),max=Array(n).fill(-Infinity);
for(let i=0;i<a.length;i++){let v=a[i];if(!Number.isFinite(v))throw Error('Amostra inválida');min[i%n]=Math.min(min[i%n],v);max[i%n]=Math.max(max[i%n],v)}
let j=chunks.length;doc.bufferViews.push({buffer:0,byteOffset:total,byteLength:a.byteLength,...(geo?{target:index?34963:34962}:{})});
doc.accessors.push({bufferView:j,componentType:index?5125:5126,count:a.length/n,type,min,max});total+=a.byteLength;chunks.push(new Uint8Array(a.buffer));return j}
let mats=new Map(),groups=model.ids.map(()=>new Map()),centres=[];
for(let i=0;i<model.idx.length;i+=3){
let a=model.idx[i],m=model.mat[a],table=groups[model.joints[a]];
if(!mats.has(m)){let rgb=color(m).map(x=>Math.pow(x/255,2.2)),metal=[gold,bronze,steel].includes(m),emit=[fire,sun,light,'fff6c9','fffafa'].includes(m);
mats.set(m,doc.materials.length);doc.materials.push({name:'#'+m,doubleSided:true,pbrMetallicRoughness:{baseColorFactor:rgb.concat(1),metallicFactor:metal?.63:.054,roughnessFactor:metal?.28:.516},emissiveFactor:emit?rgb:[0,0,0]})}
if(!table.has(m))table.set(m,{pos:[],norm:[],idx:[],ids:new Map()});let part=table.get(m);
for(let j=0;j<3;j++){let q=model.idx[i+j];if(!part.ids.has(q)){part.ids.set(q,part.ids.size);part.pos.push(...model.bindPos.subarray(q*3,q*3+3));let n=model.bindNorm.subarray(q*3,q*3+3);part.norm.push(...(dot(n,n)>.1?n:[0,1,0]))}part.idx.push(part.ids.get(q))}}
for(let [i,id] of model.ids.entries()){
let center=[0,0,0],cnt=0,primitives=[];
for(let part of groups[i].values()){part.pos.forEach((v,j)=>center[j%3]+=v);cnt+=part.pos.length/3}
center=mul(center,1/cnt);centres.push(center);
for(let [m,part] of groups[i])primitives.push({attributes:{POSITION:put(part.pos.map((x,j)=>x-center[j%3]),'VEC3',false,true),NORMAL:put(part.norm,'VEC3',false,true)},indices:put(part.idx,'SCALAR',true,true),material:mats.get(m)});
doc.nodes[0].children.push(i+1);doc.nodes.push({name:id,mesh:i});doc.meshes.push({name:id,primitives})}
function quat(a,b,c){
let x,y,z,w,trace=a[0]+b[1]+c[2];
if(trace>0){let t=Math.sqrt(1+trace)*2;w=t/4;x=(b[2]-c[1])/t;y=(c[0]-a[2])/t;z=(a[1]-b[0])/t}
else if(a[0]>b[1]&&a[0]>c[2]){let t=Math.sqrt(1+a[0]-b[1]-c[2])*2;x=t/4;y=(b[0]+a[1])/t;z=(c[0]+a[2])/t;w=(b[2]-c[1])/t}
else if(b[1]>c[2]){let t=Math.sqrt(1+b[1]-a[0]-c[2])*2;x=(b[0]+a[1])/t;y=t/4;z=(c[1]+b[2])/t;w=(c[0]-a[2])/t}
else{let t=Math.sqrt(1+c[2]-a[0]-b[1])*2;x=(c[0]+a[2])/t;y=(c[1]+b[2])/t;z=t/4;w=(a[1]-b[0])/t}
return mul([x,y,z,w],1/Math.hypot(x,y,z,w))}
for(let [id,[name,length]] of clips.entries()){
let n=Math.ceil(length*30),clock=series(n,t=>t*length),input=put(clock,'SCALAR'),tracks=groups.map(()=>({translation:[],rotation:[],scale:[]})),anim={name,samplers:[],channels:[]};
for(let t of clock){animate(model,t,id,t);
for(let i=0;i<tracks.length;i++){
let m=model.matrices.subarray(i*16,i*16+16),a=vector(m,AX[0]),b=vector(m,AX[1]),c=vector(m,AX[2]),u=unit(a),w=unit(cross(u,b)),v=cross(w,u),q=quat(u,v,w),tb=tracks[i];
let rot0=tb.rotation,r=rot0.length;if(r&&q.reduce((s,x,j)=>s+x*rot0[r-4+j],0)<0)q=mul(q,-1);
tb.translation.push(...point(m,centres[i]));tb.rotation.push(...q);tb.scale.push(Math.hypot(...a),Math.hypot(...b),Math.hypot(...c))
}}
for(let [i,tb] of tracks.entries())for(let [path,values] of Object.entries(tb)){
let count=path==='rotation'?4:3;
if(!id)doc.nodes[i+1][path]=values.slice(0,count);
if(values.every((v,i)=>Math.abs(v-values[i%count])<.000001)&&values.slice(0,count).every((v,j)=>Math.abs(v-doc.nodes[i+1][path][j])<.000001))continue;
anim.channels.push({sampler:anim.samplers.length,target:{node:i+1,path}});anim.samplers.push({input,output:put(values,count===4?'VEC4':'VEC3'),interpolation:'LINEAR'})}
doc.animations.push(anim)}
doc.buffers[0].byteLength=total;let j=new TextEncoder().encode(JSON.stringify(doc)),len=(j.length+3)&~3,result=new Uint8Array(total+len+28);result.fill(32,20,20+len);new Uint32Array(result.buffer,0,5).set([0x46546c67,2,result.length,len,0x4e4f534a]);result.set(j,20);new Uint32Array(result.buffer,20+len,2).set([total,0x004e4942]);let offset=len+28;for(let a of chunks){result.set(a,offset);offset+=a.length}return result}

