// Tchau, fralda! A barriguinha avisa, o Rafinha corre para o troninho e lava as mãos. Se escapar, tudo bem.
import * as THREE from 'three/webgpu';
import { peca, cor, anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { quarto, pede } from './ursos.js';
import { gente, anda } from './comodo.js';
import { troninho, ASSENTO } from './troninho.js';

export async function tchauFralda(J) { await guarda(J); await escapou(J); await avisou(J); await corre(J); await trono(J); await descarga(J); await maos(J); await festa(J); }
/** Coisa que flutua esperando o toque e depois voa para o lugar dela. */
export function flutua(J, nome, x, y, s = 1, ordem = 20) { const o = peca(nome, x, y, { s, py: 0.5, modo: 'frente', ordem }), k = { o, x, y, s, foi: false }; J.chao.add(o); estala(o); J.vive((t) => { if (!k.foi) o.position.y = y + Math.sin(t * 2 + x) * 0.1; }); return k; }
export const voa = (k, x, y, s, d = 0.65) => { const a = k.o.position.y, r = k.o.scale.y; return anima(d, (q, u) => { k.o.position.set(k.x + (x - k.x) * q, a + (y - a) * q + Math.sin(Math.PI * u) * 1.1, 0); k.o.scale.setScalar(r + (s - r) * q); }); };
/** Toca em todas, em qualquer ordem. */
export async function todas(J, L, f, folga = 1.1) { let n = 0; for (const k of L) k.a = J.alvo({ x: k.x, y: k.y, lx: k.o.userData.larg / 2 * folga, ly: k.o.userData.alt / 2 * folga }, () => { k.foi = true; k.a.fora(); Promise.resolve(f(k, L.indexOf(k))).then(() => { n++; }); }); J.dica(() => { const k = L.find((q) => !q.foi); return k ? [k.x, k.y] : null; }); await ate(() => n === L.length); J.dica(null); }
const bolhas = (J, x, y, n, l = 0.8) => { for (let i = 0; i < n; i++) J.ped.solta('sabao', x + acaso(-l, l), y + acaso(-0.4, 0.5), { vx: acaso(-0.8, 0.8), vy: acaso(0.6, 2), g: -0.4, vida: 1.6, s: acaso(0.25, 0.6) }); };

async function guarda(J) {
  let cesto; const { rafa, cam } = J; await J.pagina(() => { const f = quarto(J, [['janelona', -1.6, 3.3, 0.9], ['quadro1', 2.4, 3.9, 0.9]]); cesto = peca('cesto', 3.0, -0.8, { s: 1.15, ordem: 50 }); f.add(cesto); rafa.poe(-3.2, -0.5, 0.5); cam.quadro(0.1, 11, 7.4, 0); cam.pe = -1.8; toca('feliz'); });
  rafa.humor = 'festa'; await J.narra('Olha como o Rafinha cresceu!'); rafa.humor = ''; J.narra('Tchau, fralda! Toca pra guardar!'); const F = [[-1.1, 2.6], [0.9, 3.2], [2.8, 2.7]].map(([x, y]) => flutua(J, 'fralda', x, y, 1.1));
  await todas(J, F, async (k) => { fx('pega'); rafa.cue('pega'); await voa(k, 3.0, 0.75, 0.7); k.o.removeFromParent(); fx('puf'); treme(cesto, 0.05, 0.4); J.estrelas(3, 1.2, 6); }); rafa.humor = 'tchau'; await J.narra('Tchau, tchau, fralda!'); await murcha(cesto); rafa.humor = '';
  J.chao.add(cor('#8f5636', { x0: -1.9, x1: 4.6, y0: 2.86, y1: 2.93, ordem: 44 })); const V = ['cueca-estrela', 'cueca-carro', 'cueca-bola'].map((n, i) => { const x = -0.7 + i * 2.05, o = peca(n, x, 1.5, { s: 1.02, ordem: 50 + i }); J.chao.add(o); estala(o); J.vive((t) => { if (!o.userData.treme) o.rotation.z = Math.sin(t * 2 + i) * 0.03; }); return { o, x, y: 2.2 }; });
  J.narra('Agora ele usa cueca! Escolhe uma!'); let q = null; const A = V.map((k) => J.alvo({ x: k.x, y: k.y, lx: 0.98, ly: 0.95 }, () => { q ??= k; })); J.dica(() => { const k = V[Math.floor(J.t / 2) % 3]; return [k.x, k.y]; }); await ate(() => q); A.forEach((a) => a.fora()); J.dica(null);
  fx('pega'); rafa.cue('pega'); const y = q.o.position.y; await anima(0.7, (k, u) => { q.o.position.set(q.x + (-2.2 - q.x) * k, y + (0.7 - y) * k + Math.sin(Math.PI * u) * 1.2, 0); q.o.scale.setScalar(1.02 - 0.3 * k); }); await murcha(q.o); rafa.a.cueca(V.indexOf(q)); fx('vitoria'); J.estrelas(-3, 1.6, 12); rafa.humor = 'festa'; await J.narra('Que cueca linda! Cueca de criança grande!');
}

async function escapou(J) {
  let trem, poca, pano; const { rafa, cam } = J, X = -1.2; await J.pagina(() => { const f = quarto(J, [['quadro2', -3, 3.6, 0.9], ['janelona', 1.2, 3.4, 0.9]]); f.add(peca('blocos', -3.9, -0.4, { ordem: 40 }), peca('bolao', 4.1, -0.5, { ordem: 41 })); trem = peca('trenzinho', 1.7, -0.6, { s: 1.15, ordem: 60 }); f.add(trem); rafa.poe(X, -0.45, 0.6); cam.quadro(0.1, 11, 7.2, 0); cam.pe = -1.8; toca('feliz'); });
  J.narra('O Rafinha foi brincar! Toca no trenzinho!'); await toques(J, { x: 1.8, y: 0.4, lx: 1.6, ly: 1.2 }, 3, () => [1.8, 0.3], (k) => { fx('pulo'); const a = trem.position.x, b = [2.9, 0.9, 1.7][k - 1]; anima(0.5, (q) => { trem.position.x = a + (b - a) * q; }); for (let i = 0; i < 4; i++) J.ped.solta('fumaca', a - 0.6, 1, { vy: 1.3, vx: acaso(-0.5, 0.5), g: 0, vida: 0.9, s: 0.4, cresce: 0.5 }); rafa.cue('pega'); }); await espera(0.6);
  fx('barriga'); rafa.cue('susto'); await espera(0.7); poca = peca('poca', X, -0.75, { s: 1.15, ordem: 58 }); J.chao.add(poca); estala(poca); fx('bolha'); await J.narra('Ih! Escapou um xixi!'); coracoes(J, X, 2.4, 8); fx('estrela'); await J.narra('Tudo bem! Isso acontece!'); rafa.vai(X - 1.7, 3).then(() => { rafa.olha = 0.8; });
  J.narra('Vamos limpar! Esfrega, esfrega!'); pano = peca('pano', X + 0.3, -0.3, { py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(pano); estala(pano); let passa = 0; J.vive((t, dt) => { passa = Math.max(0, passa - dt); pano.position.x = X + (passa ? Math.sin(t * 16) * 0.7 : 0.3); }); J.esfrega = true;
  await toques(J, { x: X, y: -0.3, lx: 1.9, ly: 1.2 }, 5, () => [X, -0.3], (k) => { passa = 0.5; fx('folha'); const s = 1.15 * (1 - k * 0.19), a = poca.scale.x; anima(0.3, (q) => poca.scale.setScalar(a + (s - a) * q)); J.estrelas(X, 0, 3); }); J.esfrega = false; await espera(0.4); poca.visible = false; await murcha(pano); fx('vitoria'); J.estrelas(X, 0.2, 10); rafa.humor = 'festa'; await J.narra('Limpinho! E ninguém ficou bravo!');
}

async function avisou(J) {
  let L; const { rafa, cam } = J, X = [0.1, 2.2, 4.1].sort(() => Math.random() - 0.5); await J.pagina(() => { const f = quarto(J, [['janelona', -2.8, 3.4, 0.9], ['quadro1', 1.8, 3.9, 0.9]]); L = [['troninho', 0.95], ['bolao', 1.25], ['blocos', 0.95]].map(([n, s], i) => { const o = i ? peca(n, X[i], -0.55, { s, ordem: 50 + i }) : troninho(X[i], -0.55, 1.35, -0.25); f.add(o); return { o, x: X[i], y: -0.55 + o.userData.alt / 2, lx: 1, ly: o.userData.alt / 2 + 0.2 }; }); rafa.poe(-2.9, -0.5, 0.4); cam.quadro(0.3, 11, 7.4, 0); cam.pe = -1.8; toca('feliz'); });
  let aperta = true; J.vive((t) => { if (aperta) rafa.x = -2.9 + Math.sin(t * 16) * 0.05; }); fx('barriga'); await J.narra('Escuta! A barriguinha avisou!'); fx('barriga'); rafa.diz('b-troninho', 2.2, 4); await pede(J, L, 0, 'Quero fazer xixi! Cadê o troninho?'); pulinho(L[0].o, 0.4); coracoes(J, L[0].x, 2.4, 6); fx('vitoria'); await J.narra('Isso! O troninho!'); aperta = false;
}

async function corre(J) {
  const { rafa, cam } = J, FIM = 13.5; let trono; await J.pagina(() => { const f = quarto(J, [['janelona', 0, 3.4, 0.9], ['quadro1', 3.6, 3.7, 0.9], ['quadro2', 6.4, 3.5, 0.9], ['janelona', 9.6, 3.4, 0.9], ['quadro1', 13, 4.2, 0.8]]); for (const [n, x] of [['pufe', 2.6], ['bau', 6.2], ['poltrona', 9.6]]) f.add(peca(n, x, 0.1, { ordem: 30 })); trono = troninho(FIM + 1.0, -0.5, 1.25, -0.35); f.add(trono); rafa.poe(-1.5, -0.5, 1); cam.quadro(0.6, 9.6, 6.8, 0); cam.pe = -1.8; cam.x = 0.6; cam.segue = () => Math.min(FIM - 1.2, rafa.x + 1.6); toca('corre'); });
  J.narra('Corre, Rafinha! Toca, toca, toca!'); const l = J.livre(() => {}); await toques(J, { get x() { return cam.x; }, y: 1.6, lx: 9, ly: 6 }, 6, () => [rafa.x + 1.6, 0.9], (k) => { rafa.vai(-1.5 + (FIM - 0.3) / 6 * k, 5.4); fx('pulo'); for (let i = 0; i < 3; i++) J.ped.solta('fumaca', rafa.x - 0.5, -0.3, { vx: -1.5, vy: acaso(0.3, 1), g: 0, vida: 0.6, s: 0.4, cresce: 0.5 }); }); l.fora(); await ate(() => rafa.alvo === null, 5); fx('vitoria'); treme(trono, 0.05); await J.narra('Chegou! Deu tempo!');
}

async function trono(J) {
  let coroa; const { rafa, cam } = J, X = 0.2, CH = -0.55, S = 1.0, H = CH + ASSENTO * S - 0.50, G = 0.42, topo = H + 2.04; await J.pagina(() => { const f = quarto(J, [['janelona', -2.5, 2.5, 0.62], ['quadro2', 2.5, 2.7, 0.7]]); f.add(troninho(X, CH, S, G)); rafa.poe(-1.7, -0.5, 0.8); cam.quadro(0.1, 7.4, 4.9, 0); cam.pe = -1.45; toca('feliz'); });
  J.narra('Senta no troninho!'); await toques(J, { x: X, y: 0.4, lx: 1.2, ly: 1.4 }, 1, () => [X, 0.3], () => fx('plim')); rafa.pula(X, H, { h: 0.9, d: 0.7 }).then(() => { rafa.olha = G / 0.62; }); await espera(0.4); rafa.a.senta = true; await ate(() => !rafa.pulo); rafa.semSombra = true; fx('pousa'); J.estrelas(X, 1.2, 8);
  await J.narra('Agora é só esperar. Sem pressa!'); J.narra('Estoura as bolhinhas enquanto espera!'); const B = [[-1.9, 1.7], [2.2, 1.9], [-1.6, 0.4], [2.0, 0.5], [1.4, 2.8]].map(([x, y]) => flutua(J, 'sabao', x, y, 0.95)); await todas(J, B, (k) => { fx('bolha'); J.estrelas(k.x, k.y, 6); bolhas(J, k.x, k.y, 4, 0.3); return murcha(k.o, 0.12); }, 1.3);
  await espera(0.4); fx('xixi'); await J.narra('Xiii… Olha o barulhinho!'); fx('vitoria'); J.confete(X, 30); rafa.humor = 'tchau'; await J.narra('Ele conseguiu! Fez xixi no troninho!'); coroa = peca('coroa', X, 4.6, { s: 0.95, modo: 'frente', ordem: 14 }); J.chao.add(coroa); anima(0.7, (q) => { coroa.position.y = 4.6 + (topo - 4.6) * q; }, 'cai').then(() => { fx('estrela'); J.estrelas(X, topo + 0.3, 12); }); await J.narra('Viva o rei do troninho!'); rafa.semSombra = false;
}

async function descarga(J) {
  let p, b; const { rafa, cam } = J, X = 1.4; await J.pagina(() => { const f = quarto(J, [['janelona', -2.8, 3.3, 0.85], ['toalha', 4.3, 2.0, 0.85]]); p = peca('privada', X, -0.7, { s: 1.2, ordem: 40 }); b = peca('botao-descarga', X, 2.35, { s: 1.15, py: 0.5, ordem: 45 }); f.add(p, b); J.vive((t) => { const k = 1.15 * (1 + Math.abs(Math.sin(t * 3)) * 0.1); if (!b.userData.foi) b.scale.set(k, k, 1); }); rafa.poe(-1.7, -0.6, 0.8); cam.quadro(0.4, 10.4, 7.4, 0); cam.pe = -1.8; toca('feliz'); });
  J.narra('Agora a descarga! Aperta o botão!'); await toques(J, { x: X, y: 2.2, lx: 1.5, ly: 1.3 }, 1, () => [X, 2.35], () => { b.userData.foi = true; b.scale.setScalar(0.9); rafa.cue('pega'); }); fx('descarga'); treme(p, 0.025, 1.4); anima(1.6, (_, u) => { if (Math.random() < 0.6) J.ped.solta(Math.random() < 0.6 ? 'gota' : 'sabao', X + acaso(-0.9, 0.9), 1.2, { vx: acaso(-1.2, 1.2), vy: acaso(1.5, 3.5), vida: 0.9, s: 0.8 }); }, 'reto'); rafa.humor = 'tchau'; await J.narra('Tchau, xixi!'); await espera(0.4);
}

async function maos(J) {
  let sab, tor, toalha; const { rafa, cam } = J, X = 1.0, TX = X + 0.8, BICO = X + 0.52; await J.pagina(() => { const f = quarto(J, [['janelona', -3.0, 3.3, 0.85]]); toalha = peca('toalha', 4.0, 1.6, { ordem: 30 }); tor = peca('torneira', TX, 0.95, { s: 0.92, ordem: 45 }); f.add(toalha, peca('pia', X, -0.5, { ordem: 40 }), tor); sab = peca('sabonete', 0.05, 1.38, { py: 0.5, ordem: 48 }); f.add(sab); rafa.poe(-1.6, -0.5, 0.7); cam.quadro(0.5, 10.8, 7.2, 0); cam.pe = -1.8; toca('feliz'); });
  J.narra('Hora de lavar as mãos! Pega o sabonete!'); await toques(J, { x: 0.05, y: 1.4, lx: 0.95, ly: 0.8 }, 1, () => [0.05, 1.4], () => fx('pega')); rafa.cue('pega'); await voa({ o: sab, x: 0.05 }, -1.25, 0.9, 0.7); await murcha(sab); fx('bolha');
  J.narra('Esfrega, esfrega, esfrega!'); J.esfrega = true; await toques(J, { x: -1.5, y: 1.0, lx: 1.6, ly: 1.8 }, 7, () => [-1.4, 0.9], (k) => { fx('bolha'); rafa.cue('pega'); bolhas(J, -1.4, 0.9, 4 + k); }); J.esfrega = false;
  J.narra('Agora a água! Toca na torneira!'); await toques(J, { x: TX, y: 1.6, lx: 1.0, ly: 1.1 }, 1, () => [TX, 1.6], () => treme(tor, 0.06, 0.4)); fx('agua'); rafa.vai(-0.95, 2.5).then(() => { rafa.olha = 0.8; }); await anima(1.8, () => { J.ped.solta('gota', BICO + acaso(-0.06, 0.06), 1.7, { vx: acaso(-0.2, 0.2), vy: -1, vida: 0.32, s: 0.9 }); if (Math.random() < 0.3) bolhas(J, BICO, 1.3, 1, 0.5); }, 'reto');
  J.narra('Agora seca na toalha!'); await toques(J, { x: 4.0, y: 2.7, lx: 1.2, ly: 1.4 }, 1, () => [4.0, 2.7], () => { fx('folha'); treme(toalha, 0.12, 0.7); }); rafa.vai(-0.9, 2); J.estrelas(4, 2.6, 8); await espera(0.5); fx('vitoria'); J.estrelas(-0.9, 1.4, 14); rafa.humor = 'festa'; await J.narra('Mãos limpinhas e cheirosas!');
}

async function festa(J) {
  const { rafa, cam, sofia: so } = J, Y = 3.35; await J.pagina(() => { const f = quarto(J, []); f.add(peca('cartaz', 0.2, 2.05, { ordem: 20 }), peca('bandeirinhas', -3.9, 4.4, { s: 0.9, ordem: 19 }), peca('bandeirinhas', 4.3, 4.4, { s: 0.9, ordem: 19 })); rafa.poe(-1.5, -0.6, 0.4); so.poe(J.cena, 1.7, -0.7, 1.25); J.alvo({ x: 1.7, y: 0.2, lx: 0.9, ly: 1 }, () => { fx('risada'); so.alegra(); coracoes(J, 1.7, 1.6); }); cam.quadro(0.2, 10.6, 7.5, 0); cam.pe = -1.8; toca('festa'); });
  J.narra('Cola as estrelinhas no cartaz!'); const E = [-2.2, 0.2, 2.6].map((x, i) => flutua(J, 'estrela', [-3.4, 3.7, 3.4][i], [1.9, 2.4, 0.6][i], 1.7)); await todas(J, E, async (k, i) => { fx('pega'); await voa(k, 0.2 + (i - 1) * 1.09, Y, 1.25); fx('estrela'); J.estrelas(0.2 + (i - 1) * 1.09, Y, 9); }, 1.2);
  fx('vitoria'); J.confete(0, 30); rafa.humor = 'festa'; so.alegra(6); fx('risada'); J.livre((x, y) => { J.confete(x, 10, y); fx('estrela'); }); for (const [n, x, v] of [['papai', -3.05, 0.45], ['mamae', 3.15, -0.45]]) { const g = gente(J, n, x < 0 ? -9 : 9, -0.4); anda(g, x, 3.4).then(() => { g.userData.olha = v; g.userData.feliz = true; }); } await J.narra('Sua irmãzinha Sofia adorou! Parabéns, Rafinha!'); coracoes(J, 0.1, 2.6, 14); await J.narra('O papai e a mamãe estão muito orgulhosos!'); for (let i = 0; i < 3; i++) { J.confete(cam.x + acaso(-4, 4), 12); await espera(0.5); } await J.narra('Fim! Viva o troninho!');
}
