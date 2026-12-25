export interface Video {
  title: string;
  kind: 'music' | 'lyrics';
  // The end of the address on YouTube.
  id: string;
  // The record it comes from.
  slug: string;
}

export const videos: Video[] = [
  { title: 'Queen', kind: 'lyrics', id: 'gGmTIY2VqSc', slug: 'queen' },
  {
    title: 'What Color Is the Rain',
    kind: 'lyrics',
    id: 'AJAeO82v9SU',
    slug: 'what-color-is-the-rain',
  },
  {
    title: 'October Song',
    kind: 'music',
    id: 'AffDYbe37sM',
    slug: 'magic-beans',
  },
  {
    title: 'Break Me',
    kind: 'music',
    id: 'ak_IrirMKGA',
    slug: 'magic-beans',
  },
  {
    title: 'High Low You',
    kind: 'music',
    id: 'OPnGv-mt8fo',
    slug: 'million',
  },
  {
    title: 'Vanity Vote',
    kind: 'music',
    id: 'nk8t2aEvH_4',
    slug: 'million',
  },
  {
    title: 'Enchanting',
    kind: 'music',
    id: '9953mx9tz9w',
    slug: 'million',
  },
  { title: 'Spring', kind: 'music', id: '3uQ3oC6j_o8', slug: 'million' },
  {
    title: 'Copenhagen',
    kind: 'music',
    id: 'eW3lWsMfuio',
    slug: 'million',
  },
  { title: 'Reboot', kind: 'music', id: 'HTw_2GA4YqY', slug: 'million' },
];
