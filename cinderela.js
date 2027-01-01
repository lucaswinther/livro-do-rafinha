// Cinderela: a abóbora vira carruagem, o baile no castelo e o sapatinho de cristal.
import { cena, um, puf, quem, tinge, tira, fada, varinha, danca, anima, espera, estala, murcha, treme, pulinho, figura, fx, toca, toques, coracoes, O, anda, leva, poe, fimDeFesta, brilho, feliz, calmo } from './encanto.js';

const TRAPO = '#b79a80', FESTA = '#ff9fc8', AZUL = '#8fb4ff', NOITE = '#b9bdf0';
export async function cinderela(J) { await convite(J); await magia(J); await baile(J); await sapato(J); }

async function convite(J) {
  let c, v; const { rafa } = J; await cena(J, 'cozinha', () => { c = quem(J, 'cinderela', 0.6, 0.2, -0.5, { roupa: TRAPO }); v = O('vassoura', 1.75, -0.6, { s: 0.85, modo: 'frente', ordem: 20 }); J.chao.add(v); rafa.poe(-2.8, -0.6, 0.6); });
  await J.narra('Essa é a Cinderela!'); treme(v, 0.3, 1); fx('sopro'); await J.narra('Ela limpava a casa o dia todo.'); const k = poe(J, 'convite', 3.6, 5.5, { s: 0.9, py: 0.5, modo: 'frente', ordem: 30 }); fx('folha'); await leva(k, 3.6, 1.9, 1.1, 0.5); J.narra('Chegou uma carta! Toca nela!'); await um(J, 3.6, 1.9, 'folha'); J.estrelas(3.6, 2, 14); feliz(c); pulinho(c, 0.4); await J.narra('É o convite pra festa no castelo!'); calmo(c); c.userData.humor = 'triste'; await J.narra('Mas eu não tenho vestido…');
}
async function magia(J) {
  let c, a, f, r; const { rafa } = J, X = 2.9; await cena(J, 'fazenda', () => { a = O('abobora', X, -0.95, { s: 1.0, ordem: 40 }); J.chao.add(a); c = quem(J, 'cinderela', -1.1, 0.5, -0.5, { roupa: TRAPO }); c.userData.humor = 'triste'; r = quem(J, 'rato', 5.2, -0.5, -0.9, { s: 0.8 }); rafa.poe(-3.9, -0.6, 0.6); }, { larg: 12.6, som: 'ninar', tom: NOITE });
  f = fada(J, 1.0, 7); f.alto = 6; fx('estrela'); await anima(1.4, (k) => { f.alto = 6 - 5.1 * k; }); await J.narra('Apareceu a fada madrinha!'); J.narra('Toca na varinha pra mudar a abóbora!'); f.userData.olha = 0.6; await varinha(J, 1.9, 2.7, X, 0.5); puf(J, X, 0.8, 26); a.visible = false; const k = poe(J, 'carruagem', X, -0.95, { s: 1.15, ordem: 40 }); tira(r); r = quem(J, 'ponei', 5.9, 0.9, -0.7, { s: 0.85 }); estala(r); rafa.humor = 'festa'; await J.narra('Uau! A abóbora virou carruagem!');
  f.userData.olha = -0.7; J.narra('Agora toca na Cinderela!'); await um(J, -1.1, 1.2, 'estrela', 1.5, 2); puf(J, -1.1, 1, 24); tinge(c, FESTA); c.userData.humor = ''; feliz(c); pulinho(c, 0.5); fx('vitoria'); toca('feliz'); await J.narra('Que vestido lindo!'); await J.narra('Mas volte antes da meia-noite!'); treme(k, 0.03);
}
async function baile(J) {
  let c, p, r, s; const { rafa } = J; await cena(J, 'salao', () => { r = O('relogio', -3.0, -0.2, { s: 0.95, ordem: 20 }); J.chao.add(r); c = quem(J, 'cinderela', 0.1, 0.7, -0.5, { roupa: FESTA }); p = quem(J, 'principe', 2.4, -0.7, -0.5, { roupa: AZUL }); rafa.poe(-4.8, -0.6, 0.6); }, { larg: 12.4, som: 'festa' });
  await J.narra('O príncipe chamou a Cinderela pra dançar!'); J.narra('Toca neles pra dançar!'); await um(J, 1.2, 1.4, 'pandeiro', 2.4, 2.2); feliz(c, p); rafa.humor = 'festa'; coracoes(J, 1.2, 3, 8); await danca(J, c, p, 1.2, 4.4);
  for (let i = 0; i < 3; i++) { fx('sino'); treme(r, 0.05, 0.5); await espera(0.5); } rafa.humor = ''; await J.narra('Dong! Já é meia-noite!'); calmo(c, p); c.userData.olha = 1; p.userData.olha = 0.8; fx('pulo'); J.narra('Preciso ir! Tchau!'); s = O('sapatinho', 3.6, -0.9, { s: 0.75, modo: 'frente', ordem: 20 }); c.position.z = 0.4; await anda(c, 3.6, 4.5); J.chao.add(s); estala(s); fx('plim'); await anda(c, 8.5, 5); await J.narra('Ela deixou um sapatinho!');
}
async function sapato(J) {
  let c, p, s, a; const { rafa } = J, X = 0.9; await cena(J, 'cozinha', () => { c = quem(J, 'cinderela', -0.9, 0.5, -0.5, { roupa: TRAPO }); p = quem(J, 'principe', 3.0, -0.6, -0.5, { roupa: AZUL }); a = O('almofada', X, -1.05, { s: 0.8, modo: 'frente', ordem: 8 }); s = O('sapatinho', X, -0.68, { s: 0.85, modo: 'frente', ordem: 10 }); J.chao.add(a, s); rafa.poe(-3.7, -0.6, 0.6); });
  await J.narra('De quem é este sapatinho?'); J.narra('Toca no sapatinho pra Cinderela calçar!'); await um(J, X, -0.2, 'plim', 1.5); await leva(s, -0.9, -0.75, 0.8, 1.2, 0.5); fx('vitoria'); puf(J, -0.9, 1, 26); tinge(c, FESTA); murcha(s); feliz(c, p); pulinho(c, 0.6); J.confete(-0.9, 22); rafa.humor = 'festa'; toca('festa'); await J.narra('Serviu! É dela!'); const f = fada(J, 5.0, 0.3); estala(f); coracoes(J, 1, 3, 16); danca(J, c, p, 1.0, 4); await fimDeFesta(J, 'E eles dançaram até cansar!', 'Fim! Viva a Cinderela!');
}
