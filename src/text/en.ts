// Every text of the site in English. The files next to this one have the same
// texts in the other languages. The words in [brackets] are links.
export const en = {
  name: 'English',
  country: '',
  lang: 'en',
  comma: ', ',
  skip: 'Skip to content',
  menu: 'Menu',
  close: 'Close',
  pages: 'Pages',
  languages: 'Languages',
  listen: 'Listen on',
  made: 'Made with ❤️ by [Lipis]',
  draft: 'This is a draft. You can find the band at [thesmallestcreature.com]',
  photo: 'Photo: ',
  copy: 'Copy',
  copied: 'Copied',

  // The menu, and the title of each page. The addresses are the ones the band's
  // site always had, so old links keep working.
  nav: {
    discography: 'Music',
    videos: 'Videos',
    about: 'About',
    press: 'Press',
    shop: 'Shop',
    contact: 'Contact',
    epk: 'EPK',
  },

  home: {
    description:
      'Alternative rock from Larnaca, Cyprus. Listen to Queen, What Color Is the Rain, Magic Beans and Million.',
    closer: 'Look closer',
    from: 'A rock band from Larnaca, Cyprus.',
    legs: 'Four people, eight legs.',
    listen: 'Listen to Queen',
    quotes: 'What they write',
    who: '[Who we are].',
  },

  discography: {
    description:
      'The albums and singles of The smallest Creature, and all their songs, from the shortest to the longest.',
    lead: 'Two albums and two singles. Twenty-four songs, from three minutes to just over six.',
    songs: 'Every song, from the smallest to the biggest',
  },

  videos: {
    description:
      'Music videos and lyric videos by The smallest Creature, from Queen back to Reboot.',
    lead: 'Eight music videos and two lyric videos, from Queen back to Reboot.',
    music: 'Music video',
    lyrics: 'Lyric video',
  },

  about: {
    description:
      'Four people from Larnaca, Cyprus: Stefanos Marnerides, Pavlos Papadopoulos, Iacovos Stylianides and Andreas Matheou.',
    lead: 'Four people, eight legs, one creature. We are from Larnaca, Cyprus, and we play alternative rock with its roots in the 1990s.',
    legs: 'Whose legs are whose',
    half: 'The top half of the creature.',
    grew: 'How it grew',
    story: {
      2007: 'It is only a name, for the small gigs of Stefanos in New York and the demos made in Brooklyn.',
      2016: 'Back home in Larnaca it has grown into a band of three. Stefanos, Iacovos and Stephanos Nicolaou, friends since they were children, make Million.',
      2020: 'With Pavlos on the bass and Andreas on the guitar the three are now four, and they make Magic Beans.',
      2023: 'Two singles, What Color Is the Rain and Queen, mastered at Abbey Road Studios in London.',
      2026: 'A place on the line-up of the Fengaros Festival.',
    },
    live: 'Seen live',
    shows: [
      ['Fengaros Festival', 'Petrides Farm Park, Marki', 'Summer 2026'],
      ['Needle Festival', 'Zouchouri Square, Larnaca', 'May 2024'],
      ['Savino Live', 'Larnaca, with Dzingovic', 'May 2023'],
      ['Savino Live', 'Larnaca, with the new Magic Beans', 'July 2021'],
    ],
    stage: 'Do you have a stage? [Write to us].',
    back: 'It gets even smaller from the back row. August 2017.',
    flamingo: 'Why the flamingo?',
    lake: 'Every winter flamingos come to the salt lake of Larnaca. They are pink because of what they eat there: brine shrimp and algae, far too small to see from the road.',
    pink: 'Something very small can colour something very big',
  },

  press: {
    description:
      'What magazines and blogs write about The smallest Creature, in their own words.',
    lead: 'What people write about us, in their own words. Yours can start from the [press kit].',
    band: 'The band',
    voice: 'on the voice of Stefanos Marnerides',
    beans:
      'October Song reached the semi-finals of the International Songwriting Competition, and Glow was number 6 in [the 50 songs of 2020] by Jen Dan of The Big Takeover.',
  },

  shop: {
    description:
      'CDs and downloads by The smallest Creature, straight from the band on Bandcamp.',
    lead: 'Straight from the band. You buy on Bandcamp, and the CDs come with the download.',
    cd: (price: string) => `CD, from ${price}`,
    download: (price: string) => `Download, from ${price}`,
    shipping: 'The shipping department.',
  },

  contact: {
    description:
      'Write to The smallest Creature for shows, interviews or just to say hello.',
    title: 'For shows, interviews or just to say hello',
    copy: 'Copy the address',
    also: 'We are also on [Instagram] and [Facebook]. If you write about music or book shows, start with the [press kit].',
  },

  epk: {
    description:
      'The press kit of The smallest Creature: a biography in three sizes, photos and covers to download, facts, songs to start with and quotes.',
    lead: 'Everything you need to write about us or to put us on a stage.',
    sizes: 'The band in three sizes',
    bios: [
      'The smallest Creature is an alternative rock quartet from Larnaca, Cyprus.',
      'The smallest Creature is an alternative rock quartet from Larnaca, Cyprus: Stefanos Marnerides (vocals, guitar), Andreas Matheou (guitar, backing vocals), Pavlos Papadopoulos (bass) and Iacovos Stylianides (drums). The band has released two albums, Million (2016) and Magic Beans (2020), and two singles, What Color Is the Rain and Queen (2023).',
      'The smallest Creature began around 2007 as the name Stefanos Marnerides used for small gigs in New York and demos recorded in Brooklyn. Back home in Larnaca, Cyprus, it became a band with childhood friends Iacovos Stylianides on drums and Stephanos Nicolaou on bass. The three of them recorded the first album, Million (2016), at Fishbone Studios, under what used to be a pub. With Pavlos Papadopoulos on bass and Andreas Matheou on guitar the trio became a quartet. Andreas produced the second album, Magic Beans (2020), and the singles What Color Is the Rain and Queen (2023), which were mastered by Andy Walter at Abbey Road Studios in London. The songs go from slow and melancholic to fuzzy punk, with roots in the alternative rock of the 1990s. In 2026 the band was on the line-up of the Fengaros Festival in Cyprus.',
    ],
    pictures: 'Photos and covers',
    download:
      'Pick one to download it. When you use a photo, please name the person who took it.',
    by: (year: number, by: string) => `${year}, by ${by}`,
    facts: 'Facts',
    name: 'Name',
    small: 'The smallest Creature, with a small s',
    from: 'From',
    larnaca: 'Larnaca, Cyprus',
    plays: 'Plays',
    rock: 'Alternative rock',
    influences: 'Influences',
    songs: 'Five songs to start with',
    quotes: 'What people write',
    all: 'All the quotes',
    else: 'Anything else',
    more: 'For bigger pictures, the technical rider, shows or interviews, write to [mail@thesmallestcreature.com].',
  },

  record: {
    single: 'Single',
    album: 'Album',
    description: (kind: string, month: string) =>
      `${kind} by The smallest Creature, ${month}.`,
    listen: 'Listen here',
    player: (title: string) => `${title} on Bandcamp`,
    color: 'What color is it for you?',
    songs: (count: number) => `${count} songs, the longer the bigger`,
    cover: (title: string) => `The cover of ${title}: `,
    credits: 'Who did what',
    watch: 'To watch',
    quotes: 'What they wrote about it',
  },

  // For each record what it is, and what is on the cover for people who can't
  // see it.
  records: {
    queen: {
      about:
        'Heavy guitars about looking back when you should be moving on, with a long solo at the end. Like the single before it, it started as a sketch in the first months of the pandemic.',
      cover: 'A face with closed eyes in a red and yellow shape, on black',
    },
    'what-color-is-the-rain': {
      about:
        'A marching beat that ends very loud. It’s a song about standing up to the chaos, and stopping for a minute to listen.',
      cover:
        'A dark blue storm cloud on top of an electricity pylon, in a violet sky',
    },
    'magic-beans': {
      about:
        'The second album, and the first as a quartet. Recorded and mixed in 2020 at Hot Soap Studios, with guitarist Andreas Matheou producing.',
      cover: 'A nerve cell with long branches that glow in the dark',
    },
    million: {
      about:
        'The first album, made by three. Recorded at Fishbone Studios in Larnaca, under what used to be the Barrel House pub. Reboot, Copenhagen, Spring and Enchanting came out as singles first.',
      cover: 'An old television in a dark room, with noise on the screen',
    },
  },

  people: {
    stefanos: 'Stefanos Marnerides',
    pavlos: 'Pavlos Papadopoulos',
    iacovos: 'Iacovos Stylianides',
    andreas: 'Andreas Matheou',
    stephanos: 'Stephanos Nicolaou',
    mikaella: 'Mikaella Tsangari',
    marios: 'Marios Hadjikos',
    george: 'George Shilling',
    andy: 'Andy Walter, Abbey Road Studios, London',
  },

  roles: {
    vocals: 'vocals',
    guitar: 'guitar',
    backing: 'backing vocals',
    bass: 'bass',
    drums: 'drums',
    cello: 'cello on Spring and Sleep Baby',
    songs: 'songs',
    producer: 'producer',
    coproducer: 'co-producer',
    recording: 'recording',
    mix: 'mix',
    mastering: 'mastering',
  },

  // What is in each photo, for people who can't see it.
  photos: {
    wide: 'The four members of the band next to each other in red and blue light, in front of a dark wall',
    tall: 'The four members of the band standing in red and blue light, from head to toe',
    square: 'The four members of the band close together in red and blue light',
    container:
      'The four members of the band, very small, on top of a long shipping container with their legs hanging',
    wall: 'The four members of the band, very small, at the foot of a big white wall',
    door: 'The four members of the band leaning on a scratched metal door',
    stage:
      'The band from far away, very small, on a stage with a giant wall of red ribbons',
    ribbons:
      'The band on stage in violet light, with a wall of ribbons behind them',
  },

  // The same page is shown for every wrong address, so it has all languages.
  lost: {
    title: 'Not found',
    text: 'This page is too small to find. Or it was never here. [Go home]',
  },
};

export type Words = typeof en;
