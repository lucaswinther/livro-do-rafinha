// A Bela e a Fera: o castelo na floresta, a dança no salão e a rosa que brilha.
import { cena, um, puf, quem, tira, danca, anima, espera, estala, murcha, treme, pulinho, figura, fx, toca, acaso, toques, coracoes, O, anda, leva, poe, fimDeFesta, brilho, feliz, calmo } from './encanto.js';

export async function belafera(J) { await porta(J); await carinho(J); await baile(J); await rosa(J); }

async function porta(J) {
  let b, c; const { rafa } = J, X = 2.2; await cena(J, 'floresta', () => { c = O('castelo-fora', X, -0.7, { s: 1.1, ordem: 20 }); J.chao.add(c); b = quem(J, 'bela', -1.7, 0.6, -0.6); rafa.poe(-3.9, -0.6, 0.6); });
  await J.narra('Essa é a Bela! Ela adora livros.'); await J.narra('Ela achou um castelo na floresta!'); J.narra('Toca na porta do castelo!'); await um(J, X, 0.3, 'toc', 1.8); treme(c, 0.02); fx('range'); J.estrelas(X, 0.8, 12); await J.narra('A porta abriu! Vamos entrar?'); await Promise.all([rafa.vai(0.4, 3), anda(b, 1.9, 3)]);
}
async function carinho(J) {
  let b, f; const { rafa } = J, X = 2.4; await cena(J, 'salao', () => { b = quem(J, 'bela', -1.3, 0.6); f = quem(J, 'fera', 8, -0.7, -0.5); rafa.poe(-3.7, -0.6, 0.6); });
  J.cam.treme = 0.4; fx('risadao'); await anda(f, X, 3); await J.narra('Grrr! Quem está aí?'); await J.narra('É a Fera! Parece brava…'); f.userData.humor = 'triste'; await J.narra('Mas ela só está triste e sozinha.'); J.narra('Faz carinho na Fera! Toca nela!'); await um(J, X, 2, 'plim', 1.8, 2.2); coracoes(J, X, 3.6, 16); f.userData.humor = ''; feliz(f, b); pulinho(f, 0.4); fx('risada'); rafa.humor = 'festa'; await J.narra('Ela sorriu! A Fera é boazinha!');
}
async function baile(J) {
  let b, f; const { rafa } = J; await cena(J, 'salao', () => { b = quem(J, 'bela', -0.6, 0.7); f = quem(J, 'fera', 2.6, -0.7, -0.5); rafa.poe(-3.9, -0.6, 0.6); }, { som: 'festa', tom: '#fff0d8' });
  await J.narra('Quer dançar comigo?'); J.narra('Toca neles pra dançar!'); await um(J, 1.0, 1.5, 'pandeiro', 2.6, 2.4); feliz(b, f); rafa.humor = 'festa'; coracoes(J, 1, 3.4, 8); await danca(J, b, f, 1.0, 4.8, 1.4); await J.narra('Que dança mais bonita!');
}
async function rosa(J) {
  let b, f, r; const { rafa } = J, X = 0.6, F = 3.0; await cena(J, 'salao', () => { r = O('rosa', X, -0.85, { s: 1.0, modo: 'frente', ordem: 8 }); J.chao.add(r); b = quem(J, 'bela', -1.6, 0.6); f = quem(J, 'fera', F, -0.6, -0.5); f.userData.humor = 'triste'; rafa.poe(-3.9, -0.6, 0.6); J.vive((t) => { if (r.visible && Math.random() < 0.015) J.ped.solta('m-petala', X + acaso(-0.3, 0.3), 0.7, { vx: acaso(-0.3, 0.3), vy: 0, g: 0.5, vida: 1.4, s: 0.7 }); }); }, { som: 'ninar' });
  await J.narra('Esta rosa é mágica!'); await J.narra('Ela só brilha com muito amor.'); f.userData.humor = ''; b.userData.olha = 0.8; await J.narra('Eu gosto de você do jeitinho que você é!'); J.narra('Toca na rosa!'); await um(J, X, 0.4, 'estrela', 1.4, 1.7); r.visible = false; const l = poe(J, 'rosa-luz', X, -0.85, { s: 1.0, modo: 'frente', ordem: 9 }); fx('vitoria'); J.estrelas(X, 1, 26); J.vive(() => { if (Math.random() < 0.25) brilho(J, X, 0.9, 1); }); await J.narra('A rosa brilhou!');
  for (let i = 0; i < 10; i++) { brilho(J, X + (F - X) * i / 9, 1 + i * 0.1, 3); await espera(0.05); } puf(J, F, 1.5, 34); tira(f); f = quem(J, 'principe', F, -0.5, -0.5, { roupa: '#5f86e0' }); estala(f); feliz(f, b); toca('festa'); J.confete(F, 26); rafa.humor = 'festa'; await J.narra('A Fera virou um príncipe!'); coracoes(J, 1, 3.2, 16); treme(l, 0.03); await fimDeFesta(J, 'O que vale é o coração!', 'Fim! Viva a Bela e a Fera!');
}
