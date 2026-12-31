const fs=require('fs'),path=require('path'),assert=require('assert');
const file=path.join(__dirname,'Sentinela-CK-Galeria.glb'),b=fs.readFileSync(file);
assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);
const jlen=b.readUInt32LE(12);assert.equal(b.toString('ascii',16,20),'JSON');const d=JSON.parse(b.toString('utf8',20,20+jlen));const binAt=28+jlen;assert.equal(b.readUInt32LE(20+jlen),b.length-binAt);assert.equal(d.buffers[0].byteLength,b.length-binAt);
function components(a){return {SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type]}
function read(i){const a=d.accessors[i],v=d.bufferViews[a.bufferView],start=binAt+(v.byteOffset||0)+(a.byteOffset||0),n=a.count*components(a);assert(start+n*4<=binAt+(v.byteOffset||0)+v.byteLength);return Array.from({length:n},(_,k)=>a.componentType===5125?b.readUInt32LE(start+k*4):b.readFloatLE(start+k*4));}
let verts=0,tris=0;
for(let a of d.accessors){assert(a.count>0);assert([5125,5126].includes(a.componentType));}
for(let m of d.meshes)for(let p of m.primitives){const pos=d.accessors[p.attributes.POSITION],norm=d.accessors[p.attributes.NORMAL];assert.equal(pos.count,norm.count);let vv=read(p.attributes.POSITION),nn=read(p.attributes.NORMAL),ii=read(p.indices);assert(vv.every(Number.isFinite));assert(nn.every(Number.isFinite));for(let k=0;k<nn.length;k+=3)assert(Math.abs(Math.hypot(nn[k],nn[k+1],nn[k+2])-1)<.005);assert.equal(ii.length%3,0);assert(ii.every(x=>Number.isInteger(x)&&x>=0&&x<pos.count));assert(d.materials[p.material]);verts+=pos.count;tris+=ii.length/3;}
const seen=new Set(),parent=new Map();function visit(i){assert(!seen.has(i),'cycle/multiple parent');seen.add(i);let n=d.nodes[i];assert(n);for(let c of(n.children||[])){parent.set(c,i);visit(c);}}d.scenes[0].nodes.forEach(visit);assert.equal(seen.size,d.nodes.length);assert.equal(new Set(d.nodes.map(n=>n.name)).size,d.nodes.length);
const expected=['Idle','Entrance','Power','Run','Prank','Victory','Impact','Finisher','HoverStart','HoverBrake'];assert.deepEqual(d.animations.map(a=>a.name),expected);
let tested=0;
for(let a of d.animations){assert(a.channels.length>0);let pairs=new Set();for(let c of a.channels){assert(d.nodes[c.target.node]);let k=c.target.node+':'+c.target.path;assert(!pairs.has(k));pairs.add(k);let s=a.samplers[c.sampler],t=read(s.input),v=read(s.output),comps=c.target.path==='rotation'?4:3;assert.equal(v.length,t.length*comps);assert(t.every(Number.isFinite)&&v.every(Number.isFinite));assert.equal(t[0],0);assert(t.every((x,i)=>!i||x>t[i-1]));assert(Math.abs(t.at(-1)-a.extras.durationSeconds)<1e-4);if(comps===4)for(let i=0;i<v.length;i+=4)assert(Math.abs(Math.hypot(...v.slice(i,i+4))-1)<.002);if(a.extras.loop)for(let j=0;j<comps;j++)assert(Math.abs(v[j]-v[v.length-comps+j])<1e-4,`loop mismatch ${a.name} ${k}`);tested++;}}
const portrait=d.meshes.find(m=>m.name==='head').primitives.find(p=>p.attributes.TEXCOORD_0!==undefined);
assert(portrait);
assert.equal(d.accessors[portrait.attributes.POSITION].count,d.accessors[portrait.attributes.TEXCOORD_0].count);
assert(read(portrait.attributes.TEXCOORD_0).every(v=>Number.isFinite(v)&&v>=0&&v<=1));
const view=d.bufferViews[d.images[0].bufferView];
assert(b.subarray(binAt+view.byteOffset,binAt+view.byteOffset+view.byteLength).equals(fs.readFileSync(path.join(__dirname,'Retrato.png'))));
const result={valid:true,file:path.basename(file),bytes:b.length,vertices:verts,triangles:tris,nodes:d.nodes.length,meshes:d.meshes.length,materials:d.materials.length,animations:expected,channels:tested,checks:['GLB header and chunk bounds','finite vertex and animation values','unit normals and quaternions','index bounds','node hierarchy and unique names','animation channels and timing','loop endpoint continuity'],limitations:'Structural checks only. Visual previews reviewed at selected poses; no engine import or full clipping/performance certification.'};
fs.writeFileSync(path.join(__dirname,'validacao-glb.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
