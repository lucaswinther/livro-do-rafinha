// A roupa de herói do Rafinha (modelada em blender/capa.py): capa que balança e máscara, na cor escolhida.
import * as THREE from 'three/webgpu';
import { attribute, uniform, color, mix, float, vec3, smoothstep, positionGeometry } from 'three/tsl';
import { insiste } from './pacote.js';
import { pinta, contorno, riscada } from './tinta.js';

const COR = uniform(new THREE.Color('#ef4a4a')); export const CORES = ['#ef4a4a', '#3f8ff0', '#4cbf5c'];
const b64 = (t, T) => new T(Uint8Array.from(atob(t), (c) => c.charCodeAt(0)).buffer);
/** Malha com cor por ponto, já com o contorno. */
const faz = (m, M, R) => { const g = new THREE.BufferGeometry(), f = (k, T, e) => new THREE.BufferAttribute(Float32Array.from(b64(m[k], T), (v) => v / e), 3); g.setAttribute('position', f('v', Int16Array, 8192)); g.setAttribute('normal', f('n', Int8Array, 127)); g.setAttribute('tom', f('c', Uint8Array, 255)); g.setIndex(new THREE.BufferAttribute(b64(m.f, Uint16Array), 1)); const o = new THREE.Mesh(g, M), G = new THREE.Group(); G.add(o, riscada(o, R)); G.visible = false; return G; };
export async function abreFantasia(a) {
  if (a.temFantasia) return; const { default: d } = await insiste((n) => (n ? import('./heroi-malha.js?2') : import('./heroi-malha.js')));
  const c = mix(COR, color('#ffd84a'), attribute('tom', 'vec3').x), M = pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), c), R = contorno(c, 1, 0.95);
  const capa = faz(d.capa, M, R), mascara = faz(d.mascara, M, R); capa.position.set(0, 1.30, -0.02); a.body.add(capa); a.head.add(mascara); a.temFantasia = true; a.capaHeroi = capa;
  /** cor 0-2 veste a capa; null tira tudo. comMascara liga a máscara. */
  a.heroi = (cor, comMascara = false) => { capa.visible = cor !== null; mascara.visible = comMascara; if (cor !== null) COR.value.set(CORES[cor]); };
}
/** Capuz de olhinhos e mochila de perninhas do Super Aranhinha (blender/aranha.py). A camiseta e o short mudam de cor em rafinha.js. */
export async function abreAranha(a) {
  if (a.temAranha) return; const { default: d } = await insiste((n) => (n ? import('./aranha-malha.js?2') : import('./aranha-malha.js')));
  // A pintura sai da posição, não dos pontos: a borda fica lisa. Medidas iguais às de blender/aranha.py.
  const p = positionGeometry, PRETO = color('#34313f'), VERM = color('#e23b3b'), faixaDe = (d, w = 0.012) => smoothstep(w, -w, d), longe = (x, y, z) => p.sub(vec3(x, y, z)).length();
  const raio = p.mul(vec3(1, 1 / 1.03, 1)).length(), borda = float(0.40).sub(p.z.div(raio)).mul(0.6), OLHO = [1, -1].flatMap((e) => [[e * 0.21, 0.70, 0.24, 0.17], [e * 0.47, 0.54, 0.16, 0.105]].map((o) => [...o, e]));
  let cap = mix(PRETO, VERM, faixaDe(borda).max(faixaDe(p.x.abs().sub(0.10)))); for (const [x, y, z, r, e] of OLHO) { cap = mix(cap, vec3(1), faixaDe(longe(x, y, z).sub(r + 0.014), 0.008)); cap = mix(cap, vec3(0.03, 0.02, 0.035), faixaDe(longe(x - 0.02 * e, y, z + r).sub(r * 0.62), 0.008)); }
  let moc = mix(PRETO, VERM, faixaDe(p.y.abs().sub(0.13).abs().sub(0.045)).mul(faixaDe(p.x.abs().sub(0.30))).mul(faixaDe(p.z.add(0.26)))); for (const y of [0.28, -0.52]) moc = mix(moc, VERM, faixaDe(vec3(p.x.abs(), p.y, p.z).sub(vec3(0.87, y, -0.18)).length().sub(0.125)));
  const tinge = (c) => [pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), c), contorno(c, 1, 0.95)];
  const capuz = faz(d.capuz, ...tinge(cap)), mochila = faz(d.mochila, ...tinge(moc)); capuz.position.set(0, 0.02, -0.02); mochila.position.set(0, 1.0, -0.06); a.head.add(capuz); a.body.add(mochila); a.temAranha = true; a.mochila = mochila;
  const roupa = a.roupaAranha; a.aranha = (v) => { capuz.visible = mochila.visible = v; roupa(v); if (!v) a.pose = null; };
}
let malhaCao = null; const tecido = {};
/** Capa e máscara de heroína numa das cachorras. A roupa sai sozinha quando ela deixa a cena. */
export async function abreCao() { malhaCao ??= (await insiste((n) => (n ? import('./cao-malha.js?2') : import('./cao-malha.js')))).default; }
export function vesteCao(g, cor = '#ef4a4a') {
  const b = g.boneco; if (b.roupas?.length) return; const T = (tecido[cor] ??= (() => { const c = mix(color(cor), color('#ffd84a'), attribute('tom', 'vec3').x); return [pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), c), contorno(c, 1, 1.0)]; })());
  const capa = faz(malhaCao.capa, ...T), mascara = faz(malhaCao.mascara, ...T); capa.visible = mascara.visible = true; b.a.body.add(capa); b.a.head.add(mascara); b.roupas = [capa, mascara]; g.capa = capa;
}
/** Capacete de bombeiro (blender/capacete.py). */
export async function abreCapacete(a) {
  if (a.temCapacete) return; const { default: d } = await insiste((n) => (n ? import('./capacete-malha.js?2') : import('./capacete-malha.js'))), t = attribute('tom', 'vec3'), c = mix(color('#e8432f'), color('#ffd23f'), t.x);
  const o = faz(d.capacete, pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), c), contorno(c, 1, 1)); a.head.add(o); a.temCapacete = true; a.capacete = (v) => { o.visible = v; };
}
let malhaCapa = null;
/** Capinha da Super Sofia: a mesma capa do Rafinha, menor. */
export async function vesteSofia(so) {
  if (!so.capa) { malhaCapa ??= (await import('./heroi-malha.js')).default; const c = mix(color('#ff5d8f'), color('#ffd84a'), attribute('tom', 'vec3').y); so.capa = faz(malhaCapa.capa, pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), c), contorno(c, 1, 1)); so.capa.position.set(0, 0.92, -0.02); so.capa.scale.set(0.95, 0.72, 0.8); so.a.body.add(so.capa); }
  return so.capa;
}
