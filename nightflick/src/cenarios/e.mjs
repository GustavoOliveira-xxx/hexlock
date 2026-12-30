import * as K from '../build/kits.mjs';const {Q,Char,M,T,put,mx,lens,drop,crescent,heart,diamond,bolt,spade,club,gear2,flame2,spiral2,grin,feather,rib,petal,leaf,crystal,gem,brill,facet,horn,ringed,topHat,torso,V2,shirtV,lapels,lapel,belt,buttons,collar,neck,epaulette,turned,sheet,lathe,join,xf,flat,card2,LX,eyes,brow,head,carve,skirt,pauldron,tail,wings,wingAdd,alongP,rose,flower,note2,thread,stache,limbs,suckers,armFin,ear,sc3at,brushTail,cloud,rock,quads,mirrorBall,plate,hull,mirP,fold,vox,voxBox,addVox,blockHands,meshSDF,angry,chainLinks}=K;
const {S,E,B,Cap,Cyl,Tor,U,SU,D,SD,I,SI,at,rot,rx,ry,rz,sc,sc3,mir,flipX,off,shell,groove,dis,radial,twist,spl,Tube,Loft,Ext,Puff,Rev,Dec,Skin3,reg,surf,clamp,lerp,ss,mk,Pl,poly,cpoly,circ,star,ngon,stroke,u2,d2,i2,o2,t2,m2,noise,hash,BIG}=Q;const {PI,sin,cos,hypot,max,min,abs,exp,atan2,floor,sqrt}=Math;
const rng=(n,f)=>Array.from({length:n},(_,i)=>f(i));const box2=(w,h,r=.006)=>poly([[-w+r,-h+r],[w-r,-h+r],[w-r,h-r],[-w+r,h-r]],r);
const ring=(R,r,ax='y')=>ax==='z'?rx(Tor(R,r),PI/2):ax==='x'?rz(Tor(R,r),PI/2):Tor(R,r);
import {pl,bola,torno,cx,disco,gira} from './a.mjs';
const OU=M.gold('#f0b545'),FE=M.iron('#59616e'),AC=M.steel('#c9d6e4'),PR=M.lac('#17121f'),MA=M.wood('#8a5a34'),M2=M.wood('#5e3a22'),CR=M.paper('#f6ecd6');
export default {
// Peças da segunda leva: telefone, armário que tomba, interruptor, trampolim, eco e holofote
pecas2(k,P){k.lod=1.25;
 // telefone: disco de discar deitado na casa e o fone no gancho, atrás
 const VM=M.lac('#c8323c',{r:.3}),EB=M.lac('#1d1822',{r:.25});
 P('fone',VM,[torno([[0,.41],[.05,.42],[.1,.38],[.115,.3],[.115,.001]],36),at(Loft([[0,.24,.1],[.12,.2,.08],[.2,.15,.06]],2.4,.03),0,.06,-.33)],{h:.018});P('fone',OU,[at(Tor(.4,.022),0,.06,0),at(Tor(.27,.016),0,.12,.03),...[1,-1].map(s=>Cap([s*.12,.22,-.33],[s*.15,.33,-.33],.022))],{h:.016});
 P('fone',CR,put(pl(circ(.255),.016,.005),0,.122,.03,-PI/2));P('fone',EB,rng(10,i=>{const a=-.9+i*.5;return put(pl(circ(.033),.01,.003),.185*sin(a),.134,.03-.185*cos(a),-PI/2)}));P('fone',VM,put(pl(circ(.09),.03,.01),0,.14,.03,-PI/2));P('fone',M.glow('#ffe39a',1.2),put(pl(star(5,.055,.025),.012,.004),0,.162,.03,-PI/2));
 P('foneH',EB,SU(.05,Tube([[-.27,.0,0,.055],[-.2,.07,0,.045],[0,.1,0,.045],[.2,.07,0,.045],[.27,0,0,.055]],6),at(Cyl(.095,.05,.03),-.29,-.05,0),at(Cyl(.095,.05,.03),.29,-.05,0)),{h:.017});P('foneH',OU,[1,-1].map(s=>at(Tor(.085,.016),s*.29,-.085,0)),{h:.013});
 // armário de bilheteria: coroa torta, duas portas, puxadores; tomba inteiro
 const VR=M.wood('#7a3f2c'),V2=M.wood('#a4603c');P('armario',VR,[SD(.02,cx(.34,.42,.25,0,.5,0,.05),cx(.28,.35,.05,0,.5,.26,.03)),cx(.38,.05,.29,0,.06,0,.03)],{h:.022});P('armario',V2,[cx(.38,.045,.29,0,.94,0,.03),at(Ex2(cpoly([[-.34,0],[-.3,.1],[-.12,.12],[0,.24],[.12,.12],[.3,.1],[.34,0]],4),.05,.015),0,.96,.14),...[1,-1].flatMap(s=>[cx(.12,.13,.02,s*.14,.67,.235,.02),cx(.12,.15,.02,s*.14,.33,.235,.02)])],{h:.018});
 P('armario',OU,[...[1,-1].map(s=>at(S(.032),s*.035,.5,.27)),...[1,-1].flatMap(s=>[1,-1].map(q=>at(E(.05,.06,.05),s*.3,.02,q*.2))),put(pl(star(5,.07,.032),.02,.006),0,1.06,.2)],{h:.013});
 // interruptor: placa de parede deitada com uma alavanca
 P('chave',OU,SD(.012,cx(.36,.04,.36,0,.03,0,.05),cx(.13,.06,.24,0,.06,0,.02)),{h:.018});P('chave',PR,cx(.13,.02,.24,0,.03,0,.02),{h:.02});P('chave',FE,[1,-1].flatMap(a=>[1,-1].map(b=>put(bola(.03,.5),a*.28,.075,b*.28))));
 P('chaveT',CR,SU(.03,cx(.11,.05,.2,0,0,0,.04),cx(.09,.05,.05,0,.05,.13,.03)),{h:.015});P('chaveT',M.glow('#ffd35c',1.4),put(pl(circ(.035),.012,.004),0,.055,-.08,-PI/2));
 // trampolim de circo
 P('tramp',M.lac('#2f6fc0'),torno([[0,.43],[.07,.44],[.1,.41],[.1,.36],[.05,.35]],36));P('tramp',FE,gira(10,(a,i)=>Tube([[.35*cos(a),.09,.35*sin(a),.014],[.3*cos(a),.11,.3*sin(a),.014]],2)),{h:.012});
 P('trampT',M.cloth('#f7efe0'),put(pl(circ(.31),.03,.01),0,.11,0,-PI/2));P('trampT',M.lac('#e2453f'),[put(pl(d2(circ(.305),circ(.24)),.018,.005),0,.142,0,-PI/2),put(pl(star(5,.18,.085),.018,.005),0,.142,0,-PI/2)]);P('tramp',M.glow('#ffe39a',1.3),gira(8,a=>put(bola(.028),.43*cos(a),.08,.43*sin(a))));
 // eco: disco de vinil na casa; o gramofone que se ergue quando ele toca
 P('disco',M.lac('#191320',{r:.2}),torno([[0,.41],[.04,.42],[.055,.4],[.055,.001]],40));P('disco',M.lac('#3a2d48',{r:.3}),[.36,.3,.24].map(r=>put(pl(d2(circ(r),circ(r-.012)),.008,.002),0,.06,0,-PI/2)));P('disco',M.lac('#e0569a'),put(pl(circ(.15),.014,.004),0,.062,0,-PI/2));P('disco',CR,put(pl(note2?circ(.03):circ(.03),.012,.003),0,.075,0,-PI/2));P('disco',M.glow('#ffb0dc',1),put(pl(star(5,.09,.04),.01,.003),0,.072,0,-PI/2));
 P('gramo',M2,[cx(.24,.1,.24,0,.12,0,.04),cx(.28,.03,.28,0,.04,0,.02)],{h:.02});P('gramo',OU,[shell(at(rot(Loft([[0,.045,.045],[.12,.07,.07],[.26,.13,.13],[.36,.24,.24],[.42,.34,.34]],2,.02),.85,0,0),0,.42,-.06),.018).b?D(at(rot(Loft([[0,.05,.05],[.14,.08,.08],[.28,.15,.15],[.38,.27,.27],[.42,.34,.34]],2,.02),.85,0,0),0,.42,-.06),at(rot(Loft([[.04,.02,.02],[.16,.05,.05],[.3,.125,.125],[.4,.25,.25],[.5,.36,.36]],2,.02),.85,0,0),0,.42,-.06)):0,Tube([[0,.24,.02,.03],[0,.3,-.14,.032],[0,.38,-.14,.04],[0,.44,-.04,.05]],5)],{h:.014});P('gramo',M.velvet('#a03070'),at(rot(at(E(.1,.02,.1),0,.2,0),.85,0,0),0,.42,-.06),{h:.014});
 // holofote no chão: marca de palco onde o último inimigo aparece
 P('marca',M.lac('#f3d9a0'),put(pl(d2(circ(.42),circ(.375)),.018,.006),0,.03,0,-PI/2));P('marca',M.lac('#d8342f'),put(pl(star(5,.31,.145),.024,.008),0,.036,0,-PI/2)),P('marca',M.glow('#fff1c4',1.1),put(pl(star(5,.13,.06),.012,.004),0,.056,0,-PI/2));P('marca',M.glow('#ffe39a',1.4),gira(8,a=>put(bola(.026,.6),.398*cos(a),.045,.398*sin(a))));
}};
function Ex2(g,h,r){return Ext(g,h,r)}
