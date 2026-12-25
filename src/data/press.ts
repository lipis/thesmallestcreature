export interface Quote {
  by: string;
  href: string;
  // Word for word from the article, so it isn't translated.
  text: string;
  // About the voice of Stefanos and not the whole band.
  voice?: true;
  // Quotes that aren't in English are only on the pages in their language.
  lang?: string;
}

// By record. Every link was opened and every quote found in its article in
// December 2026. Some links on the band's old press page now belong to casinos
// and football streams, so they are not here: aupium.com, axs.com,
// enjoymosaic.com, iaemagazine.com and prog-sphere.com.
export const press: Record<string, Quote[]> = {
  band: [
    {
      by: 'Cyprus Mail, 2026',
      href: 'https://cyprus-mail.com/2026/06/24/fengaros-festival-returns-in-all-its-glory',
      text: 'hypnotic',
    },
    {
      by: 'INK, 2022',
      href: 'https://ink.com/articles/86485/smallest-creature-theloyme-na-timoyme-ti-moysiki',
      text: 'ξεχωρίζει για τις σαγηνευτικές του μελωδίες',
      lang: 'el',
    },
    {
      by: 'Europavox, 2023',
      href: 'https://www.europavox.com/bands/the-smallest-creature/',
      text: 'a knack for psychedelia, and candied pop melodies',
    },
    {
      by: 'Cyprus Mail, 2023',
      href: 'https://cyprus-mail.com/2023/05/24/alternative-rockers-take-the-stage-to-celebrate-the-untapped-beauty-of-life/',
      text: 'fiercely independent spirit and unfaltering endurance',
    },
  ],
  queen: [
    {
      by: 'Parent With Angst',
      href: 'https://www.parentwithangst.com/blog/the-smallest-creature-queen',
      text: 'a cascade of sonic brilliance',
    },
    {
      by: 'Indie Music Discovery',
      href: 'https://www.indiemusicdiscovery.com/the-smallest-creature-releases-latest-alt-rock-and-grunge-offering-queen/',
      text: 'a testament to the band’s artistic prowess',
    },
  ],
  'what-color-is-the-rain': [
    {
      by: 'Modern Mystery',
      href: 'https://modernmysteryblog.com/2023/07/07/what-color-is-the-rain-by-the-smallest-creature/',
      text: 'a paradox of both strength and sensitivity',
    },
  ],
  'magic-beans': [
    {
      by: 'Music-News',
      href: 'https://www.music-news.com/review/UK/14382/Album/The-smallest-Creature',
      text: 'one dreamy package',
    },
    {
      by: 'Echoes and Dust',
      href: 'https://echoesanddust.com/2020/10/the-smallest-creature-magic-beans/',
      text: 'they show that it can still be done the way it should be',
    },
    {
      by: 'The Big Takeover',
      href: 'http://bigtakeover.com/recordings/ThesmallestCreatureMagicBeansSelfReleased',
      text: 'growing to unimaginable heights',
    },
    {
      by: 'We All Want Someone to Shout For',
      href: 'https://weallwantsomeone.org/2020/10/16/the-smallest-creature-magic-beans/',
      text: 'lean mean guitar riffs',
    },
    {
      by: 'Noho Arts District',
      href: 'https://nohoartsdistrict.com/the-smallest-creature-magic-beans-album-release/',
      text: 'an anthemic album, so full of purposeful, reasoned poetic music',
    },
    {
      by: 'Short and Sweet NYC',
      href: 'http://www.shortandsweetnyc.com/2020/12/the-smallest-creature-magic-beans/',
      text: 'atmospheric metallic jabs',
    },
    {
      by: 'Infrared',
      href: 'https://infraredmag.com/new-music-review-the-smallest-creature-magic-beans/',
      text: 'a must listen for any rock fan',
    },
    {
      by: 'Rebel Noise',
      href: 'https://www.rebelnoise.com/articles/alt-rock-band-the-smallest-creature-return-with-exciting-new-album',
      text: 'The smallest Creature’s sound is their own – and it’s super!',
    },
    {
      by: 'The Music Court',
      href: 'https://musiccourtblog.com/2020/12/03/the-smallest-creature-collectively-knows-who-they-are-with-latest-album-the-magic-beans/',
      text: 'get ready to transport yourself into another dimension',
    },
    {
      by: 'Vents',
      href: 'https://ventsmagazine.com/2020/11/20/cd-review-magic-beans-by-the-smallest-creature/',
      text: 'Poetry and purpose all rolled into one for our ears to hear',
    },
    {
      by: 'Music Street Journal',
      href: 'https://www.musicstreetjournal.com/index_cdreviews_display.cfm?id=107350',
      text: 'no matter how you label it, this is a great set',
    },
  ],
  million: [
    {
      by: 'I Don’t Hear a Single',
      href: 'https://hearasingle.blogspot.com/2017/06/the-smallest-creature-million.html',
      text: 'stunning, beautifully produced and incredibly worthwhile',
    },
    {
      by: 'Paste',
      href: 'https://www.pastemagazine.com/articles/2016/09/the-smallest-creature-share-reboot.html',
      text: 'like a dose of heaven',
      voice: true,
    },
    {
      by: 'Indie Band Guru',
      href: 'http://indiebandguru.com/the-smallest-creature-delivers-big-hits-with-debut-album-million/',
      text: 'a dark and sophisticated tone',
    },
    {
      by: 'Middle Tennessee Music',
      href: 'http://www.midtnmusic.com/the-smallest-creature-reboot/',
      text: 'a sound that takes us back as much as it propels us forward',
    },
  ],
};
