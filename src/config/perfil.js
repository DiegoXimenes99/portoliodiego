/* =====================================================================
   PERFIL — TODOS OS SEUS TEXTOS E INFORMAÇÕES PESSOAIS FICAM AQUI
   ---------------------------------------------------------------------
   Edite só este arquivo para mudar nome, bio, números, links, etc.
   Campos com '' (vazio) simplesmente não aparecem no site.
   ===================================================================== */

export const perfil = {
  // ---------- IDENTIDADE ----------
  nome: 'Diego Paiva',
  sobrenome: 'Batista',
  cargo: 'Designer Gráfico · Editor de Vídeo · Motion',
  cidade: 'Rio de Janeiro, RJ',

  // DICA: escreva ==palavra== em qualquer texto abaixo para aplicar o
  // efeito marca-texto (fundo rosa + letra branca) nela.

  // Frase grande do topo (Hero)
  chamada: 'Thumbnail começou como hobby. Virou o meu ofício.',

  // Texto curto abaixo da chamada
  intro:
    'São mais de 300 vídeos feitos do zero para o meu canal no YouTube, todos editados por mim. ' +
    'Do corte simples ao motion graphics completo, da thumbnail ao export final.',

  // ---------- NÚMEROS (aparecem em destaque) ----------
  numeros: [
    { valor: '18K', rotulo: 'inscritos no canal' },
    { valor: '300+', rotulo: 'thumbnails criadas' },
    { valor: '300+', rotulo: 'vídeos editados' },
    { valor: '15', rotulo: 'anos de Photoshop' },
  ],

  // ---------- SOBRE ----------
  // Título da seção Sobre (aceita ==destaque==)
  sobreTitulo: '==3 anos== de YouTube. ==15 anos== de Photoshop.',

  // Sua foto: fica em  public/foto.png  (é recortada no formato em pé, 3:4)
  foto: 'foto.png',

  // As 6 notas escritas à mão em volta da foto (ordem: topo-esq, topo-dir,
  // meio-esq, meio-dir, base-esq, base-dir). Curtas ficam melhores.
  fotoNotas: ['criativo', 'detalhista', 'autodidata', '15 anos de Ps', 'rápido', 'obcecado por thumb'],

  sobre: [
    'Abri o Photoshop pela primeira vez há 15 anos e nunca mais fechei. Sem curso: aprendi fazendo — em freelas, por hobby, para amigos e para o meu próprio canal.',
    'Há 3 anos mantenho meu canal no YouTube, hoje com mais de ==18 mil inscritos==. Lá eu faço tudo: thumbnails, edição de todos os vídeos, motion graphics, tratamento de áudio e a identidade visual.',
    'Antes disso, na Batista Artes Gráfica, mesmo como auxiliar administrativo, eu acabava fazendo muito de design: preparação de arquivos, ajustes para impressão e peças promocionais.',
  ],

  // ---------- VÍDEO EM DESTAQUE (seu ápice de edição) ----------
  videoDestaque: {
    titulo: 'Meu ápice de edição',
    descricao:
      'Mais de 20 minutos totalmente editados e animados no After Effects. O vídeo mais visto do canal.',
    views: '80K',
    duracao: '20+ min',
    ferramenta: 'After Effects',
    link: 'https://www.youtube.com/watch?v=nQHW7Y0Sri0',
    // thumbnail: link direto do YouTube OU um arquivo de artes-principais (ex: 'thumbnails-youtube/meu-video.jpg')
    imagem: 'https://i.ytimg.com/vi/nQHW7Y0Sri0/maxresdefault.jpg',
  },

  // ---------- MAIS VÍDEOS (cards que deslizam ao lado do vídeo destaque) ----------
  // Só o link já basta: a thumbnail vem do YouTube automaticamente.
  // "selo" é a etiqueta em cima do card e "descricao" o texto (ambos opcionais).
  videosReferencia: [
    {
      titulo: 'Como fazer uma CIDADE DE SUCESSO no Songs of Syx',
      link: 'https://www.youtube.com/watch?v=auc_qvz8wAA',
      selo: 'Um dos meus favoritos',
      descricao:
        'Um dos vídeos que mais curti editar. A ideia foi fazer a cidade crescer junto com o ritmo da edição: cortes no tempo certo, zoom no que importa e textos na tela guiando quem assiste.',
    },
    {
      titulo: 'Fizemos a SUPER ALEMANHA no menor TEMPO POSSÍVEL no Victoria 3',
      link: 'https://www.youtube.com/watch?v=WNf7ZkdNGwk',
      selo: 'Speedrun',
      descricao:
        'Vídeo contra o relógio: a edição precisa passar a sensação de pressa sem perder ninguém no caminho. Cortes rápidos, respiros nas horas certas e motion para explicar cada passo.',
    },
    {
      titulo: 'DESAFIO da ALEMANHA MAIS APELONA do Victoria 3',
      link: 'https://www.youtube.com/watch?v=2hY5vEwa3LA',
      selo: 'Desafio',
      descricao:
        'Formato de desafio, do planejamento ao resultado final. Aqui o trabalho foi de storytelling: montar a história em partes, criar tensão e fechar com a recompensa.',
    },
  ],

  // ---------- CANAL (seção com a pasta de vidro escura) ----------
  canal: {
    titulo: '3 anos de ==YouTube==.',
    texto:
      'Meu canal é meu laboratório: cada vídeo é uma chance de testar uma edição nova, ' +
      'uma animação diferente ou uma thumbnail mais ousada. Tudo feito por mim, do roteiro visual ao upload.',
    numeros: [
      { valor: '18K', rotulo: 'inscritos' },
      { valor: '300+', rotulo: 'vídeos' },
      { valor: '80K', rotulo: 'views no top 1' },
    ],
  },

  // ---------- FERRAMENTAS ----------
  // nivel: de 1 a 5 | forte: true = aparece marcado como "ponto forte"
  ferramentas: [
    { nome: 'After Effects', sigla: 'Ae', nivel: 5, forte: true, uso: 'Motion graphics e animação' },
    { nome: 'Premiere Pro', sigla: 'Pr', nivel: 5, forte: true, uso: 'Edição de vídeo' },
    { nome: 'Photoshop', sigla: 'Ps', nivel: 5, forte: true, uso: 'Thumbnails e manipulação' },
    { nome: 'Illustrator', sigla: 'Ai', nivel: 3, forte: false, uso: 'Vetores e identidade' },
    { nome: 'Audition', sigla: 'Au', nivel: 3, forte: false, uso: 'Tratamento de áudio' },
    { nome: 'CorelDRAW', sigla: 'Cd', nivel: 3, forte: false, uso: 'Arquivos para gráfica' },
  ],

  // Habilidades em texto (tags)
  habilidades: [
    'Thumbnails para YouTube',
    'Edição de Vídeo',
    'Motion Graphics',
    'Manipulação de Imagem',
    'Identidade Visual',
    'Design para Redes Sociais',
    'Tratamento de Áudio',
    'Preparação para Impressão',
  ],

  // ---------- EXPERIÊNCIA ----------
  experiencia: [
    {
      periodo: '2023 — Hoje',
      titulo: 'Criador de Conteúdo & Designer',
      local: 'Canal próprio no YouTube · Projeto autoral',
      itens: [
        '+300 thumbnails criadas e +300 vídeos editados, 100% por mim',
        'Motion graphics, animações e tratamento de áudio',
        'Identidade visual completa do canal — +18 mil inscritos',
        'Vídeo mais visto: 80 mil visualizações, 20+ minutos no After Effects',
      ],
    },
    {
      periodo: '2022 — 2024',
      titulo: 'Auxiliar Administrativo',
      local: 'Batista Artes Gráfica · Rio de Janeiro',
      itens: [
        'Preparação e ajuste de arquivos gráficos para impressão',
        'Desenvolvimento de peças visuais e materiais promocionais',
        'Atendimento e acompanhamento de demandas gráficas',
      ],
    },
    {
      periodo: 'Projeto pessoal',
      titulo: 'Interfaces para Servidor GTA V (FiveM)',
      local: 'Photoshop · HTML · CSS · JavaScript',
      itens: [
        'Criação de interfaces e elementos visuais focados em usabilidade',
        'Materiais gráficos e identidade visual do projeto',
      ],
    },
  ],

  formacao: {
    curso: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    instituicao: 'UniCarioca',
    periodo: '2024 — 2026',
  },

  // ---------- CONTATO / LINKS ----------
  contato: {
    email: 'diegoximenesdev@gmail.com',
    youtube: '', // <- cole o link do seu canal (ex: 'https://youtube.com/@seucanal')
    behance: 'https://www.behance.net/diegobatista7',
    linkedin: 'https://www.linkedin.com/in/diegopaivabatista/',
    instagram: '', // <- opcional
    whatsapp: '', // <- opcional, só números com DDI (ex: '5521999999999')
  },
}
