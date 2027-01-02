// Porquinhos e lobo modelados no Blender, em versão desenho. O arquivo traz meio bicho; a outra metade nasce espelhada.
import * as THREE from 'three/webgpu';
import { smoothstep, attribute, texture, uniform, float, mix } from 'three/tsl';
import { unpack, gunzip, insiste } from './pacote.js';
import { abre, pinta, contorno, riscada } from './tinta.js';
import { skeleton, eyeMaterial } from './rafinha.js';
import { spring, clamp } from './passo.js';

const ESCURO = ['#33202a', '#7a5566', '#150a10'], IRIS = { 'e-branca': ['#4a2a18', '#9a6238', '#1c0d08'], 'e-cinderela': ['#2c4a78', '#6a9ad4', '#12203a'], 'e-bela': ['#4a2a10', '#b07a2c', '#1c0e05'], 'e-rapunzel': ['#2f5a34', '#74b25c', '#132a18'], 'e-aurora': ['#5a2a78', '#b06ad4', '#260f38'], 'e-rainha': ['#2f5a34', '#8ac45c', '#132a18'], 'e-rainhamae': ['#4a2a18', '#a06a3c', '#1c0d08'], 'e-gelada': ['#2c5a88', '#7cc4f4', '#102a44'], 'e-sereia': ['#1f5a62', '#4cc4c4', '#0c2a30'], 'e-genio': ['#6a3f10', '#f0b030', '#2a1604'], 'e-principe': ['#3a2014', '#96602f', '#170a06'], 'e-aladim': ['#2e180f', '#7a4a2a', '#120805'], 'e-peter': ['#2f5a34', '#74b25c', '#132a18'], 'e-kai': ['#2c4a78', '#6a9ad4', '#12203a'], 'e-gancho': ['#2c4a78', '#6a9ad4', '#12203a'], 'e-gerda': ['#3a2014', '#96602f', '#170a06'], 'e-anao': ['#2c4a78', '#6a9ad4', '#12203a'], 'e-fera': ['#2c5a88', '#62b0e4', '#102a3a'], 'e-rena': ['#3a2014', '#8a5630', '#170a06'], 'e-madrasta': ['#3f5a3a', '#8aa45c', '#182a18'], 'e-irma': ['#2f5a34', '#74b25c', '#132a18'], 'e-princesa': ['#3a2010', '#9a602c', '#170a04'], 'e-wendy': ['#2c4a78', '#6a9ad4', '#12203a'], 'e-rei': ['#4a2a18', '#a06a3c', '#1c0d08'], 'e-mago': ['#4a2a78', '#a070e0', '#1c0d34'], 'e-cacador': ['#2f5a34', '#74b25c', '#132a18'], 'e-pirata': ['#3a2014', '#96602f', '#170a06'], 'e-dragao': ['#7a4a08', '#f0b030', '#2a1804'], 'e-tritao': ['#1f5a62', '#4cc4c4', '#0c2a30'], porco: ['#2b2350', '#5b6fc4', '#140f2b'], lobo: ['#5a3205', '#eea52a', '#2a1503'], sofia: ['#4a2a18', '#a06a3c', '#1c0d08'], 'e-bocao': ['#5a3205', '#eea52a', '#2a1503'], 'e-vovo': ['#2c4a78', '#6a9ad4', '#12203a'], 'e-maria': ['#2f5a34', '#74b25c', '#132a18'], 'e-bruxa': ['#5a2a78', '#b06ad4', '#260f38'], 'e-gigante': ['#2c5a78', '#62b0d4', '#102a3a'], 'e-pai': ['#4a2a18', '#a06a3c', '#1c0d08'], 'e-mae': ['#3a2016', '#8a5a38', '#170a06'], 'e-medica': ['#3a2014', '#8a5630', '#170a06'], 'e-profe': ['#2c5a3a', '#6ab07a', '#122a1a'], 'e-ana': ['#2e180f', '#7a4a2a', '#120805'], 'e-clara': ['#6a2f10', '#e08a30', '#2a1004'], 'e-dudu': ['#2e180f', '#7a4a2a', '#120805'], 'e-lagartixa': ['#7a4a08', '#f0b030', '#2a1804'], 'e-leo': ['#3a2014', '#96602f', '#170a06'], 'e-nina': ['#241a1c', '#6a4a40', '#0e0809'], 'e-vagalume': ['#6a3f10', '#e0a030', '#2a1604'], 'e-guaxi': ['#1f5a52', '#5cc4b0', '#0c2a26'], 'e-bolao': ['#3a2412', '#94602c', '#170c05'], 'e-caramelo': ['#2e1a12', '#7a4a28', '#120805'], 'e-tigrada': ['#2a1812', '#6e4226', '#100705'], 'e-leao': ['#4a2a10', '#b07a2c', '#1c0e05'], 'e-elefante': ['#26345e', '#5a78c0', '#0c1226'], 'e-ponei': ['#2e1a12', '#7a4a28', '#120805'], 'e-leitoa': ['#2c3a6a', '#5a86c8', '#0e1428'], 'e-palhaco': ['#1c4a2c', '#4a9a5c', '#081a0e'] }, TAM = { 'e-dragao': 1.9,  'e-rena': 1.4, 'e-fera': 1.9, 'e-genio': 1.9, 'e-anao': 1.5, porco: 0.82, lobo: 1.42, sofia: 1.12, 'e-lagartixa': 1.5, 'e-gigante': 2.35, 'e-bocao': 5, 'e-papai': 2.4, 'e-mamae': 2.1, 'e-cisne': 2.7, 'e-pata': 2, 'e-galinha': 1.25, 'e-azul': 0.55, 'e-bolao': 2.0, 'e-caramelo': 1.3, 'e-tigrada': 1.3, 'e-leao': 1.7, 'e-elefante': 1.8, 'e-ponei': 1.8, 'e-leitoa': 1.2 };
const GENTE = ['e-madrasta', 'e-irma', 'e-princesa', 'e-wendy', 'e-rei', 'e-mago', 'e-cacador', 'e-pirata', 'e-tritao', 'e-branca', 'e-cinderela', 'e-bela', 'e-rapunzel', 'e-aurora', 'e-rainha', 'e-rainhamae', 'e-gelada', 'e-sereia', 'e-genio', 'e-principe', 'e-aladim', 'e-peter', 'e-kai', 'e-gancho', 'e-gerda', 'e-anao', 'e-pinoquio', 'e-menino', 'e-gepeto', 'e-fada', 'e-saci', 'e-curupira', 'sofia', 'e-vovo', 'e-maria', 'e-gigante', 'e-pai', 'e-mae', 'e-medica', 'e-profe', 'e-ana', 'e-leo', 'e-dudu', 'e-clara', 'e-nina', 'e-vagalume', 'e-palhaco'], kit = { ready: null, parts: {}, vem: {} };

/** Abre um arquivo de malhas e as texturas dele. */
const junta = (busca, nomes) => Promise.all([insiste(busca), ...nomes.map((n) => abre(n + '.webp', true))]).then(async ([{ default: d }, ...cores]) => {
  const src = await gunzip(d.texto);
  nomes.forEach((n, i) => {
    const h = d.bichos[n], dado = attribute('dado', 'vec2'), foto = texture(cores[i]).rgb, branco = smoothstep(0.34, 0.14, foto.r.max(foto.g, foto.b).sub(foto.r.min(foto.g, foto.b))), cor = foto.mul(mix(float(1).toVec3(), tinta, n.startsWith('e-') ? dado.x.mul(branco) : dado.x)); // no elenco, só o pano branco pega a cor
    kit.parts[n] = { ...open(src, h, n.startsWith('e-')), rig: h.rig, skin: pinta(new THREE.MeshBasicNodeMaterial(), cor, { risca: n === 'e-mae' ? 0.05 : n.startsWith('e-') || n === 'sofia' ? 0.28 : 0.62, ao: GENTE.includes(n) || n === 'e-bruxa' ? dado.y.mul(0.45).add(0.55) : dado.y, mole: n === 'porco' ? dado.x.oneMinus() : float(GENTE.includes(n) ? 1 : 0) }), traco: contorno(cor, 1, TAM[n] ?? 1.7), eye: eyeMaterial(IRIS[n] ?? ESCURO, attribute('lado', 'float'), n === 'lobo' ? 1.12 : 0.92) };
  });
});
/** Porquinhos, lobo, Sofia e o passarinho: aparecem em quase tudo, então abrem junto com o livro. */
export const openTurma = () => (kit.ready ??= junta((n) => (n ? import('./turma-malha.js?2') : import('./turma-malha.js')), ['porco', 'lobo', 'sofia', 'e-azul']));
/** Os outros só chegam quando a história deles é escolhida. */
export const openElenco = (nomes = []) => Promise.all(nomes.map((n) => (kit.vem[n] ??= junta((k) => import(`./e-${n}.js${k ? '?2' : ''}`), ['e-' + n]).catch((e) => { kit.vem[n] = null; throw e; }))));
/** Cor da roupa: cada porquinho tem a sua. */
const BRANCO = new THREE.Color(1, 1, 1), tinta = uniform(new THREE.Color(1, 1, 1)).onObjectUpdate(({ object }) => object.userData.roupa ?? BRANCO);

/** Cada osso do lado esquerdo tem um par do lado direito: palpebra, orelha, ponta e os dois pares de membros. */
const PAR = Array.from({ length: 28 }, (_, i) => (i >= 6 && i < 12 ? i ^ 1 : i >= 16 ? (Math.floor((i - 16) / 3) ^ 1) * 3 + 16 + (i - 16) % 3 : i));
function open(src, h, solta) {
  const read = (n, size, bytes, k = 1) => Float32Array.from(unpack(src, n * size, size, bytes), (v) => v / k);
  const twin = (a, size, T, f) => { const o = new T(a.length * 2); o.set(a); o.set(a, a.length); for (let i = a.length; i < o.length; i += size) f?.(o, i); return new THREE.BufferAttribute(o, size); };
  const flip = (o, i) => { o[i] = -o[i]; }, faces = (t, n) => { const f = unpack(src, t * 3, 3, 3), o = new Uint16Array(f.length * 2); o.set(f); for (let i = 0; i < f.length; i += 3) { o[f.length + i] = f[i] + n; o[f.length + i + 1] = f[i + 2] + n; o[f.length + i + 2] = f[i + 1] + n; } return new THREE.BufferAttribute(o, 1); };
  const g = new THREE.BufferGeometry(), { n, gn } = h;
  g.setAttribute('position', twin(read(n, 3, 2, 8192), 3, Float32Array, flip)); g.setAttribute('normal', twin(read(n, 3, 2, 255), 3, Float32Array, flip)); g.setAttribute('uv', twin(read(n, 2, 2, 8192), 2, Float32Array));
  g.setAttribute('dado', twin(read(n, 2, 1, 31), 2, Float32Array)); const ji = read(n, 4, 1); if (solta) ji.forEach((v, i) => { if (v === 5) ji[i] = 10; }); g.setAttribute('skinIndex', twin(ji, 4, Uint16Array, (o, i) => { for (let k = 0; k < 4; k++) o[i + k] = PAR[o[i + k]]; }));
  const w = read(n, 4, 1, 63); for (let i = 0; i < w.length; i += 4) { const s = w[i] + w[i + 1] + w[i + 2] + w[i + 3]; for (let k = 0; k < 4; k++) w[i + k] /= s; }
  g.setAttribute('skinWeight', twin(w, 4, Float32Array)); g.setIndex(faces(h.t, n)); if (h.rabicho) g.setIndex(umLado(g, n)); g.computeBoundingBox();
  const eyes = new THREE.BufferGeometry(); eyes.setAttribute('position', twin(read(gn, 3, 2, 8192), 3, Float32Array, flip)); eyes.setAttribute('normal', twin(read(gn, 3, 2, 255), 3, Float32Array, flip)); eyes.setAttribute('uv', twin(read(gn, 2, 2, 1023), 2, Float32Array, flip));
  eyes.setAttribute('lado', new THREE.BufferAttribute(Float32Array.from({ length: gn * 2 }, (_, i) => (i < gn ? 1 : -1)), 1)); eyes.setIndex(faces(h.gt, gn)); eyes.computeBoundingSphere();
  return { g, eyes };
}

/** Rabo de cavalo caído para um lado: o que é dos ossos do rabo não ganha a metade espelhada. */
function umLado(g, n) { const i = g.index.array, j = g.attributes.skinIndex.array, w = g.attributes.skinWeight.array, rabo = (v) => { let s = 0; for (let k = 0; k < 4; k++) if (j[v * 4 + k] >= 12 && j[v * 4 + k] < 16) s += w[v * 4 + k]; return s > 0.5; }, o = []; for (let k = 0; k < i.length; k += 3) if (i[k] < n || !rabo(i[k])) o.push(i[k], i[k + 1], i[k + 2]); return new THREE.BufferAttribute(new Uint16Array(o), 1); }

/** Corrente de ossos que chega atrasada: cada um persegue o anterior com uma mola. */
function whip(root, links, side = 1) {
  const s = links.map(() => ({ x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, z: { x: 0, v: 0 } }));
  return (dt) => {
    let { x, y, z } = root.rotation;
    links.forEach((b, i) => {
      const q = s[i], f = 2.6 - i * 0.35, a = spring(q.x, x, dt, f, 0.38), c = spring(q.y, y, dt, f, 0.38), e = spring(q.z, z, dt, f, 0.38);
      b.rotation.set(clamp((a - x) * 0.9, -0.55, 0.55), clamp((c - y) * 0.9, -0.6, 0.6), clamp((e - z) * 0.9, -0.7, 0.7) * side); x = a; y = c; z = e;
    });
  };
}

/** Monta um bicho. Os grupos e as juntas são os mesmos que movimento.js já sabe mexer. */
export function buildBicho(name, dye) {
  const P = kit.parts[name], R = P.rig, V = (a) => new THREE.Vector3(...a), { bones, put, bone, limb, at } = skeleton(), sub = (a, b) => a.map((v, i) => v - b[i]);
  const body = new THREE.Group(), head = new THREE.Group(), tail = new THREE.Group(); head.position.copy(V(R.cabeca)); tail.position.copy(V(R.rabo));
  put(0, bone(body), at(0, 0, 0)); const waist = bone(body, 0, R.cintura, 0); put(1, waist, at(0, R.cintura, 0)); body.userData.bend = (a) => { waist.rotation.x = a; };
  const inHead = (i, p, parent = head, from = [0, 0, 0]) => { const b = bone(parent, ...sub(p, from)); put(i, b, at(...p.map((v, k) => v + R.cabeca[k]))); return b; };
  put(2, bone(head), at(...R.cabeca)); const jaw = inHead(3, R.queixo), tongue = inHead(4, R.lingua, jaw, R.queixo), brows = inHead(5, [0, 0, 0]);
  // A pálpebra gira em volta do globo: um suporte virado para o lado do olho e, dentro dele, o giro.
  const lids = [1, -1].map((s, i) => { const c = [s * R.olho[0], R.olho[1], R.olho[2]], hold = new THREE.Group(), turn = bone(hold), m = new THREE.Matrix4().makeRotationY(s * R.giro); m.setPosition(...c); m.decompose(hold.position, hold.quaternion, hold.scale); head.add(hold); m.setPosition(...c.map((v, k) => v + R.cabeca[k])); put(6 + i, turn, m); return turn; });
  const ears = [-1, 1].map((s) => { const i = s > 0 ? 0 : 1, f = (p) => [s * p[0], p[1], p[2]], e = new THREE.Group(), o = f(R.orelha), t = f(R.ponta); e.position.set(...o); head.add(e); put(8 + i, bone(e), at(...o.map((v, k) => v + R.cabeca[k]))); let tip; if (name.startsWith('e-')) { const p = [s * R.olho[0], R.olho[1] + 0.15, R.olho[2]]; tip = bone(head, ...p); put(10 + i, tip, at(...p.map((v, k) => v + R.cabeca[k]))); } else { tip = bone(e, ...t); put(10 + i, tip, at(...o.map((v, k) => v + t[k] + R.cabeca[k]))); } e.userData.tip = tip; return e; });
  const chain = []; R.juntas.forEach((p, k) => { const b = bone(k ? chain[k - 1] : tail, ...(k ? sub(p, R.juntas[k - 1]) : p)); chain.push(b); put(12 + k, b, at(...p.map((v, q) => v + R.rabo[q]))); });
  const pair = ([m, first]) => [-1, 1].map((s) => limb([0, 1, 2].map((k) => first + (s > 0 ? 0 : 3) + k), s * m.x, m.y, m.z, s * m.a, ...m.j1, ...m.j2)), front = pair([R.membros[0], 16]), back = pair([R.membros[1], 22]);

  const own = { roupa: dye?.roupa }, alto = P.g.boundingBox.max.y, round = new THREE.Sphere(new THREE.Vector3(0, R.cabeca[1] * 0.7, 0), R.cabeca[1] * 1.25), skeletonOf = bones();
  if (name === 'e-mae') { head.add(tail); tail.position.set(...sub(R.rabo, R.cabeca)); }
  const wear = (g, m) => { const s = new THREE.SkinnedMesh(g, m); s.userData = { ...own }; s.boundingSphere = round; s.frustumCulled = false; s.bind(skeletonOf, new THREE.Matrix4()); return s; };
  const suit = wear(P.g, P.skin), linha = riscada(suit, P.traco);
  const eyes = new THREE.Mesh(P.eyes, P.eye); eyes.userData = { look: new THREE.Vector2(), lid: 0 }; head.add(eyes);
  const a = { body, head, tail, ears, eyes, brows, tongue, lids, name, suit: [suit, linha], rest: 0 }, lag = [whip(tail, chain.slice(1)), ...(name.startsWith('e-') ? [] : ears.map((e) => whip(e, [e.userData.tip])))];
  a.mouth = (v) => { jaw.rotation.x = a.rest + v * 0.3; }; a.whip = (dt) => { for (const f of lag) f(dt); };
  return Object.assign(a, { arms: front, legs: back, jaw, rig: R, ossos: R, topo: alto });
}
