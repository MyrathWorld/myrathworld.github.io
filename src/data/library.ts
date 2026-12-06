// Conteúdo editorial da home. Textos de história vindos do site anterior e do protótipo aprovado;
// nada aqui cria cânone novo. Os capítulos em si vêm da coleção `books` (src/content/books).
import type { IconName } from './icons';

export type Book = {
  id: string;
  title: string;
  tag: string;
  tagTone: 'primary' | 'secondary' | 'tertiary';
  description: string;
  stats: string[];
  status: 'blog' | 'autor';
  cover?: { src: string; alt: string; position?: string };
  start?: string; // primeiro capítulo publicado no blog
  pdf?: string;
  note?: string;
};

export const books: Book[] = [
  {
    id: 'bosque',
    title: 'O Bosque do Adeus',
    tag: 'Amostra literária · v0.1',
    tagTone: 'secondary',
    description: 'Korvus, o Clã Morthis e Zerakhan em uma história sobre o direito dos mortos ao descanso — e sobre o que acontece quando o coração de um Primordial se torna um prêmio.',
    stats: ['Prólogo + 4 capítulos + epílogo', '22 páginas'],
    status: 'blog',
    cover: { src: '/assets/gaia-korvus-oficial.webp', alt: 'Gaia e Korvus no Bosque do Adeus — visual oficial' },
    start: '/leitura/bosque/prologo/',
    pdf: '/biblioteca/o-bosque-do-adeus-amostra.pdf',
    note: 'Completo no blog',
  },
  {
    id: 'gaia',
    title: 'Gaia — O Coração de Myrath',
    tag: 'Contos dos Guardiões · Livro I',
    tagTone: 'primary',
    description: 'Da origem de Gaia à Grande Guerra, de Asterion ao encontro com Vorath e ao retorno ao Bosque do Adeus. A história completa da Guardiã que aprende que amar a vida também significa aceitar a despedida.',
    stats: ['Prólogo + 9 capítulos + epílogo', '80 páginas'],
    status: 'blog',
    cover: { src: '/assets/hero-bosque-grande-arvore.webp', alt: 'A Grande Árvore atravessada pelos fluxos de Nythra' },
    start: '/leitura/gaia/prologo/',
    pdf: '/biblioteca/gaia-o-coracao-de-myrath.pdf',
    note: 'Completo no blog',
  },
  {
    id: 'zerakhan',
    title: 'Zerakhan — O Último Morthis',
    tag: 'v0.1 · em leitura do autor',
    tagTone: 'tertiary',
    description: 'Doze capítulos, da formação familiar à aprendizagem inicial após o pacto.',
    stats: ['12 capítulos', '58 páginas'],
    status: 'autor',
    cover: { src: '/assets/zerakhan-16.webp', alt: 'Zerakhan aos dezesseis anos diante do Núcleo de Korvus', position: '50% 30%' },
    note: 'Em breve no blog',
  },
  {
    id: 'aelar',
    title: 'Aelar e Vorath — Partes I a III',
    tag: 'v0.10 · Partes I a III',
    tagTone: 'tertiary',
    description: 'Antes das muralhas, o tempo de Cassian e a última noite de Asterion.',
    stats: ['Caps. 1–22 (de 31)', 'Volume único'],
    status: 'autor',
    note: 'Em breve no blog',
  },
  {
    id: 'vorath',
    title: 'Aelar e Vorath — Parte IV',
    tag: 'v0.10 · Parte IV',
    tagTone: 'tertiary',
    description: 'A vingança e as ruínas — depois da queda de Asterion, que transforma Aelar em Vorath.',
    stats: ['Caps. 23–31', 'Volume único'],
    status: 'autor',
    note: 'Em breve no blog',
  },
  {
    id: 'rhazkar',
    title: 'Rhazkar — Os Irmãos Noctis',
    tag: 'v0.4 · Primeiro arco',
    tagTone: 'tertiary',
    description: 'O dragão vermelho, Guardião da Vontade, não conhece descanso. Orgulhoso e faminto por batalhas à sua altura, Rhazkar mede o mundo pela força de quem ousa enfrentá-lo — até cruzar o caminho de dois irmãos cuja vontade não se curva. É ao lado deles que o Guardião mais indomável de Myrath descobre que firmar um pacto é mais difícil do que vencer.',
    stats: ['13 capítulos', '128 páginas'],
    status: 'autor',
    note: 'Em breve no blog',
  },
];

export type Guardian = {
  id: string; name: string; role: string; tone: 'primary' | 'secondary' | 'tertiary';
  text: string; quote: string; portrait?: { src: string; alt: string };
};

export const guardians: Guardian[] = [
  {
    id: 'gaia', name: 'Gaia', role: 'A Guardiã da Vida', tone: 'primary',
    text: 'Nascida sob a Grande Árvore, Gaia desperta sentindo os ritmos de toda criatura. Sua ligação com a vida aparece na pele marcada como madeira, nos ramos delicados entre os cabelos e na forma como a Nythra responde ao seu toque.',
    quote: '“A vida não pode ser ordenada. Pode ser ajudada.”',
    portrait: { src: '/assets/gaia-individual-oficial.webp', alt: 'Gaia no Bosque do Adeus com um pequeno pássaro azul' },
  },
  {
    id: 'korvus', name: 'Korvus', role: 'O Guardião das Almas', tone: 'secondary',
    text: 'Em sua forma humana, Korvus recebe famílias sem transformar o luto em medo. Os olhos dourados, as escamas discretas e a aura do dragão negro revelam a verdadeira natureza do Primordial que protege o direito de descansar.',
    quote: '“Nenhuma alma será impedida de partir.”',
    portrait: { src: '/assets/korvus-individual-oficial-v2.webp', alt: 'Korvus em forma humana envolvido pela aura de um dragão negro' },
  },
  {
    id: 'rhazkar', name: 'Rhazkar', role: 'O Guardião da Vontade', tone: 'tertiary',
    text: 'O dragão vermelho, Guardião da Vontade, não conhece descanso. Orgulhoso e faminto por batalhas à sua altura, Rhazkar mede o mundo pela força de quem ousa enfrentá-lo — até cruzar o caminho de dois irmãos cuja vontade não se curva. É ao lado deles que o Guardião mais indomável de Myrath descobre que firmar um pacto é mais difícil do que vencer.',
    quote: '“Guildor nunca vira o dragão de perto. Tinha visto o tamanho de sua sombra.”',
  },
];

export const lore: { n: string; icon: IconName; title: string; text: string }[] = [
  { n: '01', icon: 'spark', title: 'Nythra', text: 'A magia que permeia ar, chuva, pedra, seiva e sangue. Cada ser interage com ela de maneira diferente: por reservas internas, manipulação do ambiente ou absorção para fortalecer o corpo. Grandes feitos cobram um preço do fluxo do mundo.' },
  { n: '02', icon: 'tree', title: 'A Grande Árvore', text: 'Um coração silencioso no centro do mundo. Suas raízes atravessam a pedra; sob seus galhos, Gaia deu o primeiro suspiro e os povos élficos aprenderam a viver sem ferir o fluxo da vida.' },
  { n: '03', icon: 'grave', title: 'O Bosque do Adeus', text: 'Um lugar onde a morte recebe beleza. Famílias chegam para uma última despedida, os Morthis preservam os túmulos e Korvus garante que nenhuma alma seja transformada em instrumento.' },
  { n: '04', icon: 'tower', title: 'Asterion', text: 'Um reino de academias, jardins e estudo disciplinado da Nythra. A queda de Asterion transforma Aelar — professor, pai e arquimago — em Vorath, uma existência marcada pela perda, pela absorção de almas e pelo dever de guardar as ruínas.' },
  { n: '05', icon: 'shield', title: 'Deuses e Primordiais', text: 'Os deuses mantêm o equilíbrio por meio de bênçãos e pactos. Os sete Primordiais são materializações de Nythra ligadas a biomas e funções do mundo. Nem todos são dragões: sua natureza acompanha aquilo que protegem.' },
  { n: '06', icon: 'people', title: 'O legado dos Morthis', text: 'Desde a primeira alma, o clã cuida dos túmulos, das despedidas e da defesa do Bosque. Após a morte de Korvus, guarda também seu Núcleo. Para Zerakhan, proteger esse legado passa a exigir uma escolha que ameaça sua própria identidade.' },
  { n: '07', icon: 'hourglass', title: 'Vorath, o Esquecido', text: 'Antes Aelar, professor, marido de Lyra e pai de Elena. A queda de Asterion diante de Vhar-Kor o transforma, mas não apaga sua rejeição à necromancia: absorver almas é sua maldição; reanimar corpos continua sendo uma violação que ele repudia.' },
  { n: '08', icon: 'core', title: 'O preço do Núcleo', text: 'O poder herdado de Korvus permite a Zerakhan comandar os mortos. Cada uso, porém, aproxima o retorno do dragão através de seu corpo. O que pode proteger Myrath também pode consumir quem escolheu carregá-lo.' },
];

export const toneText = { primary: 'text-primary', secondary: 'text-secondary', tertiary: 'text-tertiary' } as const;
