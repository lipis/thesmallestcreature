import { en, type Words } from './en';

// The Spanish of Mexico.
export const es: Words = {
  name: 'Español',
  country: 'México',
  lang: 'es-MX',
  comma: ', ',
  skip: 'Saltar al contenido',
  menu: 'Menú',
  close: 'Cerrar',
  pages: 'Páginas',
  languages: 'Idiomas',
  listen: 'Escúchanos en',
  made: 'Hecho con ❤️ por [Lipis]',
  draft: 'Esto es un borrador. La banda está en [thesmallestcreature.com]',
  photo: 'Foto: ',
  copy: 'Copiar',
  copied: 'Copiado',

  nav: {
    discography: 'Música',
    videos: 'Videos',
    about: 'Nosotros',
    press: 'Prensa',
    shop: 'Tienda',
    contact: 'Contacto',
    epk: 'EPK',
  },

  home: {
    description:
      'Rock alternativo de Lárnaca, Chipre. Escucha Queen, What Color Is the Rain, Magic Beans y Million.',
    closer: 'Mira más de cerca',
    from: 'Una banda de rock de Lárnaca, Chipre.',
    legs: 'Cuatro personas, ocho patas.',
    listen: 'Escucha Queen',
    quotes: 'Lo que escriben de nosotros',
    who: '[Quiénes somos].',
  },

  discography: {
    description:
      'Los álbumes y sencillos de The smallest Creature, y todas sus rolas, de la más corta a la más larga.',
    lead: 'Dos álbumes y dos sencillos. Veinticuatro rolas, de tres minutos a poquito más de seis.',
    songs: 'Todas las rolas, de la más chiquita a la más grande',
  },

  videos: {
    description:
      'Videoclips y videos con letra de The smallest Creature, desde Queen hasta llegar a Reboot.',
    lead: 'Ocho videoclips y dos videos con letra, de Queen para atrás hasta Reboot.',
    music: 'Videoclip',
    lyrics: 'Video con letra',
  },

  about: {
    description:
      'Cuatro personas de Lárnaca, Chipre: Stefanos Marnerides, Pavlos Papadopoulos, Iacovos Stylianides y Andreas Matheou.',
    lead: 'Cuatro personas, ocho patas, una criatura. Somos de Lárnaca, Chipre, y tocamos rock alternativo con raíces en los noventa.',
    legs: 'De quién es cada pata',
    half: 'La mitad de arriba de la criatura.',
    grew: 'Cómo creció',
    story: {
      2007: 'Es solo un nombre, para las tocadas chiquitas de Stefanos en Nueva York y los demos que hizo en Brooklyn.',
      2016: 'De regreso en Lárnaca ya creció y es una banda de tres. Stefanos, Iacovos y Stephanos Nicolaou, amigos desde niños, hacen Million.',
      2020: 'Con Pavlos en el bajo y Andreas en la guitarra, los tres ya son cuatro, y hacen Magic Beans.',
      2023: 'Dos sencillos, What Color Is the Rain y Queen, masterizados en Abbey Road Studios, en Londres.',
      2026: 'Un lugar en el cartel del Fengaros Festival.',
    },
    live: 'Avistada en vivo',
    shows: [
      ['Fengaros Festival', 'Petrides Farm Park, Marki', 'Verano de 2026'],
      ['Needle Festival', 'Plaza Zouchouri, Lárnaca', 'Mayo de 2024'],
      ['Savino Live', 'Lárnaca, con Dzingovic', 'Mayo de 2023'],
      ['Savino Live', 'Lárnaca, con el nuevo Magic Beans', 'Julio de 2021'],
    ],
    stage: '¿Tienes un escenario? [Escríbenos].',
    back: 'Desde la última fila se ve todavía más chiquita. Agosto de 2017.',
    flamingo: '¿Por qué un flamenco?',
    lake: 'Cada invierno llegan flamencos al lago salado de Lárnaca. Son rosas por lo que comen ahí: artemias y algas, demasiado chiquitas para verlas desde la carretera.',
    pink: 'Algo muy chiquito puede pintar algo muy grande',
  },

  press: {
    description:
      'Lo que escriben revistas y blogs sobre The smallest Creature, con sus propias palabras.',
    lead: 'Lo que escriben de nosotros, con sus propias palabras y en su idioma. Las tuyas pueden empezar en el [press kit].',
    band: 'La banda',
    voice: 'sobre la voz de Stefanos Marnerides',
    beans:
      'October Song llegó a las semifinales del International Songwriting Competition, y Glow quedó en el número 6 de [las 50 canciones de 2020] de Jen Dan, de The Big Takeover.',
  },

  shop: {
    description:
      'CDs y descargas de The smallest Creature, directo de la banda en Bandcamp.',
    lead: 'Directo de la banda. Compras en Bandcamp, y los CDs vienen con la descarga.',
    cd: (price) => `CD, desde ${price}`,
    download: (price) => `Descarga, desde ${price}`,
    shipping: 'El departamento de envíos.',
  },

  contact: {
    description:
      'Escríbele a The smallest Creature para tocadas, entrevistas o nada más para saludar.',
    title: 'Para tocadas, entrevistas o nada más para saludar',
    copy: 'Copiar la dirección',
    also: 'También estamos en [Instagram] y [Facebook]. Si escribes de música u organizas conciertos, empieza por el [press kit].',
  },

  epk: {
    description:
      'El press kit de The smallest Creature: una biografía en tres tallas, fotos y portadas para descargar, datos, rolas para empezar y citas.',
    lead: 'Todo lo que necesitas para escribir de nosotros o para subirnos a un escenario.',
    sizes: 'La banda en chica, mediana y grande',
    bios: [
      'The smallest Creature es un cuarteto de rock alternativo de Lárnaca, Chipre.',
      'The smallest Creature es un cuarteto de rock alternativo de Lárnaca, Chipre: Stefanos Marnerides (voz, guitarra), Andreas Matheou (guitarra, coros), Pavlos Papadopoulos (bajo) y Iacovos Stylianides (batería). La banda ha publicado dos álbumes, Million (2016) y Magic Beans (2020), y dos sencillos, What Color Is the Rain y Queen (2023).',
      'The smallest Creature empezó alrededor de 2007 como el nombre que Stefanos Marnerides usaba para conciertos pequeños en Nueva York y para demos grabados en Brooklyn. De regreso en Lárnaca, Chipre, se volvió una banda con dos amigos de la infancia: Iacovos Stylianides en la batería y Stephanos Nicolaou en el bajo. Los tres grabaron el primer álbum, Million (2016), en Fishbone Studios, debajo de lo que antes era un pub. Con Pavlos Papadopoulos en el bajo y Andreas Matheou en la guitarra, el trío se convirtió en cuarteto. Andreas produjo el segundo álbum, Magic Beans (2020), y los sencillos What Color Is the Rain y Queen (2023), masterizados por Andy Walter en Abbey Road Studios, en Londres. Las canciones van de lo lento y melancólico al punk más ruidoso, con raíces en el rock alternativo de los noventa. En 2026 la banda estuvo en el cartel del Fengaros Festival, en Chipre.',
    ],
    pictures: 'Fotos y portadas',
    download:
      'Elige una para descargarla. Cuando uses una foto, menciona por favor a quien la tomó.',
    by: (year, by) => `${year}, por ${by}`,
    facts: 'Datos',
    name: 'Nombre',
    small: 'The smallest Creature, con s minúscula',
    from: 'De dónde',
    larnaca: 'Lárnaca, Chipre',
    plays: 'Toca',
    rock: 'Rock alternativo',
    influences: 'Influencias',
    songs: 'Cinco rolas para empezar',
    quotes: 'Lo que escriben de nosotros',
    all: 'Todas las citas',
    else: '¿Algo más?',
    more: 'Para fotos más grandes, el rider técnico, conciertos o entrevistas, escribe a [mail@thesmallestcreature.com].',
  },

  record: {
    single: 'Sencillo',
    album: 'Álbum',
    description: (kind, month) => `${kind} de The smallest Creature, ${month}.`,
    listen: 'Escucha aquí',
    player: (title) => `${title} en Bandcamp`,
    color: '¿De qué color es para ti?',
    songs: (count) => `${count} rolas, entre más largas más grandes`,
    cover: (title) => `La portada de ${title}: `,
    credits: 'Quién hizo qué',
    watch: 'Para ver',
    quotes: 'Lo que escribieron',
  },

  records: {
    queen: {
      about:
        'Guitarras pesadas sobre voltear atrás cuando deberías seguir adelante, con un solo largo al final. Como el sencillo anterior, nació como un boceto en los primeros meses de la pandemia.',
      cover:
        'Una cara con los ojos cerrados dentro de una forma roja y amarilla, sobre negro',
    },
    'what-color-is-the-rain': {
      about:
        'Un ritmo de marcha que termina a todo volumen. Es una canción sobre hacerle frente al caos, y detenerse un minuto a escuchar.',
      cover:
        'Una nube de tormenta azul oscuro encima de una torre de alta tensión, en un cielo violeta',
    },
    'magic-beans': {
      about:
        'El segundo álbum, y el primero como cuarteto. Grabado y mezclado en 2020 en Hot Soap Studios, con el guitarrista Andreas Matheou como productor.',
      cover: 'Una neurona con ramas largas que brillan en la oscuridad',
    },
    million: {
      about:
        'El primer álbum, hecho entre tres. Grabado en Fishbone Studios, en Lárnaca, debajo de lo que antes era el pub Barrel House. Reboot, Copenhagen, Spring y Enchanting salieron primero como sencillos.',
      cover:
        'Una televisión vieja en un cuarto oscuro, con estática en la pantalla',
    },
  },

  people: { ...en.people, andy: 'Andy Walter, Abbey Road Studios, Londres' },

  roles: {
    vocals: 'voz',
    guitar: 'guitarra',
    backing: 'coros',
    bass: 'bajo',
    drums: 'batería',
    cello: 'chelo en Spring y Sleep Baby',
    songs: 'canciones',
    producer: 'producción',
    coproducer: 'coproducción',
    recording: 'grabación',
    mix: 'mezcla',
    mastering: 'masterización',
  },

  photos: {
    wide: 'Los cuatro integrantes de la banda uno al lado del otro bajo luces rojas y azules, frente a una pared oscura',
    tall: 'Los cuatro integrantes de la banda de pie bajo luces rojas y azules, de la cabeza a los pies',
    square:
      'Los cuatro integrantes de la banda muy juntos bajo luces rojas y azules',
    container:
      'Los cuatro integrantes de la banda, muy chiquitos, encima de un contenedor largo con las piernas colgando',
    wall: 'Los cuatro integrantes de la banda, muy chiquitos, al pie de una gran pared blanca',
    door: 'Los cuatro integrantes de la banda recargados en una puerta de metal rayada',
    stage:
      'La banda desde muy lejos, muy chiquita, en un escenario con una pared gigante de listones rojos',
    ribbons:
      'La banda en el escenario bajo una luz violeta, y una pared de listones detrás',
  },

  lost: {
    title: 'No se encontró',
    text: 'Esta página es demasiado chiquita para encontrarla. O nunca estuvo aquí. [Vamos al inicio]',
  },
};
