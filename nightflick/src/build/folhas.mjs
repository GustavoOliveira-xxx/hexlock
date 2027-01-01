// Folhas de inspeção de todas as skins: docs/fichas/detalhes-N.jpg (5 vistas) e estados-N.jpg (9 estados), seis skins por folha de cada parte. folhas.mjs 0-21 fotografa; folhas.mjs junta monta
import {open,base,srv} from './shot.mjs';import fs from 'fs';import {execFileSync} from 'child_process';const D='dist/novo/folhas',modo=process.argv[2];fs.mkdirSync(D,{recursive:true});
if(modo==='junta'){srv.close();execFileSync('python3',['-I','-c',`
from PIL import Image,ImageDraw,ImageFont
import json,glob,os
n=[x['nome'] for x in json.load(open('dist/site/dados.json'))]
for f in glob.glob('docs/fichas/detalhes-*.jpg')+glob.glob('docs/fichas/estados-*.jpg'): os.remove(f)
for k,cols in (('detalhes',2),('estados',1)):
    por=18 if k=='detalhes' else 15
    for s in range(0,len(n),por):
        im=[Image.open('${D}/%s-%02d.jpg'%(k,i)) for i in range(s,min(len(n),s+por))];w,h=im[0].size;L=(len(im)+cols-1)//cols
        o=Image.new('RGB',(w*cols,L*(h+22)),(24,22,28));d=ImageDraw.Draw(o)
        for j,m in enumerate(im):
            x=j%cols*w;y=j//cols*(h+22);d.text((x+8,y+5),'%d  %s'%(s+j,n[s+j]),fill=(255,240,214));o.paste(m,(x,y+22))
        o.save('docs/fichas/%s-%d.jpg'%(k,s//por),quality=84)
`],{stdio:'inherit'});console.log('folhas prontas');process.exit(0)}
const [a,z]=modo.split('-').map(Number),{b}=await open(),p=await (await b.newContext({viewport:{width:300,height:300}})).newPage();p.on('pageerror',e=>console.log('erro',String(e).slice(0,300)));await p.route(/fonts\.g/,r=>r.abort());await p.goto(base+'dist/site/index.html');await p.waitForFunction(()=>document.documentElement.dataset.pronto,null,{timeout:60000});
for(let i=a;i<=z;i++){const [d,e]=await p.evaluate(async i=>{const P=NF.palco,W=150,H=170,R=NF._r||=NF.r.render.bind(NF.r);NF.r.render=()=>{};const passo=NF._p||=P.passo.bind(P);P.passo=()=>{};await NF.escolher(i);await NF.estado('fin');await P.preparar();
 const foto=(g,x)=>{NF.r.setPixelRatio(1);NF.r.setSize(W*2,H*2,false);P.v.d=NaN;P.camera(0,W*2,H*2,true,[0,0,0,0]);R(P.cena,P.cam);g.fillStyle=P.cena.background?.getStyle?.()||'#3d4d55';g.fillStyle='#3d4d55';g.fillRect(x*W,0,W,H);g.drawImage(NF.r.domElement,0,0,NF.r.domElement.width,NF.r.domElement.height,x*W,0,W,H)};
 const tela=n=>{const c=document.createElement('canvas');c.width=W*n;c.height=H;return c},A=tela(5),B=tela(9),ga=A.getContext('2d'),gb=B.getContext('2d');
 P.focar('corpo');P.v.d=NaN;P.camera(0,W*2,H*2,true,[0,0,0,0]);P.tocar('idle');for(let k=0;k<70;k++)passo(1/60);['corpo','rosto','item','poder','costas'].forEach((f,x)=>{P.focar(f);if(f==='poder')P.foco='corpo',P.q.yaw=Math.PI/2;P.v.d=NaN;P.camera(0,W*2,H*2,true,[0,0,0,0]);passo(1/60);foto(ga,x)});P.focar('corpo');
 ['idle','enter','power','run','prank','win','brake','bump','fin'].forEach((q,x)=>{P.v.d=NaN;P.camera(0,W*2,H*2,true,[0,0,0,0]);P.tocar(q);const D=P.dur,u={idle:.4,enter:.45,power:.5,run:.5,prank:.5,win:.5,brake:.4,bump:.36,fin:0}[q],t=q==='fin'?P.golpe+.12:q==='brake'?.8:q==='bump'?.52:D*u;for(let k=0;k*1/60<t;k++)passo(1/60);foto(gb,x)});
 return [A,B].map(c=>c.toDataURL('image/jpeg',.9).split(',')[1])},i);const n=String(i).padStart(2,'0');fs.writeFileSync(`${D}/detalhes-${n}.jpg`,Buffer.from(d,'base64'));fs.writeFileSync(`${D}/estados-${n}.jpg`,Buffer.from(e,'base64'))}
console.log('ok',modo);await b.close();srv.close();process.exit(0);
