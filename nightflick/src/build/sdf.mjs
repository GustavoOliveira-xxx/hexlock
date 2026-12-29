// Escultura volumétrica: campos de distância compostos por closures (x,y,z)->d, com caixa .b
const {min,max,abs,sqrt,sin,cos,PI,floor,atan2,hypot,exp}=Math;
export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const mk=(f,b)=>{f.b=b;return f};
const ub=(...l)=>[min(...l.map(b=>b[0])),min(...l.map(b=>b[1])),min(...l.map(b=>b[2])),max(...l.map(b=>b[3])),max(...l.map(b=>b[4])),max(...l.map(b=>b[5]))];
const ib=(a=BIG,b=BIG)=>[max(a[0],b[0]),max(a[1],b[1]),max(a[2],b[2]),min(a[3],b[3]),min(a[4],b[4]),min(a[5],b[5])];
const gb=(b,r)=>[b[0]-r,b[1]-r,b[2]-r,b[3]+r,b[4]+r,b[5]+r];
export const BIG=[-9,-9,-9,9,9,9];
// ---------- primitivas
export const S=(r,x=0,y=0,z=0)=>mk((a,b,c)=>hypot(a-x,b-y,c-z)-r,[x-r,y-r,z-r,x+r,y+r,z+r]);
export const E=(rx,ry,rz,x=0,y=0,z=0)=>mk((a,b,c)=>{a-=x;b-=y;c-=z;const u=a/rx,v=b/ry,w=c/rz,k0=sqrt(u*u+v*v+w*w),p=u/rx,q=v/ry,r=w/rz,k1=sqrt(p*p+q*q+r*r);return k1<1e-6?-min(rx,ry,rz):k0*(k0-1)/k1},[x-rx,y-ry,z-rz,x+rx,y+ry,z+rz]);
export const B=(hx,hy,hz,r=.02,x=0,y=0,z=0)=>mk((a,b,c)=>{const u=abs(a-x)-hx+r,v=abs(b-y)-hy+r,w=abs(c-z)-hz+r;return hypot(max(u,0),max(v,0),max(w,0))+min(max(u,v,w),0)-r},[x-hx,y-hy,z-hz,x+hx,y+hy,z+hz]);
export const Cap=(p,q,r1,r2=r1)=>{const [ax,ay,az]=p,bx=q[0]-ax,by=q[1]-ay,bz=q[2]-az,l2=bx*bx+by*by+bz*bz||1e-9,m=max(r1,r2);
 return mk((x,y,z)=>{x-=ax;y-=ay;z-=az;let t=(x*bx+y*by+z*bz)/l2;t=t<0?0:t>1?1:t;x-=bx*t;y-=by*t;z-=bz*t;return sqrt(x*x+y*y+z*z)-(r1+(r2-r1)*t)},[min(p[0],q[0])-m,min(p[1],q[1])-m,min(p[2],q[2])-m,max(p[0],q[0])+m,max(p[1],q[1])+m,max(p[2],q[2])+m])};
export const Cyl=(r,h,rd=.01,x=0,y=0,z=0)=>mk((a,b,c)=>{const u=hypot(a-x,c-z)-r+rd,v=abs(b-y)-h+rd;return min(max(u,v),0)+hypot(max(u,0),max(v,0))-rd},[x-r,y-h,z-r,x+r,y+h,z+r]);
export const Tor=(R,r,x=0,y=0,z=0,ry=r)=>mk((a,b,c)=>{const u=hypot(a-x,c-z)-R,v=(b-y)*(r/ry);return (hypot(u,v)-r)*(ry<r?ry/r:1)},[x-R-r,y-ry,z-R-r,x+R+r,y+ry,z+R+r]);
export const Pl=(nx,ny,nz,d)=>{const l=hypot(nx,ny,nz);nx/=l;ny/=l;nz/=l;return mk((x,y,z)=>x*nx+y*ny+z*nz-d,BIG)}; // dentro = abaixo do plano
// ---------- operações
export const U=(...f)=>{f=f.flat().filter(Boolean);if(f.length===1)return f[0];const bs=f.map(g=>g.b),n=f.length;return mk((x,y,z)=>{let d=1e9;for(let i=0;i<n;i++){const b=bs[i];const u=max(b[0]-x,x-b[3],0),v=max(b[1]-y,y-b[4],0),w=max(b[2]-z,z-b[5],0);if(u+v+w>0&&u*u+v*v+w*w>=d*d&&d>0)continue;const e=f[i](x,y,z);if(e<d)d=e}return d},ub(...bs))};
export const SU=(k,...f)=>{f=f.flat().filter(Boolean);const n=f.length;return mk((x,y,z)=>{let d=f[0](x,y,z);for(let i=1;i<n;i++){const e=f[i](x,y,z),h=max(k-abs(d-e),0)/k;d=min(d,e)-h*h*k*.25}return d},gb(ub(...f.map(g=>g.b)),k*.12))};
export const D=(a,...b)=>{b=b.flat();return mk((x,y,z)=>{let d=a(x,y,z);for(const g of b)d=max(d,-g(x,y,z));return d},a.b)};
export const SD=(k,a,...b)=>{b=b.flat();return mk((x,y,z)=>{let d=a(x,y,z);for(const g of b){const e=-g(x,y,z),h=max(k-abs(d-e),0)/k;d=max(d,e)+h*h*k*.25}return d},a.b)};
export const I=(a,...b)=>{b=b.flat();return mk((x,y,z)=>{let d=a(x,y,z);for(const g of b)d=max(d,g(x,y,z));return d},b.reduce((p,g)=>ib(p,g.b),a.b))};
export const SI=(k,a,...b)=>{b=b.flat();return mk((x,y,z)=>{let d=a(x,y,z);for(const g of b){const e=g(x,y,z),h=max(k-abs(d-e),0)/k;d=max(d,e)+h*h*k*.25}return d},b.reduce((p,g)=>ib(p,g.b),a.b))};
export const at=(f,x=0,y=0,z=0)=>mk((a,b,c)=>f(a-x,b-y,c-z),[f.b[0]+x,f.b[1]+y,f.b[2]+z,f.b[3]+x,f.b[4]+y,f.b[5]+z]);
const eul=(rx,ry,rz)=>{const a=cos(rx),b=sin(rx),c=cos(ry),d=sin(ry),e=cos(rz),f=sin(rz);// XYZ como three.js
 return [c*e,-c*f,d,a*f+b*e*d,a*e-b*f*d,-b*c,b*f-a*e*d,b*e+a*f*d,a*c]};
const tb=(b,m,t=[0,0,0])=>{const o=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<8;i++){const x=b[i&1?3:0],y=b[i&2?4:1],z=b[i&4?5:2];for(let j=0;j<3;j++){const v=m[j*3]*x+m[j*3+1]*y+m[j*3+2]*z+t[j];o[j]=min(o[j],v);o[j+3]=max(o[j+3],v)}}return o};
export const rot=(f,rx=0,ry=0,rz=0)=>{const m=eul(rx,ry,rz);return mk((x,y,z)=>f(m[0]*x+m[3]*y+m[6]*z,m[1]*x+m[4]*y+m[7]*z,m[2]*x+m[5]*y+m[8]*z),tb(f.b,m))};
export const rx=(f,a)=>rot(f,a,0,0), ry=(f,a)=>rot(f,0,a,0), rz=(f,a)=>rot(f,0,0,a);
export const sc=(f,s)=>mk((x,y,z)=>f(x/s,y/s,z/s)*s,f.b.map(v=>v*s));
export const sc3=(f,a,b,c)=>{const m=min(a,b,c);return mk((x,y,z)=>f(x/a,y/b,z/c)*m,[f.b[0]*a,f.b[1]*b,f.b[2]*c,f.b[3]*a,f.b[4]*b,f.b[5]*c])};
export const mir=f=>mk((x,y,z)=>f(x<0?-x:x,y,z),[-max(abs(f.b[0]),abs(f.b[3])),f.b[1],f.b[2],max(abs(f.b[0]),abs(f.b[3])),f.b[4],f.b[5]]); // simetria
export const flipX=f=>mk((x,y,z)=>f(-x,y,z),[-f.b[3],f.b[1],f.b[2],-f.b[0],f.b[4],f.b[5]]);
export const off=(f,r)=>mk((x,y,z)=>f(x,y,z)-r,gb(f.b,r));
export const shell=(f,t)=>mk((x,y,z)=>abs(f(x,y,z))-t,gb(f.b,t));
export const dis=(f,g,p=.05)=>mk((x,y,z)=>f(x,y,z)-g(x,y,z),gb(f.b,p)); // deslocamento: g>0 cresce
export const groove=(f,g,w=.012,d=.012)=>mk((x,y,z)=>{const u=g(x,y,z)/w;return f(x,y,z)+(u*u<9?d*exp(-u*u):0)},f.b);
export const radial=(f,n,off0=0)=>{const a=2*PI/n,r=max(hypot(f.b[3],f.b[5]),hypot(f.b[0],f.b[2]),hypot(f.b[3],f.b[2]),hypot(f.b[0],f.b[5]));return mk((x,y,z)=>{let t=atan2(x,z)-off0;t-=a*Math.round(t/a);const q=hypot(x,z);return f(q*sin(t),y,q*cos(t))},[-r,f.b[1],-r,r,f.b[4],r])}; // cópias em torno de Y (molde em +Z)
export const twist=(f,k)=>{const r=max(...f.b.map(abs));return mk((x,y,z)=>{const c=cos(k*y),s=sin(k*y);return f(c*x-s*z,y,s*x+c*z)*.8},[-r,f.b[1],-r,r,f.b[4],r])};
export const spl=(pts,n=6)=>{const o=[],P=i=>pts[clamp(i,0,pts.length-1)];for(let i=0;i<pts.length-1;i++)for(let j=0;j<n;j++){const t=j/n,a=P(i-1),b=P(i),c=P(i+1),d=P(i+2);o.push(b.map((_,k)=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)))}o.push([...pts.at(-1)]);return o};
// tubo orgânico: pontos [x,y,z,r]; k funde os segmentos
export const Tube=(pts,n=5)=>{const s=n>1?spl(pts,n):pts,m=s.length-1;const b=ub(...s.map(p=>[p[0]-p[3],p[1]-p[3],p[2]-p[3],p[0]+p[3],p[1]+p[3],p[2]+p[3]]));
 return mk((x,y,z)=>{let d=1e9;for(let i=0;i<m;i++){const a=s[i],e=s[i+1],bx=e[0]-a[0],by=e[1]-a[1],bz=e[2]-a[2],l=bx*bx+by*by+bz*bz||1e-9;const px=x-a[0],py=y-a[1],pz=z-a[2];let t=(px*bx+py*by+pz*bz)/l;t=t<0?0:t>1?1:t;const u=px-bx*t,v=py-by*t,w=pz-bz*t,q=sqrt(u*u+v*v+w*w)-(a[3]+(e[3]-a[3])*t);if(q<d)d=q}return d},b)};
// loft: perfis [y, rx, rz, zoff=0, xoff=0] com seção superelíptica n
export const Loft=(pr,n=2,cap=.03)=>{pr=pr.map(p=>[p[0],p[1],p[2]??p[1],p[3]??0,p[4]??0]).sort((a,b)=>a[0]-b[0]);const N=pr.length,y0=pr[0][0],y1=pr[N-1][0],e=1/n;
 const X=max(...pr.map(p=>p[1]+abs(p[4]))),Z=max(...pr.map(p=>p[2]+abs(p[3])));const o=[0,0,0,0,0];
 const q=(y)=>{y=clamp(y,y0,y1);let i=0;while(i<N-2&&y>pr[i+1][0])i++;const b=pr[i],c=pr[i+1],a=pr[i?i-1:0],d=pr[i+2<N?i+2:N-1],h=c[0]-b[0]||1e-6,t=(y-b[0])/h,t2=t*t,t3=t2*t;
  for(let k=1;k<5;k++){const m0=i?(c[k]-a[k])/(c[0]-a[0])*h:c[k]-b[k],m1=i+2<N?(d[k]-b[k])/(d[0]-b[0])*h:c[k]-b[k];o[k]=(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*c[k]+(t3-t2)*m1}return o};
 return mk((x,y,z)=>{q(y);const a=max(o[1],.004),b=max(o[2],.004),u=abs(x-o[4])/a,v=abs(z-o[3])/b;let r=n===2?sqrt(u*u+v*v):Math.pow(Math.pow(u,n)+Math.pow(v,n),e);
  const g=n===2?(r>1e-5?sqrt((u/a)**2+(v/b)**2)/r:1/min(a,b)):(r>1e-3?hypot(Math.pow(u/r,n-1)/a,Math.pow(v/r,n-1)/b):1/min(a,b));
  const s=(r-1)/max(g,.4),w=max(y0-y,y-y1),h=max(cap-abs(s-w),0)/cap;return (cap>0?max(s,w)+h*h*cap*.25:max(s,w))*.92},[-X,y0,-Z,X,y1,Z])};
// ---------- formas 2D (x,y)->d
export const poly=(p,r=0)=>{const n=p.length,xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);const f=(x,y)=>{let d=1e9,s=1;for(let i=0,j=n-1;i<n;j=i++){const ax=p[i][0],ay=p[i][1],ex=p[j][0]-ax,ey=p[j][1]-ay,wx=x-ax,wy=y-ay,t=clamp((wx*ex+wy*ey)/(ex*ex+ey*ey||1e-9)),bx=wx-ex*t,by=wy-ey*t;d=min(d,bx*bx+by*by);const c1=y>=ay,c2=y<p[j][1],c3=ex*wy>ey*wx;if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s}return s*sqrt(d)-r};f.b=[min(...xs)-r,min(...ys)-r,max(...xs)+r,max(...ys)+r];return f};
export const cpoly=(p,n=6,r=0)=>{const N=p.length,o=[];for(let i=0;i<N;i++)for(let j=0;j<n;j++){const t=j/n,a=p[(i+N-1)%N],b=p[i],c=p[(i+1)%N],d=p[(i+2)%N];o.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)))}return poly(o,r)}; // contorno curvo
export const circ=(r,x=0,y=0,sx=1)=>{const f=(a,b)=>(hypot((a-x)/sx,b-y)-r)*min(1,sx);f.b=[x-r*sx,y-r,x+r*sx,y+r];return f};
export const star=(n,R,r,a0=0)=>poly(Array.from({length:n*2},(_,i)=>{const a=a0+PI/2+i*PI/n,q=i%2?r:R;return [q*cos(a),q*sin(a)]}));
export const ngon=(n,R,a0=0,r=0)=>poly(Array.from({length:n},(_,i)=>{const a=a0+PI/2+i*2*PI/n;return [R*cos(a),R*sin(a)]}),r);
export const stroke=(p,w,n=5)=>{const s=n>1?spl(p,n):p,wd=typeof w==='function'?w:()=>w,m=s.length-1,W=s.map((_,i)=>wd(i/m)),mw=max(...W);const f=(x,y)=>{let d=1e9;for(let i=0;i<m;i++){const a=s[i],e=s[i+1],bx=e[0]-a[0],by=e[1]-a[1],px=x-a[0],py=y-a[1],t=clamp((px*bx+py*by)/(bx*bx+by*by||1e-9)),q=hypot(px-bx*t,py-by*t)-(W[i]+(W[i+1]-W[i])*t);if(q<d)d=q}return d};f.b=[min(...s.map(q=>q[0]))-mw,min(...s.map(q=>q[1]))-mw,max(...s.map(q=>q[0]))+mw,max(...s.map(q=>q[1]))+mw];return f};
export const u2=(...f)=>{f=f.flat();const g=(x,y)=>{let d=1e9;for(const h of f)d=min(d,h(x,y));return d};g.b=[min(...f.map(h=>h.b[0])),min(...f.map(h=>h.b[1])),max(...f.map(h=>h.b[2])),max(...f.map(h=>h.b[3]))];return g};
export const d2=(a,...b)=>{const g=(x,y)=>{let d=a(x,y);for(const h of b)d=max(d,-h(x,y));return d};g.b=a.b;return g};
export const i2=(a,b)=>{const g=(x,y)=>max(a(x,y),b(x,y));g.b=[max(a.b[0],b.b[0]),max(a.b[1],b.b[1]),min(a.b[2],b.b[2]),min(a.b[3],b.b[3])];return g};
export const o2=(f,r)=>{const g=(x,y)=>f(x,y)-r;g.b=[f.b[0]-r,f.b[1]-r,f.b[2]+r,f.b[3]+r];return g};
export const t2=(f,x=0,y=0,a=0,s=1,fx=1)=>{const c=cos(a),n=sin(a);const g=(u,v)=>{u-=x;v-=y;return f((c*u+n*v)/s*fx,(-n*u+c*v)/s)*s};const P=[[0,1],[2,1],[0,3],[2,3]].map(([i,j])=>{const u=f.b[i]*s*fx,v=f.b[j]*s;return [c*u-n*v+x,n*u+c*v+y]});g.b=[min(...P.map(q=>q[0])),min(...P.map(q=>q[1])),max(...P.map(q=>q[0])),max(...P.map(q=>q[1]))];return g};
export const m2=f=>{const g=(x,y)=>f(abs(x),y);const m=max(abs(f.b[0]),abs(f.b[2]));g.b=[-m,f.b[1],m,f.b[3]];return g};
// extrusão em Z com bisel r
export const Ext=(f,h,r=.012)=>mk((x,y,z)=>{const u=f(x,y)+r,v=abs(z)-h+r;return min(max(u,v),0)+hypot(max(u,0),max(v,0))-r},[f.b[0],f.b[1],-h,f.b[2],f.b[3],h]);
// extrusão "almofadada": espessura cresce do contorno ao centro
export const Puff=(f,h,k=.06)=>mk((x,y,z)=>{const u=f(x,y);const t=u>0?0:h*sqrt(1-(1-min(-u/k,1))**2);return u>0?hypot(u,max(abs(z)-.002,0)):max(abs(z)-t,u)*.6},[f.b[0],f.b[1],-h,f.b[2],f.b[3],h]);
export const Rev=(f)=>mk((x,y,z)=>f(hypot(x,z),y),[-f.b[2],f.b[1],-f.b[2],f.b[2],f.b[3],f.b[2]]); // torno
// decalque com relevo que acompanha a superfície (frente z>0 ou costas)
export const Dec=(f,g,t=.012,side=1,sink=.02)=>{const b=[g.b[0]-.01,g.b[1]-.01,side>0?0:-9,g.b[2]+.01,g.b[3]+.01,side>0?9:0];return mk((x,y,z)=>{if(z*side<-.02)return .3;const d=f(x,y,z);return SImax(max(d-t,-d-sink),g(x,y),min(.012,t))},ib(gb(f.b,t),b))};
const SImax=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return max(a,b)+h*h*k*.25};
// faixa/peça que acompanha a superfície dentro de uma região 3D
export const Skin3=(f,g,t=.012,sink=.02)=>mk((x,y,z)=>{const d=f(x,y,z);return SImax(max(d-t,-d-sink),g(x,y,z),min(.012,t))},ib(gb(f.b,t),g.b||BIG));
export const reg=(g,b=BIG)=>mk(g,b);
export const hash=(i)=>{const s=sin(i*127.1+311.7)*43758.5453;return s-floor(s)};
export const noise=(x,y,z)=>{const i=floor(x),j=floor(y),k=floor(z);x-=i;y-=j;z-=k;const u=x*x*(3-2*x),v=y*y*(3-2*y),w=z*z*(3-2*z),h=(a,b,c)=>hash(a*1.0+b*57.3+c*113.7);return lerp(lerp(lerp(h(i,j,k),h(i+1,j,k),u),lerp(h(i,j+1,k),h(i+1,j+1,k),u),v),lerp(lerp(h(i,j,k+1),h(i+1,j,k+1),u),lerp(h(i,j+1,k+1),h(i+1,j+1,k+1),u),v),w)*2-1};
// z da superfície em (x,y)
export const surf=(f,x,y,s=1)=>{let z=2*s;for(let i=0;i<90;i++){const d=f(x,y,z);if(d<.0006)break;z-=s*max(d*.7,.001);if(z*s<-1)return 0}return z};
