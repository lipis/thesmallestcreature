# The smallest Creature

Website for The smallest Creature, an alternative rock quartet from Larnaca, Cyprus. It has a page for each of the pages on the band's current site ([thesmallestcreature.com](https://www.thesmallestcreature.com)), at the same addresses, and a new one for each record.

**This is a draft.** Until the site moves to the band's own domain, the footer says so and search engines are told not to index it.

The idea behind the design is scale: the letters and the flamingo are giant, the creature is tiny. It has eight legs and four kinds of shoes, one pair for each member of the band. Longer songs have bigger titles, shorter quotes have bigger letters, and every record has its own colour and drawing. The real covers walk around on the creature's legs.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`, and `npm run format` runs Prettier.

## Edit it

- `src/data/releases.ts`: records, covers, songs, credits, links and prices. A new record gets its page, its place on the home page, in the music, in the shop and in the press kit from here. It also needs a drawing in `src/components/Art.astro`.
- `src/data/videos.ts`: videos on YouTube
- `src/data/photos.ts`: photos, each with the person who took it. All of them are in the press kit.
- `src/data/press.ts`: quotes, each with its source
- `src/data/site.ts`: members, shows, contact details and links
- `src/images/`: the files of the covers and the photos, up to 3000 pixels wide and without location data
- `src/pages/`: the texts of the other pages
- `src/styles/global.css`: colours, layout and the menu

The pictures that chats and social networks show for each link are in `public/`. To take them again, run `npm install --no-save playwright` once and then `node scripts/share-images.js` while the site is running.

Built with [Astro](https://astro.build) and plain CSS. There are no trackers and no cookies, and nothing loads from Bandcamp or YouTube before a visitor presses play. The fonts, [Gasoek One](https://github.com/JAMO-TYPEFACE/Gasoek) and [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next), are self-hosted.

## Deploy

Every push to `main` deploys to GitHub Pages. Turn it on once under Settings → Pages → Source: GitHub Actions. When the site moves to the band's own domain, change `SITE` and `BASE` in `.github/workflows/site.yml`.

---

Made with ❤️ by [Lipis](https://lipis.dev)
