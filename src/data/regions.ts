// Regiões do globo. Geografia provisória (posições, distâncias e relevo ainda a confirmar pelo autor).
// Removidos do protótipo: territórios inventados "em breve" e a camada de rotas, que não têm base nos textos.
export type Story = { meta: string; title: string; url?: string; external?: boolean };
export type Region = {
  key: string; name: string; lat: number; lon: number; nythra: number;
  hasCondensation: boolean; hasGuardian: boolean; auraColor: string;
  tag: string; title: string; guardian: string; desc: string;
  image?: string; stories: Story[];
};

export const regions: Region[] = [
  {
    key: 'arvore', name: 'Grande Árvore', lat: 0.08, lon: 0.0, nythra: 1.0, hasCondensation: true, hasGuardian: true, auraColor: '90, 240, 179',
    tag: 'Marco zero · Condensação principal de Nythra', title: 'A Grande Árvore', guardian: 'Guardiã: Gaia',
    desc: 'Um coração silencioso no centro do mundo. Suas raízes atravessam a pedra; sob seus galhos, Gaia deu o primeiro suspiro e os povos élficos aprenderam a viver sem ferir o fluxo da vida.',
    image: '/assets/hero-bosque-grande-arvore.webp',
    stories: [
      { meta: 'Gaia · Prólogo', title: 'O Primeiro Suspiro', url: '/leitura/gaia/prologo/' },
      { meta: 'Gaia · Capítulo I', title: 'A Primeira Despedida', url: '/leitura/gaia/capitulo-1/' },
      { meta: 'Gaia · Capítulo IV', title: 'O Coração do Mundo', url: '/leitura/gaia/capitulo-4/' },
    ],
  },
  {
    key: 'bosque', name: 'Bosque do Adeus', lat: -0.22, lon: 1.55, nythra: 0.85, hasCondensation: true, hasGuardian: true, auraColor: '245, 189, 88',
    tag: 'Ponto de condensação · Onde a morte recebe beleza', title: 'O Bosque do Adeus', guardian: 'Guardião: Korvus',
    desc: 'Um lugar onde a morte recebe beleza. Famílias chegam para uma última despedida, os Morthis preservam os túmulos e Korvus garante que nenhuma alma seja transformada em instrumento.',
    image: '/assets/gaia-korvus-oficial.webp',
    stories: [
      { meta: 'O Bosque do Adeus · Prólogo', title: 'O Último Abraço', url: '/leitura/bosque/prologo/' },
      { meta: 'O Bosque do Adeus · Capítulo I', title: 'Aqueles que vieram roubar os mortos', url: '/leitura/bosque/capitulo-1/' },
      { meta: 'Gaia · Capítulo II', title: 'O Bosque do Adeus', url: '/leitura/gaia/capitulo-2/' },
    ],
  },
  {
    key: 'asterion', name: 'Asterion', lat: 0.58, lon: -1.65, nythra: 0.9, hasCondensation: true, hasGuardian: false, auraColor: '255, 140, 82',
    tag: 'Alta concentração · Sem Guardião', title: 'Reino de Asterion', guardian: 'Reino de academias e jardins',
    desc: 'Um reino de academias, jardins e estudo disciplinado da Nythra. A queda de Asterion transforma Aelar — professor, pai e arquimago — em Vorath, uma existência marcada pela perda, pela absorção de almas e pelo dever de guardar as ruínas.',
    stories: [
      { meta: 'Gaia · Capítulo VII', title: 'Asterion', url: '/leitura/gaia/capitulo-7/' },
      { meta: 'Gaia · Capítulo VIII', title: 'O Arquimago Imortal', url: '/leitura/gaia/capitulo-8/' },
      { meta: 'Aelar e Vorath', title: 'A casa antes da guerra' },
    ],
  },
  {
    key: 'caldris', name: 'Caldris', lat: 0.42, lon: -2.18, nythra: 0.42, hasCondensation: false, hasGuardian: false, auraColor: '245, 189, 88',
    tag: 'Fronteira oeste', title: 'Caldris', guardian: 'Terras a oeste de Asterion',
    desc: 'Terras a oeste de Asterion que aparecem em Aelar e Vorath. Sua história chega ao blog com os próximos livros.',
    stories: [{ meta: 'Aelar e Vorath · Capítulo 3', title: 'O menino de Caldris' }],
  },
  {
    key: 'saelwen', name: 'Arco de Saelwen', lat: 0.22, lon: -1.18, nythra: 0.55, hasCondensation: false, hasGuardian: false, auraColor: '90, 240, 179',
    tag: 'Entre a Grande Árvore e Asterion', title: 'O Arco de Saelwen', guardian: 'Aelar e Vorath',
    desc: 'Um marco no caminho de Asterion, presente em Aelar e Vorath. Sua história chega ao blog com os próximos livros.',
    stories: [{ meta: 'Aelar e Vorath · Capítulo 19', title: 'O arco de Saelwen' }],
  },
  {
    key: 'candeia', name: 'Candeia', lat: -0.35, lon: 1.98, nythra: 0.35, hasCondensation: false, hasGuardian: false, auraColor: '90, 240, 179',
    tag: 'Margem oposta ao Bosque', title: 'Candeia', guardian: 'Portador do Núcleo: Zerakhan',
    desc: 'Do outro lado do rio, diante do Bosque do Adeus. É por aqui que Zerakhan carrega o legado dos Morthis — e o Núcleo de Korvus.',
    image: '/assets/zerakhan-16.webp',
    stories: [
      { meta: 'O Bosque do Adeus · Capítulo IV', title: 'O pacto', url: '/leitura/bosque/capitulo-4/' },
      { meta: 'Gaia · Capítulo IX', title: 'O Último Morthis', url: '/leitura/gaia/capitulo-9/' },
      { meta: 'Zerakhan · Capítulo 1', title: 'As mãos que ficaram' },
    ],
  },
  {
    key: 'rhazkar', name: 'Montanha de Rhazkar', lat: -0.58, lon: -0.95, nythra: 0.92, hasCondensation: true, hasGuardian: true, auraColor: '245, 189, 88',
    tag: 'Ponto de condensação · Domínio do dragão vermelho', title: 'Montanha de Rhazkar', guardian: 'Guardião: Rhazkar',
    desc: 'O dragão vermelho, Guardião da Vontade, não conhece descanso. Na região sob sua montanha, gerações carregam a marca do lugar — e a sombra de Rhazkar.',
    stories: [
      { meta: 'Rhazkar · Capítulo I', title: 'Sob a montanha' },
      { meta: 'Rhazkar · Capítulo II', title: 'Uma ordem sem retorno' },
    ],
  },
  {
    key: 'escudo', name: 'Escudo Glacial', lat: -0.92, lon: -0.45, nythra: 0.32, hasCondensation: false, hasGuardian: false, auraColor: '148, 222, 255',
    tag: 'Fronteira sul · Cordilheira gelada', title: 'O Escudo Glacial', guardian: 'Rhazkar — Os Irmãos Noctis',
    desc: 'Uma fronteira de gelo ao sul da Montanha de Rhazkar, presente no primeiro arco de Os Irmãos Noctis.',
    stories: [{ meta: 'Rhazkar · Capítulo V', title: 'O Escudo Glacial' }],
  },
];
