// Takes the pictures that chats and social networks show for a link: og.png for
// the site and one for each record. Run it while `npm run dev` is running.
import { chromium } from 'playwright';

const home = 'http://localhost:4321/';
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: 'reduce',
});

async function shoot(address, file) {
  await page.goto(address, { waitUntil: 'networkidle' });
  await page.addStyleTag({
    content: `
      nav, .menu, .intro, .play, label, .about, astro-dev-toolbar { display: none !important; }
      header { position: fixed !important; inset: auto 0 16px; }
      header .name { font-size: 54px !important; }
      .hero { min-height: 100vh !important; }
      .record.own { margin: 0; padding-top: 4vw; height: 100vh; }
      .queen.own > .art { top: 4.5vw; }
      .million.own > .art { top: 0; }`,
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `public/${file}.png` });
}

await shoot(home, 'og');
const records = await page.$$eval('a.record', (links) =>
  links.map(({ href }) => href),
);
for (const address of records) {
  await shoot(address, new URL(address).pathname.replaceAll('/', ''));
}
await browser.close();
