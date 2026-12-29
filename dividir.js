// Rafinha e Sofia dividem: uma vez de cada um, lanche igualzinho, biscoito no meio e uma torre gigante.
import { anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca, sininho } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { O, comodo, olha, leva, poe, fimDeFesta } from './comodo.js';

export async function dividir(J) { await briga(J); await carrinho(J); await lanche(J); await biscoito(J); await torre(J); await juntos(J); }
const RX = -2.7, SX = 2.7;
function brincar(J, itens = [], humor = '') { comodo(J, 'brincar', [['janela-b', -0.2, 3.2, 1], ...itens]); J.chao.add(O('tapete', 0, -1.35, { s: 1.35, ordem: 28 })); J.rafa.poe(RX, -0.55, 0.6); J.sofia.poe(J.cena, SX, -0.65, 1.3, humor); olha(J); }

async function briga(J) {
  let c, puxa = 1; const { rafa, sofia: so } = J; await J.pagina(() => { brincar(J); c = O('carrinho', 0, -0.75, { s: 1.1, ordem: 60 }); J.chao.add(c); toca('feliz'); }); J.vive((t) => { if (puxa) c.position.x = Math.sin(t * 5) * 0.35; });
  await J.narra('O Rafinha quer o carrinho. A Sofia também!'); rafa.cue('pega'); treme(c, 0.12, 0.8); fx('ops'); so.humor = 'chora'; fx('chora'); rafa.humor = 'triste'; await J.narra('Ih! A Sofia ficou triste.'); J.narra('Faz um carinho nela!'); await toques(J, { x: SX, y: 0.4, lx: 1.3, ly: 1.4 }, 3, () => [SX, 0.5], () => { fx('estrela'); coracoes(J, SX, 1.7, 4); }); puxa = 0; so.humor = ''; so.alegra(3); fx('risada'); rafa.humor = 'festa'; await J.narra('Já sei! Uma vez de cada um!');
}

async function carrinho(J) {
  let c; const { rafa, sofia: so } = J, E = RX + 1.35, D = SX - 1.35; await J.pagina(() => { brincar(J); c = O('carrinho', E, -0.75, { s: 1.1, ordem: 60 }); J.chao.add(c); toca('corre'); });
  for (const [i, [fala, x]] of [['Agora é a vez da Sofia! Empurra o carrinho!', D], ['Agora é a vez do Rafinha!', E], ['Vez da Sofia de novo!', D], ['E agora do Rafinha!', E]].entries()) { const f = J.narra(fala); if (i) await f; J.emenda = true; await toques(J, { get x() { return c.position.x; }, y: -0.1, lx: 1.4, ly: 1.2 }, 1, () => [c.position.x, 0], () => fx('buzina')); const a = c.position.x; c.scale.x = Math.abs(c.scale.x) * Math.sign(x - a); await anima(0.9, (k, u) => { c.position.x = a + (x - a) * k; if (Math.random() < 0.3) J.ped.solta('fumaca', c.position.x - Math.sign(x - a), -0.4, { vy: 0.8, g: 0, vida: 0.6, s: 0.35, cresce: 0.4 }); }); if (i % 2) { rafa.cue('pega'); coracoes(J, RX, 2.4, 5); } else { so.alegra(1.8); fx('risada'); coracoes(J, SX, 1.7, 5); } await espera(0.5); }
  J.emenda = false; fx('vitoria'); rafa.humor = 'festa'; so.alegra(3); await J.narra('Assim todo mundo brinca!');
}

async function lanche(J) {
  let F; const { rafa, sofia: so } = J, PR = -1.25, PS = 1.25; await J.pagina(() => { brincar(J); J.chao.add(O('prato', PR, -0.85, { s: 0.85, modo: 'frente', ordem: 6 }), O('prato', PS, -0.85, { s: 0.85, modo: 'frente', ordem: 6 })); F = [-1.35, -0.45, 0.45, 1.35].map((x, i) => { const o = O(i < 2 ? 'morango' : 'banana', x, 2.1, { s: 0.85, py: 0.5, modo: 'frente', ordem: 20 + i }); J.chao.add(o); estala(o); return { o, x, y: 2.1 }; }); toca('feliz'); });
  await J.narra('Hora do lanche! Vamos dividir!'); const vez = [['Um pra Sofia!', PS - 0.3], ['Um pro Rafinha!', PR - 0.3], ['Mais um pra Sofia!', PS + 0.3], ['Mais um pro Rafinha!', PR + 0.3]];
  for (const [i, k] of F.entries()) { J.narra(vez[i][0]); await toques(J, { x: k.x, y: k.y, lx: 0.8, ly: 1.1 }, 1, () => [k.x, k.y], () => fx('pega')); await leva(k.o, vez[i][1], -0.3, 0.6, 0.8, 0.8); fx('plim'); J.estrelas(vez[i][1], 0, 5); if (i % 2) rafa.cue('pega'); else so.alegra(1.4); await espera(0.45); }
  fx('vitoria'); J.estrelas(PR, 0, 8); J.estrelas(PS, 0, 8); await J.narra('Ficou igualzinho! Dois pra cada um!');
}

async function biscoito(J) {
  let b; const { rafa, sofia: so } = J; await J.pagina(() => { brincar(J); b = O('biscoito', 0, 1.1, { s: 1.35, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(b); J.vive((t) => { if (!b.userData.treme) b.rotation.z = Math.sin(t * 1.8) * 0.06; }); toca('feliz'); }); fx('ops'); await J.narra('Só tem um biscoito! E agora?');
  J.narra('Parte no meio! Toca nele!'); await toques(J, { x: 0, y: 1.1, lx: 1.4, ly: 1.4 }, 3, () => [0, 1.1], () => { fx('crac'); treme(b, 0.14, 0.35); for (let i = 0; i < 4; i++) J.ped.solta('migalha', acaso(-0.4, 0.4), 1, { vx: acaso(-2, 2), vy: acaso(1, 3), vida: 0.8 }); }); b.visible = false; const m = ['biscoito-e', 'biscoito-d'].map((n, i) => { const o = O(n, i ? 0.35 : -0.35, 1.1, { s: 1.35, py: 0.5, modo: 'frente', ordem: 21 }); J.chao.add(o); return o; }); fx('estrela'); J.estrelas(0, 1.1, 12); await espera(0.4); await Promise.all([leva(m[0], RX + 0.75, 0.95, 0.7, 0.6, 0.7), leva(m[1], SX - 0.75, 0.45, 0.7, 0.6, 0.7)]); await J.narra('Metade pra cada um!'); for (let i = 0; i < 3; i++) { fx('nhac'); treme(m[0], 0.15, 0.25); treme(m[1], 0.15, 0.25); await espera(0.35); } murcha(m[0]); murcha(m[1]); rafa.humor = 'festa'; so.alegra(3); coracoes(J, 0, 2, 12); await J.narra('Dividir é gostoso!');
}

async function torre(J) {
  let T = [], n = 0; const { rafa, sofia: so, cam } = J, C = ['bloco-vermelho', 'bloco-amarelo', 'bloco-azul', 'bloco-verde', 'bloco-roxo', 'bloco-laranja', 'bloco-vermelho'], H = 0.98, Y0 = -0.85; await J.pagina(() => { brincar(J); toca('feliz'); });
  J.narra('Agora uma torre gigante! Toca nos blocos!'); let prox = null; const nasce = () => { if (n >= C.length) { prox = null; return; } const e = n % 2 ? 1 : -1; prox = O(C[n], e * 1.75, -0.95, { s: 1, modo: 'frente', ordem: 20 + n }); J.chao.add(prox); estala(prox, 0.35); }; nasce();
  await toques(J, { get x() { return prox?.position.x ?? 0; }, y: -0.3, lx: 2.6, ly: 1.9 }, [C.length, 0.6], () => (prox ? [prox.position.x, prox.position.y + 0.45] : [0, 0]), (k) => { const o = prox, i = n++; fx('pega'); if (i % 2) so.alegra(1.2); else rafa.cue('pega'); T.push(o); leva(o, acaso(-0.05, 0.05), Y0 + i * H, 0.45, 1.0).then(() => { fx('pousa'); sininho(i + 2); J.estrelas(0, Y0 + i * H + 0.5, 4); }); if (i > 2) cam.quadro(0.1, 11, 7.3 + (i - 2) * 0.75, 0.7); nasce(); }); await espera(0.7);
  const s = O('estrela-topo', 0, 9, { s: 1.0, modo: 'frente', ordem: 40 }); J.chao.add(s); await anima(0.7, (q) => { s.position.y = 9 + (Y0 + 7 * H - 0.05 - 9) * q; }, 'cai'); fx('vitoria'); J.confete(0, 30); J.estrelas(0, Y0 + 7.5 * H, 16); rafa.humor = 'festa'; so.alegra(3); await J.narra('Uau! Que torre gigante!');
  J.narra('Quer derrubar? Toca na torre!'); await toques(J, { x: 0, y: 2.4, lx: 1.6, ly: 4 }, 1, () => [0, 2], () => fx('desaba')); cam.treme = 1; [...T, s].forEach((o, i) => { const vx = acaso(-3.2, 3.2), gi = acaso(-4, 4), y = o.position.y; let v = acaso(1, 3), Y = y; J.vive((_, dt) => { v -= 11 * dt; Y += v * dt; if (Y < -1.1) { Y = -1.1; v *= -0.35; o.userData.para = 1; } o.position.y = Y; if (!o.userData.para) { o.position.x += vx * dt; o.rotation.z += gi * dt; } }); }); fx('risada'); so.alegra(4); cam.quadro(0.1, 11, 7.3, 1.2); await J.narra('Cabum! Ha, ha, ha!');
}

async function juntos(J) {
  let u; const { rafa, sofia: so } = J; await J.pagina(() => { brincar(J, [['caixa', -4.6, -0.5, 0.95, 20]]); rafa.poe(-1.2, -0.55, 0.5); so.poe(J.cena, 1.4, -0.65, 1.3); u = O('ursinho', 3.6, 0.2, { s: 0.95, modo: 'frente', ordem: 20 }); J.chao.add(u); toca('festa'); });
  J.narra('A Sofia quer dar o ursinho pro Rafinha! Toca nele!'); await toques(J, { x: 3.6, y: 0.9, lx: 1.1, ly: 1.2 }, 1, () => [3.6, 0.9], () => fx('pega')); so.alegra(5); await leva(u, 0.05, -0.6, 0.8, 1.2, 0.75); coracoes(J, 0, 1.8, 14); rafa.humor = 'festa'; await fimDeFesta(J, 'Brincar junto é muito mais gostoso!', 'Fim! Viva os irmãos!');
}
