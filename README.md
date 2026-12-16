# Pink Tulip Birthday

A one-page, phone-first birthday surprise: a gift to unwrap, an illustrated meadow with Hello Kitty and tulips, a swipeable photo story, tulip love notes, four little synced song moments, a cake with candles to blow out, a sealed letter, and a starry finale — all wrapped in pink, buttery-smooth animations, and a soft little music-box tune.

![Pink Tulip Birthday — link-preview artwork](assets/social-card.jpg)

**Everything is static and self-contained.** No frameworks, no build step, no external services or network requests, no tracking — the four song excerpts are bundled locally too. You can host it for free on GitHub Pages.

---

## 1. Take a look

Double-click **`index.html`** to open it in a browser. For the most accurate phone preview, open it through a tiny local server or just deploy it (section 3) and open the link on your phone.

The site includes:

| Moment | What happens |
| --- | --- |
| **Opening gift** | Tap the present → confetti, a music-box tune, the gift lid pops, and the whole screen lifts like a curtain. |
| **Hero** | “Happy Birthday, [Her Name]” floats over an original hand-drawn, cartoon-storybook meadow (ink outlines, doodles, paper grain) with tulips and Hello Kitty. Petals drift, clouds move, and scrolling adds layered parallax. |
| **Our story** | A snap-to-swipe photo rail (12 cards) with tilt, tape, dots, arrows on desktop, and a full-screen lightbox with swipe + keyboard navigation. |
| **Tulip notes & songs** | Five tulips. The first opens your written note; the other four open a mini song player. Each starts at the line you chose and runs to the end of the song, with real-time lyrics that follow along. Pause, stop or replay from the sheet; closing it stops the song and brings the music-box back. |
| **Make a wish** | Tap each candle. When the last flame goes out, confetti bursts and your birthday wish appears. You can light the candles again. |
| **The letter** | Tap the sealed envelope. The flap opens, the paper lifts, and a handwritten letter unfolds below. Tap again to fold it back. |
| **Finale** | A starry garden with Hello Kitty, tulips, a lantern, fireflies and a heart button that sends little hearts flying. |
| **Sound** | A tiny floating button (bottom right) pauses/resumes the original music-box loop. The choice is remembered on that phone. |
| **Motion** | A sparkle button (top left) turns animations on/off. Motion is **on by default** — even if the device's system “Reduce Motion” setting is on — and the choice is remembered on that device. |

Extra touches: a scroll-progress line with a tiny heart at its leading edge, reveal-on-scroll, tap-anywhere hearts in the hero/finale, automatic pause of off-screen petals, a sparkle-button calm mode, and a usable no-JavaScript fallback for reading.

### Motion passes (v2 + v3)

The motion passes turn every section change into a little story beat:

- The meadow illustration **settles** as the gift curtain lifts, and the hero greeting **lifts and fades** as you scroll into the photo story.
- Section headings arrive in a **staggered wave** (kicker → title → intro), the five tulips **pop up one by one**, and the finale content cascades in.
- The photo lightbox is a **shared-element transition**: the picture grows out of the polaroid you tapped, then flies back into its card when you close it. Previous/next slides photos in from the direction you're travelling.
- A soft **sheen** glides across the gift button and the “extra love” button every few seconds, and photos gently zoom under your finger while pressing.
- **Motion now plays by default.** The site used to honor the device's `prefers-reduced-motion` setting, which quietly switched all the animation off on phones/PCs where that setting is enabled — the likely reason the scroll animations were invisible. The sparkle button at the top left is now the single switch for a calm page.
- Hero parallax and the heading lifts are a little stronger, so scrolling feels clearly choreographed rather than almost still.
- Everything uses transforms, opacity and the Web Animations API only; the flying-photo clone is removed after landing, and all of it switches off with the sparkle motion toggle.

### Hand-drawn look (v3)

The artwork now reads like a doodled storybook instead of clean vector clip-art:

- Inked outlines on the clouds, sun rays, trees, cottage, hills, pond, balloon, tulips, kitty, cake, candles, lantern and wax seal.
- Little pencil-style extras: a curl inside each cloud, grass tufts, cross-shaped sky sparkles, smoke bubbles, a sleepy face on the finale moon, hatching on the cottage roof, and a hand-drawn swirl inside the envelope seal.
- A squiggly underline draws itself beneath each section's italic title as it reveals.
- Polaroid cards, the letter and the cake get slightly inked sketchbook borders; the main buttons get a soft sheen.
- A whisper of paper grain is layered over the whole page (static PNG texture — it never animates and doesn't repaint on scroll).

---

## 2. Make it yours

### A. Add your photos of us (`us1.jpg` … `us12.jpg`)

Put your photos in the **`photos/`** folder using exactly these names:

| Card | File | What you can change in `index.html` |
| --- | --- | --- |
| 1 | `photos/us1.jpg` | caption, date/place, alt text |
| 2 | `photos/us2.jpg` | caption, date/place, alt text |
| 3 | `photos/us3.jpg` | caption, date/place, alt text |
| 4 | `photos/us4.jpg` | caption, date/place, alt text |
| 5 | `photos/us5.jpg` | caption, date/place, alt text |
| 6 | `photos/us6.jpg` | caption, date/place, alt text |
| 7 | `photos/us7.jpg` | caption, date/place, alt text |
| 8 | `photos/us8.jpg` | caption, date/place, alt text |
| 9 | `photos/us9.jpg` | caption, date/place, alt text |
| 10 | `photos/us10.jpg` | caption, date/place, alt text |
| 11 | `photos/us11.jpg` | caption, date/place, alt text |
| 12 | `photos/us12.jpg` | caption, date/place, alt text |

The twelve placeholder images are already there — replacing them is all you need to do. Cards crop to a **4:5 portrait** shape; the lightbox shows the uncropped photo.

**Photo tips**

- Export from your phone as **JPG** (not HEIC, because some browsers can't read HEIC).
- Around **1200–1600 px on the long side** and **under ~400 KB each** keeps the site fast on mobile data. A free tool like [Squoosh](https://squoosh.app) works well.
- Keep filenames lowercase and exactly `us1.jpg` … `us12.jpg`.
- If you use `.jpeg`, `.png` or `.webp`, either rename the files to `.jpg` or update the `src="photos/usX.jpg"` references in `index.html`.
- **More than twelve photos?** In `index.html`, copy one complete `<figure class="memory-card">…</figure>` block, update `data-index` / `data-open-photo` to the next number (11 for the 12th, 12 for the 13th, and so on), the `img src` to `photos/us13.jpg`, the alt text, both placeholder captions and the button's `aria-label`. The dots and lightbox adapt automatically (the dots shrink automatically once there are more than nine).

### B. Replace the text placeholders

Open **`index.html`** in any text editor and search for the bracketed placeholders. Use “Replace all” for each one:

| Placeholder | Where it appears |
| --- | --- |
| `[Her Name]` | page title, link preview, gate, hero, wish, letter and finale |
| `[A tiny description for the link preview…]` | the `<meta name="description">` near the top of `index.html` |
| `[Your Name]` | the tulip-note signature, letter signature, footer |
| `[Birthday Date]` | opening gift screen |
| `[Date]` | letter date |
| `[Caption for us1]` … `[Caption for us12]` | photo-card captions |
| `[date or place]` | the small line under each photo caption |
| `[Photo of us 1 — add your own description]` … | image alt text (for accessibility) |
| `[A short, sweet line about her…]` | hero paragraph |
| `[A line or two about us…]` | photo section intro |
| `[A little intro to the five things…]` | tulip section intro |
| `[Something like: “Three tiny candles…]` | cake intro |
| `[A tiny teaser for the letter…]` | letter section intro |
| `[Write your birthday wish…]` | the message revealed when all candles are out |
| `[Write the first paragraph…]` etc. | the letter paragraphs |
| `[A final birthday message…]` | finale paragraph |
| `[A sweet line that appears when she taps the heart.]` | the line under the heart button |

The **five tulip notes** live at the very top of **`js/app.js`**, in the `NOTES` array. A written note looks like this:

```js
{
  title: '[Your title]',
  body: '[Your note goes here.]'
}
```

The four song tulips are just references to the song data in `js/songs.js`:

```js
{ song: 'sure' }     // Sure Thing — Miguel
```

Edit the written title/body, or swap a song note back to a written note by replacing its `{ song: '…' }` entry with `{ title, body }`. Tulip button labels update automatically.

### C. The four tulip songs

Tulips **02–05** are now miniature synced players for the four songs you chose:

| Tulip | Song | Artist | First lyric → end (excerpt) |
| --- | --- | --- | --- |
| 02 | Sure Thing | Miguel | 0:23 → end (2:53 excerpt) |
| 03 | Stuck with Me | The Neighbourhood | 2:53 → end (1:26 excerpt) |
| 04 | Cupid's Chokehold | Gym Class Heroes | 0:55 → end (3:10 excerpt) |
| 05 | we fell in love in october | girl in red | 0:33 → end (2:33 excerpt) |

Each clip opens with a 1.5-second lead-in **before** the first line you wrote, then plays to the end of the song. She can pause, resume, stop or replay it, and closing the sheet stops it. The lyric card highlights the active line and lights up words as they are sung (line-by-line for *Cupid's Chokehold*, word-by-word for the other three). The main music-box pauses while a song is open and resumes when the sheet closes.

The four trimmed 128 kbps MP3s live in **`assets/songs/`** (about 9.6 MB total). They were cut from the local copies in `C:\Users\bendy\Music\Mornye`, and the timings come from the synced lyrics embedded in those files. The site needs **no Drive link and no internet** while it plays.

The lyric timing data is in **`js/songs.js`**. Each track has `title`, `artist`, `audio`, `duration`, and `lines` (each line has words with times in seconds from the start of the trimmed clip). If you replace a track with a different version, swap its MP3 in `assets/songs/`, update its `audio`/`duration`, and adjust the lyric times — or ask and they can be regenerated.

The songs are commercial recordings, included for your personal gift. Don't publish the archive commercially. More in the legal note at the end.

### D. Change the colours (optional)

The palette lives at the top of **`css/style.css`** in `:root`:

```css
--rose-500: #f0568b;   /* main pink */
--berry:    #742b4b;   /* body text */
--cream:    #fff9f2;   /* page background */
--gold:     #ffd68a;   /* little warm accents */
```

Change those and the whole site follows. The illustration colours are set with `--tulip-*` variables right inside `index.html`.

### E. Sound & autoplay

The **ambient music-box melody** is original and synthesised live with the Web Audio API. It starts on the tap that opens the gift (the browser needs that tap anyway) and can be paused with the round sliding-bars button at the bottom right. The off state is saved in `localStorage` on the device, so when she reopens it, it stays quiet until she taps the button.

The four **song tulips** use the bundled MP3s described in section C. They have their own pause/stop/replay controls inside the sheet and start from the tap that opens that tulip. Opening a song pauses the music-box; closing the sheet starts the music-box again if it was playing before. The floating sound button only controls the music-box, so the tulip songs remain available even if the music-box was muted.

If you'd rather have it start silent every time, find `let soundOn = store.get('tulip-birthday-sound') !== 'off';` in `js/app.js` and change it to `let soundOn = false;`. She can still tap the sound button if she wants to hear the tune.

### F. Swap the illustrations (optional)

The meadow scenes, tulip icon and Hello Kitty fan art are **original SVG artwork drawn for this project**. They're inline in `index.html` (look for the `SHARED SVG ART` and `HERO` comments) plus standalone files in `assets/`:

- `assets/tulip.svg` — the tulip mark
- `assets/hello-kitty.svg` — full-body fan art
- `assets/favicon.svg` — browser/tab icon
- `assets/apple-touch-icon.png` — home-screen icon
- `assets/social-card.jpg` — link-preview image

If you want to drop in your own Ghibli-style background, replace the `.hero__scene` SVG with an `<img>` or `background-image` and keep the `.hero__content` text on top. The version here deliberately uses original Ghibli-inspired scenery rather than film stills so it's safe to publish.

---

## 3. Publish it with GitHub Pages

1. Create a free GitHub account (if you don't have one) and a new **public** repository, for example `birthday-surprise`.
2. Upload **the contents of this folder** to the repository root — not the folder itself. You should see `index.html` at the top level of the repo alongside `css/`, `js/`, `assets/`, `photos/`, `README.md` and `PROMPT.md`.
   - On the GitHub website: **Add file → Upload files**, drag in all files/folders, then **Commit changes**.
   - Make sure hidden files like **`.nojekyll`** are included if you use Git on a computer. (GitHub's web upload can't see hidden files by drag-and-drop; creating an empty `.nojekyll` in the repo via **Add file → Create new file** works too. It's optional — the site works without it.)
3. In the repo: **Settings → Pages**.
4. Under **Build and deployment → Source**, pick **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then **Save**.
6. Wait ~1–2 minutes. Your link will be shown there and looks like:

   `https://YOUR-USERNAME.github.io/birthday-surprise/`

7. Open the link on your phone. On iPhone, **Share → Add to Home Screen** gives it an app-like icon. On Android, **Chrome menu → Add to Home screen**.

**If you update the site later**, GitHub Pages can take a minute or two to refresh; use a private/incognito tab on the phone to beat caching while testing.

### A note on privacy

A public GitHub Pages site and its files (including `photos/us1.jpg` … `us12.jpg`) are **public to anyone who has the link** — and discoverable if the repo is public. If you want it to stay just between the two of you, keep the link private and don't share the repo. GitHub Pages from a **private** repository requires a paid GitHub plan at the time of writing. For a private alternative, Netlify Drop, Vercel, Cloudflare Pages, or Firebase Hosting can host the same files; the site needs no configuration.

Link previews (WhatsApp/iMessage/Discord) use `assets/social-card.jpg`. Some apps need an absolute image URL; if no preview image appears, change the `og:image` content in `index.html` to `https://YOUR-USERNAME.github.io/birthday-surprise/assets/social-card.jpg`.

---

## 4. Smoothness notes (why it should feel good on a phone)

- Only `transform` and `opacity` are animated; no layout-thrashing animations.
- The hero's parallax and scroll-linked greeting fade share one `requestAnimationFrame` update, only while the hero is on screen. Falling petals and fireflies pause automatically when their section is off-screen.
- The lightbox shared-element flight uses a temporary `<img>` clone with the Web Animations API (transform + opacity); it is removed the moment the flight ends, so no extra DOM or loops linger. In calm mode it falls back to a simple fade.
- The gallery uses native scroll-snap and momentum scrolling instead of a JavaScript carousel.
- Photos are lazy-loaded and have fixed dimensions to prevent layout jumps.
- The song player builds its lyric lines once per opening, then only updates the active line/word and the progress bar while the song is actually playing. Its `requestAnimationFrame` loop stops on pause, stop, close or when the sheet is hidden. Only one audio element exists, so at most one song plays, and the music-box is paused while it does. The four MP3s are fetched only when a song tulip is opened, not during the initial page load.
- The confetti canvas is capped at 2× DPR and stops its animation loop the moment the last particle is gone.
- On-device scroll/pinch zoom is respected. With the **sparkle button turned off** (calm mode), the site drops the curtain instantly, hides petals/confetti, pauses parallax and the scroll-linked greeting, and shows every section immediately.
- **Note on system Reduce Motion:** this site intentionally does not use the device's `prefers-reduced-motion` switch to hide the show, because many phones and PCs ship with that on and the whole experience looked static. The sparkle toggle is the reliable, visible control; its state is saved in `localStorage`.
- Fonts are self-hosted and preloaded, so there are no third-party font requests.

If you're editing and want to check performance on a phone: open Chrome on Android with `chrome://inspect`, or Safari Web Inspector on iPhone (Develop menu on a Mac) and check the FPS / Layers panels while scrolling. The two heaviest optional pieces are the hero parallax SVG layers and the confetti canvas; both are easy to disable if you ever need to.

---

## 5. File map

```
birthday-site/
├── index.html                  ← all text/content lives here
├── README.md
├── PROMPT.md                   ← copy-paste prompt to rebuild/extend with an AI
├── .nojekyll
├── css/
│   └── style.css               ← palette, layout, animation keyframes
├── js/
│   ├── app.js                  ← NOTES array + interactions, music, song player, confetti
│   └── songs.js                ← the four tracks: titles, MP3 paths, synced lyric timings
├── photos/
│   ├── us1.jpg
│   ├── …
│   └── us12.jpg
└── assets/
    ├── favicon.svg
    ├── tulip.svg
    ├── hello-kitty.svg
    ├── apple-touch-icon.png
    ├── social-card.jpg
    ├── paper-grain.png         ← static hand-drawn paper texture
    ├── songs/                  ← four trimmed MP3 excerpts (128 kbps)
    └── fonts/                  ← self-hosted Playfair Display, Caveat, Quicksand (OFL)
```

---

## 6. Credits & a small legal note

- **Fonts:** Playfair Display, Caveat and Quicksand, all under the SIL Open Font License; the Latin woff2 files are bundled in `assets/fonts/`.
- **Artwork:** The tulip, Hello Kitty fan art, meadow scenes, cake, envelope and night garden are original illustrations created for this project, drawn in an inked cartoon-storybook style with a generated paper-grain texture. Hello Kitty is a fan-art depiction for a personal birthday gift — it is not official merchandise or affiliated with Sanrio. The landscapes are original Ghibli-inspired scenes, not stills or artwork from any Studio Ghibli film.
- **Music:** The ambient music-box melody is original and synthesised in the browser. The four tulip songs are commercial recordings — *Sure Thing* (Miguel), *Stuck with Me* (The Neighbourhood), *Cupid's Chokehold* (Gym Class Heroes) and *we fell in love in october* (girl in red) — trimmed to short excerpts and bundled for this personal gift; all rights remain with their artists and labels. The synced lyric timings were taken from the files' embedded LRC tags and the 244-second *Cupid's Chokehold* FLAC. Please don't redistribute or sell the site as-is.
- If you plan to sell, publish commercially, or use official Sanrio/Ghibli imagery, get the appropriate permissions. For a personal birthday surprise, enjoy it as is.

Made with a whole heart, a little code and quite a lot of tulips. Have a beautiful birthday. 🌷
