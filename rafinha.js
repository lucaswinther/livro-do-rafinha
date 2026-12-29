// Rafinha do Blender em versão desenho: a mesma malha e o mesmo esqueleto do jogo de polícia e ladrão, com tinta e contorno de livro ilustrado.
import * as THREE from 'three/webgpu';
import { Fn, positionGeometry, attribute, texture, uv, uniform, vec2, vec3, float, mix, smoothstep, select, atan, fwidth, color } from 'three/tsl';
import { unpack, gunzip, insiste } from './pacote.js';
import { abre, pinta, contorno, riscada, U } from './tinta.js';

const kit = { ready: null, parts: null, mats: null };
/** Abre a malha e as texturas uma vez só. */
export function openRafinha() {
  return kit.ready ??= Promise.all([insiste((n) => (n ? import('./rafinha-malha.js?2') : import('./rafinha-malha.js'))), abre('rafinha-cor.webp', true), abre('rafinha-fios.webp', false, true)]).then(async ([{ default: d }, cor, fios]) => {
    const src = await gunzip(d.texto), P = {};
    const at = (g, name, n, size, bytes, f, T = Float32Array) => { const a = new THREE.BufferAttribute(T.from(unpack(src, n * size, size, bytes), f), size); if (g) g.setAttribute(name, a); return a; };
    for (const [name, h] of Object.entries(d.partes)) {
      if (!h.n) continue;
      const g = new THREE.BufferGeometry(), n = h.n, has = (k) => h.x.includes(k);
      at(g, 'position', n, 3, 2, (v) => v / 8192); at(g, 'normal', n, 3, 2, (v) => v / 1023); at(g, 'uv', n, 2, 3, (v) => v / 16384);
      const tom = at(g, 'tom', n, 4, 2, (v) => v / 255).array; for (let i = 0; i < tom.length; i++) if (i % 4 < 3) tom[i] *= tom[i];
      at(g, 'dado', n, 4, 2, (v) => v / 255); g.setIndex(new THREE.BufferAttribute(Uint16Array.from(unpack(src, h.t * 3, 3, 3)), 1));
      if (has('pele')) { at(g, 'skinIndex', n, 4, 2, (v) => v, Uint16Array); at(g, 'skinWeight', n, 4, 2, (v) => v / 255); }
      if (has('abre')) { g.morphTargetsRelative = true; g.morphAttributes = { position: [at(null, '', n, 3, 2, (v) => v / 8192)], normal: [at(null, '', n, 3, 2, (v) => v / 1023)] }; }
      if (has('fio')) { at(g, 'fio', n, 3, 2, (v) => v / 1023); g.deleteAttribute('dado'); }
      g.computeBoundingSphere(); P[name] = g;
    }
    kit.parts = P; kit.pose = d.partes; kit.mats = materials(cor, fios);
  });
}

/** A cueca escolhida: o shortinho troca de estampa. O desenho nasce num quadradinho que se repete. */
const CUECA = { liga: uniform(0), folha: null }, FUNDO = ['#5aa6ee', '#f2675c', '#6cc46a'];
function estampa(i) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), roda = (x, y, r, k) => { g.fillStyle = k; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }; g.fillStyle = FUNDO[i]; g.fillRect(0, 0, 128, 128);
  for (const [x, y] of [[32, 32], [96, 96]]) {
    if (i === 0) { g.fillStyle = '#ffe27a'; g.beginPath(); for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 12 : 25; g.lineTo(x + Math.cos(a) * r, y - Math.sin(a) * r); } g.fill(); }
    if (i === 1) { g.fillStyle = '#ffffff'; g.fillRect(x - 25, y - 5, 50, 17); g.fillRect(x - 14, y - 19, 28, 16); roda(x - 13, y + 14, 8, '#3a2230'); roda(x + 13, y + 14, 8, '#3a2230'); }
    if (i === 2) { roda(x, y, 20, '#ffffff'); roda(x, y, 7, '#3f8f45'); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}

/** Roupa do Super Aranhinha: camiseta preta de manga vermelha, short vermelho e uma aranhinha sorrindo no peito. */
const ARANHA = { liga: uniform(0), selo: uniform(1), camisa: uniform(new THREE.Color('#34313f')), manga: uniform(new THREE.Color('#e23b3b')), short: uniform(new THREE.Color('#e23b3b')), sapato: uniform(new THREE.Color('#e23b3b')), folha: null };
const vesteCor = (l) => ['camisa', 'manga', 'short', 'sapato'].forEach((k, i) => ARANHA[k].value.set(l[i]));
function emblema() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), oval = (x, y, a, b, k) => { g.fillStyle = k; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }; oval(128, 128, 120, 120, '#ffd23f'); g.strokeStyle = '#34313f'; g.lineWidth = 12; g.lineCap = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(128 + s * 30, 122 + i * 10); g.quadraticCurveTo(128 + s * 66, 70 + i * 30, 128 + s * 88, 96 + i * 30); g.stroke(); }
  oval(128, 134, 52, 50, '#34313f'); for (const s of [-1, 1]) { oval(128 + s * 20, 126, 17, 19, '#ffffff'); oval(128 + s * 18, 128, 9, 11, '#34313f'); } g.strokeStyle = '#ff8f8f'; g.lineWidth = 6; g.beginPath(); g.arc(128, 150, 13, 0.4, 2.75); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

const per = (v, k) => uniform(v).onObjectUpdate(({ object }) => object.userData[k]);
/** Olho de desenho: íris em dois tons, pupila grande e dois brilhos. lado diz para que lado a íris puxa; miudo < 1 aumenta a íris. */
export function eyeMaterial([fundo, claro, anel], lado, miudo = 1) {
  const eye = new THREE.MeshBasicNodeMaterial(), look = per(new THREE.Vector2(), 'look'), lid = per(0, 'lid');
  eye.colorNode = Fn(() => {
    const p = uv(), q = p.sub(vec2(lado.mul(-0.05), 0)).sub(look.mul(vec2(0.2, 0.16))).mul(miudo).toVar(), r = q.length();
    const inside = (d) => { const w = fwidth(d).max(0.012); return smoothstep(w, w.negate(), d); };
    let c = mix(color('#fffdf6'), color('#d9cbe0'), smoothstep(0.30, 0.62, p.y.add(lid.mul(0.6))));
    c = mix(c, color(anel), inside(r.sub(0.66)));
    c = mix(c, mix(color(claro), color(fundo), smoothstep(-0.12, 0.16, q.y)), inside(r.sub(0.57)));
    c = mix(c, color('#150a10'), inside(r.sub(0.36)));
    c = mix(c, vec3(1), inside(p.sub(look.mul(vec2(0.1, 0.08))).sub(vec2(-0.21, 0.23)).length().sub(0.165)));
    return mix(c, vec3(1), inside(q.sub(vec2(0.24, -0.27)).length().sub(0.075))).mul(U.tom);
  })();
  return eye;
}

function materials(cor, fios) {
  const dado = attribute('dado', 'vec4'), tom = attribute('tom', 'vec4'), pele = dado.z, usa = dado.w.greaterThan(0.5), ao = tom.w.clamp(0, 1), D = { side: THREE.DoubleSide };
  CUECA.t = [0, 1, 2].map(estampa); CUECA.folha = texture(CUECA.t[0], vec2(atan(positionGeometry.x, positionGeometry.z).mul(8 / (2 * Math.PI)), positionGeometry.y.mul(5.2)));
  const tinta = tom.rgb.mul(select(usa, texture(cor).rgb, vec3(1))), veste = usa.and(uv().x.greaterThan(0.5)).and(uv().y.lessThan(0.5)), pano = mix(tinta, select(veste, CUECA.folha.rgb, tinta), CUECA.liga), fio = texture(fios).z, pelo = tom.rgb.mul(mix(float(0.86), float(1.34), smoothstep(0.35, 0.62, fio)));
  ARANHA.folha = emblema(); const P0 = positionGeometry, short = veste.or(usa.not().and(tom.r.greaterThan(0.4))), sela = P0.xy.sub(vec2(0, 1.03)).div(0.32).add(0.5), selo = texture(ARANHA.folha, sela), noPeito = smoothstep(0.02, 0.05, P0.z).mul(smoothstep(0.158, 0.150, P0.xy.sub(vec2(0, 1.03)).length()));
  const manga = mix(ARANHA.camisa, ARANHA.manga, smoothstep(0.285, 0.295, P0.x.abs()).mul(smoothstep(0.90, 0.92, P0.y))), roupa = select(short, ARANHA.short, mix(manga, selo.rgb, noPeito.mul(ARANHA.selo))), vestido = mix(pano, mix(roupa, pano, pele), ARANHA.liga);
  // O azul puro dos tamancos virava uma mancha nas cenas de noite: um azul mais macio guarda a sombra e o risco.
  const calcado = mix(tinta, vec3(0.055, 0.225, 0.62).mul(tinta.b.mul(1.15).clamp(0, 1)), smoothstep(0.12, 0.3, tinta.b.sub(tinta.r.mul(2)))), bota = mix(calcado, mix(calcado, ARANHA.sapato, smoothstep(0.12, 0.3, tinta.b.sub(tinta.r.mul(2)))), ARANHA.liga);
  return {
    sapato: pinta(new THREE.MeshBasicNodeMaterial(D), bota, { ao: smoothstep(0, 0.7, ao), mole: pele }),
    suit: pinta(new THREE.MeshBasicNodeMaterial(D), vestido, { ao: smoothstep(0, 0.7, ao), mole: pele }), body: pinta(new THREE.MeshBasicNodeMaterial(D), tinta, { ao: smoothstep(0, 0.7, ao), mole: pele }), hair: pinta(new THREE.MeshBasicNodeMaterial(D), pelo, { ao: smoothstep(0, 0.45, ao) }),
    eye: eyeMaterial(['#4a230f', '#a8612c', '#1c0b05'], per(1, 'lado')), traco: contorno(tinta, 1, 0.95), fino: contorno(tinta, 0.6, 0.95), fios: contorno(tom.rgb, 1, 0.95),
  };
}

const Z = new THREE.Vector3(0, 0, 1);
/** Ossos e membros no formato que movimento.js dobra: bend(a, b) gira o joelho e o tornozelo. */
export function skeleton() {
  const all = [], inv = [], at = (x, y, z, r = 0) => new THREE.Matrix4().makeRotationAxis(Z, r).setPosition(x, y, z);
  const put = (i, b, m) => { all[i] = b; inv[i] = m.clone().invert(); return b; };
  const bone = (parent, x = 0, y = 0, z = 0) => { const b = new THREE.Bone(); b.position.set(x, y, z); parent.add(b); return b; };
  const limb = ([p, q, r], x, y, z, tilt, y1, z1, y2, z2) => {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const up = bone(g), mid = bone(g, 0, y1, z1), end = bone(mid, 0, y2 - y1, z2 - z1), root = at(x, y, z, tilt);
    put(p, up, root); put(q, mid, root.clone().multiply(at(0, y1, z1))); put(r, end, root.clone().multiply(at(0, y2, z2)));
    const A = mid.userData.jointA = new THREE.Vector4(y1, z1, 1, 0), B = mid.userData.jointB = new THREE.Vector4(y2, z2, 1, 0);
    g.userData.bend = (a, b) => { mid.rotation.x = A.w = a; end.rotation.x = B.w = b; };
    g.userData.end = end; return g;
  };
  return { put, bone, at, limb, bones: () => new THREE.Skeleton(all, inv) };
}

/** Monta um Rafinha. Os grupos e as juntas são os mesmos que movimento.js já sabe mexer. */
export function buildRafinha() {
  const { parts: P, mats: M, pose } = kit, G = (...k) => { const g = new THREE.Group(); g.add(...k); return g; };
  const mesh = (name, mat = M.body, tinta) => { const m = new THREE.Mesh(P[name], mat); if (tinta) { const g = new THREE.Group(); g.add(m, riscada(m, tinta)); return g; } return m; };

  // ---- esqueleto: tronco, quadril, braço, antebraço, mão, coxa, canela, pé (ímpar = lado direito dele)
  const body = new THREE.Group(), { put, bone, at, limb, bones } = skeleton();
  put(0, bone(body), at(0, 0, 0)); const waist = bone(body, 0, 0.84, 0); put(1, waist, at(0, 0.84, 0));
  body.userData.bend = (a) => { waist.rotation.x = a; };
  const arms = [-1, 1].map((s) => limb(s > 0 ? [2, 4, 6] : [3, 5, 7], s * 0.28, 1.2, 0, s * pose.abre, -0.27, -0.012, -0.43, 0.055));
  const legs = [-1, 1].map((s) => limb(s > 0 ? [8, 10, 12] : [9, 11, 13], s * 0.155, 0.66, 0, 0, -0.3, 0, -0.475, -0.01));
  legs.forEach((l, i) => { const shoe = mesh('sapato', M.sapato, M.traco); shoe.position.set(0, 0.475, 0.01); if (!i) shoe.scale.x = -1; l.userData.end.add(shoe); });
  const suit = new THREE.SkinnedMesh(P.corpo, M.suit); suit.frustumCulled = false;
  suit.bind(bones(), new THREE.Matrix4()); const linha = riscada(suit, M.traco);

  // ---- cabeça
  const face = mesh('face'); face.morphTargetInfluences = [0]; const queixo = riscada(face, M.traco);
  const share = { look: new THREE.Vector2(), lid: 0, skin: new THREE.Color() };
  const eyes = new THREE.Group(); eyes.userData = share;
  const lids = [[1, 'e'], [-1, 'd']].map(([s, k]) => {
    const e = mesh('olho_' + k, M.eye), c = pose.olho; e.userData = { look: share.look, lado: s, get lid() { return share.lid; } }; eyes.add(e);
    // A pálpebra gira em volta do globo: um suporte virado para o lado do olho e, dentro dele, o giro.
    const hold = new THREE.Group(), turn = new THREE.Group(), m = mesh('palpebra_' + k, M.body), back = new THREE.Matrix4().makeRotationY(s * pose.giro).setPosition(s * c[0], c[1], c[2]);
    back.decompose(hold.position, hold.quaternion, hold.scale); back.invert().decompose(m.position, m.quaternion, m.scale); turn.add(m); hold.add(turn); eyes.add(hold); return turn;
  });
  const brows = mesh('sobr', M.body), locks = G(mesh('casco', M.body), mesh('cabelo', M.hair, M.fios)), tuft = mesh('redemoinho', M.hair, M.fios);
  const head = G(face, queixo, eyes, brows, locks, tuft); head.position.set(0, 1.82, 0);

  // ---- capuz e capinha vermelha: só aparecem quando a história pede
  const pano = color('#e2303c'), Mc = pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), pano), Tc = contorno(pano, 1, 0.95), veste = (g) => { const m = new THREE.Mesh(g, Mc); return G(m, riscada(m, Tc)); };
  const touca = new THREE.SphereGeometry(0.66, 30, 20, 0, Math.PI * 2, 1.02, Math.PI - 1.02).rotateX(Math.PI / 2), tp = touca.attributes.position; for (let i = 0; i < tp.count; i++) { const y = tp.getY(i), z = tp.getZ(i), k = Math.max(0, y / 0.66) * Math.max(0, 0.35 - z / 0.66); tp.setXYZ(i, tp.getX(i) * (1 - k * 0.35), y * 1.02 + k * 0.10, z - k * 0.16); } touca.computeVertexNormals();
  const capuz = G(veste(touca), veste(new THREE.TorusGeometry(0.66 * Math.sin(1.02), 0.05, 8, 32).translate(0, 0, 0.66 * Math.cos(1.02)))); capuz.position.set(0, 0.02, -0.02); head.add(capuz);
  const capa = veste(new THREE.CylinderGeometry(0.20, 0.50, 0.66, 26, 4, true, 1.0, Math.PI * 2 - 2.0)); capa.position.set(0, 0.99, -0.03); body.add(capa); capuz.visible = capa.visible = false;

  // ---- cachinhos dourados: uma touca lisa coberta de bolinhas, tudo numa malha só
  const junta = (l) => { const p = [], n = [], x = []; for (const g of l) { const o = p.length / 3; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); x.push(...Array.from(g.index.array, (i) => i + o)); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(x); return g; };
  const ouro = color('#ffc832'), Mo = pinta(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide }), ouro), To = contorno(ouro, 1, 0.95), cacho = (x, y, z, r) => new THREE.SphereGeometry(r, 12, 9).translate(x, y, z), rolos = [new THREE.SphereGeometry(0.6, 26, 18, 0, Math.PI * 2, 1.12, Math.PI - 1.12).rotateX(Math.PI / 2)];
  for (let i = 0; i < 74; i++) { const y = 1 - (i + 0.5) / 37, r = Math.sqrt(1 - y * y), t = i * 2.39996, X = Math.cos(t) * r, Z1 = Math.sin(t) * r; if (y < -0.62 || (Z1 > 0.3 && y < 0.62)) continue; rolos.push(cacho(X * 0.6, y * 0.6 + 0.02, Z1 * 0.58 - 0.02, 0.15 + (i % 3) * 0.018)); }
  for (const e of [-1, 1]) for (let i = 0; i < 4; i++) rolos.push(cacho(e * (0.62 + (i % 2) * 0.05), 0.14 - i * 0.19, 0.06 - i * 0.02, 0.145 - i * 0.012)); for (let i = 0; i < 5; i++) rolos.push(cacho((i - 2) * 0.185, 0.46 - Math.abs(i - 2) * 0.05, 0.43 - Math.abs(i - 2) * 0.055, 0.125));
  const mo = new THREE.Mesh(junta(rolos), Mo), peruca = G(mo, riscada(mo, To)); head.add(peruca); peruca.visible = false;

  const a = { toalha: () => {}, heroi: () => {}, aranha: () => {}, roupaAranha: (v) => { ARANHA.liga.value = v ? 1 : 0; ARANHA.selo.value = 1; vesteCor(['#34313f', '#e23b3b', '#e23b3b', '#e23b3b']); }, uniforme: (l) => { ARANHA.liga.value = l ? 1 : 0; ARANHA.selo.value = 0; if (l) vesteCor(l); }, capacete: () => {}, cueca: (i) => { CUECA.liga.value = i === null ? 0 : 1; if (i !== null) CUECA.folha.value = CUECA.t[i]; }, cachos: (v) => { peruca.visible = v; locks.visible = tuft.visible = !v; }, capuz: (v) => { capuz.visible = capa.visible = v; }, arms, legs, head, body, eyes, brows, tuft, lids, tall: 2.5, suit: [suit, linha] };
  a.mouth = (v) => { face.morphTargetInfluences[0] = v; };
  return a;
}
