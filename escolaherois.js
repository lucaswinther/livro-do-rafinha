// Escola de Heróis: aula de voar, aula de teia, aula de força e a lição mais importante, ajudar a vovó.
import { anima, espera, ate, pulinho, estala, murcha, treme } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { abreFantasia, abreCao, vesteCao, vesteSofia } from './fantasia.js';
import { O, comodo, olha, gente, anda, leva, poe, caes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, rua, feliz, calmo, viagem } from './super.js';

export async function escolaherois(J) { const { rafa, sofia: so } = J; await abreFantasia(rafa.a); await abreCao(); const c = await vesteSofia(so);  c.visible = true; rafa.a.heroi(0, true); await chegada(J); await voar(J); await teia(J); await forca(J); await ajudar(J); await festa(J); c.visible = false; }
const capa = (J, f = 0) => J.vive((t) => { const c = J.rafa.a.capaHeroi; if (c) c.rotation.x = 0.04 + f + Math.min(0.5, Math.abs(J.rafa.v) * 0.14) + Math.sin(t * (5 + f * 6)) * (0.03 + f * 0.08); });

async function chegada(J) {
  let T, D; const { rafa, sofia: so } = J; await J.pagina(() => { rua(J, []); J.chao.add(O('placa-herois', 0.2, 0.95, { s: 1.05, ordem: 14 })); T = [['vagalume', 0.2, 0, 0.95], ['dudu', 2.2, -0.3, 1], ['clara', 3.8, -0.4, 1]].map(([n, x, o, s]) => { const g = gente(J, n, x, -0.4, { s }); g.userData.olha = o; return g; }); so.poe(J.cena, -2.0, -0.85, 1.25); rafa.poe(-6.5, -0.55, 0.8); capa(J); olha(J, 0.1, 11.4, 7.7); toca('feliz'); }); rafa.vai(-3.7, 3).then(() => { rafa.olha = 0.5; }); await J.narra('Hoje tem aula na Escola de Heróis!'); feliz(T); await J.narra('O professor é o Capitão Vaga-Lume!'); calmo(T); J.narra('Dá oi pra turma! Toca neles!'); await toques(J, { x: 1.4, y: 1.0, lx: 4, ly: 2 }, 1, () => [1.6, 1.0], () => fx('estrela')); feliz(T); T.forEach((g, i) => espera(i * 0.12).then(() => pulinho(g, 0.35))); so.alegra(3); rafa.humor = 'festa'; J.confete(0.5, 20); fx('risada'); await J.narra('Oi, heróis! Vamos aprender!');
}

async function voar(J) {
  let V, p, n; const { rafa, cam } = J, FIM = 21; await J.pagina(() => { comodo(J, 'cidade'); n = O('nuvem-luz', 0, 2, { s: 0.95, ordem: 90 }); J.chao.add(n); p = figura('vagalume', 3, 2, { s: 0.72, sombra: false, z: -0.2 }); p.userData.voando = 1; p.userData.olha = 0.95; J.chao.add(p); rafa.poe(0, 1.4, 0.9); rafa.semSombra = true; rafa.a.senta = true; capa(J, 0.55); olha(J, 1.6, 10.4, 7.2); toca('corre'); cam.segue = () => V.x + 1.6;
    viagem(J, { fim: FIM, item: 'argola', n: 6, s: 0.8, noAr: 1.0, faixaY: [0.5, 2.2], onde: (q, t) => { V = q; const y = q.y + Math.sin(t * 2.2) * 0.08; n.position.set(q.x, y - 0.45, 0); rafa.x = q.x; rafa.y = y; p.position.set(q.x + 2.9, y + 0.3 + Math.sin(t * 1.7) * 0.18, -0.2); } }); }); J.narra('Aula de voar! Toca pra passar nas argolas!'); await V.vai('pulo'); rafa.humor = 'festa'; fx('vitoria'); await J.narra('Nota dez! Que voo bonito!'); rafa.a.senta = false;
}

async function teia(J) {
  let d, A, f; const { rafa } = J; await J.pagina(() => { rua(J, []); d = gente(J, 'dudu', -2.2, -0.45); d.userData.olha = 0.7; rafa.poe(-4.2, -0.5, 0.7); capa(J); A = [[0.9, 0.2], [2.7, 1.5], [4.3, 0.1]].map(([x, y], i) => { const o = O('alvo', x, y, { s: 0.95, ordem: 40 + i }); J.chao.add(o); J.vive((t) => { if (!k.foi) o.rotation.z = Math.sin(t * 1.6 + i) * 0.1; }); const k = { o, x, y: y + 0.95 }; return k; }); f = O('fio', 0, 0, { px: 0, py: 0.5, modo: 'frente', ordem: 15 }); f.visible = false; J.chao.add(f); olha(J, 0.4, 11.4, 7.5); toca('corre'); });
  J.narra('Aula de teia com o Dudu! Toca nos alvos!'); let vez = Promise.resolve(); await todas(J, A, (k) => (vez = vez.then(async () => { d.userData.joga = 1; fx('assobio'); const x0 = -1.5, y0 = 0.75, L = f.userData.larg; f.visible = true; f.rotation.z = Math.atan2(k.y - y0, k.x - x0); await anima(0.25, (q) => { f.position.set(x0, y0, 0); f.scale.set(Math.hypot(k.x - x0, k.y - y0) / L * q + 0.01, 1, 1); }); const w = poe(J, 'teia', k.x, k.y, { s: 0.7, py: 0.5, modo: 'frente', ordem: 24 }); fx('plim'); J.estrelas(k.x, k.y, 9); treme(k.o, 0.06, 0.3); await espera(0.3); f.visible = false; d.userData.joga = 0; })), 1.1); feliz(d); rafa.humor = 'festa'; fx('vitoria'); J.confete(1, 16); await J.narra('Acertou todos! Nota dez!');
}

async function forca(J) {
  let p; const { rafa, sofia: so } = J, X = 1.3; await J.pagina(() => { rua(J); p = O('pedra', X, -0.8, { s: 1.35, ordem: 45 }); J.chao.add(p); so.poe(J.cena, -1.5, -0.8, 1.5); rafa.poe(-3.7, -0.5, 0.7); capa(J); olha(J); toca('lobo'); }); await J.narra('Aula de força com a Super Sofia!'); J.narra('Toca na pedra pra levantar!'); await toques(J, { x: X, y: 0.3, lx: 1.9, ly: 1.7 }, [3, 0.7], () => [X, 0.4], () => { fx('range'); treme(p, 0.06, 0.4); so.alegra(0.8); }); await espera(0.4); so.x = X; so.alegra(6); fx('vitoria'); await anima(0.7, (k) => { p.position.y = -0.8 + 2.1 * k; }, 'mola'); J.estrelas(X, 3, 14); rafa.humor = 'festa'; await J.narra('Olha que força! Nota dez!');
}

async function ajudar(J) {
  let v, T; const { rafa, cam } = J; await J.pagina(() => { rua(J, [['casinha', 4.4, -0.1, 1.9, 14]]); v = gente(J, 'vovo', -1.7, -0.45); v.userData.olha = 0.3; T = [['cesta', 0]]; rafa.poe(-3.9, -0.55, 0.7); capa(J); olha(J); toca('ninar'); }); await J.narra('A última aula é a mais importante!'); await J.narra('A vovó precisa de ajuda pra chegar em casa!'); J.narra('Dá a mão pra vovó! Toca nela!'); await toques(J, { x: -1.7, y: 1.0, lx: 1.4, ly: 1.9 }, 1, () => [-1.7, 1.1], () => fx('plim')); await rafa.vai(-3.0, 3); v.userData.olha = undefined; toca('feliz'); await Promise.all([rafa.vai(1.3, 1.7), (async () => { await espera(0.1); await anda(v, 2.7, 1.75); })()]); v.userData.olha = -0.5; feliz(v); rafa.olha = 0.7; rafa.humor = 'ri'; coracoes(J, 2, 2.8, 16); fx('vitoria'); await J.narra('Obrigada, meu herói! Nota mil!');
}

async function festa(J) {
  let T, D; const { rafa, sofia: so } = J, X = -0.2; await J.pagina(() => { rua(J, []); J.chao.add(O('placa-herois', X, 0.75, { s: 1.1, ordem: 14 })); T = [['vagalume', 2.0, -0.35, 0.86], ['dudu', -2.0, 0.35, 0.95], ['clara', 3.9, -0.5, 0.95]].map(([n, x, o, s]) => { const g = gente(J, n, x, -0.3, { s }); g.userData.olha = o; return g; }); D = caes(J, -2.7, -1.25, 5.2); D.forEach((g, i) => { vesteCao(g, ['#ef4a4a', '#7a4fc9'][i]); g.userData.olha = i ? -0.8 : 0.8; }); so.poe(J.cena, -4.1, -0.7, 1.25); rafa.poe(X, -0.65, 0); capa(J); olha(J); J.cam.pe = -1.95; toca('festa'); });
  const d = poe(J, 'diploma', X, 3.4, { s: 1.05, py: 0.5, modo: 'frente', ordem: 20 }); J.vive((t) => { if (!d.foi) d.rotation.z = Math.sin(t * 2) * 0.07; }); J.narra('O diploma de herói! Toca nele!'); await toques(J, { x: X, y: 3.4, lx: 1.5, ly: 1.1 }, 1, () => [X, 3.3], () => fx('pega')); d.foi = true; d.rotation.z = 0; await leva(d, X, 0.12, 0.8, 0.3, 0.45); fx('vitoria'); J.estrelas(X, 1.2, 18); rafa.humor = 'ri'; feliz(T, D); fx('au'); so.alegra(12); await fimDeFesta(J, 'O maior superpoder é ajudar!', 'Fim! Parabéns, heróis!');
}
