// Primeiro dia na escolinha: arrumar a mochila, dar tchau, fazer amigos, pintar, cantar e ver o papai voltar.
import { anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca, sininho } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, fimDeFesta } from './comodo.js';

export async function escola(J) { await mochila(J); await caminho(J); await tchau(J); await amigos(J); await pintura(J); await musica(J); await volta(J); }

async function mochila(J) {
  let m; const { rafa } = J; await J.pagina(() => { comodo(J, 'brincar', [['janela-b', -3.4, 3.0, 1]]); m = O('mochila', 2.9, -0.75, { s: 1.15, ordem: 50 }); J.chao.add(m); rafa.poe(-3.0, -0.55, 0.6); rafa.humor = 'festa'; olha(J); toca('feliz'); });
  await J.narra('Hoje o Rafinha vai pra escolinha!'); rafa.humor = ''; J.narra('Arruma a mochila! Toca pra guardar!'); const L = [['lancheira', -1.5, 2.9], ['garrafinha', 0.0, 1.4], ['ursinho', 0.7, 3.4], ['casaco', 2.9, 3.7]].map(([n, x, y]) => { const o = poe(J, n, x, y, { s: 0.9, py: 0.5, modo: 'frente', ordem: 20 }), k = { o, x, y }; J.vive((t) => { if (!k.foi) o.position.y = y + Math.sin(t * 2 + x) * 0.1; }); return k; });
  await todas(J, L, async (k) => { fx('pega'); rafa.cue('pega'); await leva(k.o, 2.9, 1.0, 0.65, 1.1, 0.35); k.o.removeFromParent(); fx('puf'); pulinho(m, 0.18, 0.35); J.estrelas(2.9, 1.4, 6); }); fx('vitoria'); rafa.humor = 'festa'; await J.narra('Mochila pronta! Vamos!');
}

async function caminho(J) {
  let p, e; const { rafa, cam } = J, FIM = 13.2; await J.pagina(() => { comodo(J, 'rua', [['arvore', 3.0, 0.15, 1.1, 20], ['arvore', 8.4, 0.15, 0.95, 20]]); e = O('escola', FIM + 1.6, 0.05, { s: 1.0, ordem: 22 }); J.chao.add(e); p = gente(J, 'papai', -2.9, -0.35); rafa.poe(-1.3, -0.6, 1); olha(J, 0.8, 10.4, 7.2); cam.segue = () => Math.min(FIM - 0.4, rafa.x + 1.6); toca('corre'); }); J.vive(() => { const f = rafa.x - 1.6 - p.position.x; if (Math.abs(f) > 0.02) p.position.x += f * 0.2; });
  J.narra('Vamos andando com o papai! Toca, toca!'); await toques(J, { get x() { return cam.x; }, y: 1.6, lx: 9, ly: 6 }, 6, () => [rafa.x + 1.7, 0.9], (k) => { rafa.vai(-1.3 + (FIM + 0.4) / 6 * k, 3.6); fx('pulo'); }); await ate(() => rafa.alvo === null, 6); fx('vitoria'); treme(e, 0.02, 0.6); J.estrelas(FIM + 1.4, 2.6, 14); await J.narra('Chegamos! Olha que escolinha linda!');
}

/** A despedida: a tristeza aparece, ganha abraço e uma promessa. */
async function tchau(J) {
  let p, f; const { rafa } = J; await J.pagina(() => { comodo(J, 'rua'); J.chao.add(O('escola', 2.4, 0.05, { s: 1.0, ordem: 22 })); p = gente(J, 'papai', -2.9, -0.35); p.userData.olha = 0.5; f = gente(J, 'profe', 3.3, -0.45); f.userData.olha = -0.5; rafa.poe(0.6, -0.6, -0.2); olha(J); toca('ninar'); });
  f.userData.feliz = true; await J.narra('Essa é a professora Bia!'); f.userData.feliz = false; rafa.humor = 'triste'; fx('ops'); await J.narra('O Rafinha ficou um pouquinho triste.'); J.narra('Dá um abraço no papai! Toca nele!'); await toques(J, p, 1, () => [-2.9, 1.8], () => fx('plim')); rafa.humor = ''; await rafa.vai(-1.75, 3); rafa.olha = -0.7; p.userData.feliz = true; coracoes(J, -2.2, 2.4, 14); fx('estrela'); rafa.humor = 'ri'; await J.narra('O papai vai, mas sempre volta!'); p.userData.feliz = false; toca('feliz');
  J.narra('Dá tchau pro papai! Até já!'); await toques(J, { x: -2, y: 1.2, lx: 2.4, ly: 2.2 }, [2, 0.7], () => [-1.75, 1.2], () => { rafa.humor = 'tchau'; fx('pulo'); coracoes(J, -1.75, 2.4, 4); }); p.userData.olha = undefined; anda(p, -9, 2.6); await espera(1.8); rafa.humor = ''; await rafa.vai(1.6, 3); f.userData.feliz = true; rafa.humor = 'festa'; await espera(0.6);
}

const TURMA = [['ana', -0.6, 'Essa é a Ana!'], ['leo', 1.8, 'Esse é o Léo!'], ['nina', 4.1, 'E essa é a Nina!']];
async function amigos(J) {
  let L; const { rafa } = J; await J.pagina(() => { comodo(J, 'sala-aula', [['estante', 0.4, -0.1, 1.0, 10]]); L = TURMA.map(([n, x, fala]) => { const o = gente(J, n, x, -0.6); return { o, x, y: 0.7, fala }; }); rafa.poe(-3.4, -0.6, 0.6); olha(J); toca('feliz'); }); L.forEach((k) => { k.o.userData.py = 0; });
  J.narra('Olha os amigos novos! Diz oi pra eles!'); let vez = Promise.resolve(); await todas(J, L, (k) => { fx('estrela'); rafa.humor = 'tchau'; k.o.userData.feliz = true; pulinho(k.o, 0.35); coracoes(J, k.x, 2.2, 5); return (vez = vez.then(() => J.narra(k.fala))); }, 1.1); rafa.humor = 'festa'; fx('vitoria'); J.confete(0, 24); await J.narra('Agora ele tem três amigos novos!');
}

async function pintura(J) {
  let q; const { rafa } = J, TX = 1.0, TY = 0.75, P = [['tinta-amarela', 'pint-sol', -0.9], ['tinta-azul', 'pint-ceu', 0.35], ['tinta-verde', 'pint-grama', 1.6], ['tinta-vermelha', 'pint-casa', 2.85]]; await J.pagina(() => { comodo(J, 'sala-aula'); J.chao.add(O('cavalete', TX, -0.65, { s: 1.15, ordem: 40 }), O('pint-papel', TX, TY, { s: 1.15, ordem: 42 })); rafa.poe(-2.9, -0.6, 0.7); const a = gente(J, 'ana', 4.4, -0.55); a.userData.olha = -0.6; olha(J); toca('feliz'); });
  J.narra('Hora de pintar! Toca nas tintas!'); const L = P.map(([n, d, x], i) => { const o = O(n, x, -1.0, { s: 0.95, modo: 'frente', ordem: 20 }); J.chao.add(o); estala(o); return { o, x, y: -0.5, d, i }; });
  await todas(J, L, async (k) => { fx('pega'); rafa.cue('pega'); await leva(k.o, TX + acaso(-0.6, 0.6), 1.6, 0.5, 0.9, 0.6); fx('splash'); const d = O(k.d, TX, TY, { s: 1.15, ordem: [46, 43, 44, 45][k.i] }); J.chao.add(d); d.userData.some = 0; anima(0.6, (u) => { d.userData.some = u; }); J.estrelas(TX, 2.2, 6); await murcha(k.o); }, 1.2); fx('vitoria'); J.estrelas(TX, 2.2, 16); rafa.humor = 'festa'; await J.narra('Que pintura linda! É a casa dele!');
}

async function musica(J) {
  let G; const { rafa } = J; await J.pagina(() => { comodo(J, 'sala-aula', [['estante', 0.4, 0.0, 1.0, 10]]); J.chao.add(O('tapete', 0.2, -1.35, { s: 1.25, ordem: 28 })); G = [gente(J, 'ana', -3.6, -0.45), gente(J, 'leo', 1.9, -0.45), gente(J, 'nina', 3.9, -0.45)]; rafa.poe(-1.6, -0.5, 0.2); olha(J); toca('feliz'); });
  J.narra('Agora a rodinha de música! Toca os instrumentos!'); const I = [['tambor', -2.0, 'zabumba'], ['pandeiro', 0.2, 'pandeiro'], ['chocalho', 2.4, 'chocalho']].map(([n, x, som]) => { const o = O(n, x, -1.0, { s: 1.0, modo: 'frente', ordem: 20 }); J.chao.add(o); estala(o); return { o, x, som, n: 0 }; }); let n = 0; const A = I.map((k) => J.alvo({ x: k.x, y: -0.45, lx: 1.05, ly: 0.9 }, () => { n++; k.n++; fx(k.som); sininho(n); pulinho(k.o, 0.25, 0.3); J.ped.solta('nota', k.x, 0.2, { vx: acaso(-1, 1), vy: 2.4, g: 0, vida: 1.3, s: 0.9 }); G.forEach((g) => { g.userData.feliz = true; pulinho(g, 0.25); }); rafa.humor = 'festa'; }));
  J.dica(() => { const k = I.reduce((a, b) => (b.n < a.n ? b : a)); return [k.x, -0.35]; }, false, 0.45); await ate(() => n >= 8); J.dica(null); fx('vitoria'); J.confete(0, 24); await J.narra('Que banda animada!'); A.forEach((a) => a.fora());
}

async function volta(J) {
  let p, m, f, d; const { rafa } = J; await J.pagina(() => { comodo(J, 'rua'); J.chao.add(O('escola', 2.4, 0.05, { s: 1.0, ordem: 22 })); f = gente(J, 'profe', 3.6, -0.45); p = gente(J, 'papai', -8, -0.35); m = gente(J, 'mamae', -9.4, -0.3); rafa.poe(1.4, -0.6, -0.5); olha(J); toca('feliz'); });
  anda(m, -3.05, 3).then(() => { m.userData.olha = 0.6; }); anda(p, -1.85, 3).then(() => { p.userData.olha = 0.5; }); await J.narra('Olha quem chegou! O papai e a mamãe!'); J.narra('Corre pro abraço! Toca neles!'); await toques(J, p, 1, () => [p.position.x, 1.8], () => fx('plim')); await rafa.vai(-0.75, 4.4); rafa.olha = -0.6; p.userData.feliz = m.userData.feliz = true; coracoes(J, -1.9, 2.6, 18); fx('vitoria'); await J.narra('Viu só? Eles sempre voltam!'); d = poe(J, 'desenho', 0.5, 1.9, { s: 0.85, py: 0.5, modo: 'frente', ordem: 20 }); J.vive((t) => { d.rotation.z = Math.sin(t * 2) * 0.05; }); f.userData.feliz = true; rafa.humor = 'festa'; toca('festa'); await fimDeFesta(J, 'E ele adorou a pintura!', 'Fim! Viva a escolinha!');
}
