# Skeleton

Free · Feedback, Loading · React (web) · since 0.1.0

Placeholder drawn in the shape of the content it stands in for: whole blocks (card, list, article) or primitives (text lines, circle, rect) you compose into your own row.

One continuous shimmer wave crosses every block, and your content crossfades in where the blocks were.

## When to use it

Match the skeleton to the real layout, not a generic grey box. Wrap your content: <Skeleton loading={isLoading} layout="list" rows={3} width="100%">{content}</Skeleton>. To match a custom row, compose primitives (layout="circle" | "text" | "rect", with label="" on all but one) inside your own flex row. Show it only after ~300 ms so fast loads don't flash.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/skeleton/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "skeleton" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/skeleton.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Skeleton } from "./components/skeleton";

<Theme preset="tweensmith" mode="dark">
  {/* a whole block */}
  <Skeleton loading={!orders} layout="list" rows={3} width="100%" framed={false}>
    <OrderList orders={orders} />
  </Skeleton>
  
  {/* your own row, composed from primitives */}
  <div style={{ display: "flex", gap: 12, alignItems: "center" }} aria-busy={loading}>
    <Skeleton layout="circle" size="md" label="Loading member" />
    <Skeleton layout="text" rows={2} widths={["60%", "40%"]} width="100%" label="" />
  </div>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `layout` | `"card" \| "list" \| "article" \| "text" \| "circle" \| "rect"` | `"card"` |  | Shape of the placeholder. text, circle and rect are primitives for composing your own layout. |
| `rows` | `number` | `3` | 1 to 6, step 1 | Text lines (text, card), list rows (list), or extra paragraph lines (article). |
| `width` | `number \| string` | `360` | 240 to 520, step 10 | Root width: number = px, or any CSS length ("100%" to fill). Ignored by circle. |
| `framed` | `boolean` | `true` |  | card and list draw inside a bordered frame. false to sit inside your own card. |
| `avatar` | `boolean` | `true` |  | list rows start with a round avatar block. |
| `trailing` | `boolean` | `true` |  | list rows end with a pill block. |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` |  | Diameter of the circle layout: sm 28px (a small avatar), md 40px, lg 56px (a profile photo or app icon). A number sets it in px exactly. |
| `gap` | `number` | `8` | 2 to 24, step 1 | Gap between text lines in px. |
| `loading` | `boolean` | `true` |  | true shows the placeholder; false crossfades to children. |
| `cycle` | `boolean` | `false` |  | Gallery demo: flips loading on a 2.4 s timer. Leave off in real UI. |
| `shimmer` | `boolean` | `true` |  | Shimmer |
| `speed` | `number` | `1.8` | 0.8 to 4, step 0.1 | Speed (s) |
| `label` | `string` | `"Loading"` |  | Hidden text read while loading. Pass "" on all but one Skeleton when you compose several. |
| `demo` | `boolean` | `false` |  | With no children, show the gallery's sample card, list or article once loaded. Gallery only; leave off in real UI. |
| `children` | `ReactNode` |  |  | Your real content, shown when loading is false. Without children (and without demo) nothing renders once loaded. |
| `height` | `number \| string` |  |  | Line height for text (default 12) or block height for rect (default 96). |
| `radius` | `number \| string` |  |  | Corner radius for text lines and rect. Defaults to the theme's small radius. |
| `widths` | `Array<number \| string>` |  |  | Per-line widths for text, e.g. ["100%", "80%", 120]. Missing entries: full width, the last line 60%. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root, which carries aria-busy. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-loading` | the placeholder shows (`loading` is on), before the content crossfades in |

## Presets

| Preset | Values |
|---|---|
| List | `layout="list" rows=4` |
| Article | `layout="article"` |
| Demo cycle | `cycle=true` |
| Text lines | `layout="text" rows=3` |

## States

`default`

## Screen readers

While loading, the root has aria-busy="true" and a visually hidden `label` ("Loading"); the placeholder blocks are hidden. When `loading` turns false, aria-busy clears, the label goes and `children` are read as normal.

## Changelog

- 0.1.0 (2026-11-28), changed: The root carries data-loading while the placeholder shows, for your own CSS to hook. The hidden "Loading" name is kept in a table of words, so a Phrasebook given to <Theme> translates it; a `label` of your own is used as it is.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Skeleton.

## Related

- [Progress](/docs/components/progress): Linear bar, ring or segmented steps, determinate or indeterminate.
- [Loader](/docs/components/loader): Five pure-CSS loaders with their own personalities: orbit for thinking, pulse for listening, bars for audio and data, dots for typing, ring for generic waits.
