// Monta uma skin sobre o projeto original: mesmo corpo, mesmas cores, volumes fundidos e resculpidos.
import * as T from 'three';import * as Q from '../build/sdf.mjs';import {Char as Base,M} from '../build/char.mjs';import {chainLinks} from '../build/kits.mjs';import {pecas,funde,herda,O,ESC,ALTO} from './molde.mjs';
const {Tube,mk,at,SU,U,sc,flipX,lerp,ss}=Q;const {min,max,abs,hypot,exp,sin,round}=Math;
const e=ESC,W3=(x,y,z)=>[x*e,y*e,z*e],hx=s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)),lum=s=>{const [r,g,b]=hx(s);return (.3*r+.59*g+.11*b)/255},sat=s=>{const c=hx(s);return (max(...c)-min(...c))/(max(...c)||1)};
const METAL=new Set(['f3ba52','505269','9e5426','819bb6','b6d6e9','596b83','556880','56617c','cf9d73']),LUZ=new Set(['fff6c9','fffafa','ffffff','f1fff9']),LACA=new Set(['090b16','09091a','0b0c21','0c142a','07071a','182c57','142340','16112d','040312']);
const BIGm=[-.35,-.25,-.3,.35,.55,.35];
export const GRIP=[1.98,2.225,1.28];
export class Molde extends Base{
 constructor(id,name){super(id,name);this.x={};this.cfg={}}
 // articulações iguais às do projeto
 junta(){const J=this.J;Object.assign(J,{hips:W3(0,1.97,0),chest:W3(0,2.3,0),head:W3(0,4.434+ALTO[1],.233+ALTO[2]),wisp:W3(0,3.66,.03),armL:W3(1.42,3.29,-.008),foreL:W3(1.95,2.59,.006),handL:W3(1.965,2.2,.98),legL:W3(.51,1.882,.066),shinL:W3(.676,1.13,.1),footL:W3(.69,.62,.12),power:W3(-1.86,2.9,1.3)});this.hs=this.cfg.mao??1.42;this.grip=[0,.155,.012];this.fin();return this}
 cor(h){return '#'+h}
 material(p,papel,osso){const m=p.m,g=p.group;const o=this.cfg.mat?.[m]||this.cfg.mat?.[osso+':'+m];if(o)return o;const c='#'+m;
  if(p.gem)return M.gem(c,.45);
  if(LUZ.has(m))return M.glow(c,1.15);if(m===papel.light||m===papel.fire||m===papel.sun)return M.glow(c,1.0);
  if(m===papel.gold)return sat(m)<.25?M.steel(c):M.gold(c);if(METAL.has(m))return m==='9e5426'||m==='cf9d73'?M.bronze(c):M.steel(c);
  if(LACA.has(m))return M.lac(c);
  if(/^(eye|mouth|pupil|dial)/.test(g))return M.lac(c);
  if(/^(head)/.test(g))return M.paint(c,{r:.42});
  if(/^(foot)/.test(g))return M.leather(c,{r:.45});
  if(/^cane|^power/.test(g))return M.paint(c,{r:.34});
  if(m===papel.deep)return M.velvet(c);if(m===papel.aqua)return M.silk(c,{r:.5});return M.cloth(c)}
 osso(p){const g=p.group,s=g.endsWith('-1')?'R':'L';let m;
  if(/^(chest|motor)/.test(g))return g==='motor'?'motor':'chest';if(g==='chain')return 'chest';if(g==='hips')return 'hips';
  if(/^tail-?1/.test(g))return 'tail'+s;if(/^(thigh|shin)/.test(g))return 'leg'+s;if(/^foot/.test(g))return 'foot'+s;if(/^(arm|sleeve)/.test(g))return 'arm'+s;
  if(/^hat|^plume/.test(g))return this.id===23&&g[0]==='p'?'plume':'hat';if(/^head/.test(g))return 'head';
  if(m=g.match(/^(eye|brow)(-?1)/))return m[1]==='eye'?'eye'+s:'brow'+s;return g}
 monta(){const k=this.id,cfg=this.cfg,{P,papel}=pecas(k);this.papel=papel;this.junta();const B=new Map();
  const vivo=P.filter(p=>!/^(mist|spark|ember|finger|hand|chain)/.test(p.group)&&!(/^(thigh|shin|foot)/.test(p.group)&&p.cam&&!cfg.riscos)&&!(/^(arm|sleeve)/.test(p.group)&&p.m==='9e5426')&&!(cfg.tira&&cfg.tira(p)));
  for(const p of vivo){// linhas finas demais viram sujeira: saem ou ganham corpo
   if(p.cam){const r=max(...p.rai)/e;const lim=/^(head|hat|eye|mouth|brow|power|cane)/.test(p.group)?(cfg.linhaC??.0155):(cfg.linha??.0205);if(r<lim)continue}
   else if(p.tam<(cfg.miudo??.03)&&!/^(eye|mouth|pupil|power|cane)/.test(p.group))continue;
   const o=this.osso(p),mt=this.material(p,papel,o),key=o+'|'+JSON.stringify(mt);(B.get(key)||B.set(key,{o,mt,l:[]}).get(key)).l.push(p)}
  this.B=B;const feitos=new Set();const centro=(ls)=>{const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const p of ls)for(let j=0;j<3;j++){b[j]=min(b[j],p.b[j]);b[j+3]=max(b[j+3],p.b[j+3])}return b};
  const caixa=o=>centro([...B.values()].filter(q=>q.o===o).flatMap(q=>q.l));
  const cadeia=(o,n,pai,kp)=>{const b=caixa(o),c=[(b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2],top=b[4],bot=b[1];// segue o centro das fatias
   const pts=[];const V=[...B.values()].filter(q=>q.o===o).flatMap(q=>q.l.flatMap(p=>p.v));for(let i=0;i<=n;i++){const y=lerp(top,bot,i/n),w=(top-bot)/n*.55;let s=[0,0,0],m=0;for(const v of V)if(abs(v[1]-y)<w){s[0]+=v[0];s[2]+=v[2];m++}pts.push(m?[s[0]/m,y,s[2]/m]:[c[0],y,c[2]])}return this.chain(o,pts,pai,kp)};
  const bone=(o)=>{if(feitos.has(o))return;feitos.add(o);const b=caixa(o),c=[(b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2];
   if(/^tail/.test(o))this['w'+o]=cadeia(o,3,'hips',{k:75,c:8,g:.7});else if(o==='cape')this.wcape=cadeia(o,4,'chest',{k:60,c:7,g:1.1});
   else if(/^stream/.test(o))this['w'+o]=cadeia(o,4,'hips',{k:46,c:6,g:.4,amp:.1,sp:.9,ph:+o.slice(6)*.9});
   else if(o==='hat'){this.bone('hat0',[0,b[1]+.02,.05],'head');this.seg.hat0=[[0,b[1],.05],[0,b[4],.05]];this.chains.push({n:['hat0'],tip:[0,b[4],.05],k:260,c:13,g:0,amp:0,sp:1,ax:'z',ph:0,kind:'spring'})}
   else if(o==='plume'){this.bone(o,c,'hips')}
   else if(/^eye/.test(o))this.bone(o,c,'head');else if(o==='mouth')this.bone(o,c,'head');else if(/^brow/.test(o))this.bone(o,c,'head');
   else if(/^tendril/.test(o)){this['w'+o]=cadeia(o,3,'head',{k:90,c:7,g:.5,amp:.12,sp:.8,ph:o.endsWith('-1')?1.5:0})}
   else if(/^(dial|orbitFace|pupil|snout|signal|meter|moon|fringe)/.test(o))this.bone(o,/^(dial|orbitFace)/.test(o)?c:/snout/.test(o)?[0,b[4]-.05,b[2]]:c,o==='moon'?'hat0':'head');
   else if(/^(wings|fin)/.test(o)){const s=o.endsWith('-1')?-1:1;this.bone(o,[s*.37,1.25,-.2],'chest')}
   else if(o==='stinger')this.bone(o,W3(0,2.446,-1.067),'hips');else if(o==='nozzle')this.bone(o,W3(1.96,2.225,1.77),'foreL');else if(o==='motor')this.bone(o,W3(0,3.004,1.082),'chest')};
  if([...B.values()].some(q=>q.o==='moon')&&![...B.values()].some(q=>q.o==='hat'))this.J.hat0||this.bone('hat0',[0,this.J.head[1]+.3,.05],'head');
  for(const q of [...B.values()].sort((a,b)=>(a.o==='hat'?0:1)-(b.o==='hat'?0:1))){bone(q.o)}
  for(const {o,mt,l} of B.values()){const fina=/^(eye|mouth|pupil|brow)/.test(o),metal=mt.m>.8,cano=o==='cane',pw=o==='power';
   let opt={h:fina?.0068:/^(head|hat|power|cane|dial|tail|cape)/.test(o)?.0088:.0105,k:cfg.k??(metal||mt.e?.006:fina?.004:/^(head|hat)/.test(o)?.014:cano||pw?.01:.03),fino:/^(tail|cape)/.test(o)?.0155:/^hat/.test(o)?.0135:fina?undefined:.0105,suave:cfg.suave??(fina||metal?1:2),...(cfg.op?.[o]||{})};
   const ext=(L)=>{const b=centro(L);return (b[3]-b[0])*(b[4]-b[1])*(b[5]-b[2])};if(ext(l)/opt.h**3>9e6)opt.h=Math.cbrt(ext(l)/9e6);
   let f=funde(l,opt);const h=opt.h,er={h,err:fina?.0012:.0024};
   if(cfg.forma)f=cfg.forma(f,o,mt,l)||f;
   if(cano){const g=GRIP.map(v=>v*e);this.hasItem=true;this.add(herda(at(f,-g[0],-g[1],-g[2]),f,g.map(v=>-v)),mt,'item',er);continue}
   if(pw){this.add(f,mt,'power',er);continue}
   const w=this['w'+o];if(w){this.add(f,mt,w[0],{world:1,w,soft:.16,...er});continue}
   if(/^arm/.test(o)){const s=o.slice(3);f=this.vinco(f,mt,s);this.add(f,mt,o,{world:1,w:['arm'+s,'fore'+s],soft:.13,...er});continue}
   if(/^leg/.test(o)){const s=o.slice(3);f=this.vincoP(f,mt,s);this.add(f,mt,o,{world:1,w:['leg'+s,'shin'+s],soft:.13,...er});continue}
   this.add(f,mt,o==='hat'?'hat0':o,{world:1,...er})}
  for(const s of ['L','R']){this.seg['arm'+s]=[this.J['arm'+s],this.J['fore'+s]];this.seg['fore'+s]=[this.J['fore'+s],this.J['hand'+s]];if(this.J['leg'+s]){this.seg['leg'+s]=[this.J['leg'+s],this.J['shin'+s]];this.seg['shin'+s]=[this.J['shin'+s],this.J['foot'+s]]}}
  if(!P.some(p=>/^thigh/.test(p.group))){for(const n of ['leg','shin','foot'])for(const s of ['L','R']){delete this.J[n+s];delete this.par[n+s]}this.nl=1}
  if(P.some(p=>p.group==='chain'&&p.m===papel.gold)&&!cfg.semCorrente){const l=[];for(let j=0;j<2;j++)l.push(chainLinks(Array.from({length:9},(_,i)=>{const t=i/8;return W3(.17+.89*t,2.41+.23*t-(.32+.175*j)*sin(Math.PI*t),.775-.165*t*t)}),.03,.0085));this.add(l[0],M.gold('#'+papel.gold),'chest',{world:1,h:.0075,err:.0022});this.add(l[1],M.gold('#'+papel.gold),'chest',{world:1,h:.0075,err:.0022})}
  if(cfg.luvas!==0)this.luvas(P);
  if(!cfg.semFio)this.wisp(M.glow('#'+papel.light,.9),0,{y0:-.04,y1:.36,r:.055,th:.034,n:3,tw:5.2});
  const sp={};for(const o of feitos){if(o==='dial')sp.dial=[0,0,.9];if(o==='orbitFace')sp.orbitFace=[0,0,-.8];if(o==='moon')sp.moon=[0,.8,0];if(o==='motor')sp.motor=[0,0,1.2];if(/^signal/.test(o));}
  const os={};for(const o of feitos){if(/^(wings|fin)/.test(o)){const s=o.endsWith('-1')?-1:1;os[o]=['y',.16*s,2.2,0,-.35*s]}if(o==='snout')os.snout=['x',.07,1.8,0,.35];if(o==='stinger')os.stinger=['x',.07,1.7,0,.4];if(/^fringe/.test(o))os[o]=['x',.1,2,0,.2]}
  this.meta={fly:O.flying.includes(k)||k===23,weight:1,spin:sp,osc:os,ph:.4,...this.meta};return this}
 // vincos de tecido só onde o braço e a perna dobram
 vinco(f,mt,s){if(mt.m>.5||mt.e||mt.d!==1&&mt.d!==7)return f;const a=this.J['arm'+s],c=this.J['fore'+s],h=this.J['hand'+s],sg=s==='L'?1:-1,d=[h[0]-a[0],h[1]-a[1],h[2]-a[2]],l=hypot(...d);d.forEach((v,i)=>d[i]=v/l);const g=mk((x,y,z)=>{const v=f(x,y,z);if(abs(v)>.03)return v;const t=(x-c[0])*d[0]+(y-c[1])*d[1]+(z-c[2])*d[2],q=(x-c[0])*sg*.4+(z-c[2])*.5;return v-(exp(-((t/.1)**2))*sin((t+q*.35)*56)*.0075)},f.b);return herda(g,f)}
 vincoP(f,mt,s){if(mt.m>.5||mt.e||mt.d!==1&&mt.d!==7)return f;const y0=this.J.shinL?.[1]??.45;return herda(mk((x,y,z)=>{const v=f(x,y,z);if(abs(v)>.03)return v;return v-(exp(-(((y-y0)/.085)**2))*sin((y+z*.35+abs(x)*.25)*66)*.0085+exp(-(((y-y0-.24)/.05)**2))*sin((y-abs(x)*.6)*58)*.005)},f.b),f)}
 luvas(P){const k=this.id,cfg=this.cfg;const ms=P.filter(p=>p.group==='hand-1');const n={};for(const p of ms)n[p.m]=(n[p.m]||0)+p.v.length;const c=cfg.luva||Object.entries(n).sort((a,b)=>b[1]-a[1])[0][0];const mt=cfg.luvaM||(O.gauntlet(k)?M.paint('#'+c,{m:.35,r:.38}):M.leather('#'+c,{r:.55}));this.mLuva=mt;
  const garra=O.talon(k)&&![15,18,76,84].includes(k)?(cfg.garra||M.paint('#'+(k===52?'ffab35':k===68?'ffcc56':'fff3d9'),{r:.3})):null;
  const op={s:this.hs,fr:1.12,back:.007};for(const g of cfg.maosDoProjeto||[]){const l=P.filter(p=>g==='hand1'?p.group==='hand1':/^(hand-1|finger)/.test(p.group)),by=new Map();for(const p of l){const m=this.material(p,this.papel,'mao');const c=JSON.stringify(m);(by.get(c)||by.set(c,{m,l:[]}).get(c)).l.push(p)}
   for(const {m,l} of by.values()){let f=funde(l,{h:.0095,k:m.m>.8?.006:.02,fino:.01,suave:1});if(g==='hand1'){const c=[1.98,2.225,1.05].map(v=>v*e);this.add(herda(at(f,-c[0],-c[1],-c[2]),f,c.map(v=>-v)),m,'item',{h:.0095,err:.002})}else{const c=[-1.84*e,1.89*e,1.052*e];this.add(mk((x,y,z)=>f(-x+c[0],-y+c[1],z+c[2]),BIGm),m,'handR',{h:.0095,err:.002})}}}
  if(cfg.maoL!==0){if(O.casting(k)||!this.hasItem)this.hand('L','open',mt,{...op,claw:garra});else this.hand('L','fist',mt,{...op,rh:cfg.rh??.036,claw:null,fx:f=>at(f,0,0,-.073)})}
  if(cfg.maoR!==0)this.hand('R','open',mt,{...op,claw:garra})}
}
export {M,O};
