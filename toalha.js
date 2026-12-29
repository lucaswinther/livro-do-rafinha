// A toalha de capuz do Rafinha (modelada em blender/toalha.py), vestida na cabeça e no corpo dele.
import * as THREE from 'three/webgpu';
import { attribute } from 'three/tsl';
import { insiste } from './pacote.js';
import { pinta, contorno, riscada } from './tinta.js';

export async function abreToalha(a) {
  if (a.temToalha) return; const { default: d } = await insiste((n) => (n ? import('./toalha-malha.js?2') : import('./toalha-malha.js')));
  const le = (t, T) => new T(Uint8Array.from(atob(t), (c) => c.charCodeAt(0)).buffer), c = attribute('tom', 'vec3'), M = pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), c.mul(c)), R = contorno(c.mul(c), 1, 0.95);
  const faz = (m) => { const g = new THREE.BufferGeometry(), f = (k, T, e) => new THREE.BufferAttribute(Float32Array.from(le(m[k], T), (v) => v / e), 3); g.setAttribute('position', f('v', Int16Array, 8192)); g.setAttribute('normal', f('n', Int8Array, 127)); g.setAttribute('tom', f('c', Uint8Array, 255)); g.setIndex(new THREE.BufferAttribute(le(m.f, Uint16Array), 1)); const o = new THREE.Mesh(g, M), G = new THREE.Group(); G.add(o, riscada(o, R)); G.visible = false; return G; };
  const capuz = faz(d.capuz), corpo = faz(d.corpo); a.head.add(capuz); a.body.add(corpo); a.temToalha = true; a.toalha = (v) => { capuz.visible = corpo.visible = v; };
}
