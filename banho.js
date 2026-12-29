// Hora do banho! Poça de lama, espuma, patinho e toalha quentinha. Na banheira a espuma cobre o Rafinha até o pescoço.
import { anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { abreToalha } from './toalha.js';
import { O, comodo, olha, gente, leva, gotas, bolhas, poe, fimDeFesta } from './comodo.js';

export async function banho(J) { await abreToalha(J.rafa.a); const lama = []; await poca(J, lama); await enche(J, lama); await cortina(J, lama); await esfrega(J); await patinho(J); await enxagua(J); await toalha(J); await cheiroso(J); }
/** Manchinhas de lama que andam junto com ele. */
const LAMA = [[0.02, 0.95, 0.42], [-0.30, 1.62, 0.26], [0.27, 0.62, 0.34], [0.30, 1.98, 0.24], [-0.22, 0.45, 0.30]];
function suja(J, L, i) { const [dx, dy, s] = LAMA[i], o = O('lama', 0, 0, { s, py: 0.5, modo: 'frente', ordem: 3 }); L.push(i); J.chao.add(o); J.vive(() => { const r = J.rafa; o.visible = r.visivel && !o.userData.foi; o.position.set(r.x + dx, r.y + r.a.g.position.y + (r.a.lift ?? 0) + dy, 0); }); return o; }
const azulejo = (J, itens = []) => comodo(J, 'banheiro', [['janela-b', -3.6, 3.0, 0.95], ...itens]);

async function poca(J, L) {
  const { rafa, cam } = J, X = [-1.6, 1.2, 4.0]; let P; await J.pagina(() => { comodo(J, 'rua'); P = X.map((x, i) => { const o = O('poca', x, -0.95, { s: 0.95, ordem: 40 + i }); J.chao.add(o); return o; }); rafa.poe(-4.2, -0.5, 1); olha(J, 0.1, 11, 7.2); toca('feliz'); });
  await J.narra('O Rafinha foi brincar lá fora!'); J.narra('Pula na poça! Toca, toca!'); let k = 0;
  await toques(J, { get x() { return X[Math.min(k, 2)]; }, y: 0.2, lx: 1.9, ly: 1.9 }, [3, 0.95], () => [X[Math.min(k, 2)], -0.5], (n) => { const i = n - 1; k = n; rafa.pula(X[i], -0.5, { h: 1.3, d: 0.65 }).then(() => { fx('splash'); treme(P[i], 0.05, 0.4); for (let q = 0; q < 12; q++) J.ped.solta('m-respingo', X[i] + acaso(-0.6, 0.6), -0.4, { vx: acaso(-3, 3), vy: acaso(2, 5), vida: 0.9, s: acaso(0.4, 0.9) }); for (const m of [[0], [1, 2], [3, 4]][i]) suja(J, L, m); }); });
  await espera(0.9); await ate(() => !rafa.pulo, 3); rafa.humor = 'festa'; fx('risada'); await J.narra('Splash! Quanta lama!'); rafa.humor = ''; await J.narra('Agora ele precisa de um banho!');
}

/** Banheira com água e espuma. nivel e espuma vão de 0 a 1. */
const BX = 0.9, BY = -0.75, S = 1.12;
function banheira(J, { agua = 0, espuma = 0 } = {}) {
  const b = { agua, espuma }, f = J.chao, a = O('agua', BX, 0, { s: S, ordem: 41 }), e = O('espuma', BX, 0, { s: S, modo: 'frente', ordem: 10 }); f.add(O('banheira-tras', BX, BY, { s: S, ordem: 40 }), a, e, O('banheira-frente', BX, BY, { s: S, modo: 'frente', ordem: 12 }));
  J.vive((t) => { a.visible = b.agua > 0.02; a.position.y = BY + (0.15 + b.agua * 0.62) * S + Math.sin(t * 2) * 0.02; e.visible = b.espuma > 0.02; e.position.y = BY + (0.05 + b.espuma * 0.80) * S + Math.sin(t * 1.6) * 0.025; }); return b;
}
const muda = (b, k, v, d = 0.6) => { const a = b[k]; return anima(d, (q) => { b[k] = a + (v - a) * q; }); };

async function enche(J, L) {
  let b, tor, sh; const { rafa } = J, TX = BX + 1.75; await J.pagina(() => { azulejo(J, [['espelho', 4.7, 2.7, 0.8]]); b = banheira(J); tor = O('torneira', TX, 0.72, { s: 1.1, ordem: 39 }); J.chao.add(tor); rafa.poe(-3.4, -0.6, 0.7); for (const i of [...L]) { L.shift(); suja(J, L, i); } olha(J); toca('feliz'); });
  J.narra('Vamos encher a banheira! Toca na torneira!'); await toques(J, { x: TX, y: 1.4, lx: 1.2, ly: 1.3 }, [3, 0.9], () => [TX, 1.5], (k) => { fx('agua'); treme(tor, 0.05, 0.4); muda(b, 'agua', k / 3, 0.9); anima(1.0, () => { J.ped.solta('gota', TX - 0.62 + acaso(-0.05, 0.05), 1.3, { vx: 0, vy: -1.5, vida: 0.35, s: 0.9 }); }, 'reto'); }); await espera(0.9);
  J.narra('Agora o sabão! Toca pra fazer espuma!'); sh = poe(J, 'shampoo', -1.35, 1.7, { s: 1.15, py: 0.5, modo: 'frente', ordem: 20 }); J.vive((t) => { if (!sh.userData.treme) sh.position.y = 1.7 + Math.sin(t * 2) * 0.08; });
  await toques(J, { x: -1.35, y: 1.7, lx: 0.9, ly: 1.1 }, [3, 0.75], () => [-1.35, 1.7], (k) => { fx('bolha'); treme(sh, 0.3, 0.4); muda(b, 'espuma', k / 3, 0.7); bolhas(J, BX, 0.6, 7, 1.4); }); await espera(0.4); await murcha(sh); fx('estrela'); J.estrelas(BX, 1, 9); await J.narra('Que espuma fofinha!');
}

/** Ninguém vê a troca de roupa: a cortina fecha, a roupa suja voa para o cesto e ele aparece na espuma. */
async function cortina(J, L) {
  let c, cesto; const { rafa } = J, AB = 3.9; await J.pagina(() => { azulejo(J); banheira(J, { agua: 1, espuma: 1 }); cesto = O('cesto', -4.0, -0.8, { s: 0.95, ordem: 45 }); c = O('cortina', BX + AB, -1.0, { s: 1.3, modo: 'frente', ordem: 14 }); c.scale.x = 0.32; J.chao.add(O('varao', BX, 4.35, { s: 1.12, modo: 'frente', ordem: 15 }), cesto, c); rafa.poe(-2.3, -0.6, 0.7); for (const i of [...L]) { L.shift(); suja(J, L, i); } olha(J); toca('feliz'); });
  const move = (fecha) => { const x = c.position.x, s = c.scale.x, X = fecha ? BX : BX + AB, Z = fecha ? 1.3 : 0.32; fx('folha'); return anima(0.8, (k) => { c.position.x = x + (X - x) * k; c.scale.x = s + (Z - s) * k; }); };
  J.narra('Fecha a cortina! Toca nela!'); await toques(J, { x: BX + AB - 0.3, y: 1.6, lx: 1.2, ly: 2.6 }, 1, () => [BX + AB - 0.4, 1.6], () => fx('plim')); await rafa.vai(BX - 1.9, 3); const pulo = rafa.pula(BX, -0.17, { h: 1.3, d: 0.6 }); await espera(0.25); await move(true); await pulo; for (const o of J.chao.children) if (o.userData.nome === 'm-lama') o.userData.foi = true; rafa.semSombra = true;
  J.narra('A roupa suja vai pro cesto!'); for (const [i, n] of ['camiseta', 'shortinho'].entries()) { const o = O(n, BX - 0.4 + i * 0.6, 3.6, { s: 1, py: 0.5, modo: 'frente', ordem: 20 + i }); J.chao.add(o); fx('cai'); await leva(o, -4.0, 0.6, 0.75, 1.4, 0.5); o.removeFromParent(); fx('pousa'); treme(cesto, 0.06, 0.3); } await espera(0.3);
  J.narra('Agora abre a cortina!'); await toques(J, { x: BX, y: 1.6, lx: 2.4, ly: 2.6 }, 1, () => [BX, 1.8], () => fx('plim')); await move(false); rafa.humor = 'ri'; fx('risada'); J.estrelas(BX, 2, 12); bolhas(J, BX, 1.2, 8, 1.4); await J.narra('Olha ele na espuma!');
}

/** Cena de banho: ele na banheira, com espuma até o pescoço. */
function naAgua(J, itens = []) { azulejo(J, itens); const b = banheira(J, { agua: 1, espuma: 1 }), r = J.rafa; r.poe(BX - 0.35, -0.17, 0.2); r.semSombra = true; r.humor = 'ri'; J.vive((t) => { r.y = -0.17 + Math.sin(t * 1.6) * 0.03; }); return b; }
function touca(J, k0) { const o = O('espuma-topo', 0, 0, { modo: 'frente', ordem: 8 }), t = { k: k0, o }; J.chao.add(o); J.vive(() => { const s = Math.max(0.001, t.k); o.visible = t.k > 0.03; o.scale.set(s, s, 1); o.position.set(J.rafa.x, J.rafa.y + 2.02, 0); }); return t; }

async function esfrega(J) {
  let t, esp, pe; const { rafa } = J, X = BX - 0.35, PX = BX + 1.35; await J.pagina(() => { naAgua(J, [['toalha', 5.0, 1.2, 0.95]]); t = touca(J, 0); esp = O('esponja', X + 1.1, 2.7, { s: 0.9, py: 0.5, modo: 'frente', ordem: 21 }); J.chao.add(esp); olha(J, 0.4, 10, 6.8); toca('feliz'); }); let passa = 0, cx = X + 0.9, cy = 2.5; J.vive((q, dt) => { passa = Math.max(0, passa - dt); esp.position.set(cx + (passa ? Math.sin(q * 17) * 0.4 : 0), cy + Math.sin(q * 2.2) * 0.06, 0); });
  const lava = async (x, y, n, onde, f) => { cx = onde[0]; cy = onde[1]; J.esfrega = true; await toques(J, { x, y, lx: 1.4, ly: 1.1 }, n, () => onde, (k) => { passa = 0.5; fx('bolha'); bolhas(J, x, y, 4, 0.6); f?.(k); }); J.esfrega = false; };
  J.narra('Esfrega a cabeça! Esfrega, esfrega!'); await lava(X, 2.1, 6, [X + 0.55, 2.6], (k) => { t.k = 0.25 + k * 0.13; }); fx('risada'); await J.narra('Ficou com chapéu de espuma!');
  J.narra('Agora a barriga!'); await lava(X, 0.9, 5, [X + 0.1, 0.85]); await espera(0.2);
  pe = poe(J, 'pezinho', PX, 0.55, { s: 0.95, modo: 'frente', ordem: 9 }); J.vive((q) => { if (!pe.userData.treme) pe.rotation.z = Math.sin(q * 3) * 0.08; }); fx('boing'); J.narra('E o pezinho! Cadê ele?'); await lava(PX, 1.1, 5, [PX + 0.25, 1.2], () => { treme(pe, 0.2, 0.3); fx('risada'); }); coracoes(J, X, 2.8, 7); await J.narra('Ha, ha, ha! Que cosquinha!');
}

async function patinho(J) {
  let p, n = 0; const X = [BX - 1.75, BX + 0.75, BX + 1.7, BX + 1.1]; await J.pagina(() => { naAgua(J, [['espelho', 4.7, 2.7, 0.8]]); touca(J, 1.02); p = O('patinho', X[0], 0.55, { s: 0.85, modo: 'frente', ordem: 11 }); J.chao.add(p); J.vive((t) => { if (!p.userData.pula) { p.position.y = 0.55 + Math.sin(t * 2.5) * 0.05; p.rotation.z = Math.sin(t * 2) * 0.06; } }); olha(J, 0.4, 10, 6.8); toca('feliz'); });
  J.narra('O patinho quer nadar! Toca nele!'); await toques(J, { get x() { return p.position.x; }, y: 1, lx: 1.1, ly: 1.1 }, [3, 0.9], () => [p.position.x, 1.0], (k) => { n = k; fx('qua'); const a = p.position.x, z = X[k]; p.userData.pula = true; anima(0.8, (q, u) => { p.position.set(a + (z - a) * q, 0.55 + Math.abs(Math.sin(u * 9)) * 0.35, 0); }).then(() => { p.userData.pula = false; }); gotas(J, a, 0.9, 5); }); await espera(0.7);
  J.narra('Agora estoura as bolhas!'); const B = [[-2.9, 2.6], [-1.4, 3.9], [1.0, 4.2], [2.9, 3.4], [3.9, 1.9]].map(([x, y]) => { const o = poe(J, 'bolhona', x, y, { s: 1, py: 0.5, modo: 'frente', ordem: 20 }), k = { o, x, y }; J.vive((t) => { if (!k.foi) o.position.y = y + Math.sin(t * 1.8 + x) * 0.14; }); return k; });
  await todas(J, B, (k) => { fx('bolha'); J.estrelas(k.x, k.y, 7); gotas(J, k.x, k.y, 3, 0.2); return murcha(k.o, 0.12); }, 1.3); fx('vitoria'); await J.narra('Ploc, ploc, ploc! Estourou tudo!');
}

async function enxagua(J) {
  let t, d; const { rafa } = J, X = BX - 0.35; await J.pagina(() => { naAgua(J, [['toalha', 5.0, 1.2, 0.95]]); t = touca(J, 1.02); d = O('ducha', X + 0.9, 3.35, { s: 1.05, py: 0.5, modo: 'frente', ordem: 21 }); J.chao.add(d); olha(J, 0.4, 10, 6.8); toca('feliz'); });
  J.narra('Fecha os olhinhos! Vamos enxaguar!'); await toques(J, { x: X + 0.7, y: 3.2, lx: 1.4, ly: 1.2 }, [3, 1.0], () => [X + 0.9, 3.3], (k) => { rafa.humor = 'dorme'; fx('agua'); treme(d, 0.05, 0.5); const a = t.k; anima(1.0, (q) => { t.k = a + ((3 - k) * 0.34 - a) * q; for (let i = 0; i < 2; i++) J.ped.solta('gota', X + acaso(-0.45, 0.45), 2.9, { vx: acaso(-0.3, 0.3), vy: -2, vida: 0.5, s: 0.9 }); }, 'reto'); });
  await espera(1.0); rafa.humor = 'ri'; fx('vitoria'); J.estrelas(X, 2.3, 14); await J.narra('Pronto! Cabelo limpinho!');
}

async function toalha(J) {
  const { rafa } = J, X = 0.2; await J.pagina(() => { azulejo(J, [['espelho', 4.0, 2.7, 0.8], ['cesto', -4.2, -0.6, 0.85, 20]]); J.chao.add(O('tapetinho', X, -1.0, { s: 1.1, ordem: 30 })); rafa.poe(X, -0.55, 0.15); rafa.a.toalha(true); rafa.humor = 'ri'; olha(J, 0.1, 8.6, 5.9); J.cam.pe = -1.5; toca('feliz'); });
  coracoes(J, X, 2.6, 6); await J.narra('Olha o Rafinha na toalha quentinha!'); J.narra('Seca, seca, seca!'); J.esfrega = true; await toques(J, { x: X, y: 1.0, lx: 1.6, ly: 1.9 }, 6, () => [X, 1.0], (k) => { fx('folha'); gotas(J, X, 1.6, 5, 0.5, 3); rafa.x = X; anima(0.35, (_, u) => { rafa.x = X + Math.sin(u * 18) * 0.07 * (1 - u); }, 'reto'); J.estrelas(X, 1.2 + k * 0.15, 3); }); J.esfrega = false; await espera(0.3); fx('vitoria'); J.estrelas(X, 1.6, 12); await J.narra('Sequinho e quentinho!');
}

async function cheiroso(J) {
  const P = [], { rafa, sofia: so } = J; await J.pagina(() => { rafa.a.toalha(false); comodo(J, 'brincar', [['janela-b', -3.2, 3.0, 1]]); rafa.poe(-1.3, -0.55, 0.5); for (const [n, x, v] of [['papai', -2.95, 0.45], ['mamae', 3.0, -0.45]]) { const g = gente(J, n, x, -0.35); g.userData.olha = v; P.push(g); } so.poe(J.cena, 1.6, -0.65, 1.25); J.alvo({ x: 1.6, y: 0.2, lx: 0.9, ly: 1 }, () => { fx('risada'); so.alegra(); coracoes(J, 1.6, 1.6); }); olha(J, 0.1, 10, 7); toca('festa'); });
  rafa.humor = 'tchau'; coracoes(J, -1.3, 2.6, 6); await J.narra('Roupa limpa e cheirinho bom!'); so.alegra(4); rafa.humor = 'festa'; P.forEach((g) => { g.userData.feliz = true; }); await fimDeFesta(J, 'Sua irmãzinha Sofia adorou o cheirinho!', 'Fim! Viva o banho!');
}
