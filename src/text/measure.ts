import { readFileSync } from 'node:fs';
import { create, type Font } from 'fontkitten';

// The fonts of the giant letters, with the same size-adjust as in global.css.
const fonts = Object.entries({
  'gasoek-one/files/gasoek-one-latin-400': 1,
  'commissioner/files/commissioner-greek-900': 1.22,
  'commissioner/files/commissioner-cyrillic-900': 1.22,
  'dela-gothic-one/files/dela-gothic-one-japanese-400': 1,
}).map(([name, size]) => {
  const file = `node_modules/@fontsource/${name}-normal.woff2`;
  const font = create(readFileSync(file)) as Font;
  return { font, em: size / font.unitsPerEm };
});

// How wide a word is in the giant letters and where the creature can stand on
// it, all in ems. So every title fits, whatever the language.
export function measure(word: string) {
  let wide = 0;
  const step = 0.02;
  const tops: number[] = [];

  for (const letter of word) {
    const code = letter.codePointAt(0)!;
    const { font, em } = fonts.find(({ font }) =>
      font.hasGlyphForCodePoint(code),
    )!;
    const glyph = font.glyphForCodePoint(code);

    // Curves count as straight lines, that is close enough.
    let start: number[];
    let from: number[];
    for (const { command, args } of glyph.path.commands) {
      const to = command === 'closePath' ? start! : args.slice(-2);
      if (command === 'moveTo') start = to;
      else {
        const [[x1, y1], [x2, y2]] = [from!, to]
          .map(([x, y]) => [wide + x * em, y * em])
          .sort(([a], [b]) => a - b);
        for (let i = Math.ceil(x1 / step); i * step < x2; i++) {
          const y = y1 + ((y2 - y1) * (i * step - x1)) / (x2 - x1);
          tops[i] = Math.max(tops[i] ?? 0, y);
        }
      }
      from = to;
    }
    wide += glyph.advanceWidth * em;
  }

  // The best place is flat, low and close to the middle.
  const places = tops.map((_, i) => {
    const under = Array.from({ length: 13 }, (_, n) => tops[i + n - 6] ?? 0);
    const y = Math.max(...under);
    const x = i * step;
    const hole = y - Math.min(...under);
    return { x, y, bad: Math.abs(x - wide / 2) + y * 6 + hole * 10 };
  });
  const { x, y } = places
    .filter(({ y }) => y > 0.5)
    .reduce((best, place) => (place.bad < best.bad ? place : best));
  return { wide, x, y };
}
