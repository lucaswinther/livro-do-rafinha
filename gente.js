// Quem aparece na história: o Rafinha, os três porquinhos e o lobo, já com as juntas e a passada.
import * as THREE from 'three/webgpu';
import { rig } from './movimento.js';
import { buildRafinha, openRafinha } from './rafinha.js';
import { buildBicho, openTurma } from './turma.js';

export const openGente = () => Promise.all([openRafinha(), openTurma()]);
const group = (pos, ...k) => { const g = new THREE.Group(); if (pos) g.position.set(...pos); g.add(...k); return g; };
/** Tronco, cabeça, braços e rabo giram juntos em volta da cintura; as pernas ficam no quadril. */
function assemble(a, [y, z], parts) {
  a.hold = group([0, -y, -z], ...parts); a.chest = group([0, y, z], a.hold); a.inner = group(null, a.chest, ...a.legs, ...a.suit); a.g = group(null, a.inner);
}
export function makeRafinha() {
  const a = buildRafinha(); assemble(a, [0.84, 0], [a.body, a.head, ...a.arms]); a.g.scale.setScalar(0.95);
  return rig(a, { hip: 0.66, a: 0.3, b: 0.175, foot: 0.185, heel: -0.15, toe: 0.17, split: 0.5, flick: 0.6, reach: [0.15, 0.33], jog: [2.2, 4.4], top: 3.1, clear: 0.05, kick: 2.1, trail: 6.5, bounce: 3, ahead: 0.08, narrow: 0.6, settle: 0.06, crouch: 0.2, roll: 0.8, pivot: 0.84, mid: 0, out: 0.12 });
}
const EM_PE = { hip: 0.36, a: 0.15, b: 0.112, foot: 0.098, heel: -0.06, toe: 0.12, split: 0.5, flick: 0.5, reach: [0.09, 0.2], jog: [1.6, 3.2], top: 3.6, clear: 0.035, kick: 2, trail: 5.5, bounce: 3.4, ahead: 0.05, wide: 1.05, narrow: 0.75, settle: 0.045, crouch: 0.11, roll: 0.8, pivot: 0.7, mid: 0, out: 0.15, open: 0.3 };
/** Palhinha, Toquinho e Tijolino: a roupa e o tamanho mudam. */
const PORCOS = [['#ffc93d', 0.92], ['#4f9be8', 0.97], ['#ee5a4f', 1.02]];
export function makePorco(i) {
  const [cor, tam] = PORCOS[i], a = Object.assign(buildBicho('porco', { roupa: new THREE.Color(cor) }), { tall: 1.9 });
  assemble(a, [0.7, 0], [a.body, a.head, a.tail, ...a.arms]); a.g.scale.setScalar(tam); return rig(a, { ...EM_PE });
}
export function makeLobo() {
  const a = Object.assign(buildBicho('lobo'), { tall: 1.9 });
  assemble(a, [0.7, 0], [a.body, a.head, a.tail, ...a.arms]); a.g.scale.setScalar(1.42); return rig(a, { ...EM_PE });
}
export { animate, cue } from './movimento.js';
