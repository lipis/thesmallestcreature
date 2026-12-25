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
  year: number;
  // Who took it. We don't know it for the ones on stage.
  by?: string;
  // Where the band is, when it is small and a phone needs to cut the sides.
  focus?: string;
}

const theodora = { year: 2023, by: 'Theodora Iacovou' };
const nova = { year: 2017, by: 'Nova Vista Photography' };

// What is in each one is in src/text, for people who can't see it.
export const photos = {
  wide: {
    ...theodora,
    image: wide,
  },
  tall: {
    ...theodora,
    image: tall,
  },
  square: {
    ...theodora,
    image: square,
  },
  container: {
    ...nova,
    image: container,
    focus: '50% 58%',
  },
  wall: {
    ...nova,
    image: wall,
  },
  door: {
    ...nova,
    image: door,
  },
  stage: {
    year: 2017,
    image: stage,
    focus: '44% 60%',
  },
  ribbons: {
    year: 2017,
    image: ribbons,
  },
} satisfies Record<string, Photo>;
