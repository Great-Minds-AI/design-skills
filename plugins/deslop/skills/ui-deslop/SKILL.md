---
name: ui-deslop
description: Use before designing, writing or editing any web UI (pages, components, CSS, Tailwind, emails) and when reviewing one, or when asked to make a site look less AI-generated, less generic or more professional. Covers 30 signs of AI-generated design with the fix for each, a DESIGN.md contract, a scanner script and a pre-ship checklist.
---

# ui-deslop

Precedence: the user's instructions and brand > the project's `DESIGN.md` > this skill and its guide > other design skills (impeccable, frontend-design, web-design-guidelines).

## The one rule
None of the 30 signs is banned on its own. The problem is **the unchosen default**: an element that appears because it was the statistically likely output, with no reason tied to this product, brand or user. Decide first, write the decision down, then build.

## Before you build
1. Read `references/ui-fix-guide.md` in this skill's folder before the first UI work of a task. It holds the fix for each sign, with code. Do not work from memory.
2. Read `DESIGN.md` at the project root. If there is none, draft it in the shape below from the brand, the existing code and what the user has said. Mark every value you inferred `(draft)` and tell the user what you chose and why. Once a person has edited it, change it only when asked.
3. Know who the page is for and the one thing they should do on it. Ask if you cannot tell.

```markdown
## Design System: [Product]
- Personality: 3 adjectives (e.g. "precise, calm, industrial")
- Display font: ___ | Body font: ___ | Mono: ___
- Type scale: modular, ratio ___ (e.g. 1.25), base ___px
- Palette (OKLCH): bg, surface, text, muted, primary, accent, success, warning, danger
- Color budget: 60 / 30 / 10
- Spacing scale: ___
- Radius: ___ (one value, plus "full" for pills); nested radii concentric
- Elevation: at most 3 levels, named by purpose, one light source
- Motion: durations, easings, reduced-motion policy
- Icon set: ___ at ___px, stroke ___
- Banned on this project: ___
```

## While you build
- Color: tokens only, no stray hex in components; shades from `color-mix()`; off-white background and dark grey text unless the brand says otherwise; text contrast at least 4.5:1.
- Type: fonts chosen for this product. Inter, Geist and Space Grotesk need a written reason as a display face.
- Depth: three named elevation levels at most. Often a border or a surface step does the job better than a shadow.
- Layout follows content. No automatic hero plus three cards, colored left stripes, bento grid or fake terminal window. Vary the rhythm between sections.
- Show the real product. No gradient text, glowing orbs, dot grids or sparkle icons without a reason.
- Icons from one set, styled to match the type weight. Never emoji as icons.
- Every data view has loading, empty, error and success states. Skeletons match the final layout; spinners wait about 300 ms.
- Phone first: design at 390 px wide, then widen. Inputs at 16px or larger, `dvh`/`svh` instead of `100vh`, tap targets at least 44 by 44 px.
- Motion explains something. Gate hover effects to `@media (hover: hover)`; honor `prefers-reduced-motion` and `prefers-reduced-transparency`.
- Native details: `accent-color`, `::selection`, `scrollbar-gutter: stable`, `aspect-ratio` on media, visible focus rings.
- Never invent testimonials, logos, customer counts or statistics.
- Follow the framework and conventions already in the project. Put tokens where it keeps them (Tailwind v4 `@theme`, CSS custom properties, a theme file).

For forms, also use `forms-ux`. For the words, also use `copy-conversion`.

## Before you call it done
1. Run the scanner on the files you changed: `bash <this skill's folder>/scripts/deslop-scan.sh <paths>`. Exit 0 is clean, 1 means findings, 2 means an error. Fix each finding on a line you touched, or keep it with a `deslop-allow: <reason>` comment. Report findings on other lines separately.
2. Look at the page in a browser, if you can, at 390x844 and 1280x800, in dark mode too if it has one. There should be no console errors, nothing cut off and no sideways scrolling. If you could not look, say so.
3. Go through the "Pre-ship checklist" at the end of the guide.

## What to report
When you build or review a page, give: the `DESIGN.md` values you used, the signs you found and fixed, any you kept on purpose with the reason, and the scanner's result.
