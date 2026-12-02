# Loader

Free · Feedback, Loading · React (web) · since 0.1.0

Five pure-CSS loaders with their own personalities: orbit for thinking, pulse for listening, bars for audio and data, dots for typing, ring for generic waits.

Reduced motion falls back to a gentle fade.

## When to use it

Prefer Progress when you know the fraction, Skeleton when you know the layout. Use a loader for short unknown waits inside buttons, chat replies and small panels. Pick a `kind` (ring by default) and `size`, and set `label` to what is loading ("Checking code"); `showLabel` shows it beside the loader. If visible text next to it already says it, pass label="" so it is not read twice.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/loader/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "loader" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/loader.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Loader } from "./components/loader";

<Theme preset="tweensmith" mode="dark">
  <Loader kind="dots" size={24} label="Ada is typing" showLabel />
  
  {/* text beside it already says it */}
  <span><Loader size={16} label="" /> Checking code…</span>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `kind` | `"ring" \| "orbit" \| "pulse" \| "bars" \| "dots" \| "all"` | `"ring"` |  | Which loader. "all" shows the five side by side (a sampler, not for real UI). |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` |  | Width and height: sm 20px (inside a button or beside a line of text), md 40px, lg 64px (a panel or an empty page). A number sets it in px exactly. |
| `speed` | `number` | `1` | 0.5 to 2.5, step 0.1 | Cycle (s) |
| `tone` | `"accent" \| "ink" \| "muted" \| "success" \| "danger"` | `"accent"` |  | Tone |
| `label` | `string` | `"Loading"` |  | What is loading. Read by screen readers through a role="status" region; "" hides the loader from assistive tech (use when nearby text says it). Left out, it is the Phrasebook's word for "Loading" when a <Theme> gives one. |
| `showLabel` | `boolean` | `false` |  | Show the label as text beside (or below) the loader instead of only to screen readers. |
| `labelPosition` | `"end" \| "below"` | `"end"` |  | Where the visible label sits. |
| `ref` | `Ref<HTMLSpanElement>` |  |  | The root (the status region). |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <span>. className and style are merged with the component's own. |

## Presets

| Preset | Values |
|---|---|
| Typing | `kind="dots" size=28` |
| Large ring | `kind="ring" size=80` |
| Muted | `tone="muted"` |

## States

`default`

## Screen readers

A role="status" region named by `label` ("Loading"), read as visually hidden text unless `showLabel`; the drawing is hidden. With label="" the whole loader is hidden, for when text beside it already says what is loading.

## Recipes that use it

- [Sign in, whole flow on one screen](/docs/recipes/sign-in)

## Changelog

- 0.1.0 (2026-11-28), changed: The default name, "Loading", is kept in a table of words, so a Phrasebook given to <Theme> translates it; a `label` of your own is used as it is. The record lists what the loader promises for restyling: nothing beyond the theme's variables.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Loader.

## Related

- [Progress](/docs/components/progress): Linear bar, ring or segmented steps, determinate or indeterminate.
- [Skeleton](/docs/components/skeleton): Placeholder drawn in the shape of the content it stands in for: whole blocks (card, list, article) or primitives (text lines, circle, rect) you compose into your own row.
