import type { ImageMetadata } from 'astro';
import container from '../images/2017-container.jpg';
import door from '../images/2017-door.jpg';
import ribbons from '../images/2017-ribbons.jpg';
import stage from '../images/2017-stage.jpg';
import wall from '../images/2017-wall.jpg';
import square from '../images/2023-square.jpg';
import tall from '../images/2023-tall.jpg';
import wide from '../images/2023-wide.jpg';

export interface Photo {
  image: ImageMetadata;
  alt: string;
  year: number;
  // Who took it. We don't know it for the ones on stage.
  by?: string;
  // Where the band is, when it is small and a phone needs to cut the sides.
  focus?: string;
}

const theodora = { year: 2023, by: 'Theodora Iacovou' };
const nova = { year: 2017, by: 'Nova Vista Photography' };

export const photos = {
  wide: {
    ...theodora,
    image: wide,
    alt: 'The four members of the band next to each other in red and blue light, in front of a dark wall',
  },
  tall: {
    ...theodora,
    image: tall,
    alt: 'The four members of the band standing in red and blue light, from head to toe',
  },
  square: {
    ...theodora,
    image: square,
    alt: 'The four members of the band close together in red and blue light',
  },
  container: {
    ...nova,
    image: container,
    focus: '50% 58%',
    alt: 'The four members of the band, very small, on top of a long shipping container with their legs hanging',
  },
  wall: {
    ...nova,
    image: wall,
    alt: 'The four members of the band, very small, at the foot of a big white wall',
  },
  door: {
    ...nova,
    image: door,
    alt: 'The four members of the band leaning on a scratched metal door',
  },
  stage: {
    year: 2017,
    image: stage,
    focus: '44% 60%',
    alt: 'The band from far away, very small, on a stage with a giant wall of red ribbons',
  },
  ribbons: {
    year: 2017,
    image: ribbons,
    alt: 'The band on stage in violet light, with a wall of ribbons behind them',
  },
} satisfies Record<string, Photo>;
