export const band = 'The smallest Creature';
export const email = 'mail@thesmallestcreature.com';

// Label and address. The addresses are the ones the band's site always had, so
// old links keep working.
export const nav = [
  ['Music', 'discography'],
  ['Videos', 'videos'],
  ['About', 'about'],
  ['Press', 'press'],
  ['Shop', 'shop'],
  ['Contact', 'contact'],
  ['EPK', 'epk'],
];

export const listen = {
  Spotify: 'https://open.spotify.com/artist/1X6ZqicWI2d8jfR011kRA5',
  'Apple Music':
    'https://music.apple.com/us/artist/the-smallest-creature/1133199763',
  Bandcamp: 'https://thesmallestcreature.bandcamp.com',
  YouTube: 'https://www.youtube.com/@Thesmallestcreature',
  'Amazon Music':
    'https://music.amazon.com/artists/B01IADKJXG/the-smallest-creature',
  Deezer: 'https://www.deezer.com/en/artist/10689645',
  Tidal: 'https://listen.tidal.com/artist/7984760',
};

export const follow = {
  Instagram: 'https://www.instagram.com/thesmallestcreature/',
  Facebook: 'https://www.facebook.com/ThesmallestCreature/',
};

// In the order of the creature's legs, from the middle out.
export const members = [
  { name: 'Stefanos Marnerides', plays: 'Vocals, guitar' },
  { name: 'Pavlos Papadopoulos', plays: 'Bass' },
  { name: 'Iacovos Stylianides', plays: 'Drums' },
  { name: 'Andreas Matheou', plays: 'Guitar, backing vocals' },
];

export const shows = [
  {
    stage: 'Fengaros Festival',
    place: 'Petrides Farm Park, Marki',
    when: 'Summer 2026',
  },
  {
    stage: 'Needle Festival',
    place: 'Zouchouri Square, Larnaca',
    when: 'May 2024',
  },
  {
    stage: 'Savino Live',
    place: 'Larnaca, with Dzingovic',
    when: 'May 2023',
  },
  {
    stage: 'Savino Live',
    place: 'Larnaca, with the new Magic Beans',
    when: 'July 2021',
  },
];

// Links inside the site. The preview on GitHub Pages lives in a folder.
export const to = (page = '') =>
  import.meta.env.BASE_URL.replace(/\/?$/, '/') + (page && `${page}/`);
