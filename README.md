# Enchanted Map Reveal

Build a single React component called `MapReveal` (plus a demo page that renders it full-bleed) that recreates this Figma frame exactly: https://www.figma.com/design/ImEp4uUFI062Uee3oxhw1x/portfolio?node-id=0-1 (frames "home 1" / "home 2", both 1280×832).

I don't have upload access from this side, so for now build against two placeholder image paths — the user will drop the real files into the chat right after this:
- `/public/assets/map-base.png` → the full parchment map (dark/dim state), exactly 1280×832px. This already has the dark vignette baked in.
- `/public/assets/red-castle.png` → an isolated red castle badge, transparent background, exactly 160×198px.

## Structure
A responsive wrapper: `aspect-ratio: 1280 / 832; width: 100%; max-width: 1280px; margin: 0 auto; position: relative; overflow: hidden;`. Everything inside is positioned with PERCENTAGES of that 1280×832 box (not fixed px) so it scales cleanly.

Layers, bottom to top:
1. `<img src="/assets/map-base.png">` filling the wrapper (object-fit: cover), this is always visible — it's the constant "dark" base.
2. The castle badge: `<img src="/assets/red-castle.png">` positioned at left 43.906%, top 41.827%, width 12.5%, height 23.798% (matches 562,348,160,198 of 1280×832 exactly). Give it `filter: drop-shadow(0 0 0px #eadcb8)` by default — this filter's blur radius is what gets animated.
3. The "The Port folio" label, centered on the badge: absolute, left 50%, top 48.2%, width 5.47%, transform: translateX(-50%), text-align: center, color `#eadcb8`, IM Fell English, no default text-shadow. Three lines: "The" in italic, "Port" and "folio" not italic — font-size should scale with the container width (use `clamp()` or a `vw`-based value tuned so 20px maps correctly at 1280px wide, e.g. `font-size: 1.5625vw` clamped to a sane min/max), line-height matches font-size × 1.1.
4. Four location markers, each: an absolutely positioned glow div (radial-gradient blob, color `#eadcb8`, `filter: blur(...)`, default very subtle: opacity 0.12, no scale-up) sitting behind a text label (color `#2f191d`, bold, IM Fell English, no text-shadow by default). Positions (percentages of the 1280×832 box, glow box left/top/width/height, then label anchor is horizontally centered via translateX(-50%) at the given x%):
   - "The Hall of Alchemy" — glow: left 27.81%, top 14.42%, width 12.19%, height 8.77%. Label text anchor: x 34.06%, y 15.02%. Two lines: "The Hall " / "of Alchemy".
   - "The Great Library of Project" — glow: left 70%, top 71.03%, width 12.19%, height 11.78%. Label anchor: x 76.09%, y 72.24%. Three lines: "The Great " / "Library" / "of Project".
   - "The Scrivener's Tower" — glow: left 8.52%, top 39.66%, width 9.06%, height 8.77%. Label anchor: x 13.05%, y 39.42%. Three lines: "The" / "Scrivener's " / "Tower".
   - "The Owler Post Office" — glow: left 74.45%, top 30.17%, width 12.19%, height 8.77%. Label anchor: x 80.51%, y 31.73%. Two lines: "The Owler" / "Post Office".
   All four labels: font-size ~1.72vw scaled like the badge label, font-weight 700, line-height 1.

## The loop animation (exactly this cadence, forever)
Two states, alternating every 300ms (so a full cycle is 600ms):
- **Dark state**: castle badge `drop-shadow` blur = 0 (invisible glow); all 4 location glow-blobs at opacity 0.12, transform scale(1); all 4 location labels have no text-shadow.
- **Lit state**: castle badge `filter: drop-shadow(0 0 14px #eadcb8) drop-shadow(0 0 6px #eadcb8)`; all 4 glow-blobs transition to opacity 0.9, transform scale(1.8); all 4 labels get `text-shadow: 0 0 10px #eadcb8`. Also bump the whole wrapper's `filter: brightness(1.06) saturate(1.05)` in this state only, to sell the "lit up" feel.
Use a CSS transition of ~200ms ease-out on the animated properties so the crossfade feels like a soft flicker rather than a hard cut, then hold, then reverse — implement the state machine with a `setInterval`/`useEffect` toggling a boolean every 300ms (or two chained `setTimeout`s), not a CSS `@keyframes` loop, so the two 300ms halves stay perfectly even and easy to tune later.

## Fonts
I'm attaching "IM Fell English" — it only ships Regular and Italic (no separate Bold file, this typeface has no true bold master). Set up @font-face like:
```css
@font-face { font-family: 'IM Fell English'; src: url('/fonts/FeENrm2.ttf'); font-weight: 400; font-style: normal; }
@font-face { font-family: 'IM Fell English'; src: url('/fonts/FeENrm2.ttf'); font-weight: 700; font-style: normal; } /* same file, lets CSS font-weight:700 still request it and get a browser-synthesized bold, matching how it looks in the Figma file */
@font-face { font-family: 'IM Fell English'; src: url('/fonts/FeENit2.ttf'); font-weight: 400; font-style: italic; }
```
Reference paths `/public/fonts/FeENrm2.ttf` and `/public/fonts/FeENit2.ttf` — user will upload these too.

Leave clear TODO comments at the top of the component listing the exact file paths needed (`/public/assets/map-base.png`, `/public/assets/red-castle.png`, `/public/fonts/FeENrm2.ttf`, `/public/fonts/FeENit2.ttf`) so it's obvious what to drop in. Don't build anything else on the page yet — just this looping map, centered, nothing else on the page.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e06c4ba8-734a-4805-8943-5682d7cfd660).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
