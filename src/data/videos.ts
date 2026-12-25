export interface Video {
  title: string;
  kind: string;
  // The end of the address on YouTube.
  id: string;
  // The record it comes from.
  slug: string;
}

export const videos: Video[] = [
  { title: 'Queen', kind: 'Lyric video', id: 'gGmTIY2VqSc', slug: 'queen' },
  {
    title: 'What Color Is the Rain',
    kind: 'Lyric video',
    id: 'AJAeO82v9SU',
    slug: 'what-color-is-the-rain',
  },
  {
    title: 'October Song',
    kind: 'Music video',
    id: 'AffDYbe37sM',
    slug: 'magic-beans',
  },
  {
    title: 'Break Me',
    kind: 'Music video',
    id: 'ak_IrirMKGA',
    slug: 'magic-beans',
  },
  {
    title: 'High Low You',
    kind: 'Music video',
    id: 'OPnGv-mt8fo',
    slug: 'million',
  },
  {
    title: 'Vanity Vote',
    kind: 'Music video',
    id: 'nk8t2aEvH_4',
    slug: 'million',
  },
  {
    title: 'Enchanting',
    kind: 'Music video',
    id: '9953mx9tz9w',
    slug: 'million',
  },
  { title: 'Spring', kind: 'Music video', id: '3uQ3oC6j_o8', slug: 'million' },
  {
    title: 'Copenhagen',
    kind: 'Music video',
    id: 'eW3lWsMfuio',
    slug: 'million',
  },
  { title: 'Reboot', kind: 'Music video', id: 'HTw_2GA4YqY', slug: 'million' },
];
