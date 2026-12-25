import type { ImageMetadata } from 'astro';
import magicBeans from '../images/magic-beans.jpg';
import million from '../images/million.jpg';
import queen from '../images/queen.jpg';
import rain from '../images/what-color-is-the-rain.jpg';
import type { Words } from '../text/en';
import type { Credit } from './site';

export interface Track {
  title: string;
  length: string;
}

export interface Release {
  slug: keyof Words['records'];
  title: string;
  kind: 'single' | 'album';
  date: string;
  paper: string;
  // The rain always falls at night.
  night?: true;
  cover: ImageMetadata;
  tracks: Track[];
  credits: Credit[];
  // The number in the address of the Bandcamp player.
  player: string;
  links: Record<string, string>;
  buy: { what: 'cd' | 'download'; from: string }[];
}

const track = (title: string, length: string): Track => ({ title, length });

// Newest first.
export const releases: Release[] = [
  {
    slug: 'queen',
    title: 'Queen',
    kind: 'single',
    date: '2023-06-15',
    paper: 'var(--coral)',
    cover: queen,
    tracks: [track('Queen', '5:34')],
    credits: [
      ['stefanos', ['vocals', 'guitar']],
      ['andreas', ['guitar', 'backing', 'producer', 'recording', 'mix']],
      ['iacovos', ['drums']],
      ['pavlos', ['bass']],
      ['andy', ['mastering']],
    ],
    player: 'track=3746039340',
    links: {
      Bandcamp: 'https://thesmallestcreature.bandcamp.com/track/queen',
      Spotify: 'https://open.spotify.com/album/1QeZFKvbcpNGn1WLCpesbX',
      'Apple Music': 'https://music.apple.com/us/album/queen-single/1741588476',
      'Amazon Music': 'https://music.amazon.com/albums/B0C69TXD2N',
      YouTube: 'https://www.youtube.com/watch?v=gGmTIY2VqSc',
    },
    buy: [{ what: 'download', from: '$0.99' }],
  },
  {
    slug: 'what-color-is-the-rain',
    title: 'What Color Is the Rain',
    kind: 'single',
    date: '2023-05-18',
    paper: 'var(--white)',
    night: true,
    cover: rain,
    tracks: [track('What Color Is the Rain', '4:45')],
    credits: [
      ['stefanos', ['vocals', 'guitar']],
      ['andreas', ['guitar', 'backing', 'producer', 'recording', 'mix']],
      ['iacovos', ['drums']],
      ['pavlos', ['bass']],
      ['mikaella', ['backing']],
      ['andy', ['mastering']],
    ],
    player: 'track=614559335',
    links: {
      Bandcamp:
        'https://thesmallestcreature.bandcamp.com/track/what-color-is-the-rain',
      Spotify: 'https://open.spotify.com/album/3otstOgQHy4X2mZy87H7fz',
      'Apple Music':
        'https://music.apple.com/us/album/what-color-is-the-rain-single/1684732120',
      'Amazon Music': 'https://music.amazon.com/albums/B0C3MSN41F',
      YouTube: 'https://www.youtube.com/watch?v=AJAeO82v9SU',
    },
    buy: [{ what: 'download', from: '$0.99' }],
  },
  {
    slug: 'magic-beans',
    title: 'Magic Beans',
    kind: 'album',
    date: '2020-09-30',
    paper: 'var(--green)',
    cover: magicBeans,
    tracks: [
      track('Would You Blink', '3:45'),
      track('October Song', '5:57'),
      track('Glow', '4:03'),
      track('Break Me', '3:05'),
      track('You Are Ready', '5:22'),
      track('Crawl', '4:02'),
      track('Let Burn', '3:53'),
      track('Find', '6:12'),
      track('Cut Through Me', '3:25'),
      track('Come Back', '3:44'),
      track('The Mist', '4:38'),
    ],
    credits: [
      ['stefanos', ['vocals', 'guitar', 'songs']],
      ['andreas', ['guitar', 'vocals', 'producer']],
      ['iacovos', ['drums']],
      ['pavlos', ['bass']],
    ],
    player: 'album=889793780',
    links: {
      Bandcamp: 'https://thesmallestcreature.bandcamp.com/album/magic-beans',
      Spotify: 'https://open.spotify.com/album/1MndTw0LOPWGHyz7HrR0OX',
      'Apple Music': 'https://music.apple.com/us/album/magic-beans/1529993101',
      'Amazon Music': 'https://music.amazon.com/albums/B08HCXQHF3',
      YouTube:
        'https://www.youtube.com/playlist?list=PLsuhxNQQThTmAz46nTtqdvVfJW0oneYdl',
    },
    buy: [
      { what: 'cd', from: '$10' },
      { what: 'download', from: '$7' },
    ],
  },
  {
    slug: 'million',
    title: 'Million',
    kind: 'album',
    date: '2016-11-18',
    paper: 'var(--yellow)',
    cover: million,
    tracks: [
      track('High Low You', '4:28'),
      track('Enchanting', '4:23'),
      track('Reboot', '4:29'),
      track('Copenhagen', '4:39'),
      track('Vanity Vote', '4:55'),
      track('Stay In Bed All Day', '5:26'),
      track('Moreon', '3:54'),
      track('Coward’s Wish', '4:18'),
      track('Angel', '4:24'),
      track('Spring', '3:46'),
      track('Sleep Baby', '6:09'),
    ],
    credits: [
      ['stefanos', ['vocals', 'guitar', 'songs', 'coproducer']],
      ['iacovos', ['drums']],
      ['stephanos', ['bass']],
      ['marios', ['recording', 'coproducer', 'mix']],
      ['george', ['cello']],
    ],
    player: 'album=2226942520',
    links: {
      Bandcamp: 'https://thesmallestcreature.bandcamp.com/album/million',
      'Apple Music': 'https://music.apple.com/us/album/million/1171446456',
    },
    buy: [
      { what: 'cd', from: '$10' },
      { what: 'download', from: '$7' },
    ],
  },
];

export const month = (date: string, lang: string) =>
  new Date(date).toLocaleDateString(lang, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

export const seconds = ({ length }: Track) => {
  const [minutes, rest] = length.split(':').map(Number);
  return minutes * 60 + rest;
};

// Every song, shortest first.
export const songs = releases
  .flatMap((release) => release.tracks.map((song) => ({ ...song, release })))
  .sort((a, b) => seconds(a) - seconds(b));
