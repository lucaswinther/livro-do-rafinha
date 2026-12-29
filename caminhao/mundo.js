// As peças do Blender em jeito de desenho, a cidade que se repete, o céu e a câmera.
import * as THREE from 'three/webgpu';
import { attribute, screenUV, mix, color, uniform } from 'three/tsl';
import { pinta, contorno, riscada } from './tinta.js';
import PECAS from './pecas.js';

/** A rua dá a volta a cada L metros: a cidade de um lado é igual à do outro. */
export const L = 130;
const geos = {}, b64 = (t, T) => new T(Uint8Array.from(atob(t), (c) => c.charCodeAt(0)).buffer), linear = Float32Array.from({ length: 256 }, (_, i) => { const v = i / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
export function geo(nome) {
  if (geos[nome]) return geos[nome]; const p = PECAS[nome], g = new THREE.BufferGeometry(); if (!p) throw new Error('peça que não existe: ' + nome);
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(b64(p.v, Int16Array), (v) => v / p.e), 3)); g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(b64(p.n, Int8Array), (v) => v / 127), 3)); g.setAttribute('tom', new THREE.BufferAttribute(Float32Array.from(b64(p.c, Uint8Array), (v) => linear[v]), 3)); g.setIndex(new THREE.BufferAttribute(b64(p.f, Uint16Array), 1)); return (geos[nome] = g);
}
let M, T, TF; const tintas = () => { M ??= pinta(new THREE.MeshBasicNodeMaterial(), attribute('tom', 'vec3'), { risca: 0.35 }); T ??= contorno(attribute('tom', 'vec3'), 1, 1); TF ??= contorno(attribute('tom', 'vec3'), 0.6, 1); };
/** Malha pronta com contorno. fino: traço mais leve, para coisa pequena. */
export function faz(g, { sombra = true, traco = true, fino = false } = {}) { tintas(); const G = new THREE.Group(), m = new THREE.Mesh(g, M); m.castShadow = sombra; G.add(m); if (traco) G.add(riscada(m, fino ? TF : T)); return G; }
export const peca = (nome, o) => faz(geo(nome), o);

/** Cola várias peças numa malha só. l = [nome, x, y, z, escala, giro] */
function cola(l) {
  const p = [], n = [], c = [], f = [], m = new THREE.Matrix4(), v = new THREE.Vector3();
  for (const [nome, x, y, z, s = 1, r = 0] of l) {
    const g = geo(nome), o = p.length / 3, P = g.attributes.position, N = g.attributes.normal; m.makeRotationY(r);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).multiplyScalar(s).applyMatrix4(m); p.push(v.x + x, v.y + y, v.z + z); v.fromBufferAttribute(N, i).applyMatrix4(m); n.push(v.x, v.y, v.z); }
    for (const k of g.attributes.tom.array) c.push(k); for (const k of g.index.array) f.push(k + o);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('tom', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(f); g.computeBoundingSphere(); return g;
}
/** Pranchas do chão: cor lisa, sem contorno. */
function pranchas(l) {
  const p = [], n = [], c = [], f = [], k = new THREE.Color();
  for (const [x0, x1, z0, z1, y, cor] of l) { const o = p.length / 3; k.set(cor); p.push(x0, y, z0, x1, y, z0, x1, y, z1, x0, y, z1); for (let i = 0; i < 4; i++) { n.push(0, 1, 0); c.push(k.r, k.g, k.b); } f.push(o, o + 2, o + 1, o, o + 3, o + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('tom', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(f); return g;
}
export const RUA = { z0: -3.3, z1: 2.0 };

/** Monta a cidade. vazio = [x0, x1] trechos sem casa (onde fica a máquina). */
export function cidade(cena, vazio) {
  const l = [], sorte = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(77), livre = (x, w) => !vazio.some(([a, b]) => x + w > a && x - w < b), casas = ['casa0', 'predio', 'casa1', 'casa2', 'predio', 'casa2', 'casa0', 'casa1'];
  let x = 2.5, i = 0; while (x < L - 2) { if (livre(x, 3)) { l.push([casas[i % casas.length], x, 0.1, -8.3, 1, 0]); i++; if (livre(x + 3.6, 1.5) && x + 4 < L) l.push([sorte() > 0.45 ? 'arvore0' : 'arvore1', x + 3.65, 0.1, -7.4 - sorte() * 1.4, 0.85 + sorte() * 0.3, sorte() * 6]); } x += 7.2; }
  for (x = 0.8; x < L; x += 13) if (livre(x, 0.6)) l.push(['poste', x, 0.1, -3.9, 1, 0]);
  for (x = 6.5; x < L; x += 13) { if (!livre(x, 1.5)) continue; l.push([['banco', 'hidrante', 'arbusto'][Math.round(x / 13) % 3], x, 0.1, -4.9, 1, 0]); l.push(['arbusto', x + 4, 0.1, -6.3, 0.9, sorte() * 6]); }
  for (x = 1.9; x < L - 1.8; x += 3.72) if (livre(x, 1.9)) l.push(['cerca', x, 0.1, -11.4, 1.1, 0]);
  for (x = 3; x < L; x += 4.4) l.push([sorte() > 0.35 ? 'flor' : 'arbusto', x + sorte() * 2, 0.08, 5.6 + sorte() * 1.6, 0.9 + sorte() * 0.5, sorte() - 0.5]);
  for (x = 9; x < L; x += 9.3) l.push([sorte() > 0.5 ? 'arvore1' : 'arvore0', x, 0.1, -14 - sorte() * 3, 1.1, sorte() * 6]);
  const G = new THREE.Group(), lote = 13; for (let a = 0; a < L; a += lote) { const q = l.filter((k) => k[1] >= a && k[1] < a + lote); if (!q.length) continue; const g = cola(q); for (const d of [-L, 0, L]) { const m = faz(g); m.position.x = d; G.add(m); } }
  const chao = [[-L, 2 * L, -60, 14, -0.02, '#a9db8e'], [-L, 2 * L, -11, -5.2, 0.0, '#b9e39c'], [-L, 2 * L, -5.2, RUA.z0, 0.02, '#ece1d2'], [-L, 2 * L, RUA.z1, 4.6, 0.02, '#ece1d2'], [-L, 2 * L, RUA.z0 - 0.16, RUA.z0, 0.03, '#cfc3c6'], [-L, 2 * L, RUA.z1, RUA.z1 + 0.16, 0.03, '#cfc3c6'], [-L, 2 * L, RUA.z0, RUA.z1, 0.01, '#8d8aa0']];
  for (let a = -L; a < 2 * L; a += 3.25) chao.push([a + 0.7, a + 2.3, -0.78, -0.56, 0.025, '#fff3d0']); for (let a = -L; a < 2 * L; a += 2.6) { chao.push([a, a + 0.05, RUA.z1 + 0.16, 4.6, 0.025, '#d9ccc4'], [a, a + 0.05, -5.2, RUA.z0 - 0.16, 0.025, '#d9ccc4']); }
  const m = faz(pranchas(chao), { sombra: false, traco: false }); m.children[0].frustumCulled = false; G.add(m); cena.add(G);
  // Sombra de verdade, lilás, caindo por cima do chão.
  const s = new THREE.Mesh(new THREE.PlaneGeometry(60, 40).rotateX(-Math.PI / 2), new THREE.ShadowNodeMaterial({ color: '#4a3470', opacity: 0.34, transparent: true, depthWrite: false })); s.position.y = 0.045; s.receiveShadow = true; s.renderOrder = 2; cena.add(s);
  // Morros e nuvens andam devagar; o passo deles cabe certinho na volta da rua.
  const longe = new THREE.Group(), nuvens = new THREE.Group(); for (let k = -4; k < 5; k++) { const a = peca('morro', { sombra: false }); a.position.set(k * 26, 0, -34); longe.add(a); const n = peca('nuvem', { sombra: false }); n.position.set(k * 13 + (k % 2) * 3, 11.5 + ((k * 7 + 40) % 3) * 1.6, -30); n.scale.setScalar(0.9 + ((k * 5 + 40) % 3) * 0.2); nuvens.add(n); } cena.add(longe, nuvens);
  cena.backgroundNode = mix(color('#fdf3d6'), color('#8fd6f2'), screenUV.y.oneMinus().smoothstep(0.45, 0.95));
  return (cx, t) => { s.position.x = cx; const p = cx * 0.8; longe.position.x = p; const v = cx * 0.9 + t * 0.25; nuvens.position.x = cx + (((v - cx) % 26) + 26) % 26 - 13; };
}

/** Câmera de lado, um pouquinho de cima. larg = quantos metros precisam caber. */
export class Camera {
  constructor() { this.c = new THREE.PerspectiveCamera(26, 1, 1, 160); this.dx = 0; this.larg = 13; this.y = 2.0; this.forma = 1.6; this.treme = 0; this.t = 0; this.quer = { dx: 0, larg: 13, y: 2.0 }; this.dir = new THREE.Vector3(0.20, 0.33, 1).normalize(); }
  vai(dx, larg = 13, y = 2.0) { this.quer = { dx, larg, y }; }
  anda(dt, x) {
    this.t += dt; this.treme = Math.max(0, this.treme - dt * 1.5); const k = -Math.expm1(-2.2 * dt), q = this.quer; this.dx += (q.dx - this.dx) * k; this.larg += (q.larg - this.larg) * k; this.y += (q.y - this.y) * k;
    const c = this.c, v = Math.tan((c.fov * Math.PI) / 360), pe = this.forma < 1, d = Math.max(((pe ? 0.88 : 1) * this.larg) / (2 * v * this.forma), 3.9 / v), s = this.treme * 0.12, X = x + this.dx, Y = this.y + (pe ? 0.6 : 0.35);
    c.aspect = this.forma; c.position.set(X + this.dir.x * d + Math.sin(this.t * 57) * s, Y + this.dir.y * d + Math.cos(this.t * 49) * s, this.dir.z * d); c.lookAt(X, Y, 0); c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
}
/** Pedacinhos que voam: fumaça, estrela, confete. */
export class Festa {
  constructor(cena) { this.cena = cena; this.l = []; this.casa = {}; }
  solta(nome, x, y, z, { vx = 0, vy = 3, vz = 0, g = 9, vida = 1.2, s = 1, cresce = 0, gira = 6 } = {}) {
    if (this.l.length > 90) return; const m = this.casa[nome]?.pop() ?? peca(nome, { sombra: false, fino: true }); this.cena.add(m); m.position.set(x, y, z); m.rotation.set(Math.random() * 6 * (gira ? 1 : 0), Math.random() * 6 * (gira ? 1 : 0), 0); this.l.push({ m, nome, vx, vy, vz, g, vida, s, cresce, gira, t: 0 });
  }
  anda(dt) { this.l = this.l.filter((p) => { p.t += dt; if (p.t > p.vida) { p.m.removeFromParent(); (this.casa[p.nome] ??= []).push(p.m); return false; } p.vy -= p.g * dt; p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt; if (p.g > 0 && p.m.position.y < 0.1) { p.m.position.y = 0.1; p.vy *= -0.3; p.vx *= 0.6; } p.m.rotation.x += p.gira * dt; p.m.rotation.z += p.gira * 0.7 * dt; const u = p.t / p.vida; p.m.scale.setScalar(Math.max(0.01, (p.s + p.cresce * p.t) * Math.min(1, u * 8) * Math.min(1, (1 - u) * 3))); return true; }); }
  estrelas(x, y, z, n = 8) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; this.solta('estrela', x, y, z, { vx: Math.cos(a) * 3, vz: Math.sin(a) * 1.5 + 1, vy: 3 + Math.random() * 3, s: 0.8 + Math.random() * 0.6, vida: 1.1 }); } }
  fumaca(x, y, z, n = 5, s = 0.7) { for (let i = 0; i < n; i++) this.solta('bolinha', x + (Math.random() - 0.5) * 0.8, y, z + (Math.random() - 0.5) * 0.8, { vx: (Math.random() - 0.5) * 2, vz: (Math.random() - 0.5) * 2, vy: 0.8 + Math.random(), g: -0.5, gira: 0, s, cresce: 1.2, vida: 0.7 + Math.random() * 0.4 }); }
  confete(x, y, z, n = 40) { for (let i = 0; i < n; i++) this.solta('confete' + (i % 4), x + (Math.random() - 0.5) * 7, y + Math.random() * 3, z + (Math.random() - 0.5) * 4, { vx: (Math.random() - 0.5) * 3, vy: Math.random() * 4, vz: Math.random() * 2, g: 4, gira: 9, s: 1.6, vida: 2 + Math.random() * 1.2 }); }
}
