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
function oval(m,p,d,r=[],k=1,n=16){place(p,r,()=>grid(m,n,Math.max(6,n>>1),(u,v)=>{let t=PI*(v-.5),a=pw(C(t),k);return [d[0]*a*pw(S(u*T),k),d[1]*pw(S(t),k),d[2]*a*pw(C(u*T),k)]}))}
function drum(m,p,r,h,rb=r,z=1,n=24,k=1,turn=[]){place(p,turn,()=>{let a=h/2,e=Math.min(a*.26,r*.08);lat(m,[[-a,0,0],[-a,rb-e,(rb-e)*z],[-a+e,rb,rb*z],[a-e,r,r*z],[a,r-e,(r-e)*z],[a,0,0]],n,k)})}
function block(m,p,w,h,d,r=[],k=.14){drum(m,p,w/2,h,w/2,d/w,12,k,r)}
function beam(m,a,b,r,s=r,n=12){let v=sub(b,a),h=Math.hypot(...v);place(lerp(a,b,.5),[Math.acos(v[1]/h),Math.atan2(v[0],v[2]),0],()=>drum(m,[0,0,0],s,h,r,1,n))}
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
