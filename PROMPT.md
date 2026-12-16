# Master prompt — Pink Tulip Birthday website

Use this prompt with any AI coding tool (or as a brief for a developer) if you want to rebuild, restyle or extend this birthday site.

**How to include your photos**

1. Name your photos **`us1.jpg` through `us12.jpg`** — in the order you want them to appear.
2. Attach them to the prompt if your AI tool accepts images/files. Add this line at the top if needed: *"I've attached our photos of us; use them as us1.jpg through us12.jpg in that order."*
3. If the tool can't take files, generate the site with the placeholder photos and upload your real ones into the **`photos/`** folder afterwards, keeping the same names.

| Order | File name | Goes in |
| --- | --- | --- |
| 1st photo | `us1.jpg` | `photos/us1.jpg` |
| 2nd photo | `us2.jpg` | `photos/us2.jpg` |
| 3rd photo | `us3.jpg` | `photos/us3.jpg` |
| 4th photo | `us4.jpg` | `photos/us4.jpg` |
| 5th photo | `us5.jpg` | `photos/us5.jpg` |
| 6th photo | `us6.jpg` | `photos/us6.jpg` |
| 7th photo | `us7.jpg` | `photos/us7.jpg` |
| 8th photo | `us8.jpg` | `photos/us8.jpg` |
| 9th photo | `us9.jpg` | `photos/us9.jpg` |
| 10th photo | `us10.jpg` | `photos/us10.jpg` |
| 11th photo | `us11.jpg` | `photos/us11.jpg` |
| 12th photo | `us12.jpg` | `photos/us12.jpg` |

For more photos, add `us13.jpg`, `us14.jpg`, … and add matching cards — the prompt below explains how.

---

## Copy everything below this line

~~~text
You are a senior front-end designer and creative developer. Build a complete, production-ready, single-page birthday website as a surprise for my girlfriend. It must feel like a dreamy pink storybook on a phone: romantic, playful, animated, interactive and genuinely polished — not like a generic template.

I AM UPLOADING MY PHOTOS OF US
I am sending twelve photos of us together with this prompt. Use them in this exact order and name them:
- photos/us1.jpg
- photos/us2.jpg
- photos/us3.jpg
- photos/us4.jpg
- photos/us5.jpg
- photos/us6.jpg
- photos/us7.jpg
- photos/us8.jpg
- photos/us9.jpg
- photos/us10.jpg
- photos/us11.jpg
- photos/us12.jpg
If you can accept uploaded files, wire those twelve images straight into the site. If you cannot accept files, or I sent fewer than twelve, create pretty pink placeholder images with the labels "us1" … "us12" in /photos, wire them up, and give me a simple checklist for replacing them. Never generate fake photos of a couple and pass them off as my photos. Support at least twelve photos, and make it obvious how to add us13.jpg, us14.jpg, etc. If the dots or navigation get crowded with larger counts, tighten or wrap them gracefully so they still fit a 320px phone. I will also replace all text later, so make every personal line a clearly bracketed placeholder.

THE EXPERIENCE (single scrolling page, in this order)
1. Opening gift gate: full-screen soft pink dawn scene with hand-drawn outlined clouds, a wrapped pink gift with a bow, outlined tulips, and Hello Kitty peeking from behind the gift. A single big button says "Tap to unwrap". On tap: the gift lid and bow pop, the gate slides up like a curtain, and the page behind is revealed. Body scroll must be locked until the gift is opened. Include a small "music on — pause it with the sound button" hint.
2. Hero: "Happy Birthday, [Her Name]" in an editorial mix of a flowing script for "Happy Birthday," and a huge elegant serif for her name. A short placeholder subtitle below. The background is an ORIGINAL hand-drawn, cartoon-storybook (Ghibli-inspired) meadow scene: pastel pink sky, soft sun glow with doodled rays, cumulus clouds with ink outlines and small curls, tiny cottage with chimney and smoke bubbles, heart-shaped balloon, one or two tiny birds, layered pink and green hills with wobbly outlines, a pond, trees, hand-drawn grass tufts, big outlined foreground tulips, and a small Hello Kitty in a pink dress holding a little heart. Add drifting petals, paper grain, and layered parallax on scroll. A "scroll for your surprise" pill sits at the bottom. Use a pink cream typographic wash behind the text for readability.
3. Our little story: a horizontal, snap-to-scroll photo rail of twelve polaroid-style cards (white border, washi tape strip, small numbered sticker, handwritten-style caption, tiny date/place line). Use us1.jpg … us12.jpg in order. Tapping a photo opens a dark full-screen lightbox with close, previous/next, swipe navigation, keyboard arrows, photo counter and the caption. Add pagination dots under the rail; show previous/next arrows on desktop and a "swipe through our moments" hint on touch devices. Keyboard arrows should work when the rail is focused.
4. Little things I love: an arched "garden" panel with five large tulips in different pink/cream/peach palettes. Tapping a tulip opens a bottom sheet (slide-up, drag-down-to-dismiss, close button, backdrop tap closes). The first tulip is a written note: eyebrow "TULIP NOTE 01", title and body, plus a small bouquet/tulip drawing. The other four tulips are miniature **synchronised song players** for four songs the user supplies. Each song sheet shows the song title and artist, a dark rose-gradient lyric card that scrolls to the active line and highlights it in real time (word-by-word when the lyric source has word timings; line-by-line otherwise), a thin progress bar, elapsed/total times, and pause/resume, stop and replay controls. Opening a song tulip starts a trimmed excerpt that begins 1.5 seconds before the first lyric the user chose and runs to the end of the track; the user can pause or stop at any time and closing the sheet stops it. The ambient music-box must pause while a song is open and resume when the sheet closes if it was playing before. Keep the chosen song title/artist/lyric data configurable in a clearly marked object, and keep the audio as local static files, never a Drive or network dependency. Remove any placeholder lyric text the user wrote inside those four notes.
5. Make a wish: a heading "Close your eyes, make a wish", then an original CSS/SVG three-tier pink cake with scalloped frosting, sprinkles, a bow, three striped candles with glowing flickering flames, and Hello Kitty peeking from the left. The user taps each candle to blow it out (update a status line: "Two little candles…", etc.). When the last flame goes out: confetti burst, a short sparkle chime, the candle wax is "out", and a "wish granted" card smoothly unfolds with my placeholder birthday wish. Add a "Light the candles again" button to reset. Keep confetti capped and performant.
6. A letter for you: a CSS envelope with a visible folded flap, wax seal (use the tulip mark), and a loop/string hint. Tapping opens the flap (3D rotate), lifts a lined sheet of paper, and expands a handwritten-style letter below (three placeholder paragraphs, greeting, sign-off with my name, date) using a grid-rows transition. Tapping the envelope again folds it back. The collapsed letter must be inert/non-focusable. Keep long letters readable.
7. Finale: a deep berry-rose night sky with tiny twinkling stars, a crescent moon, a shooting star, then a garden of foreground tulips, Hello Kitty in the meadow with a warm lantern, glowing fireflies, and the final "Happy Birthday, [Her Name]" with a placeholder final message. A "tap for a little extra love" pill launches little hearts upward and reveals a placeholder response line. A "start from the top" button scrolls back to the beginning. A small footer says it was made with love, with [Your Name] and [Her Name] placeholders.
8. Make it feel alive: original music-box melody synthesized in the browser with Web Audio (NO audio files, NO copyrighted song) that starts when the gift is opened, a floating sound button (equalizer bars when playing, slash + note when muted), a thin scroll progress line, reveal-on-scroll, tap-anywhere tiny hearts in hero/finale, floating petals. Persist mute preference in localStorage. Add a round sparkle button at the top-left that turns all motion on/off; motion must be ON by default and remember the setting in localStorage. Everything must work offline once hosted.
9. Add these extra motion beats: the illustration settles gently just after the gift curtain lifts; the hero greeting stays put at first, then lifts and fades as the user scrolls into the next section (driven by scroll progress in the same rAF loop as parallax), with clear layered hero parallax. Section headings should enter in a stagger (kicker → title → intro) with a squiggle underline that draws itself beneath the italic line; the five tulips should pop up one after another, and the finale content should cascade in. The photo lightbox should use a real shared-element transition: a temporary clone image flies from the tapped polaroid to its final lightbox position on open, and flies back to the card on close, then is removed; previous/next should slide the new photo in from the direction of travel. Put a tiny heart at the leading edge of the scroll progress bar, add a soft slow sheen sweep to the main "unwrap" and "extra love" pill buttons, and add a gentle press-zoom to photo images. Implement all of this with CSS transforms/opacity and the Web Animations API, drive every effect from the sparkle motion toggle (not automatically from prefers-reduced-motion — too many devices have that enabled and it made the site look static), and make sure closing the lightbox mid-animation never leaves the real image hidden or the clone in the DOM.

VISUAL DIRECTION
- Phone-first; design at 390 × 844 and make sure it also looks gorgeous at 320 × 568 and on desktop.
- Palette: blush #ffd7e5, rose #ff7fac, berry #742b4b, deep plum #551d38, cream #fff9f2, warm gold #ffd68a, soft sage greens. Pink is the star; keep body text dark berry for contrast.
- Typography: Playfair Display (display serif + italic), Caveat (handwritten/script), Quicksand (rounded body). Self-host the woff2 files, preload them; give sensible system fallbacks. Do not rely on external font CDNs.
- Mood: gentle, whimsical, romantic, high-end — and now deliberately **cartoonish and hand-drawn**, like a doodled storybook brought to life. Elegant serif/script type contrasted with inked cartoon art. Soft shadows, rounded cards, washi tape, small cream sparkles, generous whitespace. No clutter, no neon, no harsh reds, no generic Bootstrap look, no purple AI-gradient clichés.
- Character art: Hello Kitty should be an ORIGINAL, cute SVG fan-art illustration (white round head with ears, black oval eyes, yellow nose, whiskers, pink bow, pink dress with a heart, little feet, optional paws) with hand-inked dark berry outlines, round caps, blush cheeks and highlights. Draw a polished full-body version and a reusable head symbol; use the head in the opening gate and cake, the full body in the hero and night garden. Make her charming, not uncanny.
- Tulips: design a reusable original tulip SVG (pointed cup of overlapping petals with highlights, curved stem, two leaves) with visible ink outlines: an under-stroked dark stem plus dark ink edges on every petal and leaf, while the fills stay customizable via CSS variables. Use it for the brand mark/favicon, gate, hero, tulip notes, envelope seal and night garden.
- Scenery: ORIGINAL illustrated scenes in a hand-drawn cartoon / Ghibli-inspired storybook style — do NOT use actual Studio Ghibli film stills, official Sanrio artwork, or copyrighted images. Draw layered SVG landscapes with soft gradients, ink outlines, wobbly ridge lines, outlined clouds with little inner curls, outlined trees, a cottage with roof hatching and smoke bubbles, grass tufts, cross-shaped sky doodles, a pond with ink edges and a sleepy-faced crescent moon in the finale. Include the same characters across the opening, hero and finale for continuity. Use real SVG strokes rather than blur filters so the outlines stay crisp and cheap to animate on phones.
- Sketchbook extras: a faint static paper-grain texture over the whole page, thin ink borders on polaroids/letter/cake, glossy sheen sweeps on the main CTA pills, and a hand-drawn squiggle underline that draws itself under each section's italic title. Keep the outlines slightly imperfect and friendly, never harsh black.
- Add a favicon (SVG), an apple-touch-icon (180×180 PNG) and an Open Graph/social share image (1200×630 JPG), generated from the same hand-drawn artwork.

PLACEHOLDERS — KEEP THEM EASY TO FIND
Use bracketed placeholders throughout and make sure they are visible, not hidden in minified code. At minimum:
[Her Name], [Your Name], [Birthday Date], [Date], [Caption for us1]…[Caption for us12], [date or place], [Photo of us 1 — add your own description]…, [A short, sweet line about her…], [A line or two about us…], [A little intro to the five things…], [Something like: "Three tiny candles…"], [A tiny teaser for the letter…], [Write your birthday wish…], [Write the first paragraph…] etc., [A final birthday message…], [A sweet line that appears when she taps the heart.], the written tulip note's title/body in the NOTES array, and the four songs' titles/artists/timed lyrics in js/songs.js. Explain in comments exactly where to edit captions, the letter and notes. If a photo or audio file is missing, gracefully fall back — no broken-image icon or silent dead controls.

SMOOTHNESS ON PHONES — THIS IS THE #1 PRIORITY
- Vanilla HTML/CSS/JS only. No frameworks, no build step, no JS carousel/scroll libraries, no external requests except optional self-hosted fonts (better to self-host). Works on GitHub Pages at a repo subpath. Relative URLs only.
- Use native scroll + CSS scroll-snap for the photo rail; native smooth scrolling; pointer events for optional mouse drag. No heavy scroll event handlers. Parallax and progress line should update in a single requestAnimationFrame, passive scroll listener; pause hero parallax and loops when off-screen.
- Continuous animations must animate transform/opacity only. Do not animate width/height/top/left/filter/box-shadow. Avoid large backdrop-filter areas. Use translate3d/scale/rotate and will-change deliberately, not on every element.
- Use IntersectionObserver for reveal-on-scroll and to pause petals/fireflies/stars when their sections are off-screen. Use lazy-loaded photos with fixed width/height or aspect-ratio to prevent layout shift. Preload key fonts and use font-display: swap.
- Animations should have a consistent motion system: a springy cubic-bezier(.34,1.56,.64,1) for pops, cubic-bezier(.16,1,.3,1) for smooth reveals, and a curtain easing for the gate. Avoid linear except falling petals. Stagger hero title lines, section headings, tulip entrances and finale content. Guard any WAAPI shared-element animations so they cancel cleanly on close/interruption.
- Confetti: one fixed canvas, devicePixelRatio capped at 2, particle cap ~270, rAF loop stops when particles die. Confetti, tap hearts and other JS motion respect the sparkle motion toggle.
- Must feel flawless with touch: large tap targets (≥44px), no hover-only interactions, no accidental horizontal page overflow, safe-area padding for iPhone notches/home bars, 100svh/100dvh fallbacks, no 300ms click delay, overscroll handled.
- **Motion must be ON by default even when the device reports `prefers-reduced-motion: reduce`.** Do not let that media query switch the show off automatically: many phones and PCs have the setting enabled, which made the scroll animations look missing. Provide the visible top-left sparkle button as the single control; when it is off, add a `motion-off` class to `<html>` that hides petals/confetti, pauses parallax and the scroll-linked greeting, and shows every reveal immediately. Save the choice in localStorage and apply the class in an inline head script so it persists before the page paints. All scroll reveals, the flying lightbox photo and the staggered headings must work in the default (on) state.
- Ensure content remains readable with JS disabled (at least text/hero/sections; gate hidden via noscript styles) and keep the initial site inert until the gate is opened.
- No layout shift from gates, sheets, letter expansion, or dialogs.

ACCESSIBILITY
- Semantic landmarks and one H1 for the main title. Buttons for every interactive thing with clear aria-labels. alt text placeholders for photos. Focus-visible styles. Native <dialog> for lightbox and note sheet (or an equally robust dialog with focus trap). ESC/backdrop closes; return focus to the trigger. Move focus to the hero heading after the gate opens. Letter revealed content starts inert. Candle buttons disabled when out and restored on relight. Don't make essential text images.
- Sound button and the sparkle motion button must expose `aria-pressed` and clear labels.
- Ensure adequate contrast for all real text, especially with the paper-grain overlay.

TECHNICAL SHAPE
Deliver the complete working files, not fragments:
- index.html (all text/content, inline SVG art + reusable SVG defs, photo cards for us1–us12)
- css/style.css (tokens, layout, all keyframes, responsive, calm-mode overrides)
- js/app.js (NOTES array at the top, interactions, Web Audio music engine, song player in the note sheet, confetti, parallax, observers, lightbox, sheet, wish, letter, hearts)
- js/songs.js (the four song entries: title, artist, local audio path, clip duration, source timestamps, and line/word lyric timing data)
- photos/us1.jpg … photos/us12.jpg (use my uploads or pretty pink placeholders if none; for extra photos, make adding us13.jpg and another card straightforward)
- assets/tulip.svg, assets/hello-kitty.svg, assets/favicon.svg, assets/apple-touch-icon.png, assets/social-card.jpg, assets/paper-grain.png
- assets/songs/*.mp3 (the four trimmed 1–3 minute song excerpts, played locally; never drive/network URLs)
- assets/fonts/*.woff2 + fonts.css if self-hosting
- README.md (quick start, how to replace photos and placeholders, GitHub Pages steps, privacy note, credits/copyright note)
- .nojekyll
Do not include build tools, node_modules or external dependencies. Use clean, commented code. Explain in comments where to edit.

BEFORE YOU FINISH
Mentally test and, if you can, actually test at 320×568, 390×844 and 1440×900: opening gate (fits, button reachable), site unlocked and scrollable, hero title fits, the hero greeting visibly lifts/fades on scroll and the section headings stagger in, all photo cards open the lightbox with its flying-photo transition, arrows/swipe work, the written note sheet opens and drags closed, each of the four song tulips opens and starts its excerpt with lyrics following the audio, pause/stop/replay work, closing it stops the song and restores the music-box, all three candles blow out and the wish unfolds, relight works, the letter opens/closes, hearts appear, sound toggles, the sparkle motion button turns everything off and back on and survives a reload, motion also works when the device's own Reduce Motion switch is on, no console errors, no failed resources, no horizontal overflow, and the hand-drawn ink outlines and paper grain are clearly visible. The final result should make me smile and feel like I put a lot of love into it. If anything is ambiguous, choose the most romantic, polished, phone-friendly option and keep it simple enough to be genuinely smooth.

My only must-haves: pink, tulips, original Ghibli-inspired dreamy scenery drawn in a hand-drawn cartoon style, Hello Kitty fan art, our twelve photos (us1.jpg…us12.jpg), four tulip song players with real-time lyrics, clearly visible smooth scroll animations, and a happy, interactive birthday surprise.
~~~

## Optional: art prompts for extra backgrounds

If you ever want raster illustrations instead of the SVG scenes, use these with an image generator that permits the style, then swap them in behind the hero or finale. Always ask for **original** artwork, not stills or official characters.

**Ghibli-inspired birthday meadow (hero background)**
> Original hand-drawn cartoon storybook background in a Ghibli-inspired spirit, dreamy early-summer meadow at golden morning, pastel pink and cream sky with big puffy clouds, each cloud inked in soft berry with a little inner curl, doodled sun rays, distant tiny cottage with roof hatching and smoke bubbles, heart-shaped balloon, layered pink hills melting into sage-green rolling meadows with wobbly ink ridge lines, a small pond, round outlined trees, hand-drawn grass tufts, tiny wildflowers, oversized pink tulips with dark ink outlines, light paper-grain texture, warm storybook lighting, no people, no text, no logos, portrait composition for a phone screen, gentle colours, ink linework with rounded caps, flat cartoon shading.

**Tulip icon**
> Hand-drawn cartoon tulip icon, three overlapping pointed petals in blush pink and rose with dark berry ink outlines and subtle highlights, an under-stroked ink stem with two green leaves also outlined in ink, round friendly shapes, soft gradients, transparent background, app-icon quality, no text, no border, sticker-like doodle illustration.

**Hello Kitty-style fan art**
> Original cute hand-drawn cartoon fan art of Hello Kitty, white round head with small pointed ears, black oval eyes, yellow oval nose, three whiskers each side, soft pink blush cheeks, large pink bow on one ear with highlights and ink outline, pink A-line dress with white scalloped hem, a little white heart on the chest, small rounded arms and feet, thick dark berry ink outlines with rounded caps, flat vector illustration with soft gradients and a little shading, full body, standing, friendly, high quality, transparent background, no text, no logo, doodled sticker style.

**Night garden finale background**
> Original whimsical hand-drawn night garden illustration, deep berry and plum sky with tiny stars and a cream crescent moon with a sleepy little face, dark hills with faint ink outlines, glowing fireflies, warm ink-outlined lantern, big pink tulips with dark outlines in the foreground, inked grass tufts, subtle paper grain, dreamy storybook mood, portrait composition for a phone screen, no people, no text, no logos, no official characters, flat cartoon shading.

**Hand-drawn art-direction prompt (apply to an existing clean illustration)**
> Redraw this illustration as a hand-drawn cartoon storybook page: add soft dark berry ink outlines with rounded caps and slight wobble, keep flat pastel fills and gentle gradients, add small doodles (cloud curls, grass tufts, tiny cross-shaped sparkles), add a paper-grain texture and sticker-like borders, keep the composition and characters identical, no photorealism, no harsh black lines, no text.

---

*Tip: the site already ships with hand-drawn SVG versions of all of these, so you don't need to generate anything to have a finished, polished birthday gift.*
