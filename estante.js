// A estante: cada história é um livro grande. História nova = mais um item em LIVROS.
import * as THREE from 'three/webgpu';
import { openFolhas, peca, espera, ate, estala, pulinho } from './palco.js';
import { fx, toca } from './som.js';
import { U } from './tinta.js';
import { campo, aldeia, acaso } from './historia.js';
import { joao } from './joao.js';
import { chapeuzinho } from './chapeu.js';
import { joaoMaria } from './doces.js';
import { cachinhos } from './ursos.js';
import { CAPA } from './capas.js';
import { patinhoFeio } from './cisne.js';
import { tchauFralda } from './fralda.js';
import { boaNoite } from './noite.js';
import { banho } from './banho.js';
import { dentes } from './dentes.js';
import { medico } from './medico.js';
import { escola } from './escola.js';
import { dividir } from './dividir.js';
import { comer } from './comer.js';
import { heroi } from './heroi.js';
import { circo } from './circo.js';
import { zoo } from './zoo.js';
import { fazenda } from './fazenda.js';
import { aquario } from './aquario.js';


const LIVROS = [
  { id: 'circo', elenco: ['palhaco', 'elefante', 'leao'], folhas: ['rua', 'picadeiro', 'm-casa', 'm-circo'], capa: 'm-livro-circo', nome: 'Rafinha vai ao circo!', conta: circo, desenho: [['capa-circo', 0.02, 0.45, CAPA]] },
  { id: 'zoo', elenco: ['elefante', 'leao'], folhas: ['zoo', 'm-casa', 'm-zoo'], capa: 'm-livro-zoo', nome: 'Rafinha vai ao zoológico!', conta: zoo, desenho: [['capa-zoo', 0.02, 0.45, CAPA]] },
  { id: 'fazenda', elenco: ['vaca', 'galinha', 'amarelo', 'ponei', 'leitoa', 'caramelo', 'tigrada'], folhas: ['fazenda', 'm-casa', 'm-fazenda'], capa: 'm-livro-fazenda', nome: 'Rafinha vai à fazenda!', conta: fazenda, desenho: [['capa-fazenda', 0.02, 0.45, CAPA]] },
  { id: 'aquario', folhas: ['aquario', 'mar', 'm-casa', 'm-aquario'], capa: 'm-livro-aquario', nome: 'Rafinha e Sofia no aquário!', conta: aquario, desenho: [['capa-aquario', 0.02, 0.45, CAPA]] },
  { id: 'heroi', elenco: ['vagalume', 'guaxi', 'bolao', 'caramelo', 'tigrada'], folhas: ['rua', 'cidade', 'm-casa', 'm-heroi'], capa: 'm-livro-heroi', nome: 'Rafinha e o Capitão Vaga-Lume!', conta: heroi, desenho: [['capa-heroi', 0.02, 0.45, CAPA]] },
  { id: 'porquinhos', capa: 'livro-coral', nome: 'Os três porquinhos!', conta: aldeia, desenho: [['parede-tijolos', 0.02, 1.02, 0.37], ['telhado-tijolos', 0.02, 2.05, 0.37], ['capa-porquinhos', 0.02, 0.36, CAPA]] },
  { id: 'feijao', elenco: ['vaca', 'galinha', 'gigante'], capa: 'livro-verde', nome: 'João e o pé de feijão!', conta: joao, desenho: [['caule', -0.42, 0.42, 0.5], ['castelo', 0.16, 1.86, 0.2], ['chao-nuvem', 0.03, 1.62, 0.27], ['capa-gigante', 0.32, 0.40, CAPA]] },
  { id: 'chapeu', elenco: ['vovo', 'amarelo', 'bocao'], capa: 'livro-azul', nome: 'Chapeuzinho Vermelho!', conta: chapeuzinho, desenho: [['cesta', 0.02, 2.05, 0.62], ['capa-chapeu', -0.45, 0.45, CAPA], ['capa-lobo', 0.44, 0.45, CAPA]] },
  { id: 'doces', elenco: ['maria', 'bruxa'], capa: 'livro-roxo', nome: 'João e Maria!', conta: joaoMaria, desenho: [['casa-doce', 0.02, 1.3, 0.25], ['capa-maria', -0.46, 0.42, CAPA], ['capa-bruxa', 0.40, 0.42, CAPA]] },
  { id: 'ursos', elenco: ['papai', 'mamae', 'bebe', 'ovelha'], capa: 'livro-amarelo', nome: 'Cachinhos Dourados!', conta: cachinhos, desenho: [['capa-cachos', 0.02, 1.80, CAPA], ['capa-ursos', 0.02, 0.40, CAPA]] },
  { id: 'cisne', elenco: ['pata', 'amarelo', 'cinza', 'galinha', 'vaca', 'cisne'], capa: 'livro-turquesa', nome: 'O Patinho Feio!', conta: patinhoFeio, desenho: [['capa-cisne', 0.02, 1.62, CAPA], ['capa-cinza', -0.40, 0.42, CAPA], ['capa-amarelo', 0.48, 0.42, CAPA]] },
  { id: 'fralda', elenco: ['pai', 'mae'], capa: 'livro-laranja', nome: 'Tchau, fralda!', conta: tchauFralda, desenho: [['capa-trono', 0.02, 0.45, CAPA], ['coroa', 0.02, 2.42, 0.6]] },
  { id: 'noite', elenco: ['pai', 'mae'], capa: 'livro-noite', nome: 'Boa noite, Rafinha e Sofia!', conta: boaNoite, desenho: [['capa-dormem', 0.02, 0.50, CAPA], ['estrela', -0.55, 2.35, 0.55], ['estrela', 0.5, 2.6, 0.8]] },
  { id: 'banho', elenco: ['pai', 'mae'], folhas: ['banheiro', 'rua', 'brincar', 'm-casa', 'm-banho'], capa: 'm-livro-banho', nome: 'Hora do banho!', conta: banho, desenho: [['capa-banho', 0.02, 0.45, CAPA]] },
  { id: 'dentes', folhas: ['banheiro', 'm-casa', 'm-dentes'], capa: 'm-livro-dentes', nome: 'Vamos escovar os dentes!', conta: dentes, desenho: [['capa-dentes', 0.02, 0.45, CAPA]] },
  { id: 'comer', elenco: ['pai', 'mae'], folhas: ['cozinha', 'm-casa', 'm-comer'], capa: 'm-livro-comer', nome: 'Hora de comer!', conta: comer, desenho: [['capa-comer', 0.02, 0.45, CAPA]] },
  { id: 'escola', elenco: ['pai', 'mae', 'profe', 'ana', 'leo', 'nina'], folhas: ['rua', 'brincar', 'sala-aula', 'm-casa', 'm-escola'], capa: 'm-livro-escola', nome: 'Primeiro dia na escolinha!', conta: escola, desenho: [['capa-escola', 0.02, 0.45, CAPA]] },
  { id: 'dividir', folhas: ['brincar', 'm-casa', 'm-dividir'], capa: 'm-livro-dividir', nome: 'Rafinha e Sofia dividem!', conta: dividir, desenho: [['capa-dividir', 0.02, 0.45, CAPA]] },
  { id: 'medico', elenco: ['pai', 'medica'], folhas: ['consultorio', 'm-casa', 'm-medico'], capa: 'm-livro-medico', nome: 'Rafinha vai ao médico!', conta: medico, desenho: [['capa-medico', 0.02, 0.45, CAPA]] },
];
/** A fila passa para o lado: o livro do meio fica grande, os vizinhos aparecem um pouco menores. onde = livro que está no meio. */
let onde = 0, quer = 0, puxa = false; const fim = () => LIVROS.length - 1, prende = (v) => Math.min(fim(), Math.max(0, v)), passo = (pe) => (pe ? 3.95 : 3.3);
function arruma(l, pe) {
  const d = l.i - onde, m = Math.min(1, Math.abs(d)), s = pe ? 1.5 - 0.42 * m : 1.14 - 0.2 * m, y = pe ? -0.3 + 0.35 * m : -0.1 + 0.2 * m; l.x = (pe ? 0 : 1.0) + d * passo(pe); l.y = y + 1.7 * s; l.s = s; const some = pe ? 1 : Math.min(1, Math.max(0, 1.75 + d) * 2.5);
  l.g.visible = Math.abs(d) < 3.4 && some > 0; Object.assign(l.a, { x: l.g.visible && some > 0.5 ? l.x : 1e4, y: l.y, lx: 1.35 * s, ly: 1.75 * s }); if (l.g.userData.escolhido) return; l.g.position.set(l.x, y, 0); l.g.scale.setScalar(s); for (const c of l.g.children) c.userData.some = some;
}
async function estante(J, vira) {
  const monta = () => {
    J.limpa(); J.rafa.a.capuz(false); J.rafa.a.cachos(false); J.rafa.a.cueca(null); J.rafa.a.toalha(false); J.rafa.a.heroi(null); U.tom.value.set('#ffffff'); toca('feliz'); const chao = campo(J, -13, 13), lidas = J.lida(); J.cam.quadro(0.2, 11.6, 6.9, 0); J.vive((_, dt) => { const pe = J.cam.forma < 1; J.cam.x = pe ? 0 : 0.2; J.cam.larg = pe ? 8.4 : 11.6; if (!puxa) onde += (quer - onde) * -Math.expm1(-7 * dt); for (const l of J.livros) arruma(l, pe); }); J.rafa.poe(-5.0, -0.5, 0.4); J.rafa.humor = 'tchau';
    J.livros = LIVROS.map((l, i) => {
      const g = new THREE.Group(); g.add(peca(l.capa, 0, 0, { ordem: 70 }), ...l.desenho.map(([n, a, b, s], k) => peca(n, a, b, { s, ordem: 71 + k }))); if (lidas.includes(l.id)) g.add(peca('estrela', 1.05, 3.15, { s: 1.5, py: 0.5, ordem: 79 })); chao.add(g);
      J.vive((t) => { if (!g.userData.escolhido) g.rotation.z = Math.sin(t * 1.5 + i * 2) * 0.022; }); return { ...l, g, i, a: {} };
    });
    // Abre deslizando até o livro da vez: assim já se vê que a fila anda.
    const novo = LIVROS.findIndex((l) => !lidas.includes(l.id)); quer = J.ondeLivro ?? Math.max(0, novo); onde = quer + (quer < fim() - 1 ? 1.6 : -1.6); puxa = false; const setas = () => { document.querySelector('#antes').hidden = quer <= 0; document.querySelector('#depois').hidden = quer >= fim(); }; setas();
    J.mostra = (i) => { const a = quer; quer = prende(i); if (quer !== a) fx('folha'); setas(); }; J.passa = (n) => J.mostra(quer + n); let de = 0;
    J.arrasta = { move: (dx) => { if (!puxa) { puxa = true; de = Math.round(onde); } onde = Math.min(fim() + 0.4, Math.max(-0.4, onde - dx / passo(J.cam.forma < 1))); }, solta: (v) => { puxa = false; const p = passo(J.cam.forma < 1), vai = Math.round(onde - v * 0.16 / p); J.mostra(vai === de && Math.abs(onde - de) > 0.18 ? de + Math.sign(onde - de) : vai); } };
    for (const l of J.livros) arruma(l, J.cam.forma < 1);
    J.enfeite(J.rafa, () => { J.rafa.humor = 'festa'; fx('estrela'); J.estrelas(J.rafa.x, 2.6, 5); espera(2).then(() => { J.rafa.humor = 'tchau'; }); });
    document.querySelector('#titulo').hidden = false; document.body.classList.add('capa'); J.naEstante = true;
  };
  if (vira) await J.pagina(monta); else monta();
  let livro = null; const a = J.livros.map((l) => J.alvo(l.a, () => { if (livro) return; livro = l; }));
  J.dica(() => { const l = J.livros[quer]; return [l.x + 0.3, l.y - 0.2]; });
  await ate(() => livro); a.forEach((k) => k.fora()); J.dica(null); J.arrasta = null; J.naEstante = false; J.ondeLivro = quer = livro.i; document.body.classList.remove('capa'); livro.g.userData.escolhido = true; J.rafa.humor = 'festa';
  await ate(() => navigator.userActivation?.hasBeenActive ?? true, 1.2); fx('vitoria'); pulinho(livro.g, 0.5); estala(livro.g, 0.6); J.estrelas(livro.x, livro.y + 0.6, 12); for (let i = 0; i < 6; i++) J.ped.solta('coracao', livro.x + acaso(-1, 1), livro.y + 1.2, { vy: 2, g: 0, vida: 1.2 }); await Promise.all([J.elenco(livro.elenco), openFolhas(...(livro.folhas ?? [])), J.narra(livro.nome)]); return livro;
}
/** O livro inteiro: escolhe, ouve, e no fim repete ou volta para a estante. */
export async function livro(J) { for (let vira = false; ; vira = true) { const l = await estante(J, vira); do { await l.conta(J); J.lida(l.id); } while ((await J.fim()) === '#denovo'); } }
