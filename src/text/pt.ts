import { en, type Words } from './en';

// The Portuguese of Brazil.
export const pt: Words = {
  name: 'Português',
  country: 'Brasil',
  lang: 'pt-BR',
  comma: ', ',
  skip: 'Ir para o conteúdo',
  menu: 'Menu',
  close: 'Fechar',
  pages: 'Páginas',
  languages: 'Idiomas',
  listen: 'Ouça a gente no',
  made: 'Feito com ❤️ por [Lipis]',
  draft: 'Isto é um rascunho. A banda está em [thesmallestcreature.com]',
  photo: 'Foto: ',
  copy: 'Copiar',
  copied: 'Copiado',

  nav: {
    discography: 'Música',
    videos: 'Vídeos',
    about: 'A banda',
    press: 'Imprensa',
    shop: 'Lojinha',
    contact: 'Contato',
    epk: 'EPK',
  },

  home: {
    description:
      'Rock alternativo de Lárnaca, no Chipre. Ouça Queen, What Color Is the Rain, Magic Beans e Million.',
    closer: 'Olhe mais de perto',
    from: 'Uma banda de rock de Lárnaca, no Chipre.',
    legs: 'Quatro pessoas, oito patas.',
    listen: 'Ouça Queen',
    quotes: 'O que escrevem sobre a gente',
    who: '[Quem somos].',
  },

  discography: {
    description:
      'Os álbuns e singles da banda The smallest Creature, e todas as músicas, da mais curta à mais longa.',
    lead: 'Dois álbuns e dois singles. Vinte e quatro músicas, de três minutos a um pouquinho mais de seis.',
    songs: 'Todas as músicas, da menorzinha à maior',
  },

  videos: {
    description:
      'Clipes e lyric videos da banda The smallest Creature, de Queen voltando até Reboot.',
    lead: 'Oito clipes e dois lyric videos, de Queen voltando até Reboot.',
    music: 'Clipe',
    lyrics: 'Lyric video',
  },

  about: {
    description:
      'Quatro pessoas de Lárnaca, no Chipre: Stefanos Marnerides, Pavlos Papadopoulos, Iacovos Stylianides e Andreas Matheou.',
    lead: 'Quatro pessoas, oito patas, uma criatura. Somos de Lárnaca, no Chipre, e tocamos rock alternativo com raízes nos anos 1990.',
    legs: 'De quem é cada pata',
    half: 'A metade de cima da criatura.',
    grew: 'Como ela cresceu',
    story: {
      2007: 'É só um nome, para os showzinhos do Stefanos em Nova York e as demos feitas no Brooklyn.',
      2016: 'De volta a Lárnaca, ela já cresceu e é uma banda de três. Stefanos, Iacovos e Stephanos Nicolaou, amigos de infância, fazem Million.',
      2020: 'Com o Pavlos no baixo e o Andreas na guitarra, os três agora são quatro, e fazem Magic Beans.',
      2023: 'Dois singles, What Color Is the Rain e Queen, masterizados no Abbey Road Studios, em Londres.',
      2026: 'Um lugar no line-up do Fengaros Festival.',
    },
    live: 'Avistada ao vivo',
    shows: [
      ['Fengaros Festival', 'Petrides Farm Park, Marki', 'Meio de 2026'],
      ['Needle Festival', 'Praça Zouchouri, Lárnaca', 'Maio de 2024'],
      ['Savino Live', 'Lárnaca, com Dzingovic', 'Maio de 2023'],
      ['Savino Live', 'Lárnaca, com o novo Magic Beans', 'Julho de 2021'],
    ],
    stage: 'Você tem um palco? [Escreva para a gente].',
    back: 'Da última fila ela fica menor ainda. Agosto de 2017.',
    flamingo: 'Por que o flamingo?',
    lake: 'Todo inverno os flamingos chegam ao lago salgado de Lárnaca. Eles são cor-de-rosa por causa do que comem lá: artêmias e algas, pequenas demais para ver da estrada.',
    pink: 'Uma coisinha de nada pode colorir uma coisona',
  },

  press: {
    description:
      'O que revistas e blogs escrevem sobre a banda The smallest Creature, com as palavras deles.',
    lead: 'O que escrevem sobre a gente, com as palavras e na língua de cada um. O seu texto pode começar pelo [press kit].',
    band: 'A banda',
    voice: 'sobre a voz de Stefanos Marnerides',
    beans:
      'October Song chegou às semifinais do International Songwriting Competition, e Glow ficou em 6º lugar entre [as 50 músicas de 2020] de Jen Dan, do The Big Takeover.',
  },

  shop: {
    description:
      'CDs e downloads de The smallest Creature, direto da banda no Bandcamp.',
    lead: 'Direto da banda. Você compra no Bandcamp, e os CDs vêm com o download.',
    cd: (price) => `CD, a partir de ${price}`,
    download: (price) => `Download, a partir de ${price}`,
    shipping: 'O setor de entregas.',
  },

  contact: {
    description:
      'Escreva para a banda The smallest Creature sobre shows, entrevistas ou só para dar um oi.',
    title: 'Para shows, entrevistas ou só para dar um oi',
    copy: 'Copiar o endereço',
    also: 'Também estamos no [Instagram] e no [Facebook]. Se você escreve sobre música ou organiza shows, comece pelo [press kit].',
  },

  epk: {
    description:
      'O press kit da banda The smallest Creature: uma biografia em três tamanhos, fotos e capas para baixar, informações, músicas para começar e citações.',
    lead: 'Tudo o que você precisa para escrever sobre a gente ou colocar a gente em um palco.',
    sizes: 'A banda em P, M e G',
    bios: [
      'The smallest Creature é um quarteto de rock alternativo de Lárnaca, no Chipre.',
      'The smallest Creature é um quarteto de rock alternativo de Lárnaca, no Chipre: Stefanos Marnerides (voz, guitarra), Andreas Matheou (guitarra, backing vocals), Pavlos Papadopoulos (baixo) e Iacovos Stylianides (bateria). A banda lançou dois álbuns, Million (2016) e Magic Beans (2020), e dois singles, What Color Is the Rain e Queen (2023).',
      'The smallest Creature começou por volta de 2007 como o nome que Stefanos Marnerides usava para pequenos shows em Nova York e demos gravadas no Brooklyn. De volta a Lárnaca, no Chipre, virou uma banda com dois amigos de infância: Iacovos Stylianides na bateria e Stephanos Nicolaou no baixo. Os três gravaram o primeiro álbum, Million (2016), no Fishbone Studios, embaixo do que antes era um pub. Com Pavlos Papadopoulos no baixo e Andreas Matheou na guitarra, o trio virou quarteto. Andreas produziu o segundo álbum, Magic Beans (2020), e os singles What Color Is the Rain e Queen (2023), masterizados por Andy Walter no Abbey Road Studios, em Londres. As músicas vão do lento e melancólico ao punk mais barulhento, com raízes no rock alternativo dos anos 1990. Em 2026 a banda esteve no line-up do Fengaros Festival, no Chipre.',
    ],
    pictures: 'Fotos e capas',
    download:
      'Escolha uma para baixar. Quando usar uma foto, por favor diga quem tirou.',
    by: (year, by) => `${year}, por ${by}`,
    facts: 'Ficha da banda',
    name: 'Nome',
    small: 'The smallest Creature, com s minúsculo',
    from: 'De onde',
    larnaca: 'Lárnaca, Chipre',
    plays: 'O que toca',
    rock: 'Rock alternativo',
    influences: 'Influências',
    songs: 'Cinco músicas para começar',
    quotes: 'O que escrevem sobre a gente',
    all: 'Todas as citações',
    else: 'Mais alguma coisa?',
    more: 'Para fotos maiores, o rider técnico, shows ou entrevistas, escreva para [mail@thesmallestcreature.com].',
  },

  record: {
    single: 'Single',
    album: 'Álbum',
    description: (kind, month) =>
      `${kind} da banda The smallest Creature, ${month}.`,
    listen: 'Ouça aqui',
    player: (title) => `${title} no Bandcamp`,
    color: 'De que cor ela é para você?',
    songs: (count) => `${count} músicas, quanto mais longas, maiores`,
    cover: (title) => `A capa de ${title}: `,
    credits: 'Quem fez o quê',
    watch: 'Para assistir',
    quotes: 'O que escreveram',
  },

  records: {
    queen: {
      about:
        'Guitarras pesadas sobre olhar para trás quando você devia seguir em frente, com um solo longo no final. Como o single anterior, nasceu como um rascunho nos primeiros meses da pandemia.',
      cover:
        'Um rosto de olhos fechados dentro de uma forma vermelha e amarela, sobre preto',
    },
    'what-color-is-the-rain': {
      about:
        'Uma batida de marcha que termina bem alta. É uma música sobre encarar o caos, e parar um minuto para escutar.',
      cover:
        'Uma nuvem de tempestade azul-escura em cima de uma torre de energia, em um céu violeta',
    },
    'magic-beans': {
      about:
        'O segundo álbum, e o primeiro como quarteto. Gravado e mixado em 2020 no Hot Soap Studios, com o guitarrista Andreas Matheou na produção.',
      cover: 'Um neurônio com ramos longos que brilham no escuro',
    },
    million: {
      about:
        'O primeiro álbum, feito a três. Gravado no Fishbone Studios, em Lárnaca, embaixo do que antes era o pub Barrel House. Reboot, Copenhagen, Spring e Enchanting saíram antes como singles.',
      cover: 'Uma televisão antiga em um quarto escuro, com chuvisco na tela',
    },
  },

  people: { ...en.people, andy: 'Andy Walter, Abbey Road Studios, Londres' },

  roles: {
    vocals: 'voz',
    guitar: 'guitarra',
    backing: 'backing vocals',
    bass: 'baixo',
    drums: 'bateria',
    cello: 'violoncelo em Spring e Sleep Baby',
    songs: 'composição',
    producer: 'produção',
    coproducer: 'coprodução',
    recording: 'gravação',
    mix: 'mixagem',
    mastering: 'masterização',
  },

  photos: {
    wide: 'Os quatro integrantes da banda lado a lado sob luz vermelha e azul, na frente de uma parede escura',
    tall: 'Os quatro integrantes da banda em pé sob luz vermelha e azul, da cabeça aos pés',
    square:
      'Os quatro integrantes da banda bem juntinhos sob luz vermelha e azul',
    container:
      'Os quatro integrantes da banda, bem pequenininhos, em cima de um contêiner comprido com as pernas penduradas',
    wall: 'Os quatro integrantes da banda, bem pequenininhos, ao pé de uma grande parede branca',
    door: 'Os quatro integrantes da banda encostados em uma porta de metal arranhada',
    stage:
      'A banda de bem longe, pequenininha, em um palco com uma parede gigante de fitas vermelhas',
    ribbons: 'A banda no palco sob luz violeta, com uma parede de fitas atrás',
  },

  lost: {
    title: 'Não encontrada',
    text: 'Esta página é pequena demais para ser encontrada. Ou nunca esteve aqui. [Voltar ao início]',
  },
};
