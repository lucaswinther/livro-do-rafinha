// A Bela Adormecida: o presente das fadas, o soninho do castelo e o beijinho da mamãe.
import { cena, um, puf, quem, tira, fada, varinha, deitado, levanta, zzz, anima, espera, estala, murcha, treme, pulinho, figura, fx, toca, acaso, toques, coracoes, O, anda, leva, poe, fimDeFesta, brilho, feliz, calmo } from './encanto.js';

export async function aurora(J) { await bebe(J); await roca(J); await espinhos(J); await beijo(J); }

async function bebe(J) {
  let m, b, f, r; const { rafa } = J, X = 0.3; await cena(J, 'salao', () => { b = O('berco', X, -1.0, { s: 1.05, modo: 'frente', ordem: 6 }); J.chao.add(b); m = quem(J, 'rainhamae', -1.7, 0.6, -0.4); rafa.poe(-4.0, -0.6, 0.6); });
  await J.narra('Nasceu a princesa Aurora!'); f = fada(J, 2.6, 0.5); estala(f); fx('estrela'); await J.narra('A fada trouxe um presente mágico!'); J.narra('Toca na varinha!'); await varinha(J, 1.7, 2.3, X, 0.3); J.estrelas(X, 0.6, 22); feliz(m, f); fx('risada'); treme(b, 0.05); await J.narra('Você vai ser muito feliz!');
  r = quem(J, 'bruxa', 8, -0.9, -0.4, { z: 0.2 }); await anda(r, 4.5, 3.4); r.userData.humor = 'triste'; calmo(m, f); fx('ops'); await J.narra('Ninguém me convidou pra festa!'); await J.narra('A bruxa ficou magoada e fez um feitiço…');
}
async function roca(J) {
  let a, r, f, V; const { rafa } = J, X = 2.6; await cena(J, 'salao', () => { r = O('roca', X, -0.9, { s: 1.0, ordem: 40 }); J.chao.add(r); a = quem(J, 'aurora', -0.3, 0.6); V = [quem(J, 'vovo', -2.2, 0.5, -0.4, { s: 0.9 }), quem(J, 'gato', 5.0, -0.5, -0.8)]; rafa.poe(-4.2, -0.6, 0.6); }, { larg: 12.2 });
  await J.narra('A Aurora cresceu! E achou uma roca.'); J.narra('O que é isso? Toca na roca!'); await um(J, X, 0.5, 'plim', 1.7); treme(r, 0.06); J.estrelas(X - 0.9, 1.5, 12); a.userData.humor = 'dorme'; toca('ninar'); await J.narra('Ai, que soninho…'); f = fada(J, 1.0, 7, 0); f.alto = 6; await anima(1.2, (k) => { f.alto = 6 - 3.6 * k; }); J.narra('Toca na fada pra todos dormirem também!'); await um(J, 1.0, 3.6, 'estrela', 1.6, 1.8); for (let i = 0; i < 24; i++) { brilho(J, acaso(-5, 5.5), acaso(1, 4), 2); await espera(0.04); } for (const g of V) g.userData.humor = 'dorme'; rafa.humor = 'dorme'; fx('ronco'); J.vive(() => { if (Math.random() < 0.06) zzz(J, acaso(-4, 5), 2.2); }); await J.narra('Shhh! O castelo inteiro dormiu.');
}
async function espinhos(J) {
  let m, E; const { rafa } = J, X = 1.9; await cena(J, 'floresta', () => { J.chao.add(O('castelo-fora', X + 0.4, -0.3, { s: 1.0, ordem: 20 })); E = O('espinhos', X + 0.3, -1.1, { s: 0.95, ordem: 60 }); J.chao.add(E); m = quem(J, 'rainhamae', -1.9, 0.6, -0.5); rafa.poe(-4.0, -0.6, 0.6); });
  await J.narra('A mamãe rainha voltou de viagem!'); fx('ops'); await J.narra('Os espinhos fecharam o caminho!'); J.narra('Toca nos espinhos!'); await um(J, X + 0.3, 0.3, 'estrela', 2.6, 1.7); puf(J, X, 0.5, 24); E.visible = false; poe(J, 'roseiral', X + 0.3, -1.1, { s: 0.95, ordem: 60 }); fx('vitoria'); J.confete(X, 18); feliz(m); rafa.humor = 'festa'; await J.narra('Viraram flores! Que lindo!');
}
async function beijo(J) {
  let a, m, V; const { rafa } = J, X = 0.4; await cena(J, 'salao', () => { J.chao.add(O('cama-flores', X, -0.95, { s: 1.15, ordem: 60 })); a = deitado(J, 'aurora', X + 1.75, 0.5); m = quem(J, 'rainhamae', -2.6, 0.7, -0.5); V = [quem(J, 'vovo', 3.6, -0.5, -0.4, { s: 0.9 }), quem(J, 'gato', 5.1, -0.5, -0.8)]; for (const g of V) g.userData.humor = 'dorme'; rafa.poe(-4.5, -0.6, 0.6); J.vive(() => { if (a.userData.humor === 'dorme' && Math.random() < 0.03) zzz(J, X - 1.2, 1.5); }); }, { larg: 12.6, som: 'ninar' });
  await J.narra('A filhinha dela está dormindo.'); J.narra('Toca na mamãe pra dar um beijinho na testa!'); await um(J, -2.6, 1.6, 'plim', 1.5, 2.2); await anda(m, -1.75, 2); await anima(0.9, (k, u) => { m.rotation.z = -Math.sin(Math.PI * u) * 0.28; }); fx('coracao'); coracoes(J, -1, 1.6, 20); toca('festa'); await levanta(a, X + 0.3, 0.1); feliz(a, m); for (const g of V) { g.userData.humor = ''; pulinho(g, 0.5); feliz(g); } rafa.humor = 'festa'; fx('vitoria'); J.confete(0, 24); await J.narra('Bom dia! Todo mundo acordou!');
  const b = quem(J, 'bruxa', 9, -0.9, -0.5, { z: -0.9 }); await anda(b, 2.2, 5); feliz(b); await J.narra('Dessa vez a bruxa foi convidada!'); await fimDeFesta(J, 'E a festa foi até de noite!', 'Fim! Viva a Aurora!');
}
