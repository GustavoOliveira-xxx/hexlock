// Retratos de corpo inteiro para a lista e para o comparador. Todas as skins com a mesma luz e o mesmo enquadramento.
// uso: minis.mjs partes pasta de ate saida   (pasta com NN.glb; grava saida/NN.png em 420x480)
//      minis.mjs junta saida arquivo.webp largura altura
import fs from 'fs';const [m,...a]=process.argv.slice(2);
if(m==='junta'){const {execFileSync}=await import('child_process');execFileSync('python3',['-c',`
import sys,os
from PIL import Image
d,o,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);a=Image.new('RGBA',(w*10,h*11))
for i in range(101):
    f=f'{d}/{i:02d}.png'
    if os.path.exists(f):a.paste(Image.open(f).convert('RGBA').resize((w,h),Image.LANCZOS),(i%10*w,i//10*h))
a.save(o,quality=84,method=6);print(o,os.path.getsize(o)//1024,'KB')`,...a],{stdio:'inherit'});process.exit(0)}
const {open,base,srv}=await import('./shot.mjs'),[pasta,de,ate,saida]=a;fs.mkdirSync(saida,{recursive:true});const {b,p}=await open(500,500);await p.goto(base+'src/web/tokens.html?ids=0&s=32');await p.waitForFunction(()=>document.title==='ok',null,{timeout:60000});
await p.evaluate(async()=>{const {T,studio,lights,loadSkin,loader,bytes}=await import('./look.js'),{Actor}=await import('./motion.js');const W=420,H=480,r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W*2,H*2,false);r.setClearColor(0,0);const sc=new T.Scene();sc.environment=studio(r);lights(sc);
 globalThis.mini=async u=>{let s;try{s=await loadSkin(u);if(!s.bones.head||!s.info?.em)throw 0;sc.add(s.scene);const at=new Actor(s);for(let k=0;k<60;k++)at.update(1/60)}catch{s=await loader.parseAsync(await bytes(u),'');const e=new T.Box3().setFromObject(s.scene),h=2.7/(e.max.y-e.min.y);s.scene.scale.setScalar(h);s.scene.position.y=-e.min.y*h;sc.add(s.scene)}s.scene.updateMatrixWorld(true);const pt=[],v=new T.Vector3();s.scene.traverse(o=>{if(!o.isMesh||!o.visible)return;const n=o.geometry.attributes.position.count;for(let i=0;i<n;i+=5){o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld);pt.push(v.x,v.y,v.z)}});
  const cam=new T.PerspectiveCamera(20,W/H,.1,60),d=11,yaw=.22;cam.position.set(Math.sin(yaw)*d,1.35+.07*d,Math.cos(yaw)*d);cam.lookAt(0,1.35,0);cam.updateMatrixWorld(true);const X=[],Y=[];for(let i=0;i<pt.length;i+=3){v.set(pt[i],pt[i+1],pt[i+2]).project(cam);X.push(v.x);Y.push(v.y)}X.sort((a,b)=>a-b);Y.sort((a,b)=>a-b);const q=(l,u)=>l[Math.floor((l.length-1)*u)],x0=q(X,.002),x1=q(X,.998),y0=q(Y,.001),y1=q(Y,.999),l=Math.max(x1-x0,y1-y0)/2*1.07;cam.setViewOffset(1,1,((x0+x1)/2-l)/2+.5,.5-((y0+y1)/2+l)/2,l,l);
  r.render(sc,cam);const k=document.createElement('canvas');k.width=W;k.height=H;const g=k.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(r.domElement,0,0,W,H);s.scene.removeFromParent();return k.toDataURL('image/png')}});
for(let i=+de;i<=+ate;i++){const n=String(i).padStart(2,'0'),f=`${pasta}/${n}.glb`;if(!fs.existsSync(f)){console.log('sem',f);continue}const d=await p.evaluate(u=>mini(u),'/'+f);fs.writeFileSync(`${saida}/${n}.png`,Buffer.from(d.split(',')[1],'base64'))}
console.log('ok',de,ate);await b.close();srv.close();process.exit(0);
