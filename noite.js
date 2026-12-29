// Boa noite, Rafinha e Sofia! Arrumar a caminha, descobrir que sombra é só sombra e dormir no mesmo quarto.
import * as THREE from 'three/webgpu';
import { peca, cor, faixa, anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca, sininho } from './som.js';
import { U } from './tinta.js';
import { clima, acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { quarto } from './ursos.js';
import { flutua, voa, todas } from './fralda.js';
import { gente, anda } from './comodo.js';

export async function boaNoite(J) { await brinquedos(J); await caminha(J); await sombras(J); await canta(J); await dorme(J); await manha(J); }
const TARDE = '#ffe9d2', NOITE = '#8f97d6', ACESO = '#fff0cf';
/** O quarto deles: estrelinhas e bichinhos astronautas na parede. [nome, x, y, tamanho] */
const BICHOS = [['astro-tigre', -4.6, 3.5, 1], ['astro-elefante', -2.2, 4.5, 1], ['astro-leao', 2.1, 3.5, 1], ['astro-girafa', 3.9, 4.4, 1], ['astro-zebra', 5.8, 3.3, 0.95], ['terra', -3.4, 3.4, 0.8], ['planeta', 5.2, 5.4, 0.9], ['disco', -4.4, 5.5, 0.95], ['astro-leao', -7, 4.8, 1], ['astro-tigre', 7.6, 4.6, 1], ['astro-zebra', -2.4, 7.2, 1], ['astro-girafa', 0.2, 8.4, 1], ['planeta', 2.4, 7.0, 1], ['astro-elefante', 2.6, 9.6, 1], ['disco', -1.8, 10.4, 1], ['terra', 0.6, 11.6, 1]];
function quartinho(J, itens = [], fora = []) {
  J.limpa(); J.ceu(false); const f = (J.chao = J.camada(1)), a = 1.3, X = { x0: -40, x1: 60 }, n = 'parede-espaco', passo = 13.65 * a, h = 5.733 * a, y = -1.85; f.add(cor('#cdb08a', { ...X, y0: -14, y1: -1.8, ordem: 0 }), faixa(n, { ...X, y, h, passo, ordem: 1 }));
  for (let i = 0; i < 5; i++) f.add(faixa(n, { ...X, y: y + h + i * h * 340 / 860, h: h * 340 / 860, passo, v0: 1 - 340 / 860, v1: 1, ordem: 1 })); for (let i = 1; i < 5; i++) f.add(faixa(n, { ...X, x0: -40 + i * 1.7, y: y - i * 1.187 * a + 0.02, h: 1.187 * a, passo, v0: 0, v1: 178 / 860, ordem: 1 }));
  BICHOS.forEach(([b, x, y, s], i) => { if (fora.includes(i)) return; const o = peca(b, x, y, { s, py: 0.5, ordem: 3 }); f.add(o); J.vive((t) => { if (!o.userData.treme) o.rotation.z = Math.sin(t * 0.9 + i * 1.7) * 0.06; }); J.enfeite(o, () => { fx('estrela'); treme(o, 0.25, 0.7); J.estrelas(x, y, 5); }); }); f.add(peca('tapete', 0, -1.35, { ordem: 8 })); for (const [n, x, y, s] of itens) f.add(peca(n, x, y, { s, ordem: 6 })); return f;
}
/** Berço com a Sofia lá dentro. cara: '' acordada, 'chora' ou 'dorme'. */
function berco(J, x, y, s, ordem, cara = '') {
  const g = new THREE.Group(); g.position.set(x, y, 0); g.scale.setScalar(s); g.add(peca('berco2-atras', 0, 0.35, { ordem }), peca('berco2-frente', 0, 0, { modo: 'frente', ordem: 8 })); J.chao.add(g); J.sofia.poe(g, 0, 1.0, 1.28, cara);
  return { g, x, topo: y + 2.9 * s, poe(c) { J.sofia.humor = c; }, alegra(d) { J.sofia.alegra(d); } };
}
/** Cama do Rafinha. A coberta pode ficar na frente dele, quando ele está sentado na cama. */
function cama(J, x, y, s, ordem, { feita = true, frente = false } = {}) { const o = (k) => (frente ? { modo: 'frente', ordem: 12 + k } : { ordem: ordem + 4 + k }), c = peca('cama2-coberta', x, y + 0.38 * s, { s, ...o(0) }); J.chao.add(peca('cama2-atras', x, y + 0.15, { s, ordem }), peca('cama2-colchao', x, y, { s, ordem: ordem + 1 }), c, peca('cama2-grade', x, y, { s, ...o(1) })); c.visible = feita; return { x, y, s, coberta: c, topo: y + 1.7 * s }; }

async function brinquedos(J) {
  let bau; const { rafa, cam, sofia: so } = J; await J.pagina(() => { const f = quarto(J, [['janela-noite', -1.7, 3.0, 0.9], ['quadro1', 2.6, 3.9, 0.9]]); U.tom.value.set(TARDE); bau = peca('bau', 3.3, -0.6, { s: 1.2, ordem: 40 }); f.add(bau); so.poe(J.cena, -3.7, -0.65, 1.25); J.alvo({ x: -3.7, y: 0.2, lx: 0.9, ly: 1 }, () => { fx('risada'); so.alegra(); coracoes(J, -3.7, 1.6); }); rafa.poe(-2.0, -0.5, 0.4); cam.quadro(0, 11, 7.3, 0); cam.pe = -1.8; toca('feliz'); });
  await J.narra('Está ficando de noite!'); J.narra('Vamos guardar os brinquedos!'); const T = [['blocos', -0.6, 0.5, 0.9], ['trenzinho', 1.0, 2.2, 0.95], ['bolao', 1.3, 0.2, 1.1]].map(([n, x, y, s]) => flutua(J, n, x, y, s)); await todas(J, T, async (k) => { fx('pega'); rafa.cue('pega'); await voa(k, 3.3, 0.8, 0.45); k.o.removeFromParent(); fx('pousa'); pulinho(bau, 0.15, 0.3); J.estrelas(3.3, 1.2, 7); }); fx('vitoria'); rafa.humor = 'festa'; so.alegra(3); await J.narra('Tudo guardado! Muito bem!');
}

async function caminha(J) {
  let c, b; const { rafa, cam } = J; await J.pagina(() => { quartinho(J, [['janela-lua', 0.1, 2.9, 0.85]]); U.tom.value.set(TARDE); c = cama(J, 2.5, -0.5, 0.95, 30, { feita: false }); b = berco(J, -2.9, -0.5, 0.95, 40); rafa.poe(6.8, -0.75, -1); cam.quadro(0.1, 11.4, 7.5, 0); cam.pe = -1.8; toca('feliz'); });
  rafa.vai(-0.2, 3.2).then(() => { rafa.olha = 0.2; }); await J.narra('Hoje o Rafinha vai dormir no quarto com a sua irmãzinha Sofia!'); coracoes(J, -2.9, 2.8, 6); pulinho(b.g, 0.12); b.alegra(2.5); J.narra('Vamos arrumar a caminha!'); let n = 0;
  const I = [['travesseiro', 3.5, 3.9, 0.95], ['cama2-coberta', 0.6, 4.2, 0.42], ['ursinho', -1.4, 3.3, 0.85]].map(([o, x, y, s]) => flutua(J, o, x, y, s)); await todas(J, I, async (k, i) => { fx('pega'); rafa.cue('pega'); const [x, y, s] = [[2.5, 1.55, 0.9], [2.5, 0.6, 0.95], [1.25, 1.85, 0.72]][i]; await voa(k, x, y, s); k.o.removeFromParent(); if (i === 1) { c.coberta.visible = true; estala(c.coberta, 0.4); } else { const o = peca(['travesseiro', '', 'ursinho'][i], x, y, { s, py: 0.5, ordem: i ? 33 : 32 }); J.chao.add(o); estala(o, 0.4); } fx('puf'); J.estrelas(x, y, 7); n++; });
  fx('vitoria'); rafa.humor = 'festa'; await J.narra('Que caminha gostosa! E a Sofia está pertinho!');
}

/** A sombra assusta só até acender a luz: aí a gente vê o que era. */
async function sombras(J) {
  let ab, luz, ob; const { rafa, cam } = J, AX = -0.4, OX = -3.1; await J.pagina(() => { const f = quartinho(J, [['janela-lua', -0.3, 3.2, 0.8]], [0, 5]); U.tom.value.set(ACESO); cama(J, 2.5, -0.6, 0.95, 30, { frente: true }); luz = peca('clarao', AX, 1.9, { s: 1.5, py: 0.5, ordem: 41 }); ab = ['abajur', 'abajur-aceso'].map((n) => { const o = peca(n, AX, 0.55, { s: 0.92, ordem: 44 }); f.add(o); return o; }); f.add(luz, peca('mesinha', AX, -0.6, { ordem: 43 })); ab[0].visible = false; rafa.poe(2.5, 0.35, -0.3); rafa.semSombra = true; cam.quadro(0.3, 10.8, 7.3, 0); cam.pe = -1.8; toca('ninar'); });
  const acende = (sim) => { ab[0].visible = !sim; ab[1].visible = luz.visible = sim; return clima(sim ? ACESO : NOITE, 0.6); }; J.vive((t) => { luz.userData.some = 0.45 + Math.sin(t * 2) * 0.08; });
  await J.narra('Hora de dormir! Vamos apagar a luz!'); for (const [i, [so, o, sy, s, pergunta, era]] of [['sombra-urso', 'ursinho', 0.95, 1.0, 'Ih! Que sombra é essa?', 'É só o ursinho!'], ['sombra-cabide', 'cabide', 0.92, 1.1, 'E essa outra sombra?', 'É só o casaco e o chapéu!']].entries()) {
    fx('plim'); acende(false); if (ob) { murcha(ob); ob = null; } await espera(0.9); const m = peca(so, OX, -0.4, { s: sy, ordem: 38 }); J.chao.add(m); m.userData.some = 0; anima(0.6, (q) => { m.userData.some = q * 0.85; }); J.vive((t) => { m.rotation.z = Math.sin(t * 1.6) * 0.03; }); fx('ops'); rafa.cue('susto'); rafa.olha = -0.8; await J.narra(pergunta);
    J.narra(i ? 'Acende a luz de novo!' : 'Acende a luz! Toca no abajur!'); await toques(J, { x: AX, y: 1.5, lx: 1.2, ly: 1.5 }, 1, () => [AX, 1.8], () => fx('estrela')); acende(true); m.visible = false; ob = peca(o, OX, -0.5, { s: s * (i ? 1 : 1.15), ordem: 60 }); J.chao.add(ob); estala(ob, 0.5); J.estrelas(OX, 1.4, 10); fx('risada'); rafa.humor = 'tchau'; await J.narra(era); await espera(0.3); rafa.humor = '';
  }
  coracoes(J, 2.5, 3, 8); await J.narra('Sombra não faz nada! O quarto é gostoso e seguro!'); rafa.semSombra = false;
}

async function canta(J) {
  let b; const { rafa, cam } = J, X = -1.5; await J.pagina(() => { quartinho(J, [['janela-lua', 2.4, 2.9, 0.85]], [2, 3]); U.tom.value.set('#aab0e4'); b = berco(J, X, -0.5, 1.25, 40, 'chora'); rafa.poe(6, -0.7, -1); cam.quadro(0, 10.6, 7.4, 0); cam.pe = -1.8; toca('ninar'); });
  fx('chora'); rafa.vai(2.1, 3).then(() => { rafa.olha = -0.7; }); await J.narra('Sua irmãzinha Sofia acordou chorando!'); J.narra('Canta pra ela! Toca nas notinhas!'); const N = [[-3.4, 3.6], [-1.6, 4.3], [0.3, 4.5], [2.3, 4.5], [3.9, 4.0]].map(([x, y]) => flutua(J, 'nota', x, y, 1.55)); let n = 0;
  await todas(J, N, (k) => { sininho(n++); rafa.cue('pega'); if (n === 3) { b.poe(''); pulinho(b.g, 0.08); } J.estrelas(k.x, k.y, 5); for (let i = 0; i < 2; i++) J.ped.solta('nota', k.x, k.y, { vx: (X - k.x) * 0.6, vy: -1, g: 0, vida: 1.2, s: 0.7 }); return murcha(k.o, 0.2); }, 1.6); b.poe(''); b.alegra(3); fx('risada'); coracoes(J, X, 3, 8); await J.narra('Ela gostou da música!');
  J.narra('Agora dá o ursinho pra ela!'); const u = flutua(J, 'ursinho', 0.95, 1.5, 0.9); await todas(J, [u], async (k) => { fx('pega'); rafa.cue('pega'); await voa(k, X - 1.35, 2.1, 0.8); k.o.removeFromParent(); J.chao.add(peca('ursinho', X - 1.35, 2.1, { s: 0.8, py: 0.5, ordem: 43 })); fx('puf'); }, 1.2); await espera(0.5); b.poe('dorme'); J.chao.add(peca('zzz', X + 1.0, 3.5, { ordem: 50 })); clima(NOITE, 1); await J.narra('Shhh! A Sofia dormiu.'); coracoes(J, 2.1, 2.3, 5); await J.narra('Que carinho bom, Rafinha!');
}

async function dorme(J) {
  let c, b; const { rafa, cam } = J; await J.pagina(() => { quartinho(J); U.tom.value.set('#b4b9ea'); c = cama(J, 2.5, -0.5, 0.95, 30, { frente: true }); b = berco(J, -2.9, -0.5, 0.95, 40, 'dorme'); J.chao.add(peca('janela-lua', 0.1, 2.6, { s: 0.85, ordem: 6 }), peca('ursinho', -3.95, 1.1, { s: 0.6, ordem: 43 })); rafa.poe(-0.1, -0.75, 0.5); cam.quadro(0.1, 11.2, 7.5, 0); cam.pe = -1.8; toca('ninar'); });
  J.narra('Agora é a vez do Rafinha! Toca na cama!'); await toques(J, { x: 2.5, y: 0.9, lx: 2.2, ly: 1.7 }, 1, () => [2.5, 0.9], () => fx('plim')); rafa.semSombra = true; await rafa.pula(2.5, 0.12, { h: 2.0, d: 0.9 }); rafa.olha = 0; rafa.humor = 'dorme'; fx('puf'); J.chao.add(peca('ursinho', 1.2, 1.1, { s: 0.65, ordem: 32 })); await espera(0.5);
  const pa = gente(J, 'papai', 8.2, -0.45), ma = gente(J, 'mamae', 9.6, -0.45); anda(pa, 0.45, 3).then(() => { pa.userData.olha = 0.55; }); anda(ma, -0.95, 3).then(() => { ma.userData.olha = -0.5; }); await J.narra('O papai e a mamãe vieram dar um beijo!'); await ate(() => ma.position.x < -0.9, 5);
  J.narra('Beijinho de boa noite! Toca neles!'); await toques(J, { x: -0.25, y: 1.4, lx: 1.7, ly: 2.1 }, [2, 1.1], (() => [-0.25, 1.6]), (k) => { const [g, x, y] = k === 1 ? [pa, 2.3, 2.1] : [ma, -2.9, 2.2]; fx('coracao'); pulinho(g, 0.08); g.userData.feliz = true; coracoes(J, x, y, 8); }); await espera(0.8); pa.userData.feliz = ma.userData.feliz = false;
  J.narra('Dá boa noite pras estrelinhas!'); const E = [[-3.7, 3.9], [-1.9, 4.4], [0.1, 4.7], [2.1, 4.4], [3.9, 3.9]].map(([x, y]) => flutua(J, 'estrela', x, y, 1.6)); let n = 0; await todas(J, E, (k) => { sininho(5 + n++); clima(['#a9afe4', '#9ca2dc', '#8f97d2', '#838bc8', '#7780be'][n - 1], 0.6); J.estrelas(k.x, k.y, 4); const y = k.o.position.y; return anima(0.8, (q) => { k.o.position.y = y + q * 0.6; k.o.userData.some = 1 - q; }).then(() => k.o.removeFromParent()); }, 1.3);
  J.chao.add(peca('zzz', 3.7, 2.7, { ordem: 50 }), peca('zzz', -1.8, 2.6, { s: 0.75, ordem: 50 })); fx('ronco'); await J.narra('Boa noite, Rafinha! Boa noite, Sofia!'); await espera(0.8);
}

async function manha(J) {
  let b, sol, z; const { rafa, cam } = J, SX = 0.1, SY = 3.75; await J.pagina(() => { const f = quartinho(J, [['janela-dia', SX, 2.5, 0.95]]); U.tom.value.set('#d5d3ea'); cama(J, 2.5, -0.5, 0.95, 30, { frente: true }); b = berco(J, -2.9, -0.5, 0.95, 40, 'dorme'); sol = peca('sol', SX, SY, { s: 0.62, py: 0.5, ordem: 10 }); z = [peca('zzz', 3.7, 2.7, { ordem: 50 }), peca('zzz', -1.8, 2.6, { s: 0.75, ordem: 50 })]; f.add(sol, ...z); rafa.poe(2.5, 0.12, 0); rafa.humor = 'dorme'; rafa.semSombra = true; cam.quadro(0.1, 11.2, 7.5, 0); cam.pe = -1.8; toca('ninar'); });
  J.narra('Já é de manhã! Toca no sol!'); const cs = ['#e6e2ee', '#f4eef2', '#ffffff']; await toques(J, { x: SX, y: SY, lx: 1.5, ly: 1.4 }, [3, 0.7], () => [SX, SY], (k) => { fx('estrela'); clima(cs[k - 1], 0.5); pulinho(sol, 0.15); J.estrelas(SX, SY, 5 + k * 2); }); z.forEach((o) => { o.visible = false; }); toca('festa'); fx('piu'); b.poe(''); b.alegra(4); pulinho(b.g, 0.15); rafa.humor = ''; rafa.semSombra = false; await rafa.pula(-0.1, -0.75, { h: 1.5, d: 0.9 }); rafa.humor = 'festa'; fx('risada'); await J.narra('Bom dia, Rafinha! Bom dia, Sofia!');
  J.alvo({ x: -2.9, y: 1.2, lx: 1.8, ly: 1.7 }, () => { fx('risada'); pulinho(b.g, 0.15); coracoes(J, -2.9, 2.6, 6); }); J.livre((x, y) => { J.confete(x, 10, y); fx('estrela'); }); fx('vitoria'); J.confete(0, 30); coracoes(J, 1.5, 2.6, 9); await J.narra('Eles dormiram a noite toda no quarto deles!'); for (let i = 0; i < 3; i++) { J.confete(cam.x + acaso(-4, 4), 12); await espera(0.5); } await J.narra('Fim! Viva o Rafinha e a Sofia!');
}
