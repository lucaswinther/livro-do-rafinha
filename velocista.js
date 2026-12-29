// Super Velocista: tênis de raio, entrega de pizza, sorvetes caindo e a corrida com a Tartaruga Turbo.
import { anima, espera, ate, pulinho, estala, treme } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, leva, poe, caes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, rua, feliz, viagem } from './super.js';

const ROUPA = ['#ffc42e', '#ef5350', '#ef5350', '#ffc42e'], veste = (J) => J.rafa.a.uniforme(ROUPA);
export async function velocista(J) { J.rafa.a.uniforme(null); await tenis(J); await pizza(J); await sorvetes(J); await corrida(J); await festa(J); }
/** Rastro de raiozinhos atrás de quem corre. */
const rastro = (J) => J.vive(() => { const r = J.rafa; if (Math.abs(r.v) > 2.5 && Math.random() < 0.6) J.ped.solta('estrela', r.x - Math.sign(r.v || 1) * 0.6, r.y + acaso(0.1, 1.5), { vx: -2, vy: 0, g: 0, vida: 0.45, s: 0.32 }); });

async function tenis(J) {
  const { rafa } = J; let t; await J.pagina(() => { rua(J); rafa.poe(-2.3, -0.55, 0.6); t = O('tenis-raio', 1.6, 6, { s: 1.0, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(t); olha(J); toca('feliz'); }); await J.narra('Um presente chegou pro Rafinha!'); fx('assobio'); await anima(0.8, (k) => { t.position.y = 6 - 3.7 * k; }, 'sai'); fx('estrela'); J.vive((s) => { if (!t.foi) t.position.y = 2.3 + Math.sin(s * 2.3) * 0.12; });
  J.narra('São tênis de raio! Toca neles!'); await toques(J, { x: 1.6, y: 2.3, lx: 1.5, ly: 1.1 }, 1, () => [1.6, 2.2], () => fx('pega')); t.foi = true; await leva(t, -2.3, -0.2, 0.7, 0.8, 0.6); t.removeFromParent(); fx('puf'); fumaca(J, -2.3, 0.3, 14); veste(J); fx('vitoria'); J.estrelas(-2.3, 1.2, 14); rafa.humor = 'festa'; rastro(J); await J.narra('Ele virou o Super Velocista!'); rafa.humor = ''; for (const x of [4.4, -4.6, 0]) { fx('vento'); await rafa.vai(x, 11); } J.estrelas(0, 1.4, 10); rafa.olha = 0; rafa.humor = 'ri'; await J.narra('Zum, zum! Que rapidez!');
}

async function pizza(J) {
  let V, p, G; const { rafa, cam } = J, FIM = 30; await J.pagina(() => {
    comodo(J, 'rua', [2, 8, 14, 20, 26].map((x, i) => [i % 2 ? 'casinha' : 'arvore', x + 1, i % 2 ? -0.1 : 0.15, i % 2 ? 1.6 : 0.95, 18])); p = O('pizza', 0, 0, { s: 0.62, modo: 'frente', ordem: 6 }); J.chao.add(p); G = [['pai', FIM + 2.5], ['mae', FIM + 4.1]].map(([n, x], i) => { const g = gente(J, n === 'pai' ? 'papai' : 'mamae', x, -0.4); g.userData.olha = -0.5; return g; }); rafa.poe(0, -0.55, 1.2); veste(J); olha(J, 1.7, 10.6, 7.3); cam.segue = () => Math.min(rafa.x + 1.8, FIM + 1.6); toca('corre');
    viagem(J, { fim: FIM, vel: 4.6, item: 'raio', n: 9, y0: 0, noAr: 0.9, s: 0.7, voa: false, onde: (q) => { V = q; rafa.x = q.x; rafa.v = q.v; rafa.olha = q.v > 0.5 ? 1.7 : 0.9; if (!p.foi) p.position.set(q.x + 0.75, -0.55 + 0.42 + Math.abs(Math.sin(q.x * 2)) * 0.06, 0); if (q.v > 3 && Math.random() < 0.5) J.ped.solta('fumaca', q.x - 0.6, -0.4, { vx: -1.5, vy: 0.4, g: 0, vida: 0.5, s: 0.35, cresce: 0.5 }); } }); });
  await J.narra('Tem uma pizza quentinha pra entregar!'); J.narra('Corre, Velocista! Toca pra correr!'); await V.vai('vento'); fx('pousa'); rafa.olha = 0.8; p.foi = true; await leva(p, FIM + 2.9, -0.3, 0.6, 0.8, 0.9); feliz(G); fx('vitoria'); coracoes(J, FIM + 3, 2.6, 12); rafa.humor = 'festa'; await J.narra('Chegou quentinha! Obrigado, Rafinha!');
}

async function sorvetes(J) {
  let so, L; const { rafa } = J; await J.pagina(() => { rua(J, []); so = J.sofia.poe(J.cena, -4.0, -0.75, 1.25); rafa.poe(-1.8, -0.55, 0.5); veste(J); rastro(J); L = [2.9, -0.4, 1.3].map((x, i) => { const o = O('sorvete', x, 3.0 + (i % 2) * 0.5, { s: 0.85, ordem: 60 + i }), y = o.position.y; J.chao.add(o); J.vive((t) => { if (!k.foi) { o.rotation.z = Math.sin(t * 5 + i) * 0.22; o.position.y = y + Math.sin(t * 2 + i) * 0.08; } }); const k = { o, x, y: y + 0.7 }; return k; }); olha(J); toca('corre'); });
  fx('ops'); await J.narra('Ih! Os sorvetes vão cair!'); J.narra('Pega os sorvetes! Toca neles!'); let vez = Promise.resolve(), n = 0; await todas(J, L, (k) => (vez = vez.then(async () => { const a = k.o.position.y; fx('cai'); await Promise.all([rafa.vai(k.x - 0.55, 13), anima(0.55, (q) => { k.o.position.y = a + (0.95 - a) * q; k.o.rotation.z *= 0.9; }, 'cai')]); fx('pega'); rafa.cue('pega'); k.o.rotation.z = 0; J.estrelas(k.x, 1.6, 9); const i = n++; await leva(k.o, -2.9 + i * 0.75, -0.9, 0.5, 1.2, 0.72); fx('pousa'); so.alegra(2); })), 1.15); rafa.vai(-0.2, 8).then(() => { rafa.olha = -0.4; rafa.humor = 'festa'; }); so.alegra(6); fx('vitoria'); await J.narra('Não caiu nenhum! A Sofia adorou!');
}

async function corrida(J) {
  let V, t; const { rafa, cam } = J, FIM = 26; await J.pagina(() => {
    comodo(J, 'rua', [3, 9, 15, 21].map((x) => ['arvore', x + 1.5, 0.15, 0.95, 18])); J.chao.add(O('chegada', FIM + 1.1, -0.5, { s: 1.15, ordem: 24 })); t = O('tartaruga-turbo', 0, 0, { s: 0.95, ordem: 70 }); J.chao.add(t); rafa.poe(0, -0.35, 1.2); veste(J); olha(J, 1.5, 10.6, 7.3); cam.segue = () => Math.min(rafa.x + 1.6, FIM - 0.4); toca('corre');
    viagem(J, { fim: FIM, vel: 4.4, item: 'raio', n: 7, y0: 0.2, noAr: 1.2, s: 0.65, voa: false, onde: (q, s) => { V = q; rafa.x = q.x; rafa.v = q.v; rafa.olha = q.v > 0.5 ? 1.7 : 0.9; t.position.set(q.x + 1.9 + Math.sin(s * 1.4) * 1.0 * Math.min(1, q.v) * Math.min(1, Math.max(0, (FIM - q.x) / 4)), -1.35 + Math.abs(Math.sin(s * 11)) * 0.04 * Math.min(1, q.v), 0); if (q.v > 1) J.ped.solta('m-faisca', t.position.x - 1.9, -0.25, { vx: -3, vy: acaso(-0.4, 0.6), g: 0, vida: 0.4, s: 0.5 }); } }); });
  await J.narra('A Tartaruga Turbo quer apostar corrida!'); J.narra('Um, dois, três e já! Toca pra correr!'); await V.vai('vento'); rafa.olha = 0.2; rafa.humor = 'festa'; fx('vitoria'); J.confete(FIM, 30); pulinho(t, 0.5); await J.narra('Chegaram juntos! Os dois ganharam!');
}

async function festa(J) {
  let t; const { rafa, sofia: so } = J, X = -0.6; await J.pagina(() => { rua(J); J.chao.add(O('tapete', X, -1.25, { s: 0.62, ordem: 30 })); t = O('tartaruga-turbo', 3.2, -1.0, { s: 0.9, ordem: 50 }); J.chao.add(t); rafa.poe(X, -0.75, 0.1); rafa.humor = 'cansado'; veste(J); so.poe(J.cena, -3.3, -0.8, 1.25); olha(J); J.cam.pe = -1.95; toca('ninar'); }); await J.narra('Ufa! Até herói rápido precisa descansar!');
  const s = poe(J, 'sorvete', X, 2.9, { s: 1.0, py: 0.5, modo: 'frente', ordem: 20 }); J.vive((q) => { if (!s.foi) s.rotation.z = Math.sin(q * 2) * 0.12; }); J.narra('Um sorvete pra ele! Toca no sorvete!'); await toques(J, { x: X, y: 2.9, lx: 1.1, ly: 1.4 }, 1, () => [X, 2.9], () => fx('pega')); s.foi = true; await leva(s, X + 0.55, 0.45, 0.7, 0.3, 0.5); fx('nhac'); rafa.humor = 'ri'; toca('festa'); coracoes(J, X, 2.2, 10); so.alegra(9); pulinho(t, 0.4); await espera(0.7); rafa.humor = 'festa'; await fimDeFesta(J, 'Correr é bom, mas junto é melhor!', 'Fim! Viva o Super Velocista!');
}
