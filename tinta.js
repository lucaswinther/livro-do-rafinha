// O jeito de desenho: cor chapada, sombra riscada a lápis e contorno de tinta que treme um pouquinho.
import * as THREE from 'three/webgpu';
import { Fn, texture, uniform, vec2, vec3, float, mix, smoothstep, color, sin, normalView, normalLocal, positionLocal, positionGeometry, positionViewDirection, screenCoordinate, renderGroup } from 'three/tsl';
import { insiste } from './pacote.js';

const shared = (v) => uniform(v).setGroup(renderGroup);
/** Botões da cena: de onde vem a luz (já no olhar da câmera), o quadro do tremor, a grossura do traço e a cor do ambiente. */
export const U = { luz: shared(new THREE.Vector3(-0.42, 0.62, 0.66).normalize()), quadro: shared(0), traco: shared(0.0135), papel: shared(1 / 256), tom: shared(new THREE.Color(1, 1, 1)), sombra: shared(new THREE.Color('#a48fc4')), fogo: shared(0) };

export const abre = (nome, srgb, wrap) => insiste(() => new THREE.TextureLoader().loadAsync(new URL(nome, import.meta.url).href)).then((t) => {
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
});
let lapis;
/** Folha de lápis: vermelho = grão do papel, verde = riscos inclinados. */
export const openTinta = async () => { lapis ??= await abre('lapis.webp', false, true); };

const papel = () => texture(lapis, screenCoordinate.xy.mul(U.papel)).r;
/** Pinta um material como desenho. ao: cantinhos escuros; mole: pele, com sombra rosada. */
export function pinta(m, albedo, { ao = float(1), mole = float(0), forca = 1, risca = 0.62 } = {}) {
  m.colorNode = Fn(() => {
    const g = positionGeometry, risco = texture(lapis, vec2(g.x.add(g.z.mul(0.8)), g.y).mul(1.15)).g.sub(0.5);
    const d = normalView.dot(U.luz).add(risco.mul(risca)).add(ao.sub(1).mul(0.75)), claro = smoothstep(-0.10, 0.16, d), topo = smoothstep(0.78, 0.98, d);
    const c = albedo.toVar(), escuro = c.mul(mix(vec3(U.sombra), vec3(0.93, 0.63, 0.60), mole.mul(0.8)));
    c.assign(mix(mix(c, escuro, float(forca)), c, claro)); c.assign(mix(c, c.mul(0.85).add(vec3(0.17, 0.155, 0.13)), topo.mul(0.55)));
    // Clarão do fogo: vem de baixo, alaranjado.
    const baixo = smoothstep(0.1, 0.9, normalView.y.negate().mul(0.8).add(0.35)); c.addAssign(vec3(0.55, 0.16, 0.02).mul(baixo).mul(U.fogo));
    return c.mul(papel().mul(0.16).add(0.92)).mul(U.tom);
  })();
  return m;
}
/** Contorno: a mesma malha um pouco inchada e virada do avesso. */
export function contorno(albedo, grosso = 1, escala = 1) {
  const m = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide }), g = positionGeometry;
  const treme = sin(g.x.mul(29).add(g.y.mul(23)).add(g.z.mul(31)).add(U.quadro.mul(2.4))).mul(0.30).add(sin(g.y.mul(9).add(g.x.mul(7)).add(U.quadro.mul(1.3))).mul(0.24)).add(0.96);
  m.positionNode = positionLocal.add(normalLocal.mul(U.traco.mul(treme).mul(grosso / escala)));
  m.colorNode = mix(color('#2c1a26'), albedo.mul(0.20), 0.45).mul(U.tom); return m;
}
/** Cria a malha do contorno para uma malha pronta e devolve as duas juntas. */
export function riscada(mesh, tinta) {
  let o;
  if (mesh.isSkinnedMesh) { o = new THREE.SkinnedMesh(mesh.geometry, tinta); o.bind(mesh.skeleton, mesh.bindMatrix); o.frustumCulled = false; } else { o = new THREE.Mesh(mesh.geometry, tinta); if (mesh.morphTargetInfluences) o.morphTargetInfluences = mesh.morphTargetInfluences; }
  o.userData = mesh.userData; o.raycast = () => {}; return o;
}
