// O livro encantado do Rafinha: ele entra no livro e ajuda cada um a achar o seu final feliz.
import { cena, um, puf, quem, tinge, fada, varinha, anima, espera, estala, murcha, treme, pulinho, figura, fx, toca, acaso, toques, coracoes, vozes, O, anda, leva, poe, fimDeFesta, brilho, fumaca, feliz, calmo } from './encanto.js';

export async function encantado(J) { await abre(J); await sapatinho(J); await lampada(J); await anao(J); await festa(J); }

async function abre(J) {
  let l; const { rafa } = J, X = 1.7; await cena(J, 'brincar', () => { l = O('livro-magico', X, -0.95, { s: 0.95, modo: 'frente', ordem: 6 }); J.chao.add(l); rafa.poe(-2.0, -0.6, 0.6); J.vive(() => { if (Math.random() < 0.12) brilho(J, X + acaso(-1, 1), 1.2, 1); }); }, { som: 'ninar', tom: '#eeeaff' });
  await J.narra('O Rafinha achou um livro encantado!'); fx('estrela'); await J.narra('As histórias se misturaram! Todo mundo perdeu o final feliz!'); await J.narra('Só o Rafinha pode ajudar!'); J.narra('Toca no livro pra entrar nele!'); await um(J, X, 0.4, 'folha', 2.3, 1.7); treme(l, 0.06); J.estrelas(X, 1.4, 24); fx('vento'); const x0 = rafa.x; rafa.semSombra = true; fx('pulo'); await anima(1.2, (k, u) => { rafa.x = x0 + (X - x0) * k; rafa.y = -0.6 + 1.4 * k + Math.sin(Math.PI * u) * 1.8; rafa.tam = 1 - 0.94 * k; }); puf(J, X, 1.2, 24); await J.narra('Ele entrou no livro!');
}
async function sapatinho(J) {
  let c, s; const { rafa } = J, X = 2.4; await cena(J, 'salao', () => { rafa.poe(-3.2, -0.6, 0.6); rafa.tam = 1; c = quem(J, 'cinderela', -0.6, 0.3, -0.5, { roupa: '#ff9fc8' }); c.userData.humor = 'triste'; s = O('sapatinho', X, -0.75, { s: 0.7, ordem: 30 }); J.chao.add(s, O('almofada', X, -1.15, { s: 1.15, ordem: 50 })); });
  await J.narra('A Cinderela perdeu o sapatinho!'); J.narra('Onde ele está? Toca na almofada!'); await um(J, X, -0.5, 'boing', 1.8, 1.3); await leva(s, X, 1.2, 0.5, 0.5, 0.9); J.estrelas(X, 1.5, 14); await leva(s, -0.6, -0.6, 0.8, 1, 0.5); murcha(s); c.userData.humor = ''; feliz(c); pulinho(c, 0.5); fx('vitoria'); coracoes(J, -0.6, 3, 12); rafa.humor = 'festa'; await J.narra('Achamos! Obrigada, Rafinha!');
}
async function lampada(J) {
  let g, a, l; const { rafa } = J, X = 2.6; await cena(J, 'deserto', () => { rafa.poe(-3.4, -0.6, 0.6); a = quem(J, 'aladim', -0.9, 0.5, -0.55); a.userData.humor = 'triste'; l = O('lampada', X, -0.6, { s: 0.85, ordem: 30 }); J.chao.add(l, O('duna', X, -1.3, { s: 1.0, ordem: 50 })); });
  await J.narra('O Aladim perdeu o gênio!'); J.narra('Toca na areia pra achar a lâmpada!'); await um(J, X, -0.3, 'puf', 2, 1.4); fumaca(J, X, -0.3, 12, 1); await leva(l, X - 1.4, 0.6, 0.6, 0.7); fx('vento'); puf(J, X, 1.8, 30); g = figura('genio', X + 0.4, 0.5, { sombra: false, s: 0.9 }); g.userData.olha = -0.5; J.chao.add(g); estala(g); J.vive((t) => { g.position.y = 0.5 + Math.sin(t * 1.8) * 0.12; }); a.userData.humor = ''; feliz(a, g); fx('vitoria'); J.confete(X, 16); rafa.humor = 'festa'; await J.narra('O gênio voltou! Viva!');
}
async function anao(J) {
  let b, k, m; const { rafa } = J, X = 2.5; await cena(J, 'floresta', () => { rafa.poe(-3.4, -0.6, 0.6); b = quem(J, 'branca', -0.9, 0.5, -0.5); b.userData.humor = 'triste'; k = figura('anao', X, -0.6, { roupa: '#66bb5a', humor: 'dorme', s: 0.9, z: -0.9 }); m = O('arbusto', X, -1.05, { s: 1.9, modo: 'frente', ordem: 6 }); J.chao.add(k, m); });
  await J.narra('A Branca de Neve perdeu um anãozinho!'); J.narra('Toca na moita!'); await um(J, X, 0.1, 'folha', 1.9, 1.6); fx('boing'); treme(m, 0.06); anima(0.8, (q) => { m.position.x = X + 1.2 * q; }); k.userData.humor = ''; k.position.z = 0.4; await anima(0.8, (q, u) => { k.position.x = X - 1.55 * q; k.position.y = -0.6 + Math.sin(Math.PI * u) * 2; }); fx('pousa'); b.userData.humor = ''; feliz(b, k); coracoes(J, 0.3, 2.8, 12); fx('risada'); rafa.humor = 'festa'; await J.narra('Achou! Ele estava dormindo na moita!');
}
async function festa(J) {
  let G, f; const { rafa } = J; await cena(J, 'salao', () => { G = [quem(J, 'rapunzel', -3.1, 0.4, -0.3, { s: 0.85, z: -0.8 }), quem(J, 'cinderela', -1.5, 0.3, -0.3, { s: 0.85, z: -0.8, roupa: '#ff9fc8' }), quem(J, 'branca', 1.5, -0.3, -0.3, { s: 0.85, z: -0.8 }), quem(J, 'fera', 3.3, -0.4, -0.3, { s: 0.85, z: -0.8 }), quem(J, 'aladim', 2.5, -0.4, -1.0, { z: 0.2 }), quem(J, 'peter', -2.4, 0.4, -1.0, { z: 0.2 })]; rafa.poe(0, -0.9, 0); rafa.humor = 'tchau'; f = fada(J, 5.2, 0.6); f.scale.setScalar(0.85); }, { larg: 13, som: 'festa' });
  await J.narra('Todos acharam o final feliz!'); J.narra('Toca na varinha pra começar a festa!'); await varinha(J, 4.0, 2.2, 0, 1.5); J.confete(0, 40); feliz(G); rafa.humor = 'festa'; for (let i = 0; i < 6; i++) { G.forEach((g, n) => { if ((n + i) % 2) pulinho(g, 0.5); }); fx(i % 2 ? 'pandeiro' : 'zabumba'); J.confete(acaso(-4, 4), 8); await espera(0.45); } coracoes(J, 0, 3, 22); await J.narra('Obrigado, Rafinha! Você é nosso herói!'); await fimDeFesta(J, 'E o livro encantado espera por você amanhã!', 'Fim! Viva o Rafinha!');
}
