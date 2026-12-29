// A roupa de herói do Rafinha (modelada em blender/capa.py): capa que balança e máscara, na cor escolhida.
import * as THREE from 'three/webgpu';
import { attribute, uniform, color, mix } from 'three/tsl';
import { insiste } from './pacote.js';
import { pinta, contorno, riscada } from './tinta.js';

const COR = uniform(new THREE.Color('#ef4a4a')); export const CORES = ['#ef4a4a', '#3f8ff0', '#4cbf5c'];
export async function abreFantasia(a) {
  if (a.temFantasia) return; const { default: d } = await insiste((n) => (n ? import('./heroi-malha.js?2') : import('./heroi-malha.js')));
  const le = (t, T) => new T(Uint8Array.from(atob(t), (c) => c.charCodeAt(0)).buffer), c = mix(COR, color('#ffd84a'), attribute('tom', 'vec3').x), M = pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), c), R = contorno(c, 1, 0.95);
  const faz = (m) => { const g = new THREE.BufferGeometry(), f = (k, T, e) => new THREE.BufferAttribute(Float32Array.from(le(m[k], T), (v) => v / e), 3); g.setAttribute('position', f('v', Int16Array, 8192)); g.setAttribute('normal', f('n', Int8Array, 127)); g.setAttribute('tom', f('c', Uint8Array, 255)); g.setIndex(new THREE.BufferAttribute(le(m.f, Uint16Array), 1)); const o = new THREE.Mesh(g, M), G = new THREE.Group(); G.add(o, riscada(o, R)); G.visible = false; return G; };
  const capa = faz(d.capa), mascara = faz(d.mascara); capa.position.set(0, 1.30, -0.02); a.body.add(capa); a.head.add(mascara); a.temFantasia = true; a.capaHeroi = capa;
  /** cor 0-2 veste a capa; null tira tudo. comMascara liga a máscara. */
  a.heroi = (cor, comMascara = false) => { capa.visible = cor !== null; mascara.visible = comMascara; if (cor !== null) COR.value.set(CORES[cor]); };
}
