# Brushless SVG Editor (study package)

The SVG editor from the Brushless app (brushless.ai, free tool at `/svg-edit`), taken out into a small
standalone Next.js project so it can be read, run and explained.

**Start with the report:** https://604bdd-innovations-inc.github.io/brushless-svg-editor/ (or open `docs/index.html` locally). It explains SVG from zero, then the
editor's code file by file, the design, the tests, known bugs, a presentation outline and viva questions.

## What is in this folder

| Path | What it is |
|---|---|
| `docs/index.html` | The full project report (open in any browser, works offline except fonts) |
| `docs/img/` | Screenshots from the test run and production design assets |
| `src/components/layouts/svg/` | The editor: canvas, layers panel, tools. Copied unchanged from Brushless, except `NavbarMenu.tsx` |
| `src/store/SvgStore.ts` | The Zustand store that holds all editor state |
| `src/utils/svg/` | Undo/redo, reduce colours, delete path, SVG→PNG, SVGO settings |
| `src/utils/palette/`, `src/utils/conversion/` | k-means colour clustering in LAB, the in-browser tracer |
| `src/components/ui/`, `src/components/shadcn-custom/` | Small stand-ins for the shadcn/Radix UI parts Brushless uses |
| `src/app/page.tsx` | New intake screen: drop a file or try a sample |
| `public/samples/` | Two sample SVGs (Brushless's own illustrations) |

## Run it

1. Install Node.js 20 or newer.
2. `npm install`
3. `npm run dev`, then open http://localhost:3000
4. Click "Try the Dragon", or drop your own SVG.

No API key, account or server is needed.

## Differences from production

- **Same tab, not a new tab.** Production opens `/svg-editor/[timestamp]?svgURL=blob:...` in a new tab.
  Here the intake page passes the same props straight to `SvgEditContainer`.
- **Save is removed** (it needs a Brushless account and database). Export to SVG and PNG works.
- **PNG/JPG input** uses the in-browser tracer (the one production uses for "Edit as SVG" and Black & White).
  The free production page uses Recraft on fal.ai instead, which needs a paid server key and is not included.
- **UI primitives** (button, tooltip, popover, alert dialog) are simple stand-ins with the same names and props.
- **Tutorial videos** are stubbed out; they are switched off in production too.

## Known issues

See section 23 of the report. In short: the undo limit never applies, Black & White can give more than
2 greys, a deleted path's colour can stay in the palette, some hover listeners are never removed, and
typing a hex code adds an undo step per key. PNG upload in this package was not verified end to end
(see the report's testing section); SVG input is the reliable path for a demo.

© 604BDD Innovations Inc. Shared for educational use. No licence is granted for commercial reuse.
