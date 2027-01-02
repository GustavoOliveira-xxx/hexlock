// Uma cena final: roteiro próprio por skin, com palco, planos de câmera, herói e inimigo dirigidos quadro a quadro.
import { T } from './look.js'; import { Final } from './final.js'; import { FORMAS } from './fx.js'; import { GEO, Palco3 } from './palcos.js'; import { CENAS } from './cenas.js';
const { sin, cos, PI, min, max, abs, exp } = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), E = new T.Euler();
const geo = {}, pega = k => geo[k] ||= (GEO[k] || FORMAS[k] || (console.error('forma ausente', k), GEO.bola))();
export class Cena extends Final {
  constructor(id, e, props, cena, o) {
    e.g.position.set(0, 0, 0); e.g.rotation.set(0, 0, 0); super(id, e, props, cena, { ...o, yaw: 0, plateia: 0 }); this.def = CENAS[id]; this.j = o.jogo; this.d = this.def.d; this.malhas = {}; this.palco = new Palco3(this.def, id + 1); cena.add(this.palco.g); this.eh = .48 / this.k; this.corte = -1; this.olhos = []; this.modoCara = 'susto'; this.montaOlhos(); this.ini = V(0, 0, -1.35); this.ho = {}; { const a = this.heroi; a.longe = 0; a.play('fin', false); this.hf = a.clip.hit || 1; a.play('power', false); this.hp = a.clip.hit || 1; a.play('idle', true); }
  }
  // olhos em X e olhos rodando, presos na cabeça do inimigo
  montaOlhos() { const b = this.e.s.bones, h = b.head; if (!h) return; for (const n of ['eyeL', 'eyeR']) { const o = b[n]; if (!o) continue; const r = this.e.repouso[n], g = new T.Group(), m = this.mX ||= new T.MeshBasicMaterial({ color: '#fff3d8' }), uma = this.nX = n === 'eyeL' && !b.eyeR ? 1.6 : 1; for (const s of [1, -1]) { const q = new T.Mesh(pega('capsula'), m); q.scale.set(.075 * uma, .3 * uma, .075 * uma); q.rotation.z = s * PI / 4; g.add(q); } (o.parent || h).add(g); g.position.copy(r); g.position.z += .1; g.visible = false; this.olhos.push([o, g]); } }
  cara(t0, m) { if (this.t >= t0) this.modoCara = m; }
  // herói no palco: x, y, z, giro e escala; sem chamada, fica no lugar de descanso
  H(o = {}) { this.ho = { ...this.ho, ...o }; }
  poeHeroi() { const o = this.ho, h = this.j.h, k = this.k, s = .48 * (o.s ?? 1); h.visible = !o.some; h.position.set((o.x ?? this.ini.x) * k, (o.y ?? 0) * k, (o.z ?? this.ini.z) * k); this.j.rot = this.j.alvoRot = o.ry || 0; h.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); h.scale.set(s * (o.sx ?? 1), s * (o.sy ?? 1), s * (o.sz ?? 1)); }
  // clipes do herói e do inimigo, disparados uma vez no instante marcado
  a(t0, n, v = 1, loop) { if (this.em1(t0)) { const a = this.heroi; a.play(n, loop ?? (n === 'idle' || n === 'dash')); a.speed = (a.info.tempo || 1) * v; } }
  // golpe e poder marcados pelo instante do contato
  G(t, v = 1) { this.a(max(.01, t - this.hf / v), 'fin', v); }
  P(t, v = 1) { this.a(max(.01, t - this.hp / v), 'power', v); }
  ea(t0, n, loop = true) { if (this.em1(t0)) { this.e.susto = n === 'brake' ? 1 : 0; this.e.a.play(n, loop); } }
  // peça avulsa: geometria simples ou forma da skin
  M(n, f, cor, o = {}) {
    let m = this.malhas[n]; if (!m) { const mt = o.luz ? new T.MeshBasicMaterial({ color: cor }) : new T.MeshStandardMaterial({ color: cor, roughness: o.rug ?? .5, metalness: o.metal || 0, emissive: o.brilha || '#000000' }); if (o.op !== undefined) { mt.transparent = true; mt.depthWrite = false; } if (['plano', 'disco', 'tubo', 'meia'].includes(f)) mt.side = T.DoubleSide; m = this.malhas[n] = new T.Mesh(pega(f), mt); m.castShadow = !o.luz && o.op === undefined; m.receiveShadow = !o.luz; m.frustumCulled = false; this.g.add(m); }
    const s = max(1e-4, o.s ?? 1); m.visible = s > .002 && (o.op ?? 1) > .01 && Math.abs((o.sx ?? 1) * (o.sy ?? 1) * (o.sz ?? 1)) > 1e-6; if (o.op !== undefined) m.material.opacity = o.op; m.position.set(o.x || 0, o.y || 0, o.z || 0); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0, o.ord || 'YXZ'); m.scale.set(s * (o.sx ?? 1), s * (o.sy ?? 1), s * (o.sz ?? 1)); return m;
  }
  // palavra pintada em uma placa do palco
  X(n, txt, cor, o = {}) {
    let m = this.malhas[n]; if (!m || m.txt !== txt) { if (m) { m.material.map.dispose(); m.material.dispose(); m.removeFromParent(); } const k = document.createElement('canvas'), x = k.getContext('2d'), ft = '900 128px "Bowlby One","Arial Black",sans-serif'; x.font = ft; const w = min(2048, x.measureText(txt).width + 60); k.width = w; k.height = 176; x.font = ft; x.textBaseline = 'middle'; x.lineJoin = 'round'; if (o.fundo) { x.fillStyle = o.fundo; x.fillRect(0, 0, w, 176); } else { x.strokeStyle = o.borda || '#15101c'; x.lineWidth = 22; x.strokeText(txt, 30, 92, w - 60); } x.fillStyle = cor; x.fillText(txt, 30, 92, w - 60); const tx = new T.CanvasTexture(k); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4; m = this.malhas[n] = new T.Mesh(pega('plano'), new T.MeshBasicMaterial({ map: tx, transparent: true, side: T.DoubleSide, depthWrite: !!o.fundo })); m.txt = txt; m.prop = w / 176; m.frustumCulled = false; m.renderOrder = 3; this.g.add(m); }
    const s = max(1e-4, min(o.s ?? .3, (o.larg || 1.15) / m.prop)); m.visible = s > .002; m.position.set(o.x || 0, o.y || 0, o.z || 0); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); m.scale.set(s * m.prop, s, 1); return m;
  }
  onde(q) { const w = V(); if (Array.isArray(q)) return w.set(...q).multiplyScalar(this.k); const b = this.e.s.bones, h = this.heroi.b; if (q === 'E') return (b.head || b.chest).getWorldPosition(w); if (q === 'e') return (b.chest || b.head).getWorldPosition(w); if (q === 'H') return h.head.getWorldPosition(w); if (q === 'h') return h.chest.getWorldPosition(w); const a = this.onde('e'), c = this.onde('h'); return a.lerp(c, q === 'd' ? .5 : .4); }
  passo(dt) {
    if (this.fim) return; this.ant = this.t || -1; if (!this.andou) { this.andou = 1; this.ant = -1; } else this.t += dt; const e = this.e; e.corpo.zerar(); this.esvaziar(); for (const n in this.malhas) this.malhas[n].visible = false; this.cv = true; this.ho = {}; this.modoCara = 'susto'; this.C({}); this.def.a(this, min(this.t, this.d)); e.g.visible = this.cv && this.foco !== 'H'; this.poeHeroi(); this.palco.passo(dt);
    const x = this.modoCara === 'x', z = this.modoCara === 'tonto', k = this.modoCara === 'susto' ? 1.22 + .05 * sin(this.t * 31) : 1; for (const [o, g] of this.olhos) { g.visible = (x || z) && !this.partido; g.rotation.z = z ? this.t * 9 : 0; o.scale.setScalar(x || z ? 1e-4 : k); }
    if (this.t >= this.d) this.acabou = true;
  }
  // plano de câmera em vigor: [t, alvo, giro, altura do olhar, abertura, destino]
  plano() { const q = this.def.q; let i = 0; while (i + 1 < q.length && this.t >= q[i + 1][0]) i++; const novo = i !== this.corte; this.corte = i; return [q[i], novo, this.t - q[i][0], (q[i + 1]?.[0] ?? this.d) - q[i][0]]; }
  cacos(t0, n, o) { if (this.t >= t0) this.partido = true; super.cacos(t0, n, o); }
  largar() { for (const [o, g] of this.olhos || []) { g.removeFromParent(); o.scale.setScalar(1); } this.mX?.dispose(); for (const n in this.malhas) { const m = this.malhas[n]; m.material.map?.dispose(); m.material.dispose(); m.removeFromParent(); } this.malhas = {}; this.palco?.largar(); const h = this.j.h; h.rotation.set(0, 0, 0); h.scale.setScalar(.48); h.visible = true; super.largar(); }
}
