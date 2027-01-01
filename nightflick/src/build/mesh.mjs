import {MeshoptSimplifier as MS} from 'meshoptimizer';
await MS.ready;
const {ceil,max,min,abs,hypot}=Math;
// Surface nets em banda estreita + projeção de Newton + simplificação guiada por normais
export function meshSDF(f,o={}){
 const h=f.h||o.h||.014,b=f.b,m=h*2.2,N=f.N?f.N.map(n=>n-1):[0,1,2].map(i=>max(3,ceil((b[i+3]-b[i]+2*m)/h))),O=f.org||[b[0]-m,b[1]-m,b[2]-m];
 const [nx,ny,nz]=N,sx=nx+1,sy=ny+1,sz=nz+1;if(sx*sy*sz>4e7)throw Error('grade enorme '+N);
 const V=new Float32Array(sx*sy*sz).fill(1e3),K=8,R=K*h*.87*(o.larga?3:1.5)+h;const act=[];
 for(let k=0;k<nz;k+=K)for(let j=0;j<ny;j+=K)for(let i=0;i<nx;i+=K){
  const d=f(O[0]+(i+K/2)*h,O[1]+(j+K/2)*h,O[2]+(k+K/2)*h);if(abs(d)>R&&!(f.grade&&d<0))continue;act.push([i,j,k]);
  for(let c=k;c<=min(k+K,nz);c++)for(let q=j;q<=min(j+K,ny);q++)for(let a=i;a<=min(i+K,nx);a++){const id=a+sx*(q+sy*c);if(V[id]===1e3)V[id]=f(O[0]+a*h,O[1]+q*h,O[2]+c*h)}}
 const id=new Map(),P=[],I=[];const ce=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 const g=(i,j,k)=>V[i+sx*(j+sy*k)];
 for(const [bi,bj,bk] of act)for(let k=bk;k<min(bk+K,nz);k++)for(let j=bj;j<min(bj+K,ny);j++)for(let i=bi;i<min(bi+K,nx);i++){
  const c=[g(i,j,k),g(i+1,j,k),g(i,j+1,k),g(i+1,j+1,k),g(i,j,k+1),g(i+1,j,k+1),g(i,j+1,k+1),g(i+1,j+1,k+1)];
  let s=0;for(let q=0;q<8;q++)if(c[q]<0)s++;if(!s||s===8||c.some(v=>v===1e3))continue;
  let x=0,y=0,z=0,n=0;for(const [a,e] of ce)if((c[a]<0)!==(c[e]<0)){const t=c[a]/(c[a]-c[e]);x+=(a&1)+((e&1)-(a&1))*t;y+=(a>>1&1)+((e>>1&1)-(a>>1&1))*t;z+=(a>>2&1)+((e>>2&1)-(a>>2&1))*t;n++}
  id.set(i+sx*(j+sy*k),P.length/3);P.push(O[0]+(i+x/n)*h,O[1]+(j+y/n)*h,O[2]+(k+z/n)*h)}
 const quad=(a,b,c,d,fl)=>{if(a===undefined||b===undefined||c===undefined||d===undefined)return;fl?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(const [bi,bj,bk] of act)for(let k=max(bk,1);k<min(bk+K,nz);k++)for(let j=max(bj,1);j<min(bj+K,ny);j++)for(let i=max(bi,1);i<min(bi+K,nx);i++){
  const v=g(i,j,k),q=i+sx*(j+sy*k);if(v===1e3)continue;
  if((v<0)!==(g(i+1,j,k)<0)&&g(i+1,j,k)!==1e3)quad(id.get(q-sx-sx*sy),id.get(q-sx*sy),id.get(q),id.get(q-sx),v<0);
  if((v<0)!==(g(i,j+1,k)<0)&&g(i,j+1,k)!==1e3)quad(id.get(q-1-sx*sy),id.get(q-1),id.get(q),id.get(q-sx*sy),v<0);
  if((v<0)!==(g(i,j,k+1)<0)&&g(i,j,k+1)!==1e3)quad(id.get(q-1-sx),id.get(q-sx),id.get(q),id.get(q-1),v<0)}
 const nv=P.length/3,Q=new Float32Array(P),Nn=new Float32Array(P.length),e=h*.35;if(!nv)return {pos:Q,nor:Nn,idx:new Uint32Array(0)};
 for(let i=0;i<nv;i++){let x=Q[i*3],y=Q[i*3+1],z=Q[i*3+2],a=0,b=1,c=0;
  for(let t=f.grade?1:0;t<3;t++){a=f(x+e,y,z)-f(x-e,y,z);b=f(x,y+e,z)-f(x,y-e,z);c=f(x,y,z+e)-f(x,y,z-e);const l=hypot(a,b,c)||1;a/=l;b/=l;c/=l;if(t<2){const d=f(x,y,z)/max(l/(2*e),.35),w=max(-h*.6,min(h*.6,d));x-=a*w;y-=b*w;z-=c*w}}
  Q[i*3]=x;Q[i*3+1]=y;Q[i*3+2]=z;Nn[i*3]=a;Nn[i*3+1]=b;Nn[i*3+2]=c}
 let M={pos:Q,nor:Nn,idx:new Uint32Array(I)};M=simp(M,o.err??.0022,o.max,o.nw??.35);return o.flat?flat(M):M}
export function simp(M,err,mx,nw=.35){if(!M.idx.length)return M;
 let [r]=MS.simplifyWithAttributes(M.idx,M.pos,3,M.nor,3,[nw*err*4,nw*err*4,nw*err*4],null,mx?mx*3:0,mx?1:err,['ErrorAbsolute','Prune']);
 return compact({pos:M.pos,nor:M.nor,idx:r})}
export function compact(M){const m=new Map(),p=[],n=[],x=[];for(const i of M.idx){let j=m.get(i);if(j===undefined){j=m.size;m.set(i,j);p.push(M.pos[i*3],M.pos[i*3+1],M.pos[i*3+2]);n.push(M.nor[i*3],M.nor[i*3+1],M.nor[i*3+2])}x.push(j)}return {pos:new Float32Array(p),nor:new Float32Array(n),idx:new Uint32Array(x)}}
export function flat(M){const p=[],n=[],I=[];for(let t=0;t<M.idx.length;t+=3){const v=[0,1,2].map(k=>{const i=M.idx[t+k]*3;return [M.pos[i],M.pos[i+1],M.pos[i+2]]}),a=v[1].map((q,i)=>q-v[0][i]),b=v[2].map((q,i)=>q-v[0][i]);let c=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l=hypot(...c);if(l<1e-10)continue;c=c.map(q=>q/l);for(const q of v){I.push(p.length/3);p.push(...q);n.push(...c)}}return {pos:new Float32Array(p),nor:new Float32Array(n),idx:new Uint32Array(I),flat:1}}
export function normals(M,crease){const n=new Float32Array(M.pos.length),p=M.pos,I=M.idx;for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,u=[p[b]-p[a],p[b+1]-p[a+1],p[b+2]-p[a+2]],v=[p[c]-p[a],p[c+1]-p[a+1],p[c+2]-p[a+2]],q=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];for(const i of [a,b,c])for(let k=0;k<3;k++)n[i+k]+=q[k]}for(let i=0;i<n.length;i+=3){const l=hypot(n[i],n[i+1],n[i+2])||1;n[i]/=l;n[i+1]/=l;n[i+2]/=l}M.nor=n;return M}
// lâmina com espessura: fn(u,v)->[x,y,z], th(u,v) espessura
// so: 1 = só a face de fora (com as bordas), -1 = só a face de dentro. Forro e pano em faces únicas nunca aparecem um através do outro
export function sheet(fn,nu,nv,th=.012,so=0){const t=typeof th==='function'?th:()=>th,P=[],e=1e-3,G=(u,v)=>{const a=fn(min(u+e,1),v),b=fn(max(u-e,0),v),c=fn(u,min(v+e,1)),d=fn(u,max(v-e,0)),p=a.map((x,i)=>x-b[i]),q=c.map((x,i)=>x-d[i]);const n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l=hypot(...n)||1;return n.map(x=>x/l)};
 const I=[],w=nu+1,N=w*(nv+1);for(const s of [1,-1])for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=fn(u,v),n=G(u,v),h=t(u,v)/2*s;P.push(p[0]+n[0]*h,p[1]+n[1]*h,p[2]+n[2]*h)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*w+i;if(so>=0)I.push(a,a+1,a+w+1,a,a+w+1,a+w);const b=a+N;if(so<=0)I.push(b,b+w+1,b+1,b,b+w,b+w+1)}
 const M=normals({pos:new Float32Array(P),idx:new Uint32Array(I)});// bordas próprias (duras)
 const p=[...M.pos],n=[...M.nor],X=[...M.idx];const rim=(l,r)=>{for(let i=0;i<l.length-1;i++){const q=[l[i],l[i+1],l[i+1]+N,l[i]+N];const v=q.map(k=>[p[k*3],p[k*3+1],p[k*3+2]]);const a=v[1].map((x,k)=>x-v[0][k]),b=v[3].map((x,k)=>x-v[0][k]);let c=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],L=hypot(...c)||1;c=c.map(x=>x/L*(r?1:-1));const o=p.length/3;v.forEach(z=>{p.push(...z);n.push(...c)});r?X.push(o,o+1,o+2,o,o+2,o+3):X.push(o,o+2,o+1,o,o+3,o+2)}};
 const rg=(k,f)=>Array.from({length:k+1},(_,i)=>f(i));if(so>=0){rim(rg(nu,i=>i),false);rim(rg(nu,i=>nv*w+i),true);rim(rg(nv,j=>j*w),true);rim(rg(nv,j=>j*w+nu),false)}
 return {pos:new Float32Array(p),nor:new Float32Array(n),idx:new Uint32Array(X)}}
// torno facetado (gemas/cristais): perfil [[r,y],...], n lados
export function lathe(pr,n,o={}){const P=[],I=[];const m=pr.length,j=o.jit||(()=>1);for(let i=0;i<m;i++)for(let k=0;k<n;k++){const a=(k+(o.st&&i%2?.5:0))/n*2*Math.PI+(o.a||0),q=j(i,k);P.push(pr[i][0]*Math.sin(a)*q*(o.sx||1),pr[i][1],pr[i][0]*Math.cos(a)*q*(o.sz||1))}
 for(let i=0;i<m-1;i++)for(let k=0;k<n;k++){const a=i*n+k,b=i*n+(k+1)%n,c=a+n,d=b+n;I.push(a,b,d,a,d,c)}
 const M={pos:new Float32Array(P),idx:new Uint32Array(I)};return o.smooth?normals(M):flat(M)}
export function xf(M,m,neg){const p=new Float32Array(M.pos.length),n=new Float32Array(M.pos.length),e=m.elements;for(let i=0;i<p.length;i+=3){const x=M.pos[i],y=M.pos[i+1],z=M.pos[i+2],a=M.nor[i],b=M.nor[i+1],c=M.nor[i+2];p[i]=e[0]*x+e[4]*y+e[8]*z+e[12];p[i+1]=e[1]*x+e[5]*y+e[9]*z+e[13];p[i+2]=e[2]*x+e[6]*y+e[10]*z+e[14];const s=e[0]**2+e[1]**2+e[2]**2,t=e[4]**2+e[5]**2+e[6]**2,r=e[8]**2+e[9]**2+e[10]**2;let u=e[0]*a/s+e[4]*b/t+e[8]*c/r,v=e[1]*a/s+e[5]*b/t+e[9]*c/r,w=e[2]*a/s+e[6]*b/t+e[10]*c/r;const l=hypot(u,v,w)||1;n[i]=u/l;n[i+1]=v/l;n[i+2]=w/l}
 const I=new Uint32Array(M.idx);if(m.determinant()<0)for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}return {pos:p,nor:n,idx:I,flat:M.flat}}
export function join(l){l=l.flat();let a=0,b=0;for(const m of l){a+=m.pos.length;b+=m.idx.length}const p=new Float32Array(a),n=new Float32Array(a),I=new Uint32Array(b);a=b=0;for(const m of l){p.set(m.pos,a);n.set(m.nor,a);for(let i=0;i<m.idx.length;i++)I[b+i]=m.idx[i]+a/3;a+=m.pos.length;b+=m.idx.length}return {pos:p,nor:n,idx:I,flat:l[0]?.flat}}
