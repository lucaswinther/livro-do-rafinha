// A física (Rapier): o caminhão empurra, as caixas voam, o lixo cai de verdade dentro da caçamba.
import * as THREE from 'three/webgpu';
import RAPIER from './rapier.js';
import { peca } from './mundo.js';

export const PASSO = 1 / 60;
/** [formato, medidas, peso] de cada coisa: caixa = meias medidas; cilindro = meia altura e raio. */
const COISAS = { caixa: ['b', [0.39, 0.39, 0.39], 0.35], caixinha: ['b', [0.26, 0.20, 0.23], 0.5], lata0: ['c', [0.25, 0.19], 0.6], lata1: ['c', [0.25, 0.19], 0.6], lata2: ['c', [0.25, 0.19], 0.6], garrafa0: ['c', [0.34, 0.17], 0.5], garrafa1: ['c', [0.34, 0.17], 0.5], bolapapel: ['e', [0.22], 0.3], pote: ['c', [0.18, 0.20], 0.4] };
const q = new THREE.Quaternion(), E = new THREE.Euler();
export class Fisica {
  static async abre() { await RAPIER.init(); return new Fisica(); }
  constructor() {
    this.w = new RAPIER.World({ x: 0, y: -15, z: 0 }); this.w.timestep = PASSO; this.coisas = []; const C = RAPIER.ColliderDesc;
    this.w.createCollider(C.cuboid(600, 1, 60).setTranslation(0, -1, 0).setFriction(0.8)); this.R = RAPIER;
    const move = () => this.w.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased());
    // Caminhão: frente, chassi e banco.
    this.frente = move(); for (const [x, y, z, a, b, c] of [[2.25, 1.35, 0, 1.6, 0.80, 1.30], [-0.4, 0.78, 0, 3.95, 0.20, 1.0], [-0.12, 1.35, 0, 1.0, 0.45, 1.22]]) this.w.createCollider(C.cuboid(a, b, c).setTranslation(x, y, z).setFriction(0.4), this.frente);
    // Caçamba: a origem é a dobradiça. As paredes são grossas para nada escapar.
    this.cacamba = move(); const parede = (x, y, z, a, b, c, f = 0.35) => this.w.createCollider(C.cuboid(a, b, c).setTranslation(x, y, z).setFriction(f), this.cacamba);
    parede(1.52, 0.02, 0, 1.6, 0.16, 1.36, 0.12); parede(3.05, 0.98, 0, 0.14, 0.95, 1.36, 0.1); parede(1.52, 0.98, 1.36, 1.6, 0.95, 0.12, 0.1); parede(1.52, 0.98, -1.36, 1.6, 0.95, 0.12, 0.1); this.porta = parede(-0.06, 0.98, 0, 0.12, 0.95, 1.36);
    // Tampa invisível: só vale com o caminhão andando.
    this.tampa = [parede(1.52, 2.9, 0, 1.7, 0.12, 1.5), parede(3.05, 2.4, 0, 0.14, 0.6, 1.36), parede(-0.06, 2.4, 0, 0.12, 0.6, 1.36), parede(1.52, 2.4, 1.36, 1.6, 0.6, 0.12), parede(1.52, 2.4, -1.36, 1.6, 0.6, 0.12)]; this.fecha(false);
    // Lixeira
    this.lixo = move(); const lado = (x, y, z, a, b, c) => this.w.createCollider(C.cuboid(a, b, c).setTranslation(x, y, z).setFriction(0.15), this.lixo); lado(0, -0.76, 0, 0.74, 0.10, 0.60); lado(0, 0, 0.58, 0.74, 0.80, 0.08); lado(0, 0, -0.58, 0.74, 0.80, 0.08); lado(0.72, 0, 0, 0.08, 0.80, 0.60); lado(-0.72, 0, 0, 0.08, 0.80, 0.60); this.rolha = lado(0, 1.02, 0, 0.74, 0.08, 0.62);
  }
  /** v: tampa e lado de cá; os outros lados só abrem na hora de despejar. */
  fecha(v, tudo = false) { this.tampa.forEach((c, i) => c.setEnabled(i === 0 || i === 3 ? v : !tudo)); }
  /** Move um corpo que não cai sozinho. pulo: teletransporte. */
  poe(b, x, y, z, rx = 0, rz = 0, pulo = false) { q.setFromEuler(E.set(rx, 0, rz)); if (pulo) { b.setTranslation({ x, y, z }, true); b.setRotation(q, true); } b.setNextKinematicTranslation({ x, y, z }); b.setNextKinematicRotation(q); }
  nasce(cena, nome, x, y, z, grupo) {
    const [f, m, peso] = COISAS[nome], D = this.R.ColliderDesc, d = f === 'b' ? D.roundCuboid(m[0] - 0.04, m[1] - 0.04, m[2] - 0.04, 0.04) : f === 'c' ? D.cylinder(...m) : D.ball(...m); E.set(0, Math.random() * (nome === 'caixa' ? 0.12 : 6), 0); q.setFromEuler(E);
    const b = this.w.createRigidBody(this.R.RigidBodyDesc.dynamic().setTranslation(x, y, z).setRotation(q).setLinearDamping(0.12).setAngularDamping(0.5)); this.w.createCollider(d.setDensity(peso).setFriction(0.55).setRestitution(0.22), b);
    const c = { nome, b, m: peca(nome, { fino: nome !== 'caixa' }), grupo, p0: new THREE.Vector3(x, y, z), p1: new THREE.Vector3(x, y, z), q0: q.clone(), q1: q.clone(), v: 0, arco: null, dentro: false }; c.m.position.set(x, y, z); cena.add(c.m); this.coisas.push(c); return c;
  }
  some(c) { this.w.removeRigidBody(c.b); c.m.removeFromParent(); this.coisas.splice(this.coisas.indexOf(c), 1); }
  /** Vai voando até um lugar: alvo() diz onde é a cada instante. */
  voa(c, alvo, d = 0.7, h = 2, fim) { c.b.setBodyType(this.R.RigidBodyType.KinematicPositionBased, true); for (let i = 0; i < c.b.numColliders(); i++) c.b.collider(i).setSensor(true); const p = c.b.translation(); c.arco = { x: p.x, y: p.y, z: p.z, alvo, d, h, t: 0, fim, a: c.q1.clone() }; }
  passo(batida) {
    for (const c of this.coisas) {
      const a = c.arco; if (!a) continue; a.t += PASSO; const u = Math.min(1, a.t / a.d), p = a.alvo(), k = { x: a.x + (p.x - a.x) * u, y: a.y + (p.y - a.y) * u + 4 * u * (1 - u) * a.h, z: a.z + (p.z - a.z) * u }; c.b.setNextKinematicTranslation(k); q.setFromEuler(E.set(u * 6.28, 0, u * 3.14)).multiply(a.a); c.b.setNextKinematicRotation(q);
      if (u >= 1) { c.arco = null; c.b.setBodyType(this.R.RigidBodyType.Dynamic, true); for (let i = 0; i < c.b.numColliders(); i++) c.b.collider(i).setSensor(false); c.b.setLinvel({ x: p.vx ?? 0, y: -2, z: 0 }, true); a.fim?.(c); }
    }
    this.w.step();
    for (const c of this.coisas) { c.p0.copy(c.p1); c.q0.copy(c.q1); c.p1.copy(c.b.translation()); c.q1.copy(c.b.rotation()); if (c.b.isDynamic()) { const v = c.b.linvel(), n = Math.hypot(v.x, v.y, v.z); if (c.v - n > 2.2) batida?.(c, c.v - n); c.v = n; } }
  }
  desenha(k) { for (const c of this.coisas) { c.m.position.lerpVectors(c.p0, c.p1, k); c.m.quaternion.slerpQuaternions(c.q0, c.q1, k); } }
  /** Volta da rua: tudo anda junto, sem ninguém notar. */
  desloca(dx) { for (const c of this.coisas) { const p = c.b.translation(); c.b.setTranslation({ x: p.x + dx, y: p.y, z: p.z }, true); c.p0.x += dx; c.p1.x += dx; if (c.arco) c.arco.x += dx; } }
}
