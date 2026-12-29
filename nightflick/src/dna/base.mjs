// Base das skins com DNA próprio: mesma linguagem do projeto, corpo e roupa contínuos, sombra limpa.
import {Char as Base,Q} from '../build/kits.mjs';
const {Tube,Loft,SU,mk,lerp,at,rot}=Q;const {exp,sin,cos,abs,min,max,PI}=Math,clamp=Q.clamp;
export class Dna extends Base{
 constructor(id,nome){super(id,nome);this.fino=1}
 // manga: dobras largas e baixas, sem calombos
 sleeve(m,o={}){return super.sleeve(m,{...o,folds:(o.folds??1)*.42})}
 // calça e quadril em um volume só; a barra afina para entrar na bota
 legs(m,o={}){if(!this.done)this.fin();const J=this.J,r=(o.r||[.165,.16,.135,.13]).slice(),saia=this.skirted;if(saia){r[0]=min(r[0],.115);r[1]=min(r[1],.13)}const bacia=saia?0:(o.pelvis??1),fd=(o.folds??1)*.5,P=[];
  for(const s of ['L','R']){const a=J['leg'+s],e=J['shin'+s],h=J['foot'+s];const fim=o.end??.1;let f=Tube([[a[0]*.8,a[1]+.04,a[2],r[0]],[a[0],a[1]-.06,a[2],r[0]],[lerp(a[0],e[0],.7),lerp(a[1],e[1],.7),e[2],r[1]],[e[0],e[1]-.05,e[2]-.005,r[2]],[h[0],h[1]+fim,h[2],fim>.06?min(r[3],.122):r[3]]],5);
   if(fd)f=mk((g=>(x,y,z)=>g(x,y,z)-(exp(-(((y-.43)/.075)**2))*sin((y+z*.35+abs(x)*.2)*46)*.0115+exp(-(((y-.62)/.07)**2))*sin((y-abs(x)*.6)*44)*.006)*fd)(f),f.b);
   if(o.fx)f=o.fx(f,s);
   // a barra entra no cano da bota sem furar o acabamento
   f=(g=>mk((x,y,z)=>{const c=this.cano;if(!c)return g(x,y,z);const d=Math.hypot(x-h[0],z-h[2]+.005)-(c.r+max(0,y-h[1]-c.y)*.95),v=g(x,y,z),q=max(.03-abs(v-d),0)/.03;return max(v,d)+q*q*.0075},g.b))(f);this.seg['leg'+s]=[a,e];this.seg['shin'+s]=[e,h];this['lg'+s]=f;P.push(f)}
  if(!bacia){this.add(P[0],m,'legL',{w:['legL','shinL'],soft:.12,h:.0135,flat:o.flat,max:o.max});this.add(P[1],m,'legR',{w:['legR','shinR'],soft:.12,h:.0135,flat:o.flat,max:o.max});return this}
  const pv=Loft([[.6,.13,.13],[.67,.225,.178],[.76,.268,.2],[.86,.25,.19]],2.3,.06);this.pel=pv;this.seg.hips=this.seg.hips||[[0,.68,0],[0,.95,0]];
  this.add(SU(.075,pv,...P),m,'hips',{w:['hips','legL','shinL','legR','shinR'],soft:.13,h:.0135,flat:o.flat,max:o.max});return this}
 boots(m,sm,o={}){const w=o.w??1,sh=o.shaft??.16;this.cano={r:.1*w+.014*clamp(sh/.16,0,1)*w,y:sh+.025};super.boots(m,sm,{...o,top:0});if(o.top)this.pair(at(Q.sc3(Q.Tor(.137*w,.031),1,1.3,1.02),0,sh-.012,-.005),o.top,'footL');return this}
 // peças pequenas em par recebem malha mais fina
 pair(g,m,b,o={}){return super.pair(g,m,b,{...o,h:o.h??(o.flat?undefined:.0115)})}
 // fio de energia trançado, encorpado como no projeto original
 wisp(m,kind=0,o={}){return super.wisp(m,0,{...o,n:3,r:.042,th:.036,tw:5.2})}
}
