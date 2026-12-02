# Empty State

Free · Feedback, Messages · React (web) · since 0.1.0

Generated illustration, one sentence of why, and one clear next action.

The illustration is drawn from theme tokens and a seed, so it matches every theme and each seed scatters its own shapes.

## When to use it

Say why it's empty and give exactly one primary action. Pass `title`, `description`, `actionLabel` with `onAction` (and optionally `secondaryLabel` with `onSecondary`); a label left empty draws no button. Pick the drawn scene with `kind`, or pass your own `illustration` or a small `icon`. For no search results, put the user's query in the title.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/empty-state/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/button/index.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "empty-state" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/empty-state.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { EmptyState } from "./components/empty-state";

<Theme preset="tweensmith" mode="dark">
  <EmptyState
    kind="search"
    title={`No invoices match “${query}”`}
    description="Search looks at the customer, the number and the amount."
    actionLabel="Clear search"
    onAction={() => setQuery("")}
    secondaryLabel="Show all invoices"
    onSecondary={showAll}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `kind` | `"projects" \| "search" \| "inbox" \| "offline"` | `"projects"` |  | Kind |
| `seed` | `number` | `3` | 1 to 40, step 1 | Seed |
| `animate` | `boolean` | `false` |  | Float |
| `showIllustration` | `boolean` | `true` |  | Illustration |
| `title` | `ReactNode` | `""` |  | Heading: what is empty. Blank draws no heading. |
| `description` | `ReactNode` | `""` |  | One or two sentences of why, and what happens next. Blank draws none. |
| `actionLabel` | `string` | `""` |  | Primary button text. Empty draws no button. |
| `secondaryLabel` | `string` | `""` |  | Secondary link-style button text. Empty draws none. |
| `framed` | `boolean` | `true` |  | Framed |
| `loading` | `boolean` | `false` |  | The primary action is running: the button shows a spinner and will not fire again until you clear it. |
| `disabled` | `boolean` | `false` |  | Disables both actions. |
| `demo` | `boolean` | `false` |  | Fill blank title, description and labels with sample copy for the kind, plus the kind's action icon. Gallery only; leave off in real UI. |
| `onAction` | `(event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (event) => void, primary button. It runs in the click, so it can open a file picker (inputRef.current.click()). |
| `onSecondary` | `(event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (event) => void, secondary button. |
| `actionIcon` | `ReactNode` |  |  | Icon inside the primary button. None by default. |
| `illustration` | `ReactNode` |  |  | Your own art in place of the drawn scene (an <img>, an <svg>, a product mock). Hidden from assistive technology like the drawn scene. |
| `icon` | `ReactNode` |  |  | A small icon in a rounded tile in place of the drawn scene, for compact panels. |
| `children` | `ReactNode` |  |  | Extra content under the actions (a hidden file input with a label, a help link, a shortcut hint). |
| `headingLevel` | `number` | `3` |  | Heading element level for the title (1 to 6). |
| `ref` | `Ref<HTMLElement>` |  |  | The root <section>. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <section>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<section>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on: the actions are turned off |
| `data-loading` | `loading` is on: the main action shows it is busy |

## Presets

| Preset | Values |
|---|---|
| No results | `kind="search"` |
| Inbox zero | `kind="inbox" seed=11` |
| Offline | `kind="offline" seed=21` |

## States

`default`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space | Runs the focused action: the main button or the secondary link. | actionLabel or secondaryLabel is set |

## Screen readers

A section named by its title, a heading at `headingLevel` (h3 by default), followed by the description and the action buttons in reading order. The drawn scene, the `icon` tile and a custom `illustration` are hidden from assistive technology, so any words they carry belong in the title or description.

## Changelog

- 0.1.0 (2026-11-30), changed: The record types the click event of `onAction` and `onSecondary` as React's own, `React.MouseEvent<HTMLButtonElement>`, which is what they always received. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled and data-loading while those props are on, for your own CSS to hook. The framed look (background, corners, edge) is one class strong, so a single class of your own overrides it. The title and the description read their sizes from the theme's type scale (h4 and body), so a retuned scale moves them; with no scale set they look the same.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Empty State.

## Related

- [Toast Stack](/docs/components/toast-stack): Render once, call toast() from anywhere.
