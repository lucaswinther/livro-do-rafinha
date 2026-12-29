// Herói do Gelo e Menina Foguinho: a Clara esquenta, o Rafinha esfria, e os dois juntos fazem chover no jardim.
import { anima, espera, ate, pulinho, estala, murcha, treme } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, caes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, rua, feliz, calmo, caras } from './super.js';

const ROUPA = ['#4fb6ea', '#ffffff', '#2f6fb8', '#8fd6fb'], veste = (J) => J.rafa.a.uniforme(ROUPA);
export async function gelofogo(J) { J.rafa.a.uniforme(null); await encontro(J); await ponte(J); await cubo(J); await jardim(J); await festa(J); }
/** Jato de gelo ou de fogo de um ponto ao outro. */
const jato = (J, x0, y0, x1, y1, fogo = false, n = 16) => { for (let i = 0; i < n; i++) espera(i * 0.025).then(() => { const d = 0.45; J.ped.solta(fogo ? 'm-faisca' : 'estrela', x0, y0, { vx: (x1 - x0) / d + acaso(-0.6, 0.6), vy: (y1 - y0) / d + acaso(-0.6, 0.6), g: 0, vida: d, s: acaso(0.35, 0.6) }); }); };

async function encontro(J) {
  let c, s; const { rafa } = J, X = 2.0; await J.pagina(() => { rua(J); c = gente(J, 'clara', X, -0.5, { humor: 'triste' }); c.userData.olha = -0.3; s = O('sorvete', X - 1.35, -0.6, { s: 0.8, ordem: 60 }); J.chao.add(s); rafa.poe(-2.9, -0.55, 0.7); olha(J); toca('ninar'); }); await J.narra('Essa é a Clara, a Menina Foguinho!'); fx('quente'); anima(1.4, (k) => { s.scale.set(0.8 * (1 + k * 0.5), 0.8 * (1 - k * 0.75), 1); }); fx('ops'); await J.narra('Ela é tão quentinha que derrete o sorvete!');
  const l = poe(J, 'luva-gelo', -0.6, 2.7, { s: 1.1, py: 0.5, modo: 'frente', ordem: 20 }); fx('estrela'); J.vive((t) => { if (!l.foi) l.rotation.z = Math.sin(t * 2.2) * 0.15; }); J.narra('Olha, uma luva de gelo! Toca nela!'); await toques(J, { x: -0.6, y: 2.7, lx: 1.2, ly: 1.3 }, 1, () => [-0.6, 2.6], () => fx('pega')); l.foi = true; await leva(l, -2.9, 0.8, 0.7, 0.6, 0.5); l.removeFromParent(); fumaca(J, -2.9, 0.6, 14); fx('puf'); veste(J); J.estrelas(-2.9, 1.4, 14); fx('vitoria'); rafa.humor = 'festa'; await J.narra('O Rafinha virou o Herói do Gelo!');
  rafa.humor = ''; toca('feliz'); rafa.cue('pega'); fx('sopro'); jato(J, -2.2, 0.8, X - 1.35, 0.1); await espera(0.5); await anima(0.4, (k) => { s.scale.set(1.2 - 0.4 * k, 0.2 + 0.6 * k, 1); }, 'mola'); fx('plim'); J.estrelas(X - 1.35, 0.6, 10); c.userData.humor = ''; feliz(c); coracoes(J, X, 2.5, 8); await J.narra('Ele congelou o sorvete! A Clara adorou!');
}

async function ponte(J) {
  let P, B; const { rafa } = J, X = [-1.55, -0.1, 1.35, 2.8]; await J.pagina(() => { comodo(J, 'rua'); J.chao.add(O('rio', 0.65, -2.1, { s: 0.88, ordem: 12 })); B = X.map((x, i) => { const o = O('bloco-gelo', x, -0.85, { s: 1.0, ordem: 40 + i }); o.visible = false; J.chao.add(o); return o; }); P = [4.6, 5.5].map((x, i) => { const o = O('pinguim', x, -0.45 - i * 0.2, { s: 0.72, ordem: 60 + i }); J.chao.add(o); return o; }); rafa.poe(-3.9, -0.55, 0.8); veste(J); olha(J, 0.5, 11.4, 7.6); toca('corre'); });
  P.forEach((o) => pulinho(o, 0.3)); await J.narra('Os pinguins querem atravessar o rio!'); J.narra('Faz uma ponte de gelo! Toca na água!'); await toques(J, { x: 0.65, y: -0.6, lx: 3.4, ly: 1.6 }, [4, 0.6], () => [0.65, -0.2], (k) => { fx('sopro'); rafa.cue('pega'); jato(J, rafa.x + 0.7, 0.6, X[k - 1], -0.5, false, 10); espera(0.4).then(() => { const b = B[k - 1]; b.visible = true; estala(b, 0.35); fx('plim'); J.estrelas(X[k - 1], -0.3, 6); }); }); await espera(0.9);
  await Promise.all(P.map(async (o, i) => { await espera(i * 0.35); const a = o.position.x, y = o.position.y; await anima(2.0, (k, u) => { o.position.x = a - (6.9 - i * 0.1) * u; o.position.y = y + Math.abs(Math.sin(u * Math.PI * 6)) * 0.4; o.rotation.z = Math.sin(u * 30) * 0.08; }, 'reto'); o.rotation.z = 0; })); fx('risada'); rafa.humor = 'festa'; J.confete(0, 16); fx('vitoria'); await J.narra('Passaram todos! Que ponte legal!');
}

async function cubo(J) {
  let c, q, p; const { rafa } = J, X = 1.7; await J.pagina(() => { rua(J); p = O('patinho', X, -0.65, { s: 1.0, ordem: 40 }); q = O('cubo-gelo', X, -0.95, { s: 1.25, ordem: 42 }); J.chao.add(p, q); c = gente(J, 'clara', -1.4, -0.45); c.userData.olha = 0.7; rafa.poe(-3.5, -0.55, 0.7); veste(J); olha(J); toca('ninar'); J.vive((t) => { if (!p.foi) p.rotation.z = Math.sin(t * 22) * 0.025; }); }); fx('piu'); await J.narra('Brrr! O patinho ficou preso no gelo!'); J.narra('Agora é com a Clara! Toca no gelo!'); c.userData.joga = -1;
  await toques(J, { x: X, y: 0.2, lx: 1.7, ly: 1.6 }, [3, 0.7], () => [X, 0.3], (k) => { fx('quente'); jato(J, -0.7, 0.8, X - 0.7, 0.3, true); const a = q.scale.y; espera(0.35).then(() => anima(0.3, (u) => q.scale.set(1.25, a - 0.38 * u, 1))); for (let i = 0; i < 5; i++) J.ped.solta('gota', X + acaso(-1, 1), 0.2, { vx: acaso(-1, 1), vy: acaso(0.5, 2), vida: 0.8, s: 0.7 }); }); await espera(0.6); c.userData.joga = 0; murcha(q); fx('splash'); p.foi = true; p.rotation.z = 0; pulinho(p, 0.8); J.estrelas(X, 0.6, 12); feliz(c); rafa.humor = 'festa'; coracoes(J, X, 1.4, 10); fx('qua'); toca('feliz'); await J.narra('Saiu! O patinho está quentinho!');
}

async function jardim(J) {
  let c, F, n, chove = false; const { rafa } = J, X = [-1.6, 0.1, 1.8]; await J.pagina(() => { comodo(J, 'rua'); F = X.map((x, i) => { const a = O('flor-murcha', x, -0.5 - (i % 2) * 0.12, { s: 1.0, ordem: 60 + i }), b = O('florzona', x, -0.5 - (i % 2) * 0.12, { s: 1.0, ordem: 60 + i }); b.visible = false; J.chao.add(a, b); return { a, b, x }; }); rafa.poe(-3.9, -0.5, 0.7); veste(J); c = gente(J, 'clara', 4.0, -0.4); c.userData.olha = -0.7; olha(J); toca('ninar'); J.vive(() => { if (chove && Math.random() < 0.9) J.ped.solta('gota', acaso(-2.6, 2.8), 2.4, { vx: 0, vy: -2.5, vida: 0.9, s: 0.7 }); }); }); await J.narra('As florzinhas estão com sede!'); J.narra('Gelo com fogo faz chuva! Toca no céu!');
  await toques(J, { x: 0.1, y: 2.6, lx: 3.6, ly: 1.6 }, 1, () => [0.1, 2.7], () => fx('sopro')); rafa.cue('pega'); c.userData.joga = 1; jato(J, -3.2, 0.9, 0, 2.8, false, 24); jato(J, 3.4, 0.9, 0.2, 2.8, true, 24); await espera(0.7); c.userData.joga = 0; fx('vapor'); fumaca(J, 0.1, 2.8, 20, 1.4); n = caras(J, ['nuvem-feliz'], 0.1, 2.1, { s: 0.001, ordem: 80 }); await anima(0.6, (k) => { n.s = 0.95 * k + 0.001; }, 'mola'); chove = true; fx('agua'); for (const f of F) { await espera(0.45); f.a.visible = false; f.b.visible = true; estala(f.b, 0.5); fx('plim'); J.estrelas(f.x, 0.75, 8); } chove = false; feliz(c); rafa.humor = 'festa'; toca('feliz'); fx('vitoria'); await J.narra('Choveu! E as flores ficaram lindas!');
}

async function festa(J) {
  let c, D, L; const { rafa, sofia: so } = J; await J.pagina(() => { comodo(J, 'rua'); J.chao.add(O('arco-iris', 0, 0.6, { s: 1.05, ordem: 8 })); [-4.8, 4.9].forEach((x) => J.chao.add(O('florzona', x, -0.4, { s: 0.9, ordem: 20 }))); rafa.poe(-1.1, -0.55, 0.3); veste(J); c = gente(J, 'clara', 1.0, -0.5); c.userData.olha = -0.3; so.poe(J.cena, -3.4, -0.8, 1.25); D = caes(J, 2.9, -1.0, 1.5); D.forEach((d) => { d.userData.olha = -0.7; }); olha(J); J.cam.pe = -1.95; toca('festa'); }); J.narra('Sorvete geladinho e chocolate quentinho! Toca neles!');
  L = [['sorvete', -1.1, 0.95], ['caneca', 1.0, 1.0]].map(([n, x, s], i) => { const o = poe(J, n, x, 3.1, { s, py: 0.5, modo: 'frente', ordem: 20 + i }); J.vive((t) => { if (!o.foi) o.position.y = 3.1 + Math.sin(t * 2.2 + i) * 0.1; }); return { o, x, y: 3.1 }; }); await todas(J, L, async (k, i) => { k.o.foi = true; fx('pega'); await leva(k.o, k.x + 0.45, 0.35, 0.7, 0.3, 0.45); fx(i ? 'barriga' : 'nhac'); coracoes(J, k.x, 2, 6); if (i) feliz(c); else rafa.humor = 'ri'; }, 1.3); so.alegra(9); feliz(D); await espera(0.4); rafa.humor = 'festa'; await fimDeFesta(J, 'Somos diferentes, e juntos somos incríveis!', 'Fim! Viva o gelo e viva o fogo!');
}
