// O troninho do tamanho do Rafinha: assento baixo, encosto de rei e estrelinha.
import * as THREE from 'three/webgpu';
import { color } from 'three/tsl';
import { pinta, contorno, riscada } from './tinta.js';

const tintas = {}, tinta = (c) => (tintas[c] ??= { m: pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), color(c)), t: contorno(color(c), 1, 1) });
const G = {};
function formas() {
  if (G.bacia) return G; const V = (...p) => p.map(([x, y]) => new THREE.Vector2(x, y));
  G.bacia = new THREE.LatheGeometry(V([0.001, 0], [0.40, 0], [0.435, 0.02], [0.43, 0.05], [0.33, 0.12], [0.31, 0.17], [0.36, 0.24]), 40).scale(1.05, 1.45, 1.05); G.aro = new THREE.TorusGeometry(0.315, 0.062, 14, 44).rotateX(Math.PI / 2).scale(1.12, 0.8, 1.06).translate(0, 0.365, 0); G.fundo = new THREE.CircleGeometry(0.3, 30).rotateX(-Math.PI / 2).translate(0, 0.30, 0);
  const s = new THREE.Shape(); s.moveTo(-0.37, 0.10); s.lineTo(-0.41, 0.62); s.bezierCurveTo(-0.42, 0.80, -0.30, 0.80, -0.235, 0.90); s.bezierCurveTo(-0.16, 1.06, 0.16, 1.06, 0.235, 0.90); s.bezierCurveTo(0.30, 0.80, 0.42, 0.80, 0.41, 0.62); s.lineTo(0.37, 0.10); s.closePath(); G.encosto = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 16 }).translate(0, 0, -0.44).scale(1, 1.22, 1);
  G.braco = new THREE.CapsuleGeometry(0.055, 0.34, 6, 14).rotateX(Math.PI / 2); const e = new THREE.Shape(); for (let i = 0; i < 10; i++) { const t = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.05 : 0.1; e[i ? 'lineTo' : 'moveTo'](Math.cos(t) * r, Math.sin(t) * r); } e.closePath(); G.estrela = new THREE.ExtrudeGeometry(e, { depth: 0.02, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }).translate(0, 1.0, -0.33); G.bola = new THREE.SphereGeometry(0.062, 16, 12); return G;
}
/** Altura do assento, para quem vai sentar. */
export const ASSENTO = 0.39;
export function troninho(x, y, s = 1, yaw = 0) {
  const F = formas(), g = new THREE.Group(), dentro = new THREE.Group(), por = (geo, c, p) => { const { m, t } = tinta(c), o = new THREE.Mesh(geo, m); const l = riscada(o, t); if (p) { o.position.set(...p); l.position.set(...p); } dentro.add(o, l); };
  por(F.encosto, '#5fb0e6'); por(F.bacia, '#ffffff'); por(F.fundo, '#39789f'); por(F.aro, '#8fd0f5'); por(F.estrela, '#ffcf3f'); for (const e of [-1, 1]) { por(F.braco, '#ffcf3f', [e * 0.43, 0.46, -0.20]); por(F.bola, '#ffcf3f', [e * 0.235, 1.16, -0.40]); }
  dentro.rotation.y = yaw; g.add(dentro); g.position.set(x, y, 0); g.scale.setScalar(s); g.userData = { larg: 1.0 * s, alt: 1.05 * s }; return g;
}
