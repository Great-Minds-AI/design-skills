# De-Slopping Your UI: 30 Vibe-Coded Tells and the Professional Fix for Each

A field guide for turning AI-generated interfaces into something that looks designed by a person who made decisions.

> **Craft details from Ania Kubow.** Blocks marked 🛠 **Craft detail (@aniakubow)** adapt CSS techniques from [Ania Kubow's Instagram](https://www.instagram.com/aniakubow/) reels. They are the "last 10%" moves that separate a polished interface from a default one. Snippets here are reconstructed from her on-screen code and demos, so test them in your stack. Newer CSS (anchor positioning, scroll-driven animations) is wrapped in `@supports` so older browsers get a clean fallback.

---

## The one rule behind all 30

None of these elements is banned on its own. Inter is a great typeface. Gradients, shadows, bento grids and three pricing tiers all have legitimate uses. The tell is **the unchosen default**: an element that appears because it was the statistically likely output, with no reason tied to this product, this brand, or this user.

Models converge on the median of their training data. Tailwind UI's default `bg-indigo-500` buttons, shadcn's stock Card, Inter as every starter template's font, and the hero-plus-three-cards skeleton dominate that data, so they dominate the output. Even banning one default just pushes the model to the next most common one (ban Inter, get Space Grotesk; ban purple, get cream-and-terracotta).

**The professional move is not "avoid the list." It is: write down your decisions before you build.**

### Step zero: create a `DESIGN.md` for every project

Before generating any UI, commit tokens and rules to a file the agent reads on every edit. Without it, page two drifts back to indigo and Inter even if page one was fixed.

```markdown
## Design System: [Product]
- Personality: 3 adjectives (e.g. "precise, calm, industrial")
- Display font: ___  | Body font: ___  | Mono: ___
- Type scale: modular, ratio ___ (e.g. 1.25), base ___px
- Palette (OKLCH): bg, surface, text, muted, primary, accent, success, warning, danger
- Color budget: 60 / 30 / 10
- Radius: ___ (one value, plus "full" for pills)
- Elevation: 3 levels, named by purpose
- Motion: durations, easings, reduced-motion policy
- Icon set: ___ at ___px, stroke ___
- Banned on this project: ___
```

---

## Part 1: Color

### 1. Harsh gradients
**The tell:** Purple-to-blue or pink-to-orange gradients interpolated in sRGB, producing a muddy grey middle and visible banding. Often applied as gradient text on the headline.

**The pro fix:**
- Default to **no gradient**. Use one where it carries meaning (a brand that owns it, depth, light source).
- When you use one, keep it within a single hue family or adjacent hues, with small lightness shifts.
- Interpolate in a perceptual space so the midpoint keeps its saturation:
  ```css
  background: linear-gradient(in oklch, oklch(70% 0.15 200), oklch(70% 0.15 260));
  ```
- Fix banding on large gradients with a faint noise/grain overlay, not more stops.
- Drop gradient-clipped headline text. Let typography carry the hero.

> 🛠 **Craft detail (@aniakubow): "your gradient looks cheap (it's too smooth)."** A perfectly smooth digital gradient bands into visible steps, especially across large dark areas and after video compression. Her "expensive gradient" fix is a layer of SVG `feTurbulence` noise over it, which works like dithering:
> ```css
> .hero { position: relative; background: linear-gradient(in oklch, oklch(22% 0.03 250), oklch(30% 0.06 265)); }
> .hero::after {
>   content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .06;
>   background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
> }
> ```
> Keep opacity between 3% and 8%. If you can see the grain at arm's length, it's too strong.

> 🛠 **Craft detail (@aniakubow): if you clip a gradient into text, make it a moment.** `background-clip: text` replaced the old habit of exporting headline art as PNGs. Her demos (an iridescent wordmark, an aurora inside the letters) work because each is a single, deliberate display word. That's the line between craft and slop: one wordmark versus every H1 on the page.
> ```css
> .wordmark {
>   color: var(--brand);                                  /* fallback + accessible base */
>   background: linear-gradient(in oklch 100deg, oklch(80% .15 200), oklch(70% .2 320));
>   -webkit-background-clip: text; background-clip: text;
>   -webkit-text-fill-color: transparent;
> }
> ```

### 4. Rainbow coloring
**The tell:** Every feature card, tag, and stat gets its own hue. Color has no job.

**The pro fix:**
- Limit the core palette to 3 to 5 colors and use tints/shades of those for variety.
- Give every color a role: primary action, accent, status (success/warn/danger), neutrals. If a color has no role, delete it.
- Don't fight semantic expectations: red means error/destructive, green means success.

> 🛠 **Craft detail (@aniakubow): derive shades with `color-mix()`.** Rainbow palettes happen when every new element gets a new hex code. `color-mix()` lets you generate tints, shades and tinted neutrals from your few brand tokens, so variety stays in the family. She demos it in `srgb` ("just blend the colors"); for UI scales, mixing `in oklch` gives perceptually even steps.
> ```css
> :root {
>   --brand:       oklch(55% .18 250);
>   --brand-tint:  color-mix(in oklch, var(--brand) 15%, white);   /* badges, hover fills */
>   --brand-shade: color-mix(in oklch, var(--brand) 80%, black);   /* pressed, borders */
>   --surface:     color-mix(in oklch, var(--brand) 3%, white);    /* tinted off-white (see #3) */
> }
> ```

### 20. Purple and black
**The tell:** The dark-mode indigo/violet primary on near-black. It is the single most recognized AI palette, largely inherited from Tailwind's indigo default.

**The pro fix:**
- Derive the primary from the brand, product category, or an actual mood board, not from what "looks techy."
- If purple is genuinely your brand, own it: pick a specific, slightly unusual hue in OKLCH, pair it with a non-default neutral (warm grey, ink blue), and avoid the black/violet/glow trio.
- Dark mode surfaces should be a near-black with a hint of your brand hue, not `#000`.

### 29. Neon colors
**The tell:** Fully saturated cyan, magenta, or lime used for text, borders and glows.

**The pro fix:**
- Saturated colors appear brighter than their measured contrast ratio suggests (the Helmholtz-Kohlrausch effect), so even "passing" neon text is uncomfortable to read. Use desaturated colors for text.
- Reserve your most saturated color for the 10% accent: CTAs, focus states, key highlights.
- On dark backgrounds, pull chroma down; pure saturated hues feel harsh there.
- Verify WCAG: 4.5:1 for body text, 3:1 for large text and UI components.

> 🛠 **Craft detail (@aniakubow): "your neon text is wrong (the letters are white)."** Look at a photo of a real neon sign: the tube is so bright it reads near-white, and the color lives in the light spill around it. AI output colors the letters themselves `#ff2e88` and adds one blurry shadow. The fix is a near-white core with a stack of colored shadows at increasing radii:
> ```css
> .neon {
>   --glow: #ff2e88;
>   color: #fff4f9;                      /* hot core, faintly tinted */
>   text-shadow:
>     0 0 4px  var(--glow),
>     0 0 12px var(--glow),
>     0 0 28px var(--glow),
>     0 0 60px var(--glow);              /* light spill */
> }
> ```
> Use it once, as a deliberate brand moment (a sign, a logo lockup). It's for display text only, never for body copy or anything that has to pass contrast.

### 30. Basic pastel colors
**The tell:** The overcorrection. Soft lavender, mint and peach blocks with low contrast, picked to look "friendly."

**The pro fix:**
- Pastels belong in backgrounds and surfaces (the 60% and 30%), never as text or as the only signal of state.
- Anchor a pastel palette with one deep, confident color for type and actions so the page has a spine.
- Check contrast for anything interactive; pastel buttons with white text almost always fail.

> 🛠 **Craft detail (@aniakubow): let the browser pick the text color.** For user-chosen or data-driven fills (tags, labels, category chips), `contrast-color()` returns black or white, whichever reads better on that background. In her words, "may text forever be readable."
> ```css
> .tag { background: var(--tag-bg); color: #fff; }          /* fallback */
> @supports (color: contrast-color(red)) {
>   .tag { color: contrast-color(var(--tag-bg)); }
> }
> ```
> It only chooses between black and white, so mid-tone backgrounds can still fall short of AA. Pick tag colors that are clearly light or clearly dark.

### 3. Pure white background
**The tell:** `#FFFFFF` page, `#000000` text, stark and glaring.

**The pro fix:**
- Use an off-white tinted toward your palette (e.g. `oklch(98.5% 0.005 [brand-hue])`) and a dark grey for text (in the `#1f2328` to `#333` range). This still clears WCAG easily and is more comfortable for long sessions.
- Create depth with layered neutrals: page background, slightly lighter/darker surface, raised surface.
- The same applies in reverse for dark mode: avoid pure black backgrounds and pure white text.

### The 60-30-10 baseline (applies to 1, 4, 20, 29, 30)
| Share | Role | Typical use |
|---|---|---|
| 60% | Dominant | Backgrounds, base surfaces (neutral or low chroma) |
| 30% | Secondary | Navigation, cards, supporting elements |
| 10% | Accent | CTAs, notifications, focus, highlights |

It's a starting point, not a formula. Break it deliberately when you want impact.

---

## Part 2: Typography

### 10. Inter / Geist / Space Grotesk
**The tell:** The font is the single strongest AI tell. Inter is the default in nearly every starter template, and Geist and Space Grotesk are what models reach for next when told "not Inter." Bonus tells: the default Tailwind size scale (12/14/16/18/24/30/36/48/60/72) and semibold (600) body text.

**The pro fix:**
- Pick a **display face with personality** chosen for this product's voice, and a workhorse text face. Two families max.
- Inter is fine as a body/UI face. The tell is Inter as the *brand* and *display* face.
- Set your own modular scale (e.g. ratio 1.2 or 1.25 from a 16 to 18px base) instead of the framework defaults.
- Body weight 400, tune `line-height` (1.5 to 1.65 body, 1.1 to 1.2 display), and set `letter-spacing` tighter on large headlines.
- Directions to explore by mood: grotesques with character (Söhne, Neue Haas, Untitled Sans), humanist sans (Source Sans 3, Figtree), editorial serifs (Fraunces is now overused too; consider Newsreader, Tiempos, GT Sectra), or a distinctive mono for technical brands.
- Watch the newer tell: oversized italic serif hero headlines.

---

## Part 3: Surface, depth and material

### 5. Drop shadows
**The tell:** The same soft grey `shadow-lg` on every card, so everything floats and nothing is grounded.

**The pro fix:**
- Shadows communicate **elevation**, and higher elevation should mean more interactive or more important. Most surfaces need none.
- Define 3 elevation levels (low, medium, high) as tokens and name them by purpose: `elevation-card`, `elevation-dropdown`, `elevation-modal`.
- Use one consistent light source across the whole UI.
- Layer multiple small shadows instead of one big blur, and tint them with the background hue instead of grey so they don't look washed out:
  ```css
  --shadow-color: 220deg 20% 40%;
  --elevation-low:
    0.3px 0.5px 0.7px hsl(var(--shadow-color) / 0.34),
    0.4px 0.8px 1px -1.2px hsl(var(--shadow-color) / 0.34),
    1px 2px 2.5px -2.5px hsl(var(--shadow-color) / 0.34);
  ```
  (Josh Comeau's Shadow Palette Generator produces these.)
- Often a 1px border or a surface color step does the job better than a shadow.

> 🛠 **Craft detail (@aniakubow): "your buttons look cheap? They need 4 shadows."** Her demo shows two buttons with the same color (`#5b5bf0`) and the same 10px radius. One looks flat and one looks tactile, and the whole difference is the shadow stack: two inset, two outer.
> ```css
> .btn-primary {
>   background: #5b5bf0;
>   border-radius: 10px;
>   box-shadow:
>     inset 0 1px 0 rgb(255 255 255 / .25),   /* top edge catches light */
>     inset 0 -2px 0 rgb(0 0 0 / .18),        /* bottom edge in shade */
>     0 1px 2px rgb(0 0 0 / .20),             /* tight contact shadow */
>     0 6px 14px -4px rgb(91 91 240 / .45);   /* soft, color-tinted ambient */
> }
> .btn-primary:active {
>   box-shadow: inset 0 2px 4px rgb(0 0 0 / .25);   /* pressed: light flips */
> }
> ```
> This is the "subtle skeuomorphism" she points to: a light source applied with restraint, which a flat `shadow-lg` never fakes.

### 8. Liquid glass
**The tell:** Frosted, translucent panels with blur everywhere, chasing Apple's iOS 26 look.

**The pro fix:**
- Apple's own rollout is the cautionary tale: designers and accessibility advocates flagged legibility and contrast problems, and Apple added a "Tinted" option in iOS 26.1 to tone the effect down.
- Use translucency only for transient layers floating over rich content (a toolbar over a photo, a sheet over a map), never behind body text.
- Always put a solid fallback behind text and honor the user setting:
  ```css
  @media (prefers-reduced-transparency: reduce) { .glass { background: var(--surface); backdrop-filter: none; } }
  ```
- Test contrast against the worst-case background, not the nicest one.

> 🛠 **Craft detail (@aniakubow): "the only frosted glass you should do (real glass bends)."** Flat `backdrop-filter: blur()` reads as fog, while real glass *refracts*: what's behind it warps. Her version runs the backdrop through an SVG turbulence + displacement filter, demoed on a media player and a wallet card over a patterned background.
> ```html
> <svg width="0" height="0" style="position:absolute" aria-hidden="true">
>   <filter id="glass">
>     <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" result="noise"/>
>     <feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G"/>
>   </filter>
> </svg>
> ```
> ```css
> .glass { background: rgb(255 255 255 / .08); backdrop-filter: blur(12px); }   /* everywhere */
> .glass.refract { backdrop-filter: url(#glass) blur(6px); }                       /* where supported */
> ```
> Commenters on her reels note SVG-filter backdrops are Chromium-only, so treat refraction as progressive enhancement over plain blur. Every glass rule above still applies: transient layers only, never behind body text.

### 19. Soft corner radius
**The tell:** `rounded-2xl` on everything: cards, buttons, inputs, images, all the same pillowy radius.

**The pro fix:**
- Choose radius as a brand decision. Sharp (0 to 4px) reads precise/editorial; medium (6 to 10px) reads neutral; large reads playful.
- Use **nested radius** math: inner radius = outer radius minus padding, so nested elements look concentric instead of lumpy.
- Keep a small scale (e.g. 4 / 8 / full) and apply it consistently by component type.

> 🛠 **Craft detail (@aniakubow): "Apple's icons are NOT rounded (but yours are)."** A `border-radius` corner is a quarter circle: the curve switches on abruptly where the straight edge ends. Apple's icon corners are superellipses that ease in gradually, with no visible seam. CSS can now draw them:
> ```css
> .icon, .app-tile {
>   border-radius: 22%;
> }
> @supports (corner-shape: superellipse(3)) {
>   .icon, .app-tile { border-radius: 28%; corner-shape: superellipse(3); }
> }
> ```
> Her caption flags it as not widely supported yet ("check MDN"), so ship it as an enhancement. The spec also has a `squircle` keyword for the classic shape. A squircle on large, prominent shapes (app tiles, avatars, hero cards) is one of the quietest signals that someone sweated the details.

### 22. Radial orbs
**The tell:** A blurred purple/blue gradient blob drifting behind the hero.

**The pro fix:**
- Replace decoration with content: a real product shot, a diagram of how it works, a customer photo.
- If you need atmosphere, build it from your brand (a texture, a pattern derived from your logo or product, grain, photography) rather than a generic glow.
- If an orb stays, make it carry light-source logic consistent with your shadows.

> 🛠 **Craft detail (@aniakubow): the Spotify-style glow is a photocopy.** You'd assume a player's ambient glow is a hand-picked color. In fact it's a blurred copy of the album art, so it always matches the content. This is the professional replacement for a generic purple orb: atmosphere that comes *from* what's on screen.
> ```css
> .player { isolation: isolate; }                 /* contain the glow's z-index */
> .cover {
>   position: relative;
>   background: url(cover.avif) center / cover;
> }
> .cover::before {
>   content: ""; position: absolute; inset: 0; z-index: -1;
>   background: inherit;                           /* the photocopy */
>   filter: blur(40px) saturate(1.4);
>   transform: scale(1.1);
>   opacity: .7;
> }
> ```

> 🛠 **Craft detail (@aniakubow): when an orb *is* the interface.** The one legitimate home for a glowing orb is an AI voice or assistant state, where it shows listening/thinking/speaking. Her version is two big conic gradients, blurred together inside a circle. Tie its speed and intensity to real state instead of letting it drift forever:
> ```css
> .orb { width: 120px; aspect-ratio: 1; border-radius: 50%; position: relative; overflow: hidden; isolation: isolate; }
> .orb::before, .orb::after {
>   content: ""; position: absolute; inset: -25%;
>   filter: blur(18px); animation: orb-spin 8s linear infinite;
> }
> .orb::before { background: conic-gradient(from 0deg,   #5ee7df, #b490ca, #5ee7df); }
> .orb::after  { background: conic-gradient(from 180deg, #0000, #a1c4fd, #0000); mix-blend-mode: screen; animation-direction: reverse; }
> .orb[data-state="listening"]::before, .orb[data-state="listening"]::after { animation-duration: 2.5s; }
> @keyframes orb-spin { to { rotate: 1turn; } }
> @media (prefers-reduced-motion: reduce) { .orb::before, .orb::after { animation: none; } }
> ```

> 🛠 **Craft detail (@aniakubow): the rotating glow border, as a status signal.** A conic gradient spun with a registered `@property` angle, in her demo around a play button. Use it for one live state (recording, streaming, an agent running), not as card decoration.
> ```css
> @property --a { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
> .live {
>   border: 2px solid #0000; border-radius: 999px;
>   background:
>     linear-gradient(var(--bg), var(--bg)) padding-box,
>     conic-gradient(from var(--a), #f97316, #ef4444, #22c55e, #f97316) border-box;
>   animation: spin-border 3s linear infinite;
> }
> @keyframes spin-border { to { --a: 360deg; } }
> ```
> Decorative overlays like these should also get `pointer-events: none` so they never swallow clicks meant for the button underneath (another of her one-liners).

> 🛠 **Craft detail (@aniakubow): premium surfaces use reflection, not glow.** On her "Noir" metal-card demo, the glowing version (✗) reads cheap and the one with a light streak sliding across on hover (✓) reads premium. Real materials reflect; they don't emit.
> ```css
> .card { position: relative; overflow: hidden; }
> .card::after {
>   content: ""; position: absolute; inset: 0; pointer-events: none;
>   background: linear-gradient(115deg, #0000 40%, #ffffff40 50%, #0000 60%);
>   background-size: 250% 100%;
>   background-position: 100% 0;
>   transition: background-position .7s ease;
> }
> @media (hover: hover) and (pointer: fine) {
>   .card:hover::after { background-position: 0 0; }
> }
> @media (prefers-reduced-motion: reduce) {
>   .card::after { transition: none; }
> }
> ```

### 23. Dot grids
**The tell:** The faint dotted/grid background pattern on every dev-tool hero.

**The pro fix:**
- Use a background pattern only if it means something (graph paper for a planning tool, a blueprint grid for an engineering product), and make it subtle enough to vanish under content.
- Otherwise, plain surfaces plus strong typography read as more confident.

---

## Part 4: Layout and composition

### 6. Three feature cards in a row
**The tell:** Centered hero, then three identical icon-title-blurb cards. The default skeleton of every generated landing page.

**The pro fix:**
- Let content determine layout. If you have one killer feature, give it a full-width section with a real screenshot. If you have five, use a list or table.
- Vary rhythm: alternate text/image sides, use asymmetric grids, mix a large proof section with a dense spec section.
- Show, don't enumerate: each feature should come with evidence (a screen, a number, a quote) instead of an icon and two lines.
- When you do use a row of cards with real content of uneven length, clamp the copy so the row stays aligned instead of padding with filler:

> 🛠 **Craft detail (@aniakubow): one-line paragraph clamping.** "This used to be so much work, now it's 1 line of CSS":
> ```css
> .card p {
>   display: -webkit-box; -webkit-box-orient: vertical;
>   -webkit-line-clamp: 3; line-clamp: 3;
>   overflow: hidden;
> }
> ```
> Clamp teasers that link to full content, never text the user needs and can't expand.

### 11. Colored left stripe
**The tell:** Cards or callouts with a thick colored left border. Designers now cite it as nearly as reliable an AI signal as em dashes are for text.

**The pro fix:**
- Reserve accent borders for true semantic callouts (warning, note) in docs, and even there consider an icon + tinted background instead.
- For grouping and emphasis, use spacing, typography weight, and surface color steps.

### 13. Bento grids
**The tell:** Apple-style mosaic of rounded tiles with mixed sizes, each holding a vague feature.

**The pro fix:**
- A bento grid only works when tile size reflects importance and each tile shows something real (a live metric, an actual UI fragment, a working mini-demo).
- If tiles are filled with icons and adjectives, collapse it into a simpler list or a single strong visual.

### 14. Terminal window
**The tell:** A fake macOS terminal with traffic-light dots and a typing animation, regardless of whether the product has a CLI.

**The pro fix:**
- Use it only if your product actually has a command line, and show real, copyable commands with a copy button.
- Use your actual install command and actual output. If there is no CLI, show the real product UI instead.

> 🛠 **Craft detail (@aniakubow): typing effects, pure CSS.** If a typing animation is earned (a real command, or rotating real queries in a search placeholder, as in her demo), it needs no JavaScript library. Match `steps()` to the character count and use a monospace face so each step reveals exactly one character:
> ```css
> .typed {
>   font-family: var(--font-mono);
>   width: 22ch; white-space: nowrap; overflow: hidden;
>   animation: type 2.5s steps(22) forwards;
> }
> @keyframes type { from { width: 0; } }
> @media (prefers-reduced-motion: reduce) { .typed { animation: none; } }
> ```
> Keep the full text in the DOM (it's only visually clipped), so screen readers and copy/paste get the whole command.

### 17. Three pricing tiers
**The tell:** Free / Pro / Enterprise with a "Most Popular" badge on the middle card, invented before the business knows its customers.

**The pro fix:**
- Three tiers do convert well in pricing research, but only when the middle tier is genuinely the best value. Copying the layout without the economics is the tell.
- Tier on a real value metric your customers care about (seats, usage, projects), and price the delta between tiers so the jump feels justified.
- If you have one product at one price, show one price. Honesty beats a fake ladder.
- Add what real pricing pages have: an FAQ answering actual objections (what happens to my data if I cancel?), annual savings in both % and dollars, customer logos near the cards.
- Don't fabricate anchors (fake crossed-out "list prices"); archived pages can disprove them.

> 🛠 **Craft detail (@aniakubow): the price that rolls when you switch to yearly.** Swapping `$29` for `$24` in place is the default. Rolling each digit like an odometer makes the saving feel tangible, and it's all CSS: every digit is a column of 0 to 9 inside a one-line window, shifted by a custom property.
> ```css
> .digit { display: inline-block; height: 1lh; overflow: hidden; }
> .digit .reel {
>   display: flex; flex-direction: column;
>   translate: 0 calc(var(--d) * -1lh);           /* --d = 0..9 */
>   transition: translate .5s cubic-bezier(.2, .8, .2, 1);
> }
> @media (prefers-reduced-motion: reduce) { .digit .reel { transition: none; } }
> ```
> ```html
> <span class="price" aria-hidden="true">
>   <span class="digit"><span class="reel" style="--d:2">0 1 2 3 4 5 6 7 8 9</span></span>…
> </span>
> <span class="sr-only">$24 per month, billed yearly</span>
> ```
> Set `--d` from JS on toggle (one `<span>` per numeral inside each reel). Hide the reels from screen readers and expose the real price as text, or assistive tech reads out "0 1 2 3 4…".

---

## Part 5: Iconography and decoration

### 2. Lucide icons
**The tell:** Lucide at default 24px and 2px stroke, dropped in unmodified because it's the shadcn default.

**The pro fix:**
- Lucide is a good library; the tell is using it untouched. Set a stroke width and size that match your type weight (e.g. 1.5px stroke with lighter type).
- Or choose a set that fits your personality: Phosphor (multiple weights), Tabler, Heroicons, or a custom set for brand-critical spots.
- Use fewer icons. Only add one where it speeds recognition (navigation, actions), not as decoration on every heading.
- Icon-only buttons need an `aria-label` (5 words or fewer); decorative icons get `aria-hidden="true"`.

> 🛠 **Craft detail (@aniakubow): "that logo? It's not an image."** Inspect the logo on any professional site and you'll find inline SVG, not a PNG. Her zoom demo shows a PNG logo pixelating at 385% while the SVG stays crisp. Inline SVG also inherits `currentColor`, so one file covers light mode, dark mode and hover states.
> ```html
> <a href="/" class="logo" aria-label="Acme home">
>   <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2 L22 20 H2 Z"/></svg>
> </a>
> ```
> The same goes for icons: ship SVG, never raster.

### 7. Emojis
**The tell:** Emoji as feature icons (🚀 ⚡ 🔒) and sprinkled through headings.

**The pro fix:**
- Replace emoji with a consistent icon set. Emoji render differently per OS, clash with your palette, and can't be styled.
- Screen readers announce an emoji's Unicode name, so 🚀 in a heading becomes "rocket" read aloud mid-sentence. Decorative emoji need `aria-hidden="true"`; meaningful ones need `role="img"` and an `aria-label`.
- If emoji fit your brand voice (a casual consumer app), use them in copy sparingly and never in place of words.

### 16. Checkmark bullets
**The tell:** Every list rendered with green check icons, whether or not anything is being "checked."

**The pro fix:**
- Checkmarks mean "included" or "done." Use them in feature comparison tables and completion states.
- For ordinary lists, use plain bullets, numbers for sequences, or restructure the list into short paragraphs or a table.

### 24. Sparkle icons
**The tell:** ✨ next to every AI feature, "magic" button, or headline.

**The pro fix:**
- Name the AI feature by what it does ("Summarize thread," "Draft reply") so the label carries meaning. If you need a symbol, design one specific to your product.
- Treat AI capabilities like any other feature: show the input, the output, and the user's control over it.

### 25. Animated arrows
**The tell:** CTA buttons with an arrow that slides right on hover, on every button.

**The pro fix:**
- Use a directional arrow only where it signals navigation ("Read the docs →", "Next step"). Primary actions like "Start trial" don't need one.
- One consistent, subtle micro-interaction across the system beats a different flourish per button.

---

## Part 6: Motion and states

### 21. No skeleton loaders
**The tell:** Blank panels or a full-page spinner while content loads, plus layout jumping when it arrives.

**The pro fix** (Nielsen Norman Group guidance):
- Under ~1 second: show nothing; an indicator just flickers.
- Content with a known layout (feeds, dashboards, tables, search results): use a skeleton that matches the final layout's dimensions so nothing shifts (this also protects your CLS score).
- Short user actions (button submit, save): inline spinner sized 16 to 24px where the result will appear, delayed ~300ms so fast actions don't flash.
- Waits over ~10 seconds: a progress bar with percent done or an estimate.
- Turn off skeleton shimmer for users with reduced motion enabled.
- Skeletons improve perceived speed, not real speed; keep optimizing the actual load.
- Design the full state set for every data view: loading, empty, error, partial, success.

> 🛠 **Craft detail (@aniakubow): the shimmer placeholder in 4 lines.** The core concept: a gradient twice as wide as the element, swept across it. Her demo applies it to rows in a data table:
> ```css
> .skeleton {
>   border-radius: 4px;
>   background: linear-gradient(90deg, var(--sk) 25%, var(--sk-hi) 50%, var(--sk) 75%);
>   background-size: 200% 100%;
>   animation: sweep 1.2s linear infinite;
> }
> @keyframes sweep { from { background-position: 200% 0; } to { background-position: -200% 0; } }
> @media (prefers-reduced-motion: reduce) { .skeleton { animation: none; } }
> ```
> Derive `--sk` and `--sk-hi` from your surface color with `color-mix()` so skeletons match light and dark themes.

> 🛠 **Craft detail (@aniakubow): the pulsing status dot is one element.** You'd guess a wrapper, a ring and a dot. It's actually a single `<span>` whose `box-shadow` expands and fades:
> ```css
> .status-dot {
>   --live: var(--success);
>   inline-size: .625rem; aspect-ratio: 1; border-radius: 50%;
>   background: var(--live);
>   box-shadow: 0 0 0 0 color-mix(in oklch, var(--live) 65%, transparent);
>   animation: ring 2s ease-out infinite;
> }
> @keyframes ring { to { box-shadow: 0 0 0 .75rem transparent; } }
> @media (prefers-reduced-motion: reduce) { .status-dot { animation: none; } }
> ```
> Use it for a real live state (online, agent running, recording) and pair it with text. A pulsing dot by itself tells colorblind and screen-reader users nothing.

**Layout stability, the other half of loading.** Content that jumps after it arrives feels as broken as a blank screen. Three one-liners from her feed:

> 🛠 **Craft detail (@aniakubow): reserve space before it loads.**
> ```css
> .media, .embed { aspect-ratio: 16 / 9; }      /* boxes for video, images, embeds hold their shape */
> html { scrollbar-gutter: stable; }            /* no sideways jump when a scrollbar appears */
> .modal-scroll { scrollbar-gutter: stable both-edges; }   /* symmetric, for centered layouts */
> ```
> Her `aspect-ratio` demo shows layout shift dropping from 0.229 to 0.000 on the same page.

### 28. Hover animations
**The tell:** Every card lifts, scales and glows on hover; long, floaty transitions; effects firing on touch devices.

**The pro fix:**
- Hover feedback should confirm interactivity, so apply it only to elements that are clickable.
- Keep UI transitions short (roughly 150 to 300ms), use ease-out for entering, and animate only `transform` and `opacity` for performance.
- Elements that animate together share duration and easing.
- Frequently used elements (100+ times a day) get minimal or no animation.
- Gate hover effects to real pointers and respect reduced motion:
  ```css
  @media (hover: hover) and (pointer: fine) {
    .card:hover { transform: translateY(-2px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .card, .card:hover { transition: none; transform: none; }
  }
  ```

> 🛠 **Craft detail (@aniakubow): "this one line reduced motion sickness."** Her demo shows spinners and bouncing dots switching to "paused for you" when the OS setting is on. Every snippet in this guide includes the `prefers-reduced-motion` guard; a global safety net catches anything you missed:
> ```css
> @media (prefers-reduced-motion: reduce) {
>   *, *::before, *::after {
>     animation-duration: .01ms !important; animation-iteration-count: 1 !important;
>     transition-duration: .01ms !important; scroll-behavior: auto !important;
>   }
> }
> ```

**Purposeful motion instead of decorative motion.** The vibe-coded version animates everything on hover. The crafted version puts motion where it explains something: what you pressed, where you are, what's off-screen. Examples from Ania Kubow's feed:

> 🛠 **Craft detail (@aniakubow): squishy button groups (Material 3 Expressive).** In Google's newest design system, pressing one button in a group stretches it while its neighbors squish out of the way. It's one line of CSS, and the feedback says "this is the one you pressed":
> ```css
> .btn-group { display: flex; gap: 4px; }
> .btn-group button { flex: 1; transition: flex-grow .25s cubic-bezier(.3, 1.4, .5, 1); }
> .btn-group button:active { flex-grow: 1.5; }
> ```

> 🛠 **Craft detail (@aniakubow): the gliding nav pill.** The highlight that slides between nav items in AI apps is one pseudo-element tethered to the active link with CSS Anchor Positioning. In her caption, she notes `anchor()` is supported across Chromium, Safari and Firefox as of early 2026.
> ```css
> nav { position: relative; isolation: isolate; }
> nav a[aria-current="page"] { anchor-name: --active; }
> @supports (anchor-name: --a) {
>   nav::before {
>     content: ""; position: absolute; z-index: -1;
>     position-anchor: --active;
>     inset: anchor(top) anchor(right) anchor(bottom) anchor(left);
>     background: var(--surface-2); border-radius: 8px;
>     transition: inset .3s cubic-bezier(.2, .8, .2, 1);
>   }
> }
> @media (prefers-reduced-motion: reduce) { nav::before { transition: none; } }
> ```

> 🛠 **Craft detail (@aniakubow): YouTube's filter chips fade at the edges.** A horizontal chip row that just clips mid-word looks broken. YouTube fades the edge where more content is waiting, and only that edge, using a scroll-driven animation tied to the row's own scroll position:
> ```css
> @property --fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
> @property --fade-r { syntax: "<length>"; inherits: false; initial-value: 40px; }
> .chips {
>   overflow-x: auto;
>   mask-image: linear-gradient(to right, #0000, #000 var(--fade-l), #000 calc(100% - var(--fade-r)), #0000);
> }
> @supports (animation-timeline: scroll()) {
>   .chips { animation: chip-fade linear both; animation-timeline: scroll(self inline); }
> }
> @keyframes chip-fade {
>   0%   { --fade-l: 0px;  --fade-r: 40px; }
>   10%  { --fade-l: 40px; }
>   90%  { --fade-r: 40px; }
>   100% { --fade-l: 40px; --fade-r: 0px; }
> }
> ```
> At the start only the right edge fades; mid-scroll both do; at the end only the left. It's an affordance that tells the user there's more, which is the job motion should be doing.

> 🛠 **Craft detail (@aniakubow): scroll-triggered reveals with `animation-timeline: view()`.** Elements animate as they enter the viewport, with no IntersectionObserver and no library:
> ```css
> @supports (animation-timeline: view()) {
>   .reveal {
>     animation: reveal linear both;
>     animation-timeline: view();
>     animation-range: entry 0% cover 30%;
>   }
> }
> @keyframes reveal { from { opacity: 0; translate: 0 24px; } }
> @media (prefers-reduced-motion: reduce) { .reveal { animation: none; } }
> ```
> Restraint matters here: fading in *every* element on scroll is itself a vibe-coded tell. Reserve it for one moment per section (a key screenshot, a stat row).

> 🛠 **Craft detail (@aniakubow): perfect staggers with `sibling-index()`.** Staggering list items used to mean `:nth-child` rules or inline delays. Now each element knows its own position:
> ```css
> .stagger > * {
>   animation: rise .4s ease-out both;
>   animation-delay: calc((sibling-index() - 1) * 60ms);
> }
> @keyframes rise { from { opacity: 0; translate: 0 8px; } }
> ```
> Her caption notes Firefox and Samsung Internet were still outstanding when she posted. In those browsers the delay is simply ignored and items appear together, which is a fine fallback. Keep total stagger under ~400ms so long lists don't feel slow.

---

## Part 7: Copy and voice

### 9. Em dashes
**The tell:** Em dashes in every sentence of marketing copy. Now widely read as the signature of LLM-written text.

**The pro fix:**
- Edit for rhythm: most em dashes should become a period, a comma, a colon, or parentheses.
- Keep the occasional one where a genuine interruption earns it. One per section is plenty.
- Read the copy aloud. If it sounds like a pitch deck narrator, rewrite it.

### 15. "It's not X, it's Y"
**The tell:** The contrast-reframe construction ("This isn't a tool. It's a movement."), repeated across headlines and paragraphs.

**The pro fix:**
- State the claim directly and support it with a specific: a number, a customer, a before/after.
- Replace abstractions with concrete outcomes ("Cuts invoice reconciliation from 3 days to 4 hours").
- Other phrases to hunt down: "seamless," "unlock," "supercharge," "elevate," "in today's fast-paced world," and rule-of-three adjective lists.

### 12. Fake testimonials
**The tell:** Smiling stock headshots, generic names ("Sarah J., Marketing Lead"), and suspiciously perfect quotes.

**The pro fix, and it's a legal one:**
- Since October 21, 2024, the FTC's Rule on Consumer Reviews and Testimonials (16 CFR Part 465) bans testimonials from people who don't exist (explicitly including AI-generated ones) or who never used the product. Knowing violations carry civil penalties of up to roughly $51,744 per violation.
- Insider testimonials (employees, relatives) require clear disclosure of the relationship.
- No customers yet? Use honest alternatives: a founder's note, a design-partner quote with their permission, a "Be one of our first 50 customers" offer, public changelog, or metrics you can verify.
- Real testimonials get full name, role, company, real photo (with permission), and ideally a specific result.
- Verifiable numbers often persuade better than quotes. Present them with care:

> 🛠 **Craft detail (@aniakubow): stats that count up from zero, no JavaScript.** Register an integer custom property, animate it, and feed it to a CSS counter:
> ```css
> @property --num { syntax: "<integer>"; initial-value: 0; inherits: false; }
> .stat { counter-reset: n var(--num); animation: count 2s ease-out forwards; }
> .stat::after { content: counter(n) "%"; }
> @keyframes count { to { --num: 99; } }          /* the real figure */
> ```
> ```html
> <p class="stat" aria-label="99% uptime"></p>
> ```
> The animation is honest only if the number is. A count-up on an invented stat is the same fake social proof as a fake testimonial. Generated `::after` text is read inconsistently by screen readers, so put the final value in `aria-label`.

### 18. No real product demos
**The tell:** Abstract illustrations and mockups of a UI that doesn't exist, instead of the actual product.

**The pro fix:**
- Show the real product in the hero: an actual screenshot, a short (under 30s) muted autoplay loop, or an interactive demo.
- Use real-looking data in screenshots (not "Lorem ipsum" or "John Doe"), and annotate the one thing you want noticed.
- Offer a self-serve path: live demo account, sandbox, or a 2-minute walkthrough video.

> 🛠 **Craft detail (@aniakubow): ".webp or .avif? Wrong question."** Real screenshots are heavy, which is one reason people skip them. In her comparison, the same hero image weighs 190 KB as WebP and 118 KB as AVIF at equal visual quality, but AVIF still isn't supported everywhere (some apps can't open it). So don't pick one; serve both and let the browser choose:
> ```html
> <picture>
>   <source srcset="dashboard.avif" type="image/avif">
>   <source srcset="dashboard.webp" type="image/webp">
>   <img src="dashboard.png" alt="Dashboard showing this week's open incidents by severity"
>        width="1600" height="1000" loading="lazy" decoding="async">
> </picture>
> ```
> Always set `width`/`height` so the screenshot reserves its space and doesn't shift the layout. Skip `loading="lazy"` for the hero image itself.

> 🛠 **Craft detail (@aniakubow): load the hero image first.** The biggest images tend to load last, which is backwards for the screenshot at the top of your page. One attribute fixes the order. Use it on exactly one image per page:
> ```html
> <img src="hero-dashboard.avif" fetchpriority="high" alt="…" width="1600" height="1000">
> ```

> 🛠 **Craft detail (@aniakubow): before/after sliders with `clip-path: inset()`.** For any product that transforms something (design, photo, data cleanup, a site redesign), a draggable before/after is the most convincing demo there is. Her version is one clip-path plus one line of JavaScript. Using a native range input for the handle (an addition here) makes it keyboard- and screen-reader-accessible for free:
> ```html
> <div class="compare" style="--pos: 50%">
>   <img src="before.avif" alt="Original site">
>   <img class="after" src="after.avif" alt="Redesigned site">
>   <input type="range" min="0" max="100" value="50" aria-label="Reveal the redesign"
>          oninput="this.parentElement.style.setProperty('--pos', this.value + '%')">
> </div>
> ```
> ```css
> .compare { display: grid; position: relative; }
> .compare > * { grid-area: 1 / 1; width: 100%; }
> .compare .after { clip-path: inset(0 0 0 var(--pos)); }
> .compare input { opacity: 0; cursor: ew-resize; height: 100%; margin: 0; }   /* invisible, full-size hit area */
> ```
> Add a visible divider line at `left: var(--pos)` with `pointer-events: none`.

---

## Part 8: Trust and legal basics

### 26. No Terms of Service
**The tell:** A footer with no legal links, or links that 404.

**The pro fix:**
- Any product with accounts, payments, or user content needs ToS covering acceptable use, payment/refund terms, account termination, IP ownership, liability limits, and governing law.
- Use a reputable generator (Termly, iubenda, GetTerms) as a starting point, then have a lawyer review once you have paying customers.
- Link it from the footer and from signup/checkout, and record acceptance at signup.

### 27. No privacy policy
**The tell:** A signup form or newsletter box with no privacy policy anywhere.

**The pro fix, and it's required:**
- California's CalOPPA requires any commercial site collecting personal information (an email address counts) from California residents to conspicuously post a privacy policy, no matter where the business is located. GDPR applies if you have EU visitors and adds opt-in consent and proof-of-consent requirements for email lists.
- Cover: what you collect, how it's used and shared, third parties (analytics, payment processors), how you respond to Do Not Track, how users are notified of changes, and an effective date.
- Link it in the footer on every page and next to every form that collects data.
- Implement a real cookie consent banner if you use non-essential cookies, with "Decline" as easy as "Accept."

---

## Part 9: The native details AI never touches

Generated UIs restyle the big surfaces and leave every browser default underneath untouched: blue text selection, gray system checkboxes, inputs that zoom the page on iPhone, hero sections cut off by Safari's toolbar. Fixing these takes minutes, and it's often what makes a site feel finished. All of these come from Ania Kubow's one-liner reels.

> 🛠 **Craft detail (@aniakubow): brand the native controls in one line.** `accent-color` recolors checkboxes, radio buttons, range sliders and progress bars without rebuilding them as custom components. Her caption notes the catch: it changes color only, not shape. For most forms, that's all you need.
> ```css
> :root { accent-color: var(--brand); }
> ```

> 🛠 **Craft detail (@aniakubow): ditch the default blue highlight.** Text selection is a brand touchpoint most sites forget:
> ```css
> ::selection { background: color-mix(in oklch, var(--brand) 30%, transparent); color: inherit; }
> ```
> Keep enough contrast that selected text stays readable.

> 🛠 **Craft detail (@aniakubow): stop iOS from zooming into your forms.** Safari zooms the whole page when someone taps an input whose text is under 16px, which jolts the layout. "One number" fixes it:
> ```css
> input, select, textarea { font-size: max(16px, 1rem); }
> ```
> Never fix this with `maximum-scale=1` in the viewport meta tag; that blocks pinch-zoom for low-vision users.

> 🛠 **Craft detail (@aniakubow): one letter for perfect mobile layouts.** `100vh` ignores the mobile browser toolbar, so a "full-height" hero hides its own CTA. Her side-by-side shows the "Get started" button cut off with `vh` and "always tappable" with `dvh`:
> ```css
> .app-shell { height: 100dvh; }     /* tracks the toolbar as it shows/hides */
> .hero      { min-height: 100svh; } /* smallest viewport: stable, no resize jank on scroll */
> ```
> Use `dvh` for app shells that must fit exactly, and `svh` for marketing heroes where you don't want the layout to reflow mid-scroll.

---

## Pre-ship checklist

**Decisions**
- [ ] `DESIGN.md` exists with named fonts, OKLCH palette, radius, elevation and motion tokens
- [ ] I can explain why the primary color and display font were chosen for this product
- [ ] Palette is 3 to 5 core colors following roughly 60/30/10

**Visual**
- [ ] No gradient text; any gradient is in-family and interpolated in OKLCH
- [ ] Off-white background, dark grey text, all text passes WCAG AA
- [ ] Shadows use 3 named elevation levels with one light source
- [ ] Radius scale is defined and nested radii are concentric
- [ ] Icons from one set, styled to match type weight; no emoji as icons
- [ ] No decorative orbs, dot grids, or sparkles without a reason
- [ ] Large gradients carry a 3 to 8% noise layer; glows derive from on-screen content
- [ ] Primary buttons use a light-source shadow stack (inset highlight + shade, contact + ambient)
- [ ] Logo and icons are SVG; screenshots ship as AVIF + WebP via `<picture>`; hero image has `fetchpriority="high"`
- [ ] Shades derived from brand tokens with `color-mix()`; no orphan hex codes
- [ ] Gradient text, glowing orbs and animated borders appear at most once, and only where they mean something
- [ ] `accent-color`, `::selection`, 16px inputs and `dvh`/`svh` set; no browser-default blue anywhere

**Layout and content**
- [ ] Hero shows the real product
- [ ] Sections vary in rhythm; layout follows content, not the three-card template
- [ ] Pricing reflects real economics
- [ ] Copy edited for em dashes, "not X, it's Y," and filler adjectives
- [ ] Every testimonial is real, attributed and permissioned

**States and motion**
- [ ] Loading, empty, error and success states designed for every data view
- [ ] Skeletons match final layout; spinners delayed ~300ms
- [ ] Media boxes use `aspect-ratio`; `scrollbar-gutter: stable` set; layout shift near zero
- [ ] Scroll reveals limited to one per section; staggers under ~400ms total
- [ ] Hover gated to pointer devices; `prefers-reduced-motion` and `prefers-reduced-transparency` honored
- [ ] Every animation explains something (pressed state, location, more content); new CSS wrapped in `@supports`

**Legal**
- [ ] Privacy policy and Terms of Service linked in footer and at every data-collection point
- [ ] Cookie consent with an equal-weight decline option

---

## Sources

- [Improving frontend design through Skills (Anthropic)](https://claude.com/blog/improving-frontend-design-through-skills)
- [How to avoid that vibe-coded look (Robots on Payroll)](https://robotsonpayroll.substack.com/p/how-to-avoid-that-vibe-coded-look)
- [How to Fix AI Slop in Web Design, Tell by Tell (Capital and Compute)](https://capitalandcompute.net/blog/fix-ai-slop-design/)
- [How to detect AI slop in your design (ux-skill wiki)](https://github.com/Laith0003/ux-skill/wiki/How-to-detect-AI-slop-in-your-design)
- [Why Your AI Keeps Building the Same Purple Gradient Website](https://scour.ing/@emschwartz/p/https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- [The Prompts That Force AI to Give You Beautiful Frontend Design (Medium)](https://medium.com/@okyerevansjohn/the-prompts-that-force-ai-to-give-you-beautiful-frontend-design-and-why-most-builders-skip-them-00f1348aeb63)
- [Web Design Skill: anti-cliché blocklist (PyShine)](https://pyshine.com/Web-Design-Skill-AI-Agent-Transforms-Functional-Stunning/)
- [Designing Beautiful Shadows in CSS (Josh W. Comeau)](https://www.joshwcomeau.com/css/designing-shadows)
- [Shadow Palette Generator (Josh W. Comeau)](https://www.joshwcomeau.com/shadow-palette)
- [Shadows best practices (BASIS Design System)](https://design.basis.com/foundations/shadows)
- [How many shadow variations for an elevation system (Cieden)](https://cieden.com/book/sub-atomic/shadows/how-many-shadows-to-have)
- [Avoid stark contrast (Uxcel)](https://app.uxcel.com/lessons/accessible-colors-417/avoid-stark-contrast-9841)
- [Text Backgrounds (OntarioLearn)](https://www.ontariolearn.com/checklist/Text-Backgrounds.html)
- [Skeleton Screens 101 (Nielsen Norman Group)](https://nngroup.com/articles/skeleton-screens/)
- [Skeleton Loading Screens: what the research says](https://theplusaddons.com/blog/skeleton-loading-screen/)
- [Loading State Design (InspoAI)](https://www.inspoai.io/blogs/loading-state-design)
- [FTC Final Rule on fake reviews (Davis Wright Tremaine)](https://dwt.com/insights/2024/08/ftc-finalizes-rule-banning-fake-consumer-reviews)
- [FTC rule effective date and penalties (WilmerHale)](https://www.wilmerhale.com/en/sitecore/content/whlaunch/home/research/news-publications/20241009-ftc-finalizes-rule-banning-fake-reviews-and-testimonials-and-touts-new-rule-at-open-commission-meeting)
- [FTC Publishes New Rule (Olshan)](https://olshanlaw.com/Advertising-Law-Blog/FTC-Publishes-New-Rule-Covering-Fake-Reviews-and-Testimonials)
- [SaaS Pricing Page Best Practices (Growigami)](https://growigami.com/blog/saas-pricing-page-best-practices)
- [Price anchoring (Flexprice)](https://flexprice.io/glossary/price-anchoring)
- [Web Animation Design skill (Vercel)](https://mcpservers.org/fr/agent-skills/vercel/web-animation-design)
- [Proper hover-lift animation (Verdigris Design)](https://design.verdigris.co/examples/good/motion-usage)
- [Apple adds Tinted control after Liquid Glass backlash (Gulf News)](https://gulfnews.com/technology/companies/apple-yields-tinted-control-in-ios-261-beta-4-tones-down-liquid-glass-after-backlash-1.500315176)
- [Liquid Glass accessibility (Infinum)](https://infinum.com/blog/apples-ios-26-liquid-glass-sleek-shiny-and-questionably-accessible/)
- [CalOPPA requirements (Usercentrics)](https://usercentrics.com/knowledge-hub/california-online-privacy-protection-act-caloppa/)
- [CalOPPA compliance (iubenda)](https://www.iubenda.com/en/help/122078-caloppa-compliance-made-easy)
- [Email marketing legal requirements (GetTerms)](https://getterms.io/?p=170)
- [OKLCH in CSS (Uploadcare)](https://uploadcare.com/blog/oklch-in-css/)
- [CSS gradients and the OKLCH fix (21st.dev)](https://21st.dev/blog/css-gradient-components-react)
- [Making emojis and icons screen reader accessible (Pope Tech)](https://blog.pope.tech/2026/04/01/making-emojis-and-icons-screen-reader-accessible/)
- [Mastering Color in UI Design (DEV)](https://dev.to/ahr_dev/mastering-color-in-ui-design-2hk6)
- [60-30-10 rule (Cieden)](https://cieden.com/book/sub-atomic/color/60-30-10-rule)

**Ania Kubow (@aniakubow) reels**
- [Gradient banding and the "expensive gradient"](https://www.instagram.com/aniakubow/reel/De16ULetFoR/)
- [Why your buttons look cheap (4 shadows)](https://www.instagram.com/aniakubow/reel/DeeuCXtNkjL/)
- [Neon signs and light spill](https://www.instagram.com/aniakubow/reel/DePTsnVKv3I/)
- [Premium card shine: reflection, not glow](https://www.instagram.com/aniakubow/reel/DeR2Q1PMI1D/)
- [Spotify-style glow](https://www.instagram.com/aniakubow/reel/DecgWiPxTic/)
- [Logos are SVG, not images](https://www.instagram.com/aniakubow/reel/DeM4b1cRr8C/)
- [.webp or .avif?](https://www.instagram.com/aniakubow/reel/DeKZBx-Rvrn/)
- [Rolling price on yearly toggle](https://www.instagram.com/aniakubow/reel/DdtlmICKd8p/)
- [Material 3 Expressive squishy button groups](https://www.instagram.com/aniakubow/reel/Dey3HmARHja/)
- [Gliding nav pill with anchor positioning](https://www.instagram.com/aniakubow/reel/DdrMjrwK7IR/)
- [YouTube filter chip edge fade](https://www.instagram.com/aniakubow/reel/Derw1DUx4AF/)
- [Apple's icons are superellipses (corner-shape)](https://www.instagram.com/aniakubow/reel/DdT7NPxqMwF/)
- [Glowing AI voice orb](https://www.instagram.com/aniakubow/reel/DdCFiYAKaQB/)
- [Frosted glass that bends](https://www.instagram.com/aniakubow/reel/DcwFH02NF3i/)
- [Pulsating status dot](https://www.instagram.com/aniakubow/reel/DcjRd1jtRBh/)
- [Animate into view with view()](https://www.instagram.com/aniakubow/reel/DceFrKqtLoE/)
- [Shimmering loading placeholder](https://www.instagram.com/aniakubow/reel/DcTsR0FNxJu/)
- [Staggers with sibling-index()](https://www.instagram.com/aniakubow/reel/DcOeAquPFkC/)
- [Before/after slider with clip-path](https://www.instagram.com/aniakubow/reel/DcJTBfFM9WG/)
- [Gradient text with background-clip](https://www.instagram.com/aniakubow/reel/DcBmcyBMXPm/)
- [Stats that count up (CSS counters)](https://www.instagram.com/aniakubow/reel/DbqmKOyMn4a/)
- [Typing headline in pure CSS](https://www.instagram.com/aniakubow/reel/DbYfHWCsNIm/)
- [Rotating glow border](https://www.instagram.com/aniakubow/reel/DbdmuhjMeK6/)
- [color-mix()](https://www.instagram.com/aniakubow/reel/DbD3Qs2sHg6/)
- [scrollbar-gutter](https://www.instagram.com/aniakubow/reel/Da3HqlBMeoJ/)
- [100vh vs 100dvh](https://www.instagram.com/aniakubow/reel/Da0gHmFMVyw/)
- [iOS form zoom fix](https://www.instagram.com/aniakubow/reel/DavJDLpMGBH/)
- [prefers-reduced-motion](https://www.instagram.com/aniakubow/reel/DaneS6rs4EM/)
- [fetchpriority for hero images](https://www.instagram.com/aniakubow/reel/Dak8KUvM9gg/)
- [contrast-color()](https://www.instagram.com/aniakubow/reel/DZ5LRqNNsGP/)
- [Line clamping](https://www.instagram.com/aniakubow/reel/DaDkCGcMiW1/)
- [aspect-ratio to prevent layout shift](https://www.instagram.com/aniakubow/reel/DZxfWbVM8a8/)
- [Custom ::selection](https://www.instagram.com/aniakubow/reel/DZvDt8cN5cA/)
- [pointer-events for decorative overlays](https://www.instagram.com/aniakubow/reel/DZpsmatsfZp/)
- [accent-color](https://www.instagram.com/aniakubow/reel/DZm_leNMxif/)

*Legal notes are general information, not legal advice. Have counsel review ToS and privacy policies for your jurisdiction.*
