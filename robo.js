// O robô do Rafinha: monta peça por peça, entra, caminha pela cidade tirando troncos e põe o Monstrão Soneca para dormir.
import { anima, espera, ate, estala, treme, pulinho } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, leva, poe, caes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, rua, feliz, caras } from './super.js';

export async function robo(J) { await monta(J); await entra(J); await cidade(J); await monstro(J); await festa(J); J.rafa.tam = 1; }
/** Peças: nome, x, y (com o robô no chão) e ordem. As de ordem 'frente' passam na frente do Rafinha. */
const PECA = { pe: ['robo-perna', -0.78, 0], pd: ['robo-perna', 0.78, 0], corpo: ['robo-corpo', 0, 1.05], cabeca: ['robo-cabeca', 0, 3.85], be: ['robo-braco', -1.95, 1.0], bd: ['robo-braco', 1.95, 1.0] };
function boneco(J, x, y, { s = 0.86, inteiro = true, piloto = false } = {}) {
  const P = {}, R = { x, y, s, passo: 0, bate: 0, abre: 0, pula: 0, P, piloto }; for (const [k, [n]] of Object.entries(PECA)) { const o = O(n, 0, 0, { s, ordem: { corpo: 34, cabeca: 33, pe: 31, pd: 31, be: 32, bd: 32 }[k] }); if (k[0] === 'b') { o.geometry = o.geometry; } P[k] = o; o.visible = inteiro; J.chao.add(o); }
  R.frente = O('robo-frente', 0, 0, { s, modo: 'frente', ordem: 5 }); R.frente.visible = inteiro; J.chao.add(R.frente);
  R.lugar = (k) => { const [, a, b] = PECA[k]; return [R.x + a * s, R.y + b * s]; };
  J.vive((t, dt) => {
    R.passo += dt * R.bate * 7; const ph = R.passo, sobe = Math.abs(Math.sin(ph)) * 0.12 * R.bate + R.pula, resp = Math.sin(t * 2.4) * 0.015;
    if (!R.pronto && !inteiro) return; for (const [k, o] of Object.entries(P)) { let [a, b] = R.lugar(k); if (k === 'pe' || k === 'pd') b += Math.max(0, Math.sin(ph + (k === 'pd' ? Math.PI : 0))) * 0.32 * R.bate + R.pula; else b += sobe + resp; o.rotation.z = 0; if (k === 'cabeca') o.rotation.z = Math.sin(t * 1.6) * 0.03; if (k[0] === 'b') { const e = k === 'bd' ? 1 : -1, ang = e * (0.10 + Math.sin(ph + (e > 0 ? 0 : Math.PI)) * 0.15 * R.bate + R.abre), L = 1.95 * s; o.rotation.z = ang; a += Math.sin(ang) * L; b += L - Math.cos(ang) * L; } o.position.set(a, b, 0); }
    R.frente.position.set(R.x, R.y + (1.05 + 0.0) * s + sobe + resp, 0); if (R.piloto) { const r = J.rafa; r.x = R.x; r.y = R.y + 1.62 * s + sobe + resp; r.tam = 0.68 * s; }
  }); return R;
}
const sobeNele = (J, R) => { J.rafa.poe(R.x, 0, 0); J.rafa.semSombra = true; R.piloto = true; };

async function monta(J) {
  let R, L; const { rafa } = J, X = 0.9; await J.pagina(() => { comodo(J, 'brincar'); R = boneco(J, X, -0.9, { s: 0.80, inteiro: false }); R.P.corpo.visible = true; R.P.corpo.position.set(...R.lugar('corpo'), 0); R.P.corpo.position.y = -0.9; rafa.poe(-3.9, -0.55, 0.6); olha(J, 0.3, 11, 7.6); toca('feliz'); }); await J.narra('O Rafinha vai montar um robô gigante!');
  const lugar = { pe: [-2.3, -0.6], pd: [3.9, -0.6], cabeca: [-1.5, 3.1], be: [3.5, 2.6], bd: [4.7, 2.2] }; L = Object.entries(lugar).map(([k, [x, y]]) => { const o = R.P[k]; o.visible = true; o.position.set(x, y, 0); estala(o); J.vive((t) => { if (!o.foi && !R.pronto) o.rotation.z = Math.sin(t * 2 + x) * 0.06; }); return { o, k, x, y: y + o.userData.alt / 2 }; }); fx('boing');
  const corpo = R.P.corpo; J.narra('Toca nas peças pra montar!');
  anima(0.7, (k) => { corpo.position.y = -0.9 + (R.lugar('corpo')[1] + 0.9) * k; }); await todas(J, L, async (q, i) => { q.o.foi = true; const [a, b] = R.lugar(q.k); fx('range'); q.o.rotation.z = 0; await leva(q.o, a, b, 0.6, 0.9); fx('martelo'); treme(corpo, 0.04, 0.3); brilho(J, a, b + 0.6, 8); rafa.cue('pega'); }, 1.05);
  await espera(0.3); R.frente.visible = true; estala(R.frente, 0.4); R.pronto = true; fx('vitoria'); J.confete(X, 22); fumaca(J, X, -0.6, 8, 1.4); R.abre = 0.5; rafa.humor = 'festa'; await J.narra('Ficou pronto! Que robô bonito!'); 
}

async function entra(J) {
  let R; const { rafa } = J, X = 1.4; await J.pagina(() => { rua(J); R = boneco(J, X, -0.95, { s: 0.86 }); rafa.poe(-2.5, -0.55, 0.7); olha(J, 0.2, 11, 7.6); toca('feliz'); }); J.narra('Toca no Rafinha pra ele entrar no robô!');
  await toques(J, { x: -2.5, y: 0.7, lx: 1.4, ly: 1.8 }, 1, () => [rafa.x, 0.9], () => fx('plim')); await rafa.vai(X - 2.5, 4); rafa.semSombra = true; R.frente.renderOrder = 1; anima(0.55, (k) => { rafa.tam = 1 - 0.415 * k; }); await rafa.pula(X, -0.95 + 1.62 * 0.86, { h: 1.8, d: 0.6 }); R.piloto = true; rafa.olha = 0; fx('pousa'); treme(R.P.corpo, 0.05, 0.4); fx('buzina'); brilho(J, X, 3.4, 14); rafa.humor = 'ri'; await anima(0.5, (k) => { R.abre = 1.3 * k; }); J.estrelas(X, 3, 16); await J.narra('Robô Rafinha, ligado!'); R.abre = 0.3;
}

async function cidade(J) {
  let R, T, D; const { rafa, cam } = J, X = [4.4, 9.6, 14.8], FIM = 17.4; await J.pagina(() => { comodo(J, 'rua', X.flatMap((x, i) => [['arvore', x + 2.6, 0.15, 0.95, 18]])); T = X.map((x, i) => { const o = O('tronco-caido', x, -0.95, { s: 0.95, ordem: 60 }); J.chao.add(o); return { o, x, y: -0.4 }; }); R = boneco(J, 0, -0.95); sobeNele(J, R); D = caes(J, -3.9, -1.25, 1.3); olha(J, 1.6, 11, 7.6); cam.segue = () => Math.min(R.x + 1.7, FIM); toca('corre'); });
  await J.narra('As árvores caíram e a rua fechou!'); J.narra('O robô é forte! Toca pra ele ajudar!'); J.emenda = true; const vai = async (x) => { const a = R.x, d = Math.max(0.4, (x - a) / 3.2); let n = 0; R.bate = 1; await anima(d, (k, u) => { R.x = a + (x - a) * k; D.forEach((c, i) => { c.position.x = R.x - 3.9 + i * 1.3; }); if (u * d > n * 0.45) { n++; fx('zabumba'); cam.treme = 0.18; } }, 'reto'); R.bate = 0; };
  for (const k of T) { await toques(J, { get x() { return cam.x; }, y: 1.4, lx: 9, ly: 7 }, 1, () => [k.x, k.y + 0.3], () => fx('buzina')); await vai(k.x - 2.5); rafa.humor = 'ri'; await anima(0.3, (q) => { R.abre = 0.9 * q; }); fx('range'); k.o.renderOrder = 90; await leva(k.o, k.x - 2.4, 3.6, 0.55, 0.2); await espera(0.15); fx('vento'); const g = k.o; await anima(0.7, (q) => { g.position.set(k.x - 2.4 + 5.2 * q, 3.6 - 3.4 * q + Math.sin(Math.PI * q) * 1.2, 0); g.scale.setScalar(0.95 - 0.35 * q); g.rotation.z = -1.57 * q; }); fx('pousa'); murchaTronco(J, g); await anima(0.2, (q) => { R.abre = 0.9 * (1 - q); }); }
  J.emenda = false; await vai(FIM - 1.4); fx('vitoria'); feliz(D); R.abre = 1.2; J.confete(FIM, 20); await J.narra('Conseguimos! A rua está livre!'); cam.segue = null;
}
const murchaTronco = (J, o) => { J.estrelas(o.position.x, o.position.y + 0.6, 10); anima(0.25, (k) => { o.scale.setScalar(0.6 * (1 - k) + 0.001); }).then(() => { o.visible = false; }); };

async function monstro(J) {
  let R, m; const { rafa } = J, X = 2.7; await J.pagina(() => { comodo(J, 'cidade'); m = caras(J, ['monstro-bravo', 'monstro-sono', 'monstro-dorme'], X, -1.1, { s: 0.98, ordem: 50 }); R = boneco(J, -2.6, -1.0, { s: 0.78 }); sobeNele(J, R); olha(J, 0.2, 11.4, 7.8); toca('lobo'); J.vive((t) => { m.s = 0.98 * (1 + Math.sin(t * (m.dorme ? 1.6 : 3)) * 0.012); }); });
  fx('rugido'); J.cam.treme = 0.8; await J.narra('Uaaau! Um monstrão peludo!'); m.mostra('monstro-sono'); await J.narra('Ele não é mau. Ele só está com sono!'); J.narra('Canta pra ele dormir! Toca, toca!'); toca('ninar'); R.abre = 0.35;
  await toques(J, { x: X, y: 0.8, lx: 2.0, ly: 2.2 }, [4, 0.9], () => [X, 0.9], (k) => { fx('coracao'); coracoes(J, -0.3, 1.8, 4); anima(0.8, (q, u) => { m.gira = Math.sin(u * Math.PI * 2) * 0.05; R.abre = 0.35 + Math.sin(u * Math.PI * 2) * 0.2; }); }); m.gira = 0; m.dorme = true; m.mostra('monstro-dorme'); fx('ronco'); await espera(0.6);
  const c = poe(J, 'coberta', X, 3.4, { s: 0.85, ordem: 70 }); J.narra('Agora a cobertinha! Toca nela!'); await toques(J, { x: X, y: 4.1, lx: 1.9, ly: 1.1 }, 1, () => [X, 4.0], () => fx('pega')); await leva(c, X, -1.25, 0.8, 0.3, 0.95); fx('pousa'); brilho(J, X, 1, 10); rafa.humor = 'ri'; await J.narra('Shhh! Boa noite, monstrão!');
}

async function festa(J) {
  let R, D, m; const { rafa, sofia: so } = J; await J.pagina(() => { rua(J, []); m = caras(J, ['monstro-ri'], 3.4, -0.75, { s: 0.80, ordem: 40 }); R = boneco(J, -0.4, -0.95, { s: 0.80 }); sobeNele(J, R); so.poe(J.cena, -3.7, -0.8, 1.25); D = caes(J, -2.9, -1.3, 4.6); D[0].userData.olha = 0.8; D[1].userData.olha = -0.8; olha(J); J.cam.pe = -1.95; toca('festa'); });
  await J.narra('O monstrão acordou feliz e virou amigo!'); J.narra('Toca pro robô dançar!'); await toques(J, { get x() { return R.x; }, y: 1.4, lx: 3, ly: 3 }, [4, 0.85], () => [R.x, 1.3], (k) => { fx(k % 2 ? 'boing' : 'buzina'); const e = k % 2 ? 1 : -1; anima(0.7, (q, u) => { R.pula = Math.sin(Math.PI * u) * 0.5; R.abre = 0.3 + Math.sin(Math.PI * u) * 1.5; m.gira = Math.sin(u * Math.PI * 2) * 0.1 * e; m.y = -0.75 + Math.abs(Math.sin(u * Math.PI * 2)) * 0.25; }); so.alegra(1.2); feliz(D); D.forEach((d) => pulinho(d, 0.35)); J.confete(acaso(-3, 3), 8); });
  await espera(0.8); rafa.humor = 'ri'; so.alegra(9); await fimDeFesta(J, 'Quem é forte ajuda todo mundo!', 'Fim! Tchau, tchau, robô!');
}
