import type { ImageMetadata } from 'astro';
import magicBeans from '../images/magic-beans.jpg';
import million from '../images/million.jpg';
import queen from '../images/queen.jpg';
import rain from '../images/what-color-is-the-rain.jpg';

export interface Track {
  title: string;
  length: string;
}

export interface Release {
  slug: string;
  title: string;
  kind: 'Single' | 'Album';
  date: string;
  paper: string;
  // The rain always falls at night.
  night?: true;
  about: string;
  cover: ImageMetadata;
  // What is on the cover, for people who can't see it.
  alt: string;
  tracks: Track[];
  credits: [string, string][];
  // The number in the address of the Bandcamp player.
  player: string;
  links: Record<string, string>;
  buy: { what: string; from: string }[];
}

const track = (title: string, length: string): Track => ({ title, length });

// Newest first.
export const releases: Release[] = [
  {
    slug: 'queen',
    title: 'Queen',
    kind: 'Single',
    date: '2023-06-15',
    paper: 'var(--coral)',
    about:
      'Heavy guitars about looking back when you should be moving on, with a long solo at the end. Like the single before it, it started as a sketch in the first months of the pandemic.',
    cover: queen,
    alt: 'A face with closed eyes in a red and yellow shape, on black',
    tracks: [track('Queen', '5:34')],
    credits: [
      ['Stefanos Marnerides', 'vocals, guitar'],
      ['Andreas Matheou', 'guitar, backing vocals, producer, recording, mix'],
      ['Iacovos Stylianides', 'drums'],
      ['Pavlos Papadopoulos', 'bass'],
      ['Andy Walter, Abbey Road Studios, London', 'mastering'],
    ],
    player: 'track=3746039340',
    links: {
      Bandcamp: 'https://thesmallestcreature.bandcamp.com/track/queen',
      Spotify: 'https://open.spotify.com/album/1QeZFKvbcpNGn1WLCpesbX',
      'Apple Music': 'https://music.apple.com/us/album/queen-single/1741588476',
      'Amazon Music': 'https://music.amazon.com/albums/B0C69TXD2N',
      YouTube: 'https://www.youtube.com/watch?v=gGmTIY2VqSc',
    },
    buy: [{ what: 'Download', from: '$0.99' }],
  },
  {
    slug: 'what-color-is-the-rain',
    title: 'What Color Is the Rain',
    kind: 'Single',
    date: '2023-05-18',
    paper: 'var(--white)',
    night: true,
    about:
      'A marching beat that ends very loud. It’s a song about standing up to the chaos, and stopping for a minute to listen.',
    cover: rain,
    alt: 'A dark blue storm cloud on top of an electricity pylon, in a violet sky',
    tracks: [track('What Color Is the Rain', '4:45')],
    credits: [
      ['Stefanos Marnerides', 'vocals, guitar'],
      ['Andreas Matheou', 'guitar, backing vocals, producer, recording, mix'],
      ['Iacovos Stylianides', 'drums'],
      ['Pavlos Papadopoulos', 'bass'],
      ['Mikaella Tsangari', 'backing vocals'],
      ['Andy Walter, Abbey Road Studios, London', 'mastering'],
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
    buy: [{ what: 'Download', from: '$0.99' }],
  },
  {
    slug: 'magic-beans',
    title: 'Magic Beans',
    kind: 'Album',
    date: '2020-09-30',
    paper: 'var(--green)',
    about:
      'The second album, and the first as a quartet. Recorded and mixed in 2020 at Hot Soap Studios, with guitarist Andreas Matheou producing.',
    cover: magicBeans,
    alt: 'A nerve cell with long branches that glow in the dark',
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
      ['Stefanos Marnerides', 'vocals, guitar, songs'],
      ['Andreas Matheou', 'guitar, vocals, producer'],
      ['Iacovos Stylianides', 'drums'],
      ['Pavlos Papadopoulos', 'bass'],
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
      { what: 'CD', from: '$10' },
      { what: 'Download', from: '$7' },
    ],
  },
  {
    slug: 'million',
    title: 'Million',
    kind: 'Album',
    date: '2016-11-18',
    paper: 'var(--yellow)',
    about:
      'The first album, made by three. Recorded at Fishbone Studios in Larnaca, under what used to be the Barrel House pub. Reboot, Copenhagen, Spring and Enchanting came out as singles first.',
    cover: million,
    alt: 'An old television in a dark room, with noise on the screen',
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
      ['Stefanos Marnerides', 'vocals, guitar, songs, co-producer'],
      ['Iacovos Stylianides', 'drums'],
      ['Stephanos Nicolaou', 'bass'],
      ['Marios Hadjikos', 'recording, co-producer, mix'],
      ['George Shilling', 'cello on Spring and Sleep Baby'],
    ],
    player: 'album=2226942520',
    links: {
      Bandcamp: 'https://thesmallestcreature.bandcamp.com/album/million',
      'Apple Music': 'https://music.apple.com/us/album/million/1171446456',
    },
    buy: [
      { what: 'CD', from: '$10' },
      { what: 'Download', from: '$7' },
    ],
  },
];

export const month = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', {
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
