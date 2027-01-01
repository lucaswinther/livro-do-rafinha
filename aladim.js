// Aladim: a lâmpada que faz cócegas, o gênio e o tapete que voa.
import { cena, um, puf, quem, anima, espera, estala, murcha, treme, pulinho, figura, fx, toca, acaso, toques, coracoes, O, anda, leva, poe, fimDeFesta, brilho, fumaca, feliz, calmo, viagem } from './encanto.js';

export async function aladim(J) { await lampada(J); await genio(J); await tapete(J); await livre(J); }
const sai = (J, x, y) => { const g = figura('genio', x, y, { sombra: false }); J.chao.add(g); g.alto = y; J.vive((t) => { g.position.y = g.alto + Math.sin(t * 1.8) * 0.12; g.rotation.z = Math.sin(t * 1.3) * 0.04; }); return g; };

async function lampada(J) {
  let a, l; const { rafa } = J, X = 2.5; await cena(J, 'deserto', () => { J.chao.add(O('tesouro', 4.3, -0.55, { s: 0.95, ordem: 30 }), O('duna', X, -1.3, { s: 1.0, ordem: 50 })); a = quem(J, 'aladim', -0.5, 0.6, -0.55); l = O('lampada', X, -0.55, { s: 0.85, ordem: 45 }); J.chao.add(l); rafa.poe(-3.0, -0.6, 0.6); });
  await J.narra('Esse é o Aladim! Ele mora no deserto.'); brilho(J, X, 0.5, 10); fx('estrela'); await J.narra('Olha! Tem uma coisa brilhando na areia!'); J.narra('Toca na areia!'); await um(J, X, -0.2, 'puf', 2, 1.4); fumaca(J, X, -0.4, 12, 1); await leva(l, X, 1.1, 0.7, 0.8, 1.1); J.estrelas(X, 1.5, 16); feliz(a); pulinho(a, 0.4); await J.narra('É uma lâmpada bem velhinha!');
}
async function genio(J) {
  let a, l, g; const { rafa } = J, X = 0.6; await cena(J, 'deserto', () => { a = quem(J, 'aladim', -1.3, 0.6, -0.55); l = O('lampada', X, -0.9, { s: 1.05, modo: 'frente', ordem: 8 }); J.chao.add(l); rafa.poe(-3.5, -0.6, 0.6); });
  J.narra('Esfrega a lâmpada! Toca, toca!'); await toques(J, { x: X, y: -0.2, lx: 1.7, ly: 1.4 }, [4, 0.7], () => [X, -0.2], (n) => { fx('chocalho'); treme(l, 0.14, 0.5); fumaca(J, X + 1, 0.3, n * 2, 0.3, 0.5); brilho(J, X, 0, 4); }); J.cam.treme = 0.5; fx('vento'); puf(J, X + 1.8, 1.4, 34); g = sai(J, 2.9, 0.5); g.userData.olha = -0.4; estala(g); fx('vitoria'); feliz(a, g); rafa.humor = 'festa'; await J.narra('Uau! Saiu um gênio!'); await J.narra('Oi! Eu faço desejos de verdade!'); calmo(a); await J.narra('Eu quero voar bem alto!'); J.narra('Toca no gênio!'); await um(J, 2.9, 2.6, 'estrela', 1.8, 2.3); J.estrelas(2.9, 3, 20); const t = poe(J, 'tapete-voador', -1.2, 4.5, { s: 0.9, py: 0.5, modo: 'frente', ordem: 30 }); await leva(t, -1.2, 2.9, 1.0, 0.3); treme(t, 0.06); await J.narra('Apareceu um tapete voador!');
}
async function tapete(J) {
  let V, a, t; const { rafa, cam } = J, FIM = 26; await cena(J, 'ceu-noite', () => { t = O('tapete-voador', 0, 1.4, { s: 0.85, ordem: 90 }); a = figura('aladim', 0, 2, { sombra: false, s: 0.8 }); a.userData.olha = 1; J.chao.add(t, a); rafa.poe(-0.9, 1.6, 1); rafa.semSombra = true; rafa.a.senta = true; cam.segue = () => Math.min(rafa.x + 2.4, FIM + 1);
    viagem(J, { fim: FIM, vel: 4, item: 'estrela-topo', n: 9, y0: 1.6, noAr: 0.9, s: 0.5, onde: (q, h) => { V = q; const y = q.y + Math.sin(h * 2.2) * 0.1; t.position.set(q.x, y - 0.5, 0); t.rotation.z = q.vy * 0.05; a.position.set(q.x + 0.95, y - 0.35, -0.4); rafa.x = q.x - 0.7; rafa.y = y - 0.25; } }); }, { x: 1.4, larg: 11.5, alt: 7.6, som: 'corre' });
  J.narra('Toca pra voar e pegar as estrelas!'); await V.vai('vento'); fx('vitoria'); J.estrelas(FIM, 2.6, 16); feliz(a); await J.narra('Que passeio lindo!'); rafa.semSombra = false; rafa.a.senta = false;
}
async function livre(J) {
  let a, g, l; const { rafa } = J; await cena(J, 'deserto', () => { a = quem(J, 'aladim', -1.0, 0.6, -0.55); g = sai(J, 2.6, 0.4); g.userData.olha = -0.4; g.userData.humor = 'triste'; l = O('lampada', 0.7, -0.95, { s: 0.9, modo: 'frente', ordem: 8 }); J.chao.add(l); rafa.poe(-3.2, -0.6, 0.6); });
  await J.narra('O gênio mora na lâmpada, apertadinho.'); await J.narra('Meu último desejo é: você livre!'); J.narra('Toca na lâmpada pra soltar o gênio!'); await um(J, 0.7, -0.3, 'plim', 1.5); await leva(l, 0.7, 2.6, 0.5, 0.4); puf(J, 0.7, 3, 24); l.visible = false; fx('vitoria'); g.userData.humor = ''; feliz(g, a); pulinho(a, 0.6); toca('festa'); J.confete(1, 26); rafa.humor = 'festa'; await J.narra('Estou livre! Obrigado, amigos!'); coracoes(J, 1, 3.4, 16); await fimDeFesta(J, 'E os três brincaram no deserto!', 'Fim! Viva o Aladim!');
}
