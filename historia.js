// Os 3 Porquinhos, com o Rafinha no meio da confusão.
import { peca, faixa, cor, medida, anima, espera, ate, brota, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca } from './som.js';
import { Lava } from './lava.js';
import { U } from './tinta.js';
import * as THREE from 'three/webgpu';

export const acaso = (a, b) => a + Math.random() * (b - a), MATERIAL = ['palha', 'madeira', 'tijolos'];
export const clima = (c, d = 1.2) => { const a = U.tom.value.clone(), b = new THREE.Color(c); return anima(d, (k) => U.tom.value.copy(a).lerp(b, k)); };

/** Campo aberto: céu, morros, árvores, caminho e capim. */
export function campo(J, x0 = -14, x1 = 26, enfeites = true) {
  J.ceu(true); const serra = J.camada(0.16), morro = J.camada(0.42), chao = J.camada(1), mato = J.camada(1.22, 0), nuvens = J.camada(0.06);
  serra.add(faixa('serra', { x0: -40, x1: 60, y: 0.7, h: 2.9, ordem: 10 })); morro.add(faixa('colinas', { x0: -50, x1: 70, y: 0.35, h: 3.0, ordem: 20 }));
  chao.add(cor('#58a854', { x0: x0 - 30, x1: x1 + 30, y0: -12, y1: -1.2, ordem: 29 }), faixa('campo', { x0: x0 - 30, x1: x1 + 30, y: -1.38, h: 3.2, ordem: 30 }));
  mato.add(cor('#347d52', { x0: x0 - 40, x1: x1 + 50, y0: -14, y1: -1.75, ordem: 1, modo: 'frente' }), faixa('mato', { x0: x0 - 40, x1: x1 + 50, y: -1.8, h: 1.25, ordem: 2, modo: 'frente' }));
  // Com o celular em pé sobra chão: mais dois canteiros, cada vez mais perto.
  for (const [i, [f, y, h]] of [[1.34, -3.5, 1.9], [1.5, -5.9, 2.7]].entries()) { const c = J.camada(f, 0); c.add(cor(['#2f7650', '#2a6b4b'][i], { x0: x0 - 60, x1: x1 + 90, y0: -18, y1: y + 0.05, ordem: 3 + i * 2, modo: 'frente' }), faixa('mato', { x0: x0 - 60, x1: x1 + 90, y, h, ordem: 4 + i * 2, modo: 'frente' })); }
  const sol = peca('sol', 3.4, 4.1, { s: 0.78, py: 0.5, ordem: 5 }); nuvens.add(sol); J.sol = sol; J.vive((t) => { sol.rotation.z = Math.sin(t * 0.7) * 0.07; });
  J.enfeite(sol, () => { fx('risada'); treme(sol, 0.16, 0.9); J.estrelas(...J.lugar(sol), 6); });
  [[-4.6, 4.0, 1, 1], [0.2, 4.55, 0.8, 2], [6.8, 3.6, 0.9, 1], [-8.5, 4.4, 0.8, 2], [-2.4, 6.0, 1, 2], [2.6, 6.8, 1.1, 1], [-1.2, 8.2, 0.9, 1]].forEach(([x, y, s, n]) => { const c = peca('nuvem' + n, x, y, { s, py: 0.5, ordem: 6 }); nuvens.add(c); const v = acaso(0.05, 0.12); J.vive((t, dt) => { c.position.x += v * dt; if (c.position.x > 10) c.position.x = -10; }); J.enfeite(c, () => { fx('puf'); pulinho(c, 0.2); const [a, b] = J.lugar(c); for (let i = 0; i < 6; i++) J.ped.solta('gota', a + acaso(-0.7, 0.7), b - 0.3, { vy: 0, g: 6, vida: 1.1 }); }); });
  if (enfeites) for (let x = x0, i = 0; x < x1; x += acaso(2.6, 4.4), i++) {
    const n = ['arvore1', 'arvore2', 'moita', 'arvore3', 'cerca', 'arvore1', 'moita'][i % 7], baixa = n === 'moita' || n === 'cerca', o = peca(n, x, baixa ? acaso(0.95, 1.1) : acaso(1.1, 1.3), { s: baixa ? 0.72 : acaso(0.56, 0.68), vira: i % 2 > 0, ordem: baixa ? 45 : 40 }); chao.add(o);
    J.enfeite(o, () => { fx('folha'); treme(o, 0.07); if (n === 'arvore1') J.ped.solta('maca', o.position.x + acaso(-0.6, 0.6), 3.2, { vy: 0, g: 9, chao: 0.75, vida: 3, s: 0.6, modo: 'meio' }); else if (n === 'moita') { J.ped.solta('borboleta', o.position.x, 1.8, { vy: 1.3, vx: acaso(-1, 1), g: -0.3, vida: 3 }); } else if (n !== 'cerca') { J.ped.solta('passarinho', o.position.x, 3.4, { vy: 2, vx: 2.4, g: -0.5, vida: 2.6, s: 0.9 }); fx('piu'); } });
  }
  for (let i = 0; i < 4; i++) { const b = peca('borboleta', 0, 0, { py: 0.5, s: 0.8, modo: 'frente', ordem: 1 }), bx = acaso(x0 + 6, x1 - 8), by = acaso(1.7, 2.8), f = acaso(0, 9); chao.add(b); J.vive((t) => { b.position.set(bx + Math.sin(t * 0.5 + f) * 1.6, by + Math.sin(t * 1.3 + f) * 0.4, 0); b.scale.x = 0.8 * (0.35 + 0.65 * Math.abs(Math.sin(t * 9 + f))); }); }
  return chao;
}
/** Casa em partes: paredes, telhado e bandeirinhas presos num pivô no chão. */
export function casa(J, chao, q, x, { pronta = true, s = 0.92 } = {}) {
  const g = new THREE.Group(), n = MATERIAL[q], parede = peca('parede-' + n, 0, 0, { s, ordem: 60 }), telhado = peca('telhado-' + n, 0, 2.78 * s, { s, ordem: 62 }), festa = peca('bandeirinhas', 0, 2.05 * s, { s: 0.9 * s, ordem: 64 }); g.position.set(x, 0.62, 0); g.add(parede, telhado, festa); chao.add(g); for (const m of [parede, telhado, festa]) m.visible = pronta;
  const caras = [-1, 1, 0].map((l, i) => { const c = peca('carinha', l * 1.24 * s, (l ? 1.52 : 3.44) * s, { s: (l ? 0.70 : 0.50) * s, py: 0.5, ordem: 66 }); c.visible = false; g.add(c); const y = c.position.y; J.vive((t) => { if (!c.userData.pula) c.position.y = y + Math.abs(Math.sin(t * 4 + i)) * 0.05; }); return c; });
  return { g, parede, telhado, festa, caras, q, x };
}

export async function aldeia(J) {
  await J.pagina(() => { J.limpa(); J.chao = campo(J); J.rafa.poe(-6.6, 0, 1); [-1.6, -0.1, 1.4].forEach((x, i) => J.porcos[i].poe(x, i === 1 ? -0.2 : 0, -0.4)); J.cam.quadro(-1.2, 8.5, 5.6, 0); toca('feliz'); });
  const { rafa, porcos: P } = J, chega = rafa.vai(-3.6, 2.7); await J.narra('Era uma vez três porquinhos. Cada um queria uma casa!'); await chega; rafa.olha = 1; P.forEach((p) => { p.olha = -0.8; });
  P[0].diz('b-casa', 1.5); await espera(0.35); P[2].diz('b-casa', 1.4); await J.narra('Rafinha, você ajuda a gente?'); rafa.cue('pega'); fx('estrela'); await espera(0.6);
  for (let q = 0; q < 3; q++) { await constroi(J, q, q ? FIM + 3 : 0); await sopra(J, q); if (q < 2) await corrida(J, q); }
  await chamine(J); await lava(J);
}

const poeira = (J, x, n, k = 7) => { for (let i = 0; i < k; i++) J.ped.solta('fumaca', x + acaso(-2, 2), acaso(0.7, 1.4), { vx: acaso(-1, 1), vy: acaso(0.4, 1.6), g: 0, vida: 0.8, s: 0.6, cresce: 0.7 }); for (let i = 0; i < k; i++) J.ped.solta('caco-' + n, x + acaso(-2, 2), 1.6, { vx: acaso(-3, 3), vy: acaso(2, 5), gira: acaso(-8, 8), vida: 1, s: 0.8 }); };
/** Os três jeitos de construir. Cada um chama sobe(k), de 0 a 1, conforme a parede cresce. */
const JOGOS = [
  // Palha: feixes passeiam pelo céu; tocou, ele vem para a casa.
  async (J, x, sobe) => {
    const n = 5; let pegos = 0; const l = Array.from({ length: n }, (_, i) => { const o = peca('feixe-palha', 0, 0, { s: 1.15, py: 0.5, modo: 'frente', ordem: 20 }), bx = x + (i - 2) * 1.9, by = 3.5 + (i % 2) * 0.9; J.chao.add(o); o.position.set(bx, by, 0); const f = { o, preso: false }; J.vive((t) => { if (!f.preso) { o.position.set(bx + Math.sin(t * 0.9 + i * 2) * 0.55, by + Math.sin(t * 1.7 + i) * 0.25, 0); o.rotation.z = Math.sin(t * 1.4 + i) * 0.2; } });
      f.a = J.alvo(o, () => { f.preso = true; f.a.fora(); fx('pega'); J.estrelas(o.position.x, o.position.y, 4); J.rafa.cue('pega'); const a = o.position.x, b = o.position.y; anima(0.5, (k) => { o.position.set(a + (x - a) * k, b + (1.3 - b) * k, 0); o.rotation.z = k * 6; }).then(() => { o.removeFromParent(); pegos++; fx('puf'); poeira(J, x, 'palha', 4); sobe(pegos / n); }); }, 1.35); return f; });
    J.dica(() => { const f = l.find((k) => !k.preso); return f ? [f.o.position.x, f.o.position.y] : null; }); await ate(() => pegos === n);
  },
  // Madeira: tábuas tortas e tremendo; duas marteladas em cada uma.
  async (J, x, sobe) => {
    const n = 4; let feitas = 0; const l = Array.from({ length: n }, (_, i) => { const o = peca('caco-madeira', x + (i % 2 ? 1.05 : -1.05), 1.35 + (i >> 1) * 1.45, { s: 2.3, py: 0.5, modo: 'frente', ordem: 20 }), torto = i % 2 ? 0.5 : -0.5, f = { o, bate: 0 }; J.chao.add(o); estala(o); J.vive((t) => { if (f.bate < 2) o.rotation.z = torto * (1 - f.bate * 0.6) + Math.sin(t * 9 + i) * 0.04; });
      f.a = J.alvo(o, () => { f.bate++; fx('martelo'); J.cam.treme = 0.4; J.rafa.cue('pega'); J.estrelas(o.position.x, o.position.y, 3); if (f.bate < 2) return; f.a.fora(); o.rotation.z = 0; feitas++; poeira(J, x, 'madeira', 4); sobe(feitas / n); murcha(o, 0.3); }, 1.2); return f; });
    J.dica(() => { const f = l.find((k) => k.bate < 2); return f ? [f.o.position.x, f.o.position.y] : null; }, false, 0.5); await ate(() => feitas === n);
  },
  // Tijolo: a carga balança lá em cima; qualquer toque solta, e ela sempre cai no lugar.
  async (J, x, sobe) => {
    const n = 5; let feitos = 0, solto = false; const o = peca('feixe-tijolos', x, 5, { s: 1.25, py: 0.5, modo: 'frente', ordem: 20 }), corda = cor('#6a4a3a', { x0: -0.035, x1: 0.035, y0: 0.4, y1: 16, modo: 'frente', ordem: 19 }); J.chao.add(corda, o);
    J.vive((t) => { const bx = x + Math.sin(t * 1.3) * 1.9; corda.position.x = bx; corda.position.y = 13; if (!solto) { o.position.set(bx, 4.9, 0); o.rotation.z = Math.cos(t * 1.3) * 0.12; } });
    const solta = J.livre(async () => { if (solto || feitos === n) return; solto = true; fx('cai'); J.rafa.cue('pega'); const a = o.position.x, fim = 0.9 + 2.3 * (feitos / n); await anima(0.5, (k) => { o.position.set(a + (x - a) * k, 4.9 + (fim - 4.9) * k, 0); }, 'cai'); o.visible = false; feitos++; fx('martelo'); J.cam.treme = 0.7; poeira(J, x, 'tijolos', 5); sobe(feitos / n); await espera(0.4); if (feitos < n) { solto = false; o.visible = true; } });
    J.dica(() => (solto ? null : [o.position.x, 4.7]), false, 0.3); await ate(() => feitos === n); solta.fora(); o.removeFromParent(); corda.removeFromParent();
  },
];
async function constroi(J, q, x) {
  const { rafa, porcos: P, cam } = J, c = (J.casa = casa(J, J.chao, q, x, { pronta: false })), todos = [rafa, ...P]; toca('feliz'); cam.quadro(x - 0.4, 11.4, 7.2, 1.2); [-4.4, -3.2, 3.3].forEach((d, i) => { P[i].vai(x + d, 3.6).then(() => { P[i].olha = d < 0 ? 0.8 : -0.8; }); }); rafa.vai(x + 2.1, 4).then(() => { rafa.olha = -0.8; });
  await J.narra(['O primeiro quer uma casa de palha!', 'O segundo quer uma casa de madeira!', 'O terceiro quer uma casa de tijolos!'][q]); J.narra(['Pega a palha que está voando!', 'Martela as tábuas!', 'Toca pra soltar os tijolos!'][q]); let tem = 0;
  await JOGOS[q](J, x, (k) => { brota(c.parede, 0.5, tem, k); tem = k; todos.forEach((p) => p !== rafa && p.pula(p.x, p.y, { h: 0.45, d: 0.4, quieto: true })); }); J.dica(null); await espera(0.55);
  c.telhado.visible = true; const y = c.telhado.position.y; fx('cai'); await anima(0.45, (k) => { c.telhado.position.y = y + 3.2 * (1 - k); }, 'cai'); fx('puf'); cam.treme = 0.9; c.festa.visible = true; estala(c.festa, 0.7); fx('vitoria'); J.confete(x, 16); J.guarda([...new Set([...J.guarda(), q])]);
  todos.forEach((p) => { p.humor = 'festa'; }); await J.narra(['Que casa fofinha!', 'Que casa bonita!', 'Uau, que casa forte!'][q]); await espera(0.8); todos.forEach((p) => { p.humor = ''; }); await entra(J, P, c);
}
/** Os porquinhos entram pela porta e aparecem nas janelas. */
async function entra(J, quem, c) {
  await Promise.all(quem.map(async (p, i) => { await espera(i * 0.45); await p.vai(c.x, 3.2); p.olha = 0; await anima(0.3, (k) => { p.y = 0.62 * k; p.tam = 1 - 0.25 * k; }); fx('puf'); J.ped.solta('fumaca', c.x, 1.4, { vy: 0.6, g: 0, vida: 0.6, s: 0.9, cresce: 0.9 }); p.some(); c.caras[i].visible = true; estala(c.caras[i], 0.5); J.enfeite(c.caras[i], () => { p.papo(4); pulinho(c.caras[i], 0.15); }); }));
}
const nuvensDeVento = (J, x, y, n = 1) => { for (let i = 0; i < n; i++) J.ped.solta('vento', x, y + acaso(-0.8, 0.8), { vx: acaso(-11, -7), vy: acaso(-0.3, 0.5), g: 0, vida: 0.9, s: acaso(0.6, 1.0), rot: Math.PI }); };
/** Uma bufada: o lobo enche o peito e solta; tocar na casa segura. */
async function bufada(J, c, forca, final) {
  const { lobo, rafa, cam } = J; let apoio = 0; fx('inspira'); await anima(0.85, (k) => { lobo.tam = 1 + 0.16 * k; lobo.y = 0.08 * k; }); fx('vento'); let som2 = 0; const area = J.alvo({ x: c.x, y: 2.4, lx: 3.2, ly: 3 }, (x, y) => { apoio = Math.min(1, apoio + 0.4); J.ped.solta('coracao', x, y, { vy: 2, g: 0, vida: 0.9, s: 0.9 }); fx('estrela'); rafa.cue('pega'); }); J.dica(() => [c.x + 0.2, 1.8], false, 0.4);
  await anima(2.3, (_, u) => { const v = Math.sin(Math.PI * Math.min(1, u * 1.08)) ** 0.6 || 0; apoio = Math.max(0, apoio - 0.012); lobo.tam = 1 + 0.16 * (1 - u); lobo.y = 0.08 * (1 - u); c.g.rotation.z = v * forca * (1 - apoio * 0.75) * (0.10 + 0.035 * Math.sin(u * 58)); cam.treme = Math.max(cam.treme, v * 0.5 * forca); if (Math.random() < 0.34) nuvensDeVento(J, lobo.x - 1.2, 2.3); if (u - som2 > 0.24 && forca > 0.3) { som2 = u; fx('range'); } if (forca > 0.3 && Math.random() < 0.13) J.ped.solta('caco-' + MATERIAL[c.q], c.x + acaso(-1.8, 1.8), acaso(2.6, 4.2), { vx: acaso(-7, -3), vy: acaso(0, 3), gira: acaso(-8, 8), vida: 1.1, s: 0.8 }); }, 'reto');
  area.fora(); J.dica(null); if (!final) c.g.rotation.z = 0; lobo.tam = 1; lobo.y = 0;
}
async function sopra(J, q) {
  const { rafa, porcos: P, lobo, cam } = J, c = J.casa; toca('lobo'); clima('#d3cdee'); rafa.vai(c.x - 3.1, 3).then(() => { rafa.olha = 1; }); cam.quadro(c.x + 1.35, 12.5, 7.4, 1.6); lobo.poe(c.x + 9.5, 0, -1); const vem = lobo.vai(c.x + 5.2, 1.9); await J.narra(q ? 'Ih… o lobo voltou!' : 'Ih… quem vem lá?'); await vem; lobo.olha = -1; fx('uivo'); lobo.cue('susto'); rafa.cue('susto'); c.caras.forEach((k) => pulinho(k, 0.2)); await J.narra(q ? 'Ele vai soprar de novo!' : 'É o lobo! Ele vai soprar a casa!'); J.narra('Toca na casa pra segurar!');
  const vezes = q === 0 ? 2 : 3; J.emenda = true; for (let i = 0; i < vezes; i++) { const fim = i === vezes - 1 && q < 2; await bufada(J, c, q === 2 ? 0.16 : [0.75, 1, 1.3][i + (q ? 0 : 1)], fim); if (!fim) { lobo.humor = 'cansado'; await espera(0.9); lobo.humor = ''; await espera(0.15); } } J.emenda = false;
  if (q < 2) {
    fx('desaba'); cam.treme = 1.6; const voa = (m, vx, vy, r, d) => { const { x, y } = m.position; anima(d, (_, u) => { m.position.set(x + vx * u, y + vy * u - 5 * u * u, 0); m.rotation.z = r * u; m.userData.some = 1 - Math.max(0, u - 0.6) * 2.5; }, 'reto').then(() => { m.visible = false; }); }; c.caras.forEach((k) => { k.visible = false; }); voa(c.telhado, -8, 6, 2.4, 1.5); voa(c.festa, -9, 5, -2, 1.4); voa(c.parede, -7, 2, 1.2, 1.3);
    for (let i = 0; i < 38; i++) J.ped.solta('caco-' + MATERIAL[q], c.x + acaso(-2.2, 2.2), acaso(0.8, 4.4), { vx: acaso(-9, -1), vy: acaso(1, 7), gira: acaso(-9, 9), chao: 0.2, vida: acaso(1.4, 2.6) }); P.forEach((p, i) => { p.poe(c.x - 1.5 + i * 1.4, 0, 0.6); p.cue('susto'); }); await espera(0.5); P[1].diz('b-susto', 1.2, 3); fx('risadao'); lobo.humor = 'festa'; await J.narra(q ? 'Craaac! A madeira caiu!' : 'Fuuuu! A palha voou todinha!'); lobo.humor = '';
    await J.narra('Corre, turma!');
  } else { await forte(J, c); }
}
/** O lobo fica tonto de tanto soprar tijolo. */
async function forte(J, c) { const { lobo, rafa } = J; clima('#ffffff'); lobo.humor = 'tonto'; fx('tonto'); J.roda(lobo, 3); rafa.humor = 'festa'; c.caras.forEach((k) => pulinho(k, 0.25)); await J.narra('A casa de tijolos é forte! Não caiu!'); await espera(0.5); rafa.humor = lobo.humor = ''; }

const FIM = 27;
async function corrida(J, vez) {
  await J.pagina(() => { J.limpa(); J.chao = campo(J, -14, 46); U.tom.value.set('#ffffff'); J.rafa.poe(0, 0, 1); J.porcos.forEach((p, i) => p.poe(-1.5 - i * 1.25, i % 2 ? -0.15 : 0.1, 1)); J.lobo.poe(-8.6, 0, 1); J.cam.quadro(2.2, 9.2, 6, 0); toca('corre'); });
  const { rafa, porcos: P, lobo, cam } = J, fim = FIM, obst = [[['tronco', 9], ['poca', 15.5], ['cogumelo', 22]], [['cogumelo', 8], ['tronco', 13], ['poca', 18], ['tronco', 23]]][vez].map(([n, x]) => { const o = peca(n, x, n === 'poca' ? -0.22 : -0.12, { s: n === 'cogumelo' ? 1.1 : 1, ordem: 80 }); J.chao.add(o); return { n, x, o, feito: false }; });
  const est = []; obst.forEach(({ x }) => { for (let k = -1; k < 2; k++) { const s = peca('estrela', x + k * 0.95, 2.5 + (k ? 0 : 0.5), { py: 0.5, modo: 'frente', ordem: 2 }); J.chao.add(s); est.push(s); } });
  const v = 3.5, todos = [rafa, ...P]; let ensinou = vez > 0; todos.forEach((p, i) => { p.vai(i ? fim + 0.4 - i : fim, v); }); lobo.vai(fim - 9, v * 0.985); cam.segue = () => Math.min(rafa.x + 2.1, fim + 1.4); J.narra('Corre, corre, corre!');
  const pula = (p, h, d, x1) => { const dst = p.alvo ?? fim, passo = p.passo; p.pulo = { x0: p.x, y0: p.y, x: Math.min(x1 ?? p.x + v * (d + 0.02), fim), y: p.y, h, d, t: -0.02, corre: v, fim: () => { p.vai(dst, passo); p.v = v; } }; p.alvo = null; p.ok = null; };
  const tap = J.livre(() => { if (!rafa.pulo && rafa.alvo !== null) { fx('pulo'); pula(rafa, 1.25, 0.74); } });
  J.vive((t) => {
    for (const s of est) { if (s.visible) { s.rotation.z = Math.sin(t * 3 + s.position.x) * 0.2; const alto = rafa.y + rafa.a.g.position.y + 1.9; if (Math.abs(s.position.x - rafa.x) < 0.75 && Math.abs(s.position.y - alto) < 0.95) { s.visible = false; fx('estrela'); J.estrelas(s.position.x, s.position.y, 4); } } }
    for (const b of obst) {
      const falta = b.x - rafa.x; if (!b.feito && falta < 2.4 && !ensinou && !rafa.pulo) { ensinou = true; J.ritmo = 0.12; J.narra('Toca pra pular!'); J.dica(() => [rafa.x + 0.9, 1.2], true); const n = J.toques, t0 = performance.now(); J.vive(() => { if (J.ritmo < 1 && (J.toques > n || performance.now() - t0 > 5200)) { J.ritmo = 1; J.dica(null); } }); }
      if (!b.feito && falta < 1.15) { b.feito = true; if (!rafa.pulo) { fx('pulo'); pula(rafa, 0.95, 0.74); } if (b.n === 'poca') espera(0.5).then(() => { fx('splash'); for (let i = 0; i < 12; i++) J.ped.solta('gota', b.x, 0, { vx: acaso(-3, 3), vy: acaso(2, 5), vida: 0.9 }); }); }
      P.forEach((p, i) => { const f = 'p' + i; if (!b[f] && b.x - p.x < 1.0 && b.x > p.x) { b[f] = 1; if (!p.pulo) pula(p, 0.8, 0.62); } }); if (!b.l && b.x - lobo.x < 0.5) { b.l = 1; fx('boing'); treme(b.o, 0.2); lobo.cue('susto'); J.roda(lobo, 1.2); }
    }
    lobo.passo = rafa.x - lobo.x > 9.4 ? v * 1.12 : v * 0.97;
  });
  await ate(() => rafa.x > fim - 0.1); tap.fora(); J.dica(null); cam.segue = null; lobo.para(); lobo.humor = 'cansado'; await J.narra('Ufa! O lobo ficou cansado!'); lobo.some();
}

/** Pelo telhado até a chaminé. */
async function chamine(J) {
  const { lobo, cam, rafa } = J, c = J.casa, s = 0.92, topo = 0.62 + (2.78 + 2.36) * s, cx = c.x + 1.24; toca('lobo'); await J.narra('O lobo vai entrar pela chaminé!'); cam.quadro(c.x + 0.6, 9.6, 8.6, 1.2); const lado = lobo.x < c.x ? -1 : 1; await lobo.vai(c.x + lado * 3.4, 3); lobo.semSombra = true; await lobo.pula(c.x + lado * 1.5 - 0.35, 0.62 + 3.55 * s, { h: 1.3, d: 0.75 }); fx('boing'); treme(c.telhado, 0.02); await espera(0.35);
  lobo.pula(cx, topo - 0.1, { h: 1.5, d: 0.8 }); await espera(0.45); await anima(0.5, (k) => { lobo.tam = 1 - 0.72 * k; }); fx('puf'); lobo.some(); lobo.semSombra = false; for (let i = 0; i < 9; i++) J.ped.solta('fumaca', cx, topo, { vx: acaso(-1.2, 1.2), vy: acaso(0.6, 2.4), g: 0, vida: 1.1, s: 0.7, cresce: 0.7 }); fx('cai'); rafa.cue('susto'); await espera(0.7);
}

/** Quarto: papel de parede e assoalho. */
export function sala(J) { const f = (J.chao = J.camada(1)), a = 1.3; f.add(faixa('parede', { x0: -40, x1: 60, y: -1.85, h: 5.733 * a, ordem: 1 })); for (let i = 0; i < 4; i++) f.add(faixa('parede', { x0: -40, x1: 60, y: -1.85 + 5.733 * a + i * 3.413 * a, h: 3.413 * a, passo: 13.65 * a, v0: 1 - 512 / 860, v1: 1, ordem: 1 })); for (let i = 1; i < 5; i++) f.add(faixa('parede', { x0: -40 + i * 1.7, x1: 60, y: -1.85 - i * 1.187 * a + 0.02, h: 1.187 * a, passo: 13.65 * a, v0: 0, v1: 178 / 860, ordem: 1 })); f.add(cor('#b5774a', { x0: -40, x1: 60, y0: -14, y1: -1.8, ordem: 0 })); return f; }

// ---- dentro da casa: o chão é lava
const MOVEIS = [['pufe', -1.5, 0.80], ['cadeira', 1.1, 0.98], ['mesa', 4.2, 1.36], ['poltrona', 7.7, 1.02], ['tampa', 10.6, 0.30], ['bau', 13.1, 1.08], ['pia', 16.4, 1.46]];
async function lava(J) {
  let L, M, fogo, cald, torneira; const { rafa, porcos: P, lobo, cam } = J, PEX = [19.3, 20.9, 22.5];
  await J.pagina(() => {
    J.limpa(); J.ceu(false); U.tom.value.set('#ffffff'); const f = sala(J);
    f.add(peca('lareira', -5.1, -0.05, { ordem: 10 })); fogo = peca('fogo', -5.1, 0.12, { s: 1.2, ordem: 11 }); cald = peca('caldeirao', -5.1, 0.42, { s: 1.05, ordem: 12 }); f.add(fogo, cald); J.vive((t) => { fogo.scale.y = 1.2 * (1 + Math.sin(t * 13) * 0.08); fogo.scale.x = 1.2 * (1 + Math.sin(t * 9) * 0.04); });
    for (const [n, x, y, s] of [['quadro2', -2.0, 3.0, 0.9], ['janelona', 1.7, 2.35, 0.95], ['quadro1', 4.9, 3.1, 1], ['janelona', 11.6, 2.35, 0.95], ['quadro2', 8.6, 3.2, 1], ['quadro1', 14.9, 3.0, 0.9]]) { const o = peca(n, x, y, { s, ordem: 6 }); f.add(o); J.enfeite(o, () => { fx('risada'); treme(o, 0.08); }); }
    f.add(peca('prateleira', 20.9, 1.25, { s: 1.1, ordem: 20 })); for (const x of [6.4, 13.2]) { const o = peca('lustre', x, 4.3, { py: 1, s: 0.9, ordem: 7 }); o.position.y = 5.6; f.add(o); J.vive((t) => { o.rotation.z = Math.sin(t * 1.1 + x) * 0.05; }); J.enfeite(o, () => treme(o, 0.2, 1)); }
    M = MOVEIS.map(([n, x, y], i) => { const o = peca(n, x, 0, { ordem: 30 + i }); f.add(o); return { n, x, y, o, i }; }); torneira = peca('torneira', 17.2, 1.42, { s: 0.92, ordem: 45 }); f.add(torneira); f.add(peca('balde', 18.3, 0, { ordem: 44 })); M[2].enf = peca('potes', 4.9, 1.38, { s: 0.7, ordem: 46 }); f.add(M[2].enf);
    L = J.lava = new Lava(-45, 65); J.cena.add(L.m); rafa.poe(-1.6, -0.35, -0.7); P.forEach((p, i) => p.poe(0.5 + i * 1.35, -0.3 - (i % 2) * 0.15, -0.8)); cam.quadro(-2.1, 11.6, 7.3, 0); toca('feliz');
  });
  await espera(0.5); fx('desaba'); cam.treme = 0.8; for (let i = 0; i < 8; i++) J.ped.solta('fumaca', -5.1 + acaso(-0.8, 0.8), 2.0, { vx: acaso(-1, 1), vy: acaso(-1, 0.6), g: 0, vida: 1, s: 0.7, cresce: 0.6 }); await espera(0.55); fx('splash'); treme(cald, 0.2); for (let i = 0; i < 22; i++) J.ped.solta('pingo', -5.1, 1.5, { vx: acaso(-4, 5), vy: acaso(3, 7), vida: 1.3, chao: 0 });
  lobo.poe(-5.1, 0.9, 1); lobo.tam = 0.55; [rafa, ...P].forEach((p) => p.cue('susto')); anima(0.6, (k) => { lobo.tam = 0.55 + 0.45 * k; }); await lobo.pula(-3.6, -0.2, { h: 1.9, d: 0.8 }); fx('quente'); lobo.diz('b-susto', 1.1, 4); await J.narra('Tchibum! Caiu na sopa quente!');
  // a sopa transborda
  toca('lava'); lobo.pula(-6.4, 2.95, { h: 1.6, d: 0.85 }); lobo.semSombra = true; J.lavaLigada = true; J.narra('A sopa virou lava! O chão é lava!'); anima(2.6, (k) => { L.nivel.value = -2 + 2.42 * k; U.fogo.value = 0.75 * k; }); clima('#ffe6cf', 2); P.forEach((p) => p.vai(p.x + 13, 6.4)); await espera(0.5); await rafa.pula(M[0].x, M[0].y, { h: 1.1, d: 0.6 }); fx('pum'); treme(M[0].o, 0.04); await espera(1.5); P.forEach((p, i) => { p.poe(PEX[i], 1.93, -0.8); p.semSombra = true; }); lobo.olha = 1;
  J.vive((t) => { M[4].o.position.y = Math.max(-0.12, L.nivel.value - 0.16 + Math.sin(t * 1.8) * 0.06); M[4].y = M[4].o.position.y + 0.30; M[4].o.rotation.z = Math.sin(t * 1.3) * 0.04; if (aqui === 4 && !rafa.pulo) rafa.y = M[4].y; if (Math.random() < 0.06 && L.frio.value < 0.4 && L.nivel.value > 0) { const x = cam.x + acaso(-5, 5); J.ped.solta('bolha', x, L.nivel.value - acaso(0.1, 0.7), { vy: 0.25, g: 0, vida: 0.9, s: 0.5, cresce: 0.5, ordem: 12 }); if (Math.random() < 0.4) fx('bolha'); } });
  let aqui = 0, meta = 0, ocupado = false; cam.quadro(6.5, 9.4, 6.3, 2); await espera(0.2); J.narra('Pula nos móveis! Não pisa no chão!'); await espera(1.9); cam.segue = () => Math.max(-1.6, Math.min(rafa.x + 1.7, 17.6)); P[1].diz('b-susto', 1, 3);
  const reage = (m) => { fx('pousa'); treme(m.o, 0.035); if (m.i === 0) fx('pum'); if (m.i === 2 && m.enf) { pulinho(m.enf, 0.5); fx('risada'); } if (m.i === 3) { fx('boing'); } if (m.i === 5 && !m.abriu) { m.abriu = true; fx('estrela'); J.estrelas(m.x, 1.7, 14); } if (m.i === 4) for (let k = 0; k < 6; k++) J.ped.solta('pingo', m.x, 0.4, { vx: acaso(-3, 3), vy: acaso(1, 3), vida: 0.7, s: 0.7 }); };
  const salta = async () => { if (ocupado) return; ocupado = true; while (aqui !== meta) { aqui += Math.sign(meta - aqui); const m = M[aqui], x = m.i === 6 ? 15.7 : m.x; await rafa.pula(x, m.y, { h: 1.15, d: 0.66 }); reage(m); J.estrelas(x, m.y + 0.3, 3); if (m.i === 3) await rafa.pula(x, m.y, { h: 1.5, d: 0.7 }); await espera(0.1); } ocupado = false; rafa.olha = aqui === 6 ? 0.9 : 0.4; };
  const dentro = M.map((m) => J.alvo({ x: m.x, y: m.y * 0.6 + 0.2, lx: medida(m.n)[0] * 0.56, ly: 1.25 }, () => { if (m.i === aqui && !ocupado) { rafa.pula(rafa.x, m.y, { h: 0.6, d: 0.45 }).then(() => reage(m)); return; } meta = m.i; salta(); }));
  const piso = J.livre(async (x, y) => { if (ocupado || rafa.pulo || y > 0.9 || Math.abs(x - rafa.x) > 9) return; ocupado = true; const s = Math.sign(x - rafa.x) || 1, x0 = rafa.x, y0 = M[aqui].y, larg = medida(M[aqui].n)[0] / 2 + 0.35; await rafa.pula(x0 + s * larg, 0.05, { h: 0.7, d: 0.45 }); fx('quente'); rafa.cue('susto'); for (let k = 0; k < 10; k++) J.ped.solta('pingo', rafa.x, 0.4, { vx: acaso(-3, 3), vy: acaso(2, 5), vida: 0.9, s: 0.8 }); J.narra('Ai, ai, quente!'); await rafa.pula(x0, y0, { h: 1.4, d: 0.6 }); reage(M[aqui]); ocupado = false; });
  J.dica(() => { const m = M[Math.min(6, aqui + 1)]; return ocupado ? null : [m.x, m.y + 0.35]; }, false, 0.25); await ate(() => aqui === 6 && !ocupado); dentro.forEach((d) => d.fora()); piso.fora();
  // a torneira
  J.narra('Abre a torneira!'); let abriu = false; const tor = J.alvo({ x: 17.1, y: 2.2, lx: 1.2, ly: 1.2 }, () => { abriu = true; }); J.dica(() => [17.35, 2.6]); J.vive((t) => { if (!abriu) torneira.rotation.z = Math.sin(t * 7) * 0.03; }); await ate(() => abriu); tor.fora(); J.dica(null); torneira.rotation.z = 0; rafa.cue('pega'); fx('agua'); const jato = peca('jato', 16.80, 2.20, { py: 1, s: 1, modo: 'frente', ordem: 8 }); J.chao.add(jato); anima(0.35, (k) => { jato.scale.y = 1.5 * k || 0.001; });
  J.vive(() => { if (jato.parent && Math.random() < 0.7) J.ped.solta('gota', 16.8 + acaso(-0.1, 0.1), acaso(0.4, 1), { vx: acaso(-2.6, 2.6), vy: acaso(1, 3.4), vida: 0.8, s: 0.8 }); }); await espera(0.7); fx('vapor'); for (let i = 0; i < 26; i++) espera(i * 0.07).then(() => J.ped.solta('fumaca', cam.x + acaso(-6, 6), acaso(0.1, 0.7), { vy: acaso(0.8, 2), g: 0, vida: 1.2, s: 0.7, cresce: 0.8 })); clima('#ffffff', 2); await anima(2.2, (k) => { L.frio.value = k; U.fogo.value = 0.75 * (1 - k); }); toca('feliz'); J.estrelas(16.4, 3.4, 12); await J.narra('Viva! Apagou a lava!');
  murcha(jato); anima(1.6, (k) => { L.nivel.value = 0.42 - 2.8 * k; }).then(() => { J.lavaLigada = false; }); await espera(1.3); await sopa(J, PEX);
}

async function sopa(J) {
  const { rafa, porcos: P, lobo, cam } = J; P.forEach((p) => { p.semSombra = false; }); lobo.semSombra = false; await rafa.pula(14.4, -0.3, { h: 0.9, d: 0.6 }); rafa.olha = -0.8; [16.0, 17.4, 18.8].forEach((x, i) => P[i].pula(x, -0.25 + (i % 2) * 0.12, { h: 0.9, d: 0.7 }).then(() => { P[i].olha = -0.8; }));
  lobo.poe(8.2, -0.2, 1); cam.quadro(14.3, 11.6, 6.3, 1.4); await lobo.vai(10.9, 1.5); lobo.humor = 'cansado'; lobo.olha = 0.8; fx('ops'); await J.narra('O lobo não era mau…'); lobo.humor = ''; lobo.diz('b-fome', 3.4, 5); await J.narra('Ele só estava com muita fome!');
  const t = peca('tigela', 12.75, 0.55, { s: 1.15, modo: 'frente', ordem: 9 }); J.chao.add(t); await estala(t, 0.5); J.vive((k) => { if (t.parent && !foi) t.position.y = 0.55 + Math.abs(Math.sin(k * 3)) * 0.12; }); let foi = false; J.narra('Dá sopinha pra ele?'); const a = J.alvo({ x: 12.4, y: 1.0, lx: 2.3, ly: 1.5 }, () => { foi = true; }); J.dica(() => [12.8, 0.75]); await ate(() => foi); a.fora(); J.dica(null); fx('pega');
  const x = t.position.x, y = t.position.y; await anima(0.7, (k, u) => { t.position.set(x + (lobo.x + 0.75 - x) * k, y + (1.35 - y) * k + Math.sin(Math.PI * u) * 1.1, 0); }); lobo.cue('pega'); for (let i = 0; i < 4; i++) { fx('bolha'); treme(t, 0.1, 0.25); await espera(0.32); } murcha(t); fx('vitoria'); for (let i = 0; i < 12; i++) J.ped.solta('coracao', lobo.x + acaso(-1, 1), 2.4 + acaso(0, 1), { vx: acaso(-1, 1), vy: acaso(1, 2.6), g: 0, vida: 1.6, s: acaso(0.6, 1.1) });
  toca('festa'); [rafa, lobo, ...P].forEach((p) => { p.humor = 'festa'; }); J.narra('Agora todo mundo é amigo! Fim!'); const f = J.livre((px, py) => { J.confete(px, 10, py); fx('estrela'); }); for (let i = 0; i < 9; i++) { J.confete(cam.x + acaso(-4, 4), 12); await espera(0.7); } f.fora(); await album(J);
}

/** O álbum: três finais para colar. */
export async function album(J) {
  let chao; const casas = [];
  await J.pagina(() => {
    J.limpa(); chao = campo(J, -14, 14, false); U.tom.value.set('#ffffff'); toca('festa'); J.cam.quadro(0, 9.8, 6.7, 0); const p = peca2(0, 0.55); chao.add(p); [0, 1, 2].forEach((i) => { const g = new THREE.Group(); g.position.set((i - 1) * 2.533, 1.45, 0); const e = 0.42; g.add(peca('parede-' + MATERIAL[i], 0, 0, { s: e, ordem: 82 }), peca('telhado-' + MATERIAL[i], 0, 2.78 * e, { s: e, ordem: 83 })); for (const m of g.children) m.userData.some = 0.16; chao.add(g); casas.push(g); J.vive((t) => { if (g.children[0].userData.some === 1) g.rotation.z = Math.sin(t * 1.6 + i) * 0.03; }); });
    J.rafa.poe(-4.2, -0.35, 0.5); J.lobo.poe(4.5, -0.4, -0.5); J.porcos.forEach((o, i) => o.poe(-1.9 + i * 1.9, -0.55, 0)); [J.rafa, J.lobo].forEach((o) => { o.humor = 'tchau'; });
  });
  await espera(0.4); for (const g of casas) { const y = g.position.y; fx('cai'); for (const m of g.children) m.userData.some = 1; await anima(0.5, (k) => { g.position.y = y + 4 * (1 - k); g.scale.setScalar(1 + 0.9 * (1 - k)); }, 'cai'); fx('puf'); fx('estrela'); J.cam.treme = 0.5; J.estrelas(g.position.x, 2.6, 10); await espera(0.25); }
  fx('vitoria'); J.confete(0, 40); J.porcos.forEach((o) => { o.humor = 'festa'; }); casas.forEach((g) => J.alvo({ x: g.position.x, y: 2.4, lx: 1.25, ly: 1.4 }, () => { fx('risada'); treme(g, 0.15); })); J.livre((x, y) => J.confete(x, 9, y));
  await J.narra('Você fez as três casas! Parabéns!');
}
const peca2 = (x, y) => { const m = faixa('pagina', { x0: 0, x1: 8, y, h: 4.4, ordem: 80 }); m.position.x = x - 4; return m; };
