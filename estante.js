// A estante: cada história é um livro. História nova = mais um item em LIVROS.
import * as THREE from 'three/webgpu';
import { avulsa, openFolhas, peca, faixa, anima, espera, ate } from './palco.js';
import { fx, toca } from './som.js';
import { U } from './tinta.js';
import { aldeia, acaso } from './historia.js';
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
import { aranha } from './aranha.js';
import { cachorras } from './cachorras.js';
import { robo } from './robo.js';
import { gigantao } from './gigantao.js';
import { velocista } from './velocista.js';
import { gelofogo } from './gelofogo.js';
import { supersofia } from './supersofia.js';
import { escolaherois } from './escolaherois.js';
import { bombeiro } from './bombeiro.js';
import { musicos } from './musicos.js';
import { ruiva } from './ruiva.js';
import { cabritos } from './cabritos.js';
import { nabo } from './nabo.js';
import { festaceu } from './festaceu.js';
import { biscoito } from './biscoito.js';
import { lebre } from './lebre.js';
import { leaorato } from './leaorato.js';
import { pinoquio } from './pinoquio.js';
import { saci } from './saci.js';
import { curupira } from './curupira.js';
import { branca } from './branca.js';
import { cinderela } from './cinderela.js';
import { belafera } from './belafera.js';
import { rapunzel } from './rapunzel.js';
import { aurora } from './aurora.js';
import { aladim } from './aladim.js';
import { sereia } from './sereia.js';
import { peter } from './peter.js';
import { neve } from './neve.js';
import { encantado } from './encantado.js';


const LIVROS = [
  { id: 'branca', elenco: ['branca', 'rainha', 'cacador', 'lebre', 'cabritinho', 'rato', 'vovo', 'principe', 'anao'], folhas: ['salao', 'floresta', 'cozinha', 'brincar', 'caverna', 'm-casa', 'm-branca', 'm-castelo'], capa: 'm-livro-branca', nome: 'Branca de Neve!', conta: branca, desenho: [['capa-branca', 0.02, 0.45, CAPA]] },
  { id: 'cinderela', elenco: ['irma', 'cinderela', 'madrasta', 'rato', 'ponei', 'rei', 'principe', 'fada'], folhas: ['cozinha', 'brincar', 'jardim', 'vila', 'salao', 'm-casa', 'm-castelo', 'm-cinderela'], capa: 'm-livro-cinderela', nome: 'Cinderela!', conta: cinderela, desenho: [['capa-cinderela', 0.02, 0.45, CAPA]] },
  { id: 'belafera', elenco: ['gepeto', 'bela', 'ponei', 'galinha', 'fera', 'gato', 'rato', 'lebre', 'principe', 'clara', 'cacador', 'vovo', 'leo'], folhas: ['vila', 'floresta', 'biblioteca', 'salao', 'm-casa', 'm-belafera', 'm-castelo', 'm-livros'], capa: 'm-livro-belafera', nome: 'A Bela e a Fera!', conta: belafera, desenho: [['capa-belafera', 0.02, 0.45, CAPA]] },
  { id: 'rapunzel', elenco: ['rainhamae', 'rei', 'bruxa', 'principe', 'ponei', 'lebre', 'rapunzel', 'maria', 'leo', 'nina', 'galinha'], folhas: ['jardim', 'floresta', 'vila', 'ceu-noite', 'salao', 'm-casa', 'm-castelo', 'm-rapunzel'], capa: 'm-livro-rapunzel', nome: 'Rapunzel!', conta: rapunzel, desenho: [['capa-rapunzel', 0.02, 0.45, CAPA]] },
  { id: 'aurora', elenco: ['rainhamae', 'rei', 'bruxa', 'aurora', 'vovo', 'gato', 'dragao', 'fada'], folhas: ['salao', 'floresta', 'nuvens', 'jardim', 'm-casa', 'm-aurora', 'm-castelo'], capa: 'm-livro-aurora', nome: 'A Bela Adormecida!', conta: aurora, desenho: [['capa-aurora', 0.02, 0.45, CAPA]] },
  { id: 'aladim', elenco: ['aladim', 'princesa', 'mago', 'rei', 'genio'], folhas: ['deserto', 'caverna', 'ceu-noite', 'm-casa', 'm-aladim', 'm-castelo'], capa: 'm-livro-aladim', nome: 'Aladim!', conta: aladim, desenho: [['capa-aladim', 0.02, 0.45, CAPA]] },
  { id: 'sereia', elenco: ['tritao', 'sereia', 'principe'], folhas: ['reino-mar', 'mar', 'mar-alto', 'm-casa', 'm-castelo', 'm-sereia'], capa: 'm-livro-sereia', nome: 'A Pequena Sereia!', conta: sereia, desenho: [['capa-sereia', 0.02, 0.45, CAPA]] },
  { id: 'peter', elenco: ['wendy', 'leo', 'maria', 'gato', 'peter', 'gancho', 'pirata', 'vovo', 'fada', 'nina', 'dudu', 'ana'], folhas: ['brincar', 'ceu-noite', 'floresta', 'mar-alto', 'm-casa', 'm-castelo', 'm-peter'], capa: 'm-livro-peter', nome: 'Peter Pan!', conta: peter, desenho: [['capa-peter', 0.02, 0.45, CAPA]] },
  { id: 'neve', elenco: ['gerda', 'kai', 'vovo', 'gato', 'rena', 'lebre', 'urubu', 'gelada'], folhas: ['terra-neve', 'cozinha', 'palacio-gelo', 'm-casa', 'm-castelo', 'm-neve'], capa: 'm-livro-neve', nome: 'A Rainha da Neve!', conta: neve, desenho: [['capa-neve', 0.02, 0.45, CAPA]] },
  { id: 'encantado', elenco: ['gato', 'mago', 'galinha', 'cinderela', 'rato', 'aladim', 'princesa', 'branca', 'anao', 'fera', 'bela', 'dragao', 'peter', 'wendy', 'rapunzel', 'genio', 'fada'], folhas: ['biblioteca', 'vila', 'salao', 'deserto', 'floresta', 'caverna', 'jardim', 'm-casa', 'm-castelo', 'm-encantado', 'm-livros'], capa: 'm-livro-encantado', nome: 'O livro encantado do Rafinha!', conta: encantado, desenho: [['capa-encantado', 0.02, 0.45, CAPA]] },
  { id: 'nabo', elenco: ['pai', 'mae', 'caramelo', 'tigrada', 'amarelo'], folhas: ['fazenda', 'm-casa', 'm-nabo'], capa: 'm-livro-nabo', nome: 'O nabo gigante!', conta: nabo, desenho: [['capa-nabo', 0.02, 0.45, CAPA]] },
  { id: 'festaceu', elenco: ['sapo', 'urubu', 'galo', 'pata', 'ruiva'], folhas: ['fazenda', 'nuvens', 'm-casa', 'm-festaceu'], capa: 'm-livro-festaceu', nome: 'A festa no céu!', conta: festaceu, desenho: [['capa-festaceu', 0.02, 0.45, CAPA]] },
  { id: 'biscoito', elenco: ['vovo', 'biscoito', 'gato', 'caramelo'], folhas: ['cozinha', 'fazenda', 'm-cabritos', 'm-casa', 'm-biscoito'], capa: 'm-livro-biscoito', nome: 'O homem-biscoito!', conta: biscoito, desenho: [['capa-biscoito', 0.02, 0.45, CAPA]] },
  { id: 'lebre', elenco: ['lebre', 'jabuti'], folhas: ['floresta', 'm-casa', 'm-lebre'], capa: 'm-livro-lebre', nome: 'A lebre e a tartaruga!', conta: lebre, desenho: [['capa-lebre', 0.02, 0.45, CAPA]] },
  { id: 'leaorato', elenco: ['leao', 'rato', 'elefante'], folhas: ['floresta', 'm-casa', 'm-leaorato'], capa: 'm-livro-leaorato', nome: 'O leão e o ratinho!', conta: leaorato, desenho: [['capa-leaorato', 0.02, 0.45, CAPA]] },
  { id: 'pinoquio', elenco: ['pinoquio', 'menino', 'gepeto', 'fada'], folhas: ['oficina', 'mar-alto', 'barriga', 'm-aquario', 'm-casa', 'm-pinoquio'], capa: 'm-livro-pinoquio', nome: 'Pinóquio!', conta: pinoquio, desenho: [['capa-pinoquio', 0.02, 0.45, CAPA]] },
  { id: 'saci', elenco: ['saci', 'gato', 'caramelo', 'tigrada'], folhas: ['floresta', 'm-casa', 'm-saci'], capa: 'm-livro-saci', nome: 'O Saci!', conta: saci, desenho: [['capa-saci', 0.02, 0.45, CAPA]] },
  { id: 'curupira', elenco: ['curupira', 'caramelo', 'tigrada', 'leitoa', 'gato'], folhas: ['floresta', 'm-casa', 'm-curupira'], capa: 'm-livro-curupira', nome: 'O Curupira!', conta: curupira, desenho: [['capa-curupira', 0.02, 0.45, CAPA]] },
  { id: 'musicos', elenco: ['burro', 'caramelo', 'gato', 'galo', 'guaxi', 'bolao'], folhas: ['fazenda', 'brincar', 'm-casa', 'm-musicos'], capa: 'm-livro-musicos', nome: 'Os músicos de Bremen!', conta: musicos, desenho: [['capa-musicos', 0.02, 0.45, CAPA]] },
  { id: 'ruiva', elenco: ['ruiva', 'gato', 'leitoa', 'pata'], folhas: ['fazenda', 'cozinha', 'm-casa', 'm-ruiva'], capa: 'm-livro-ruiva', nome: 'A galinha ruiva!', conta: ruiva, desenho: [['capa-ruiva', 0.02, 0.45, CAPA]] },
  { id: 'cabritos', elenco: ['cabritinho', 'cabrito', 'cabritao', 'trol'], folhas: ['fazenda', 'm-casa', 'm-cabritos'], capa: 'm-livro-cabritos', nome: 'Os três cabritinhos!', conta: cabritos, desenho: [['capa-cabritos', 0.02, 0.45, CAPA]] },
  { id: 'cachorras', elenco: ['caramelo', 'tigrada'], folhas: ['rua', 'cidade', 'm-casa', 'm-cachorras'], capa: 'm-livro-cachorras', nome: 'Super Paçoca e Super Panqueca!', conta: cachorras, desenho: [['capa-cachorras', 0.02, 0.45, CAPA]] },
  { id: 'robo', elenco: ['caramelo', 'tigrada'], folhas: ['rua', 'cidade', 'brincar', 'm-casa', 'm-robo'], capa: 'm-livro-robo', nome: 'O robô do Rafinha!', conta: robo, desenho: [['capa-robo', 0.02, 0.45, CAPA]] },
  { id: 'gigantao', elenco: ['caramelo', 'tigrada'], folhas: ['rua', 'm-casa', 'm-gigantao'], capa: 'm-livro-gigantao', nome: 'Rafinha Gigante!', conta: gigantao, desenho: [['capa-gigantao', 0.02, 0.45, CAPA]] },
  { id: 'velocista', elenco: ['caramelo', 'tigrada', 'pai', 'mae'], folhas: ['rua', 'm-casa', 'm-velocista'], capa: 'm-livro-velocista', nome: 'O Super Velocista!', conta: velocista, desenho: [['capa-velocista', 0.02, 0.45, CAPA]] },
  { id: 'gelofogo', elenco: ['caramelo', 'tigrada', 'clara'], folhas: ['rua', 'm-casa', 'm-gelofogo'], capa: 'm-livro-gelofogo', nome: 'O Herói do Gelo e a Menina Foguinho!', conta: gelofogo, desenho: [['capa-gelofogo', 0.02, 0.45, CAPA]] },
  { id: 'supersofia', elenco: ['caramelo', 'tigrada', 'palhaco', 'elefante', 'pai', 'mae'], folhas: ['rua', 'brincar', 'm-casa', 'm-supersofia'], capa: 'm-livro-supersofia', nome: 'Super Sofia!', conta: supersofia, desenho: [['capa-supersofia', 0.02, 0.45, CAPA]] },
  { id: 'escolaherois', elenco: ['caramelo', 'tigrada', 'vagalume', 'dudu', 'clara', 'vovo'], folhas: ['rua', 'cidade', 'm-casa', 'm-escolaherois'], capa: 'm-livro-escolaherois', nome: 'Escola de Heróis!', conta: escolaherois, desenho: [['capa-escolaherois', 0.02, 0.45, CAPA]] },
  { id: 'bombeiro', elenco: ['caramelo', 'tigrada', 'vovo', 'medica'], folhas: ['rua', 'cidade', 'm-casa', 'm-bombeiro'], capa: 'm-livro-bombeiro', nome: 'Bombeiro Rafinha!', conta: bombeiro, desenho: [['capa-bombeiro', 0.02, 0.45, CAPA]] },
  { id: 'aranha', elenco: ['caramelo', 'tigrada', 'dudu', 'lagartixa'], folhas: ['rua', 'cidade', 'm-casa', 'm-aranha'], capa: 'm-livro-aranha', nome: 'Super Aranhinha!', conta: aranha, desenho: [['capa-aranha', 0.02, 0.45, CAPA]] },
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
// No app de instalar, o jogo do caminhão também mora na estante: em vez de contar uma história, ele abre outra página.
if (globalThis.CAMINHAO) LIVROS.unshift({ id: 'caminhao', vai: globalThis.CAMINHAO, abre: () => avulsa('capa-caminhao', 440, 604), capa: 'm-livro-velocista', nome: 'Caminhão da Reciclagem!', desenho: [['capa-caminhao', 0.09, 0.22, 0.74]] });
/** Estante por assunto: gavetas com desenho no alto e, embaixo, só os livros daquela gaveta, bem grandes. */
const TEMAS = [
  { capa: 'm-gaveta-encanto', nome: 'Era uma vez!', ids: ['branca', 'cinderela', 'belafera', 'rapunzel', 'aurora', 'aladim', 'sereia', 'peter', 'neve', 'encantado'] },
  { capa: 'm-gaveta-contos', nome: 'Contos de fadas!', ids: ['nabo', 'festaceu', 'biscoito', 'lebre', 'leaorato', 'pinoquio', 'saci', 'curupira', 'musicos', 'ruiva', 'cabritos', 'porquinhos', 'feijao', 'chapeu', 'doces', 'ursos', 'cisne'] },
  { capa: 'm-gaveta-herois', nome: 'Histórias de heróis!', ids: ['cachorras', 'robo', 'gigantao', 'velocista', 'gelofogo', 'supersofia', 'escolaherois', 'bombeiro', 'aranha', 'heroi'] },
  { capa: 'm-gaveta-casa', nome: 'Histórias do dia a dia!', ids: ['fralda', 'noite', 'banho', 'dentes', 'comer', 'escola', 'dividir', 'medico'] },
  { capa: 'm-gaveta-passeio', nome: 'Vamos passear!', ids: ['caminhao', 'circo', 'zoo', 'fazenda', 'aquario'] },
];
const temaDe = (i) => Math.max(0, TEMAS.findIndex((t) => t.ids.includes(LIVROS[i].id))), GRUPOS = TEMAS.map((_, t) => LIVROS.map((l, i) => i).filter((i) => temaDe(i) === t));
const LARG = 2.95, ALTO = 4.05, TOPO = 1.55, GAV = 2.25, MAIOR = Math.max(...GRUPOS.map((g) => g.length)) + 1; let quer = 0;
/** Quantos livros por prateleira deixam os livros maiores nesta tela. Sobra sempre um lugar para o Rafinha. */
function arranjo(forma) {
  let m = null; for (let r = 1; r <= 6; r++) { const c = Math.ceil(MAIOR / r), topo = forma < 1 ? TOPO * 2.2 : TOPO, h = Math.max(r * ALTO + topo + GAV, (c * LARG + 0.4) / forma); if (!m || h < m.h) m = { r, c, h, topo }; }
  const larg = m.h * forma; m.gs = Math.min(1.35, (larg - 0.5) / (TEMAS.length * LARG)); m.linha = Math.min(ALTO * 1.2, (m.h - m.topo - GAV * m.gs) / m.r); m.gav = m.linha < ALTO * 1.2 ? GAV * m.gs : Math.min(GAV * 1.6, m.h - m.topo - m.linha * m.r); m.topo = m.h - m.linha * m.r - m.gav; m.col = Math.min(LARG * 1.25, (larg - 0.4) / m.c); return m;
}
/** Lugar do livro k de n: as prateleiras ficam equilibradas, e a última deixa o canto da direita para o Rafinha. */
function lugar(m, k, n) {
  const usa = Math.min(m.r, Math.max(Math.ceil((n + 1) / m.c), Math.ceil(n / 3))), q = Array(m.r).fill(0); let falta = n; for (let r = 0; r < usa; r++) { q[r] = Math.min(m.c - (r === m.r - 1 ? 1 : 0), Math.ceil(falta / (usa - r))); falta -= q[r]; }
  let r = 0; while (k >= q[r]) k -= q[r++]; const vao = r === m.r - 1 ? -m.col / 2 : 0; return [(k - (q[r] - 1) / 2) * m.col + vao, m.linha * (m.r - 1 - r) + 0.34];
}
async function estante(J, vira) {
  let livro = null, tema = 0, muda = 0; for (const l of LIVROS) await l.abre?.(); let G;
  const escolhe = (i) => { quer = Math.min(LIVROS.length - 1, Math.max(0, i)); const t = temaDe(quer); if (t !== tema) { tema = t; muda = 1; } }, lidas = J.lida(), doTema = (t) => GRUPOS[t].find((i) => !lidas.includes(LIVROS[i].id)) ?? GRUPOS[t][0];
  const abreGaveta = (t) => { fx('folha'); G[t].pula = 1; if (t !== tema) escolhe(doTema(t)); document.body.classList.add('quieta'); J.narra(TEMAS[t].nome); };
  const monta = () => {
    J.limpa(); J.ceu(false); J.rafa.a.capuz(false); J.rafa.a.cachos(false); J.rafa.a.cueca(null); J.rafa.a.toalha(false); J.rafa.a.heroi(null); J.rafa.a.aranha(false); J.rafa.a.uniforme(null); J.rafa.a.capacete(false); J.rafa.tam = 1; U.tom.value.set('#ffffff'); toca('feliz');
    const { cam, rafa } = J, chao = (J.chao = J.camada(1)), tabuas = Array.from({ length: 6 }, () => peca('m-livro-prateleira', 0, 0, { py: 0.5, ordem: 60 })), topo = peca('m-livro-topo', 0, 0, { ordem: 61 });
    chao.add(faixa('estante-fundo', { x0: -38.4, x1: 38.4, y: -2, h: 45, passo: 19.2, ordem: 1 }), topo, ...tabuas); rafa.poe(0, 0, 0); rafa.humor = 'tchau'; rafa.semSombra = true;
    G = TEMAS.map((t, i) => { const o = peca(t.capa, 0, 0, { py: 0.5, ordem: 64 + i }); chao.add(o); return { o, a: {}, k: 1, pula: 0 }; }); J.gavetas = G;
    J.livros = LIVROS.map((l, i) => {
      const g = new THREE.Group(); g.add(peca(l.capa, 0, 0, { ordem: 70 }), ...l.desenho.map(([n, a, b, s], k) => peca(n, a, b, { s, ordem: 71 + k }))); if (lidas.includes(l.id)) g.add(peca('estrela', 1.05, 3.05, { s: 1.5, py: 0.5, ordem: 79 })); chao.add(g); return { ...l, g, i, tema: temaDe(i), a: {}, k: 1 };
    });
    let feito = 0, m; const arruma = (t, dt) => {
      if (feito !== cam.forma || muda) {
        if (muda) for (const l of J.livros) if (l.tema === tema) l.k = 0.55; muda = 0;
        feito = cam.forma; m = arranjo(feito); const larg = m.h * feito, s = m.gs; cam.quadro(0, 1, m.h, 0); cam.pe = Math.max(0, m.h - 7.5) * 0.36;
        tabuas.forEach((o, r) => { o.visible = r < m.r; o.position.y = r * m.linha + 0.18; o.scale.x = (larg + 1) / (o.userData.larg - 0.3); }); document.body.style.setProperty('--faixa', (m.topo / m.h * 100).toFixed(2) + 'vh'); topo.position.y = m.h - m.topo; topo.scale.set((larg + 1) / (topo.userData.larg - 0.3), (m.topo + 0.4) / topo.userData.alt, 1);
        G.forEach((q, i) => { q.x = (i - (G.length - 1) / 2) * Math.min(LARG * s * 1.12, (larg - 0.3) / G.length); q.y = m.h - m.topo - m.gav / 2; q.s = s * 0.92; Object.assign(q.a, { x: q.x, y: q.y, lx: 1.4 * s, ly: 1.0 * s }); });
        for (const l of J.livros) { l.g.visible = l.tema === tema; if (l.g.visible) [l.x, l.pe] = lugar(m, GRUPOS[tema].indexOf(l.i), GRUPOS[tema].length); else [l.x, l.pe] = [1e3, 0]; l.y = l.pe + 1.7; Object.assign(l.a, { x: l.x, y: l.y, lx: LARG * 0.46, ly: 1.75 }); }
        rafa.x = (m.c - 1) / 2 * m.col; rafa.y = 0.34;
      }
      // A gaveta aberta fica maior e mais para baixo; o livro da vez dá uns pulinhos e os outros esperam quietos.
      G.forEach((q, i) => { const e = i === tema; q.k += ((e ? 1.1 : 0.93) - q.k) * Math.min(1, dt * 9); q.pula = Math.max(0, q.pula - dt * 2.5); q.o.position.set(q.x, q.y + Math.sin(q.pula * Math.PI) * 0.15, 0); q.o.scale.setScalar(q.s * q.k); if (!livro) q.o.userData.some = e ? 1 : 0.86; });
      for (const l of J.livros) if (l !== livro && l.tema === tema) { const vez = l.i === quer && !livro; l.k += ((vez ? 1.07 : 1) - l.k) * Math.min(1, dt * 7); l.g.position.set(l.x, l.pe + (vez ? Math.abs(Math.sin(t * 3)) * 0.1 : 0), 0); l.g.scale.setScalar(l.k); l.g.rotation.z = vez ? Math.sin(t * 3) * 0.03 : 0; }
    };
    escolhe(J.ondeLivro ?? Math.max(0, LIVROS.findIndex((l) => !lidas.includes(l.id)))); J.mostra = escolhe; J.passa = (n) => { const t = (tema + n + TEMAS.length) % TEMAS.length; abreGaveta(t); }; J.vive(arruma); arruma(0, 0);
    J.enfeite(rafa, () => { rafa.humor = 'festa'; fx('estrela'); J.estrelas(rafa.x, rafa.y + 2.6, 5); espera(2).then(() => { rafa.humor = 'tchau'; }); });
    document.querySelector('#titulo').hidden = false; document.body.classList.add('capa'); J.naEstante = true;
  };
  if (vira) await J.pagina(monta); else monta();
  let toque = null; const a = [...J.livros.map((l) => J.alvo(l.a, () => { toque ??= l; })), ...G.map((q, i) => J.alvo(q.a, () => { if (!toque) abreGaveta(i); }))];
  J.dica(() => { const l = J.livros[quer]; return [l.x + 0.2, l.y - 0.1]; }, false, Infinity);
  await ate(() => toque); livro = toque; document.body.classList.remove('quieta'); a.forEach((k) => k.fora()); J.dica(null); J.naEstante = false; J.ondeLivro = quer = livro.i; J.rafa.humor = 'festa';
  // O livro escolhido vem para a frente, bem grande, e os outros ficam clarinhos.
  const { g } = livro, { cam } = J, x0 = g.position.x, y0 = g.position.y, s0 = g.scale.x, s1 = Math.min(cam.h * 0.70 / 3.6, cam.h * cam.forma * 0.80 / 2.8), y1 = cam.h * 0.54 - 1.75 * s1; document.querySelector('#titulo').classList.add('vai'); for (const c of g.children) c.renderOrder += 200;
  await ate(() => navigator.userActivation?.hasBeenActive ?? true, 1.2); fx('vitoria'); J.estrelas(livro.x, livro.y + 0.6, 12);
  const cresce = anima(0.7, (k, u) => { g.position.set(x0 * (1 - k), y0 + (y1 - y0) * k, 0); g.scale.setScalar(s0 + (s1 - s0) * k); g.rotation.z = Math.sin(Math.PI * u) * 0.12; for (const l of J.livros) if (l !== livro) for (const c of l.g.children) c.userData.some = 1 - 0.65 * k; for (const q of G) q.o.userData.some = 0.86 - 0.5 * k; }).then(() => { fx('estrela'); for (let i = 0; i < 8; i++) J.ped.solta('coracao', acaso(-3, 3), cam.h * 0.5 + acaso(-2, 2), { vy: 2.5, g: 0, vida: 1.2, s: 1.4 }); });
  if (livro.vai) { await cresce; J.lida(livro.id); addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); }); location.href = livro.vai; return new Promise(() => {}); }
  await Promise.all([cresce, J.elenco(livro.elenco), openFolhas(...(livro.folhas ?? [])), J.narra(livro.nome)]); document.body.classList.remove('capa'); return livro;
}
/** O livro inteiro: escolhe, ouve, e no fim repete ou volta para a estante. */
export async function livro(J) { for (let vira = false; ; vira = true) { const l = await estante(J, vira); do { await l.conta(J); J.lida(l.id); } while ((await J.fim()) === '#denovo'); } }
