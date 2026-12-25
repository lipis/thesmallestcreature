import type { Words } from '../text/en';

// Who did what. The names and the words are in src/text.
export type Credit = [keyof Words['people'], (keyof Words['roles'])[]];

export const band = 'The smallest Creature';
export const email = 'mail@thesmallestcreature.com';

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
export const members: Credit[] = [
  ['stefanos', ['vocals', 'guitar']],
  ['pavlos', ['bass']],
  ['iacovos', ['drums']],
  ['andreas', ['guitar', 'backing']],
];
