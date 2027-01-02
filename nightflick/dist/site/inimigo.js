// Inimigos: atuação própria, ossos especiais de cada objeto possuído e corpo que aceita qualquer finalização
import { T } from './look.js'; import { Actor } from './motion.js'; import { Corpo } from './corpo.js'; import { Final } from './final.js';
const { sin, cos, PI, min, max, abs, exp } = Math;
const roda = (b, eixo, a) => { if (b) b.rotation[eixo] = a; }, incha = (b, k) => { if (b) b.scale.setScalar(k); };
// movimento das peças do objeto que cada sombra possuiu; m guarda o estado de jogo (casca quebrada, inchado, hora)
const PECAS = {
  casca(b, t, e, m) { const c = b.casca; if (!c) return; if (m.rachou === undefined) { c.scale.setScalar(1); c.rotation.set(0, 0, .02 * sin(t * 2.2)); return; } const u = m.rachou += m.dt, r = e.repouso.casca; c.position.set(r.x + u * 1.6, r.y + 2.4 * u - 5 * u * u, r.z - u * .9); c.rotation.set(-u * 5, 0, u * 7); c.scale.setScalar(max(1e-4, 1 - max(0, u - .55) * 3)); },
  molejo(b, t, e) { const m = b.mola; if (m) { const y = b.chest.getWorldPosition(new T.Vector3()).y - b.hips.getWorldPosition(new T.Vector3()).y; m.rotation.y = sin(t * 3) * .1; } },
  baiacu(b, t, e, m) { const k = m.inchado = (m.inchado ?? 0) + ((m.cheio ? 1 : 0) - (m.inchado ?? 0)) * min(1, m.dt * 9); incha(b.espin, .74 + .3 * k + .02 * sin(t * 3)); e.in.children[0].scale.setScalar(1 + .24 * k); },
  cuco(b, t) { roda(b.pinL0, 'x', .12 * sin(t * 4)); },
  realejo(b, t, e) { roda(b.mani, 'x', t * (e.a.state === 'power' ? 9 : 2.2)); },
  madame(b, t, e) { const w = e.a.state === 'idle' ? .5 : 2; for (let i = 0; i < 3; i++) { roda(b['aro' + i], 'y', (i % 2 ? -1 : 1) * t * .22 * w); if (b['aro' + i]) b['aro' + i].rotation.x = .035 * sin(t * 1.7 + i); } if (b.velas) b.velas.scale.setScalar(1 + .02 * sin(t * 13)); },
  penumbra(b, t, e) { roda(b.coroa, 'z', t * .25); if (b.coroa) b.coroa.scale.setScalar(1 + .035 * sin(t * 2.1) + (e.a.state === 'power' ? .12 : 0)); },
  cacaluz(b, t) { for (const n of ['velaL', 'velaR']) if (b[n]) b[n].scale.set(1, 1 + .12 * sin(t * 11 + (n === 'velaR' ? 2 : 0)), 1); },
  vigia(b, t) { roda(b.eyeL, 'z', 0); }, reflexo() { }, friagem() { }, riso() { }, pranto() { }, sombra() { },
};
export class Inimigo {
  constructor(s, esc = .62, nome) {
    this.s = s; this.nome = nome || s.info.nome || 'sombra'; if (s.info.id >= 100 && s.info.id < 200) s.info = { ...s.info, id: s.info.id + 100 }; /* partituras dos inimigos: 200 em diante */ this.a = new Actor(s); this.a.info.tempo = 1; this.g = new T.Group(); this.in = new T.Group(); this.in.add(s.scene); this.g.add(this.in); this.esc = esc; this.g.scale.setScalar(esc); this.corpo = new Corpo(s); this.repouso = {}; for (const n in s.bones) this.repouso[n] = s.bones[n].position.clone(); this.m = { dt: 0 }; this.vida = 0; this.voltar();
  }
  voltar() { this.fim?.largar(); this.fim = null; this.fora = false; this.g.visible = true; this.in.matrixAutoUpdate = true; this.in.position.set(0, 0, 0); this.in.rotation.set(0, 0, 0); this.in.scale.set(1, 1, 1); this.corpo.limpar(); this.susto = 0; this.m = { dt: 0, cheio: this.m.cheio && this.nome === 'baiacu' }; this.vida = 0; this.s.scene.scale.setScalar(1); if (this.s.bones.casca) { this.s.bones.casca.position.copy(this.repouso.casca); } this.a.time = 0; this.a.play('idle', true); }
  atuar(estado, loop) { this.a.play(estado, loop); this.susto = estado === 'brake' ? 1 : 0; }
  assustar() { if (this.susto || this.fim) return; this.susto = 1; this.a.play('brake', false); }
  finalizar(id, props, pai, o) { this.fim?.largar(); this.m.cheio = false; this.fim = new Final(id, this, props, pai, o); return this.fim; }
  passo(dt, posar = true) {
    if (this.fora) return; this.m.dt = dt; this.vida += dt; const a = this.a; if (this.susto || this.fim) { a.blink = 0; a.blinkT = 2; } if (!this.fim && a.done && !a.loop && !this.susto) a.play('idle', true);
    if (!this.fim?.def.duro) { if (posar) a.update(dt); else a.quieto(dt); PECAS[this.nome]?.(this.s.bones, this.vida, this, this.m); }
    if (this.fim) { this.fim.passo(dt); if (this.fim.fim) { this.fora = true; this.g.visible = false; } }
  }
}
