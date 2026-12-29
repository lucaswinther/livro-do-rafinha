// Hora de comer: ajudar o papai na panela, montar um prato colorido, aviãozinho e um brócolis que parece árvore.
import { anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { pede } from './ursos.js';
import { O, comodo, olha, gente, leva, poe, fimDeFesta } from './comodo.js';

export async function comer(J) { await panela(J); await prato(J); await sopra(J); await aviao(J); await brocolis(J); await papinha(J); await fim(J); }
const cozinha = (J, itens = []) => comodo(J, 'cozinha', [['janela-b', -3.6, 3.0, 0.95], ...itens]), fumaca = (J, x, y, l = 0.5) => J.ped.solta('fumaca', x + acaso(-l, l), y, { vy: 1.1, g: 0, vida: 1.1, s: 0.4, cresce: 0.5 });

async function panela(J) {
  let p, c, mexe = 0; const { rafa } = J, X = 1.3; await J.pagina(() => { cozinha(J, [['geladeira', 4.9, -0.5, 1.0, 20]]); J.chao.add(O('fogao', X, -0.6, { s: 1.0, ordem: 30 })); p = O('panela', X, 1.12, { s: 1.0, ordem: 40 }); c = O('colherona', X, 1.45, { s: 1, ordem: 39 }); J.chao.add(c, p); const d = gente(J, 'papai', -1.2, -0.4); d.userData.olha = 0.6; rafa.poe(-3.3, -0.6, 0.6); olha(J); toca('feliz'); });
  let a = 0; J.vive((t, dt) => { mexe = Math.max(0, mexe - dt); a += dt * (mexe ? 9 : 0.8); c.position.x = X + Math.sin(a) * 0.35; c.rotation.z = -Math.sin(a) * 0.25; if (Math.random() < 0.06) fumaca(J, X, 2.2); }); await J.narra('O papai está fazendo o almoço!'); J.narra('Ajuda a mexer a panela!'); await toques(J, { x: X, y: 1.8, lx: 1.7, ly: 1.7 }, 5, () => [X, 2.0], () => { mexe = 0.7; fx('bolha'); treme(p, 0.03, 0.4); for (let i = 0; i < 3; i++) fumaca(J, X, 2.3); }); fx('vitoria'); coracoes(J, X, 3, 8); rafa.humor = 'festa'; await J.narra('Hum! Que cheirinho bom!');
}

const COMIDA = [['arroz', 'Cadê o arroz branquinho?', -0.72, 0.42], ['feijao', 'Cadê o feijão?', 0.55, 0.52], ['cenoura', 'Cadê a cenoura laranja?', -0.95, -0.10], ['brocolis', 'Cadê o brócolis verde?', 0.95, -0.02], ['tomate', 'Cadê o tomate vermelho?', 0.02, -0.28]], PY = 0.25;
async function prato(J) {
  let L; const LX = [-2.96, -1.48, 0, 1.48, 2.96]; await J.pagina(() => { cozinha(J); J.chao.add(O('mesa-perto', 0, -4.2, { s: 1.3, ordem: 38 }), O('prato-cima', 0, PY, { s: 1.25, py: 0.5, ordem: 40 })); L = COMIDA.map(([n], i) => { const o = O(n, LX[i], 3.0, { s: 0.88, py: 0.5, modo: 'frente', ordem: 20 + i }); J.chao.add(o); estala(o); const k = { o, x: LX[i], y: 3.0, lx: 0.74, ly: 1.0 }; J.vive((t) => { if (!k.foi && !o.userData.treme) o.position.y = 3 + Math.sin(t * 2 + i) * 0.07; }); return k; }); olha(J, 0, 9, 6.4); J.cam.pe = -1.9; toca('feliz'); });
  await J.narra('Vamos montar um prato bem colorido!'); for (const i of [0, 1, 2, 3, 4]) { await pede(J, L, i, COMIDA[i][1]); L[i].foi = true; await leva(L[i].o, COMIDA[i][2], PY + COMIDA[i][3], 0.6, 0.7, 0.8); L[i].o.removeFromParent(); const o = O('no-' + COMIDA[i][0], COMIDA[i][2], PY + COMIDA[i][3], { s: 1, py: 0.5, ordem: 42 + [0, 1, 2, 3, 4][i] }); J.chao.add(o); estala(o, 0.4); fx('pousa'); await espera(0.35); }
  fx('vitoria'); J.confete(0, 24); await J.narra('Que prato lindo! Parece um arco-íris!');
}

/** Rafinha sentado à mesa. A mesa passa na frente dele. */
const MX = -0.2; function mesa(J, itens = [], cheio = true) { cozinha(J, itens); J.chao.add(O('cadeirinha', MX, -0.6, { s: 1.1, ordem: 30 }), O('mesa', MX, -1.15, { s: 1.15, modo: 'frente', ordem: 6 })); if (cheio) J.chao.add(O('prato-feito', MX, 0.42, { s: 0.85, modo: 'frente', ordem: 8 })); const r = J.rafa; r.poe(MX, 0.05, 0.1); r.semSombra = true; olha(J, 0.1, 9.4, 6.4); J.cam.pe = -1.6; }
async function sopra(J) {
  let f = 1; const { rafa } = J; await J.pagina(() => { mesa(J, [['geladeira', 4.4, -0.5, 1.0, 20]]); const m = gente(J, 'mamae', -3.1, -0.4); m.userData.olha = 0.5; toca('feliz'); }); J.vive(() => { if (Math.random() < 0.16 * f) fumaca(J, MX, 1.1, 0.6); }); J.narra('Está quente! Sopra, sopra!'); await toques(J, { x: MX, y: 1.1, lx: 1.7, ly: 1.4 }, 4, () => [MX, 0.9], (k) => { fx('sopro'); f = 1 - k / 4; rafa.humor = 'ri'; espera(0.5).then(() => { rafa.humor = ''; }); for (let i = 0; i < 6; i++) J.ped.solta('vento', MX + acaso(-0.3, 0.3), 1.2 + acaso(-0.2, 0.2), { vx: acaso(2, 5) * (i % 2 ? 1 : -1), vy: 0.4, g: 0, vida: 0.6, s: 0.5 }); }); fx('estrela'); await J.narra('Agora está morninho!');
}

async function aviao(J) {
  let c, vai = 0, ang = 0; const { rafa } = J, BY = 1.35; await J.pagina(() => { mesa(J); c = O('colher-aviao', 3, 2.6, { s: 0.95, py: 0.5, modo: 'frente', ordem: 30 }); J.chao.add(c); toca('corre'); }); J.vive((t, dt) => { if (vai) return; ang += dt * 1.1; const x = MX + Math.cos(ang) * 2.7, y = 2.6 + Math.sin(ang * 2) * 0.75; c.scale.x = Math.abs(c.scale.x) * (Math.sin(ang) > 0 ? 1 : -1); c.position.set(x, y, 0); c.rotation.z = Math.sin(ang * 2) * 0.15; if (Math.random() < 0.12) J.ped.solta('fumaca', x, y, { vy: 0.1, g: 0, vida: 0.7, s: 0.25, cresce: 0.3 }); });
  J.narra('Olha o aviãozinho! Toca nele!'); for (let i = 0; i < 4; i++) { await toques(J, { get x() { return c.position.x; }, get y() { return c.position.y; }, lx: 1.4, ly: 1.2 }, 1, () => [c.position.x, c.position.y], () => fx('aviao')); vai = 1; rafa.humor = 'ri'; const l = c.position.x > MX ? 1 : -1; c.scale.x = Math.abs(c.scale.x) * l; await leva(c, MX + l * 0.75, BY, 0.7, 0.5); fx('nhac'); rafa.humor = ''; for (let q = 0; q < 5; q++) J.ped.solta('migalha', MX, BY - 0.1, { vx: acaso(-1.5, 1.5), vy: acaso(1, 3), vida: 0.7 }); coracoes(J, MX, 2.4, 4); if (i === 0) J.narra('Nhac! Que delícia!'); if (i === 2) J.narra('Lá vem mais um!'); await espera(0.7); vai = 0; } c.visible = false; fx('vitoria'); await J.narra('Pousou na barriguinha!');
}

/** Comida nova sem briga: olha, cheira, lambe e, se quiser, morde. */
async function brocolis(J) {
  let b; const { rafa } = J, X = MX + 1.5; await J.pagina(() => { mesa(J); b = O('brocolis', X, 1.6, { s: 1.35, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(b); J.vive((t) => { if (!b.userData.treme && !b.userData.vai) b.position.y = 1.6 + Math.sin(t * 2) * 0.07; }); toca('feliz'); }); await J.narra('Ih! O que é isso? Parece uma arvorezinha!');
  const passo = async (fala, som, f) => { J.narra(fala); await toques(J, { x: X, y: 1.6, lx: 1.3, ly: 1.3 }, 1, () => [X, 1.6], () => fx('pega')); b.userData.vai = 1; await leva(b, MX + 0.55, 1.35, 0.5, 0.3); fx(som); rafa.humor = 'ri'; f(); await espera(0.6); await leva(b, X, 1.6, 0.5, 0.3); b.userData.vai = 0; rafa.humor = ''; };
  await passo('Primeiro cheira!', 'inspira', () => J.estrelas(MX, 1.6, 6)); await passo('Agora uma lambidinha!', 'bolha', () => { rafa.cue('susto'); }); await passo('E uma mordidinha!', 'nhac', () => { for (let q = 0; q < 6; q++) J.ped.solta('migalha', MX + 0.3, 1.3, { vx: acaso(-1.5, 1.5), vy: acaso(1, 3), vida: 0.7 }); }); coracoes(J, MX, 2.5, 12); fx('vitoria'); await J.narra('Hum! Ele gostou!'); await J.narra('Provar comida nova é uma aventura!');
}

async function papinha(J) {
  let col, pano, M = [], passa = 0; const { rafa, sofia: so } = J, X = 1.5, CY = -0.75; await J.pagina(() => { cozinha(J); J.chao.add(O('cadeirao-tras', X, CY, { s: 1.15, ordem: 30 }), O('cadeirao-frente', X, CY, { s: 1.15, modo: 'frente', ordem: 8 })); so.poe(J.cena, X, 0.72, 1.3); rafa.poe(-1.9, -0.55, 0.6); col = O('colherzinha', -0.4, 1.7, { s: 0.95, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(col, O('potinho', X - 0.1, 1.28, { s: 0.55, modo: 'frente', ordem: 9 })); olha(J, 0.1, 9.4, 6.6); J.cam.pe = -1.6; toca('feliz'); });
  const BO = 1.76, borra = [[-0.25, 0.10], [0.28, 0.02], [0.02, -0.18]]; J.narra('A Sofia também quer! Dá a papinha!'); await toques(J, { x: -0.1, y: 1.8, lx: 2.2, ly: 1.5 }, [3, 0.95], () => [-0.4, 1.7], (k) => { fx('pega'); leva(col, X - 0.45, BO, 0.4, 0.2).then(() => { fx('nhac'); so.alegra(1.4); const [a, b] = borra[k - 1], o = O('papa', X + a, BO + b, { s: 0.32, py: 0.5, modo: 'frente', ordem: 5 }); J.chao.add(o); estala(o, 0.3); M.push(o); return leva(col, -0.4, 1.7, 0.4, 0.2); }); }); await ate(() => M.length === 3, 4); fx('risada'); so.alegra(3); await J.narra('Ha, ha, ha! Olha a carinha dela!'); murcha(col);
  pano = poe(J, 'paninho', X + 1.3, 2.0, { s: 0.85, py: 0.5, modo: 'frente', ordem: 21 }); J.vive((t, dt) => { passa = Math.max(0, passa - dt); pano.position.set(passa ? X + Math.sin(t * 15) * 0.4 : X + 1.3, passa ? BO : 2.0, 0); }); J.narra('Limpa com o paninho!'); J.esfrega = true; await toques(J, { x: X + 0.4, y: BO, lx: 1.7, ly: 1.2 }, 3, () => [X + 0.6, BO + 0.1], (k) => { passa = 0.5; fx('folha'); murcha(M[k - 1]); J.estrelas(X, BO, 5); }); J.esfrega = false; await espera(0.5); murcha(pano); so.alegra(3); coracoes(J, X, 2.7, 9); await J.narra('Prontinho, irmãzinha linda!');
}

async function fim(J) {
  let m, p, ma; const { rafa, sofia: so } = J; await J.pagina(() => { cozinha(J); p = gente(J, 'papai', -2.95, -0.4); ma = gente(J, 'mamae', 3.2, -0.3); ma.userData.olha = -0.4; rafa.poe(-1.2, -0.6, 0.2); so.poe(J.cena, 2.15, -0.75, 1.25); m = O('melancia', 0.45, 1.2, { s: 1.25, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(m); J.vive((t) => { if (!m.userData.treme) m.rotation.z = Math.sin(t * 2) * 0.05; }); olha(J); toca('festa'); });
  J.narra('E de sobremesa, melancia! Nhac, nhac!'); await toques(J, { x: 0.45, y: 1.2, lx: 1.5, ly: 1.4 }, [3, 0.7], () => [0.45, 1.2], (k) => { fx('nhac'); rafa.cue('pega'); treme(m, 0.14, 0.3); const s = m.scale.y, z = 1.25 * (1 - k * 0.22); anima(0.2, (q) => m.scale.setScalar(s + (z - s) * q)); for (let i = 0; i < 6; i++) J.ped.solta('gota', 0.45, 1.2, { vx: acaso(-2, 2), vy: acaso(1, 3), vida: 0.7, s: 0.6 }); }); await espera(0.3); murcha(m); p.userData.feliz = ma.userData.feliz = true; so.alegra(5); rafa.humor = 'festa'; await fimDeFesta(J, 'Barriga cheia! Obrigado, papai!', 'Fim! Viva a comida gostosa!');
}
