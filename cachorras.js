// Super Paçoca e Super Panqueca: ossinho mágico, voo da Paçoca, superfaro da Panqueca e a nuvem ranzinza que só queria cosquinha.
import { anima, espera, estala, murcha, treme, pulinho } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { abreCao, vesteCao } from './fantasia.js';
import { O, comodo, olha, leva, poe, caes, gotas, fimDeFesta } from './comodo.js';
import { brilho, fumaca, rua, feliz, calmo, caras, viagem } from './super.js';

const COR = ['#ef4a4a', '#7a4fc9'];
export async function cachorras(J) { await abreCao(); await magia(J); await paocaVoa(J); await faro(J); await nuvem(J); await festa(J); }
const vento = (J, D) => J.vive((t) => D.forEach((d, i) => { if (d.capa) d.capa.rotation.x = Math.sin(t * (d.userData.voando ? 13 : 4) + i) * 0.06 - (d.userData.voando ? 0.05 : 0); }));
const equipe = (J, x, y = -0.55, d = 1.8, roupa = true) => { const D = caes(J, x, y, d); if (roupa) D.forEach((g, i) => vesteCao(g, COR[i])); vento(J, D); return D; };

async function magia(J) {
  let D; const { rafa } = J; await J.pagina(() => { rua(J, [['arvore', 4.6, 0.1, 1.05, 18]]); rafa.poe(-3.2, -0.55, 0.7); D = equipe(J, 0.4, -0.55, 2.0, false); D.forEach((d) => { d.userData.olha = -0.8; }); olha(J); toca('feliz'); });
  feliz(D); fx('au'); await J.narra('O Rafinha brincava com a Paçoca e a Panqueca!'); calmo(D); const o = O('ossinho', 7, 6, { s: 1.25, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(o); fx('assobio'); D.forEach((d) => { d.userData.olha = 0.3; }); await anima(1.1, (k) => { o.position.set(7 - 5.6 * k, 6 - 3.2 * k, 0); o.rotation.z = -k * 6.28; brilho(J, o.position.x + 0.5, o.position.y + 0.4, 1); }, 'sai'); J.estrelas(1.4, 2.8, 12); fx('plim');
  J.vive((t) => { if (!o.foi) { o.position.y = 2.8 + Math.sin(t * 2.4) * 0.12; o.rotation.z = Math.sin(t * 2) * 0.15; } }); await J.narra('Olha! Um ossinho mágico caiu do céu!'); J.narra('Toca no ossinho!'); await toques(J, { x: 1.4, y: 2.8, lx: 1.4, ly: 1.2 }, 1, () => [1.4, 2.7], () => fx('pega')); o.foi = true; await leva(o, 1.4, 0.9, 0.5, 0.6, 0.7); fx('puf'); murcha(o); fumaca(J, 1.4, 0.4, 20, 1.6);
  D.forEach((d, i) => { vesteCao(d, COR[i]); pulinho(d, 0.7); }); fx('vitoria'); J.confete(1.4, 22); feliz(D); rafa.humor = 'festa'; fx('au'); await J.narra('Super Paçoca e Super Panqueca!'); await J.narra('A Paçoca voa! E a Panqueca tem superfaro!');
}

async function paocaVoa(J) {
  let so, V, d, u; const { rafa, cam } = J, FIM = 24; await J.pagina(() => { rua(J); rafa.poe(-0.6, -0.55, 0.5); so = J.sofia.poe(J.cena, -2.8, -0.65, 1.25, 'chora'); [d] = equipe(J, 1.4, -0.55, 1.9); olha(J); toca('ninar'); }); fx('chora'); await J.narra('A Sofia está triste. O ursinho dela voou pra nuvem!');
  await J.pagina(() => {
    comodo(J, 'cidade'); d = figura('caramelo', 0, 1.2, { s: 1.15, sombra: false }); d.userData.voando = 1; d.userData.olha = 1.15; J.chao.add(d); vesteCao(d, COR[0]); vento(J, [d]); J.chao.add(O('nuvem-luz', FIM + 2.6, 1.0, { s: 1.0, ordem: 40 })); u = O('ursinho', FIM + 2.6, 1.55, { s: 0.7, ordem: 41 }); J.chao.add(u); rafa.poe(-40, 0, 0); olha(J, 1.6, 10.4, 7.2); toca('corre'); cam.segue = () => Math.min(V.x + 1.6, FIM + 1.2);
    viagem(J, { fim: FIM, item: 'ossinho', s: 0.75, noAr: 0.9, onde: (q, t) => { V = q; d.position.set(q.x, q.y + Math.sin(t * 2.6) * 0.08, -0.4); d.rotation.z = q.vy * 0.06; } }).then((q) => { V = q; });
  });
  J.narra('Voa, Paçoca! Toca pra voar!'); await V.vai('pulo'); d.userData.feliz = true; fx('au'); u.renderOrder = 100; await leva(u, FIM + 1.0, 2.2, 0.5, 0.4, 0.6); J.estrelas(FIM + 1, 2.4, 12); fx('vitoria'); coracoes(J, FIM + 1, 2.6, 8); await J.narra('Ela pegou o ursinho! Muito bem, Paçoca!');
}

async function faro(J) {
  let D, M; const { rafa } = J, X = [-1.0, 1.4, 3.8]; await J.pagina(() => { rua(J); M = X.map((x, i) => { const y = -0.75 - (i % 2) * 0.15, m = O('moita', x, y, { s: 0.95, ordem: 60 + i }), o = O(['bolinha-tenis', 'patinho', 'carrinho'][i], x, y + 0.15, { s: [1.0, 0.75, 0.7][i], ordem: 50 + i }); J.chao.add(o, m); o.visible = false; return { o: m, tem: o, x, y: y + 0.55 }; }); D = equipe(J, -4.6, -0.35, 1.7); D[0].position.x = -4.9; D[1].position.x = -3.2; rafa.poe(-6.2, -0.3, 0.8); olha(J); toca('corre'); });
  D[1].userData.feliz = true; fx('fareja'); await J.narra('Os brinquedos sumiram! Fareja, Panqueca!'); D[1].userData.feliz = false; let vez = Promise.resolve(); J.narra('Toca nas moitas pra achar os brinquedos!');
  await todas(J, M, (k, i) => (vez = vez.then(async () => { const d = D[1], a = d.position.x, b = k.x - 1.55; d.userData.olha = undefined; await anima(Math.max(0.25, Math.abs(b - a) / 5), (q) => { d.position.x = a + (b - a) * q; }, 'reto'); d.userData.olha = 1.1; fx('fareja'); treme(k.o, 0.12, 0.6); for (let j = 0; j < 7; j++) J.ped.solta('folha', k.x + acaso(-0.6, 0.6), k.y + 0.4, { vx: acaso(-1.4, 1.4), vy: acaso(1.5, 3), vida: 0.9, s: 0.6 }); await espera(0.4); k.tem.visible = true; k.tem.renderOrder = 100 + i; fx('au'); pulinho(d, 0.3); await leva(k.tem, k.x, k.y + 1.0, 0.45, 0.9); J.estrelas(k.x, k.y + 1.4, 9); })), 1.1);
  feliz(D); D[1].userData.olha = -0.4; fx('vitoria'); J.confete(1.4, 16); await J.narra('Que superfaro! Achou tudo!');
}

async function nuvem(J) {
  let D, n, ar, chove = true; const { rafa } = J, X = 1.3; await J.pagina(() => { rua(J, []); ar = O('arco-iris', 0.4, 0.5, { s: 1.0, ordem: 8 }); ar.visible = false; J.chao.add(ar); n = caras(J, ['nuvem-brava', 'nuvem-chorosa', 'nuvem-feliz'], X, 2.35, { s: 1.0, ordem: 60 }); D = equipe(J, -2.2, -0.75, 2.0); D.forEach((d) => { d.userData.olha = 0.6; }); rafa.poe(-3.9, -0.5, 0.6); olha(J, 0.1, 11, 7.6); toca('lobo'); J.vive((t) => { n.x = X + Math.sin(t * 1.3) * 0.25; if (chove && Math.random() < 0.5) J.ped.solta('gota', n.x + acaso(-1.2, 1.2), n.y + 0.4, { vx: 0, vy: -2, vida: 0.9, s: 0.7 }); }); });
  fx('zabumba'); J.cam.treme = 0.4; await J.narra('Ih! A Nuvem Ranzinza está molhando todo mundo!'); n.mostra('nuvem-chorosa'); await J.narra('Ela está brava porque ninguém brinca com ela!');
  const p = D[0]; J.narra('Faz cosquinha na nuvem! Toca nela!'); p.userData.voando = 1; const a = p.position.x, b = p.position.y; anima(0.8, (k) => { p.position.set(a + (X - 2.3 - a) * k, b + (2.3 - b) * k, -0.3); }); await toques(J, { x: X, y: 3.2, lx: 1.8, ly: 1.3 }, [4, 0.7], () => [X, 3.1], (k) => { fx('risada'); treme(n.P['nuvem-chorosa'], 0.1, 0.4); brilho(J, X, 3.2, 6); anima(0.4, (q, u) => { n.gira = Math.sin(u * Math.PI * 4) * 0.12; }); if (k === 2) n.mostra('nuvem-feliz'); if (k === 3) chove = false; }); await espera(0.6);
  ar.visible = true; const topo = ar.position.y; anima(1.0, (k) => { ar.scale.set(k, k, 1); ar.position.y = topo; }, 'sai'); fx('estrela'); toca('feliz'); anima(0.8, (k) => { p.position.y = 2.3 + (b - 2.3) * k; p.position.x = X - 2.3 + (a - X + 2.3) * k; }).then(() => { p.userData.voando = 0; }); feliz(D); rafa.humor = 'festa'; coracoes(J, X, 3.6, 12); await J.narra('Ela deu risada e fez um arco-íris!');
}

async function festa(J) {
  let D, n; const { rafa, sofia: so } = J, X = -0.1; await J.pagina(() => { rua(J, []); J.chao.add(O('arco-iris', 0, 0.6, { s: 1.05, ordem: 8 })); n = caras(J, ['nuvem-feliz'], 3.7, 2.7, { s: 0.75, ordem: 12 }); J.vive((t) => { n.y = 2.7 + Math.sin(t * 1.7) * 0.12; }); D = equipe(J, -1.9, -1.0, 3.7); D[0].userData.olha = 0.7; D[1].userData.olha = -0.7; rafa.poe(X, -0.45, 0); so.poe(J.cena, -4.1, -0.7, 1.25); J.chao.add(O('ursinho', -3.0, -1.1, { s: 0.55, ordem: 62 })); olha(J); J.cam.pe = -1.95; toca('festa'); });
  J.narra('Um ossinho pra cada superamiga! Toca nos ossinhos!'); const L = [-0.95, 0.75].map((x, i) => { const o = poe(J, 'ossinho', x, 3.0, { s: 1.0, py: 0.5, modo: 'frente', ordem: 20 + i }); J.vive((t) => { if (!o.foi) o.position.y = 3.0 + Math.sin(t * 2.2 + i) * 0.1; }); return { o, x, y: 3.0 }; });
  await todas(J, L, async (k, i) => { k.o.foi = true; fx('pega'); const d = D[i]; await leva(k.o, d.position.x + (i ? -0.6 : 0.6), 0.1, 0.7, 0.8, 0.5); fx('nhac'); murcha(k.o); d.userData.feliz = true; pulinho(d, 0.5); coracoes(J, d.position.x, 1.4, 7); fx('au'); }, 1.2); rafa.humor = 'festa'; so.alegra(12); await fimDeFesta(J, 'Quem tem uma cachorra, tem uma heroína em casa!', 'Fim! Viva a Paçoca e a Panqueca!');
}
