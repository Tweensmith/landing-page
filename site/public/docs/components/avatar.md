# Avatar

Free · Display, People · React (web) · since 0.1.0

One person or team: their profile picture when there is one, otherwise initials on a tint that is always the same for the same name (the identity colours, the same hash Avatar Group uses).

The initials are there at once and the photo resolves over them once it has loaded and decoded, blur to sharp; a failed image changes nothing and a cached one shows with no animation. Status (online, away, busy, offline) has its own shape each, morphs between them, and is part of the accessible name. A link or a button when given href or onClick, with a focus ring that follows the shape.

## When to use it

Use for one person or team beside their name: comment authors, a "shared with" row, the account menu button, a table cell. Pass `name` (it gives the initials, the tint and the accessible name) and `src` when you have a photo; the initials show until the photo has decoded and stay if it fails. `size` is "sm" (28), "md" (36), "lg" (44) like Avatar Group, or a number of pixels from 16 to 128. `shape="rounded"` for teams and workspaces. `status` adds a mark with its own shape (online dot, away ring, busy bar, offline outline) and appends the word to the accessible name (`statusLabel` changes the word). `ring` draws a 2px gap in the surface colour for sitting on photos (set `--ts-avatar-ring` on a parent for another colour). `badge` is a node you draw, placed at the top corner. `loading` shows a skeleton in the avatar's shape. Give `href` for a link or `onClick` for a button; without either it is a plain image that takes no focus, so it can sit inside your own link as one tab stop. For several overlapping people use Avatar Group; for a logo with no person or team behind it use a plain image.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/avatar/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "avatar" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/avatar.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Avatar } from "./components/avatar";

<Theme preset="tweensmith" mode="dark">
  <Avatar
    name={user.name}
    src={user.photoUrl}
    status={user.presence}
    size="lg"
    href={`/people/${user.id}`}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `name` | `string` | `""` |  | Name |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `shape` | `"circle" \| "rounded"` | `"circle"` |  | Shape |
| `tint` | `"auto" \| "1" \| "2" \| "3" \| "4" \| "5" \| "6" \| "7" \| "8" \| "none"` | `"auto"` |  | Tint |
| `ring` | `boolean` | `false` |  | Gap ring |
| `status` | `"none" \| "online" \| "away" \| "busy" \| "offline"` | `"none"` |  | Status |
| `loading` | `boolean` | `false` |  | Loading |
| `disabled` | `boolean` | `false` |  | Disabled |
| `demo` | `boolean` | `false` |  | Sample content |
| `src` | `string` |  |  | Photo URL. It comes in over the initials once loaded and decoded; a failure keeps the initials. Changing it cross-fades photo to photo. |
| `alt` | `string` |  |  | Accessible name, if it should differ from `name`. The status word is appended. |
| `initials` | `string` |  |  | Override for the initials (at most two characters). By default the first letter of the first and last word of `name`. |
| `fallback` | `node` |  |  | Shown instead of initials when there is no name (an icon, a logo mark). With neither, a neutral person glyph. |
| `statusLabel` | `string` |  |  | The word announced for `status` (defaults to online / away / busy / offline, or the Phrasebook's words for them). |
| `badge` | `node` |  |  | A node placed at the top corner, opposite the status: a count or a small logo you draw. |
| `href` | `string` |  |  | Makes the avatar a link (<a>) with hover lift, press give and a focus ring that follows the shape. |
| `linkAs` | `component` |  |  | The component the link is drawn with when `href` is given (a router's link, which takes `href`). Defaults to the Theme's `link` setting, else a plain <a>. |
| `target` | `string` |  |  | Link target; "_blank" also sets rel="noopener noreferrer" unless `rel` is given. |
| `rel` | `string` |  |  | Link rel. |
| `onClick` | `(event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (event) => void. Makes the avatar a <button>. With href the avatar is a link and this runs on the link's click; the event is then the link's. |
| `onLoad` | `(event: { type: string; target: HTMLImageElement; currentTarget: HTMLImageElement; nativeEvent: Event }) => void` |  |  | (event) => void when the photo has loaded and decoded (also for a cached photo). |
| `onError` | `(event: { type: string; target: HTMLImageElement; currentTarget: HTMLImageElement; nativeEvent: Event }) => void` |  |  | (event) => void when the photo fails; the initials stay. |
| `imgProps` | `{ loading?: "eager" \| "lazy"; decoding?: "sync" \| "async" \| "auto"; fetchPriority?: "high" \| "low" \| "auto"; crossOrigin?: "anonymous" \| "use-credentials"; referrerPolicy?: string; srcSet?: string; sizes?: string; width?: number; height?: number }` |  |  | Passed to the <img>: loading, decoding, referrerPolicy, srcSet, sizes, crossOrigin. |
| `ref` | `Ref<HTMLAnchorElement \| HTMLButtonElement \| HTMLSpanElement>` |  |  | The root element: the <a>, the <button>, or the role="img" <span>. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the avatar's root: a <span>, an <a> with href, a <button> with onClick. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<span>`; an `<a>` with `href` (or the `linkAs` component), a `<button>` with `onClick`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-loading` | `loading` is on: the skeleton shows |
| `data-disabled` | `disabled` is on and the avatar is a link or a button |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-shape` | `circle` `rounded` | never; circle by default |
| `data-ring` | present when on | off |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-avatar-ring` | `--ts-surface` | The colour of the gap ring and of the edge around the status mark |

## Presets

| Preset | Values |
|---|---|
| Team | `name="Design Ops" shape="rounded" size="lg"` |
| Online | `name="Ada Okafor" status="online" size="lg"` |

## States

`default`, `hover`, `focus`, `active`, `loading`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space | Activates the avatar (Enter only for a link). | it has onClick or href |

## Screen readers

A role="img" named by `alt` or `name` with the status word appended ("Ada Okafor, away"; `statusLabel` changes the word); with `href` or `onClick` it is a link or button with the same name. The photo, initials, status mark and `badge` are hidden, so put what a badge says in `alt` or an aria-label.

## Changelog

- 0.1.0 (2026-11-30), changed: The record types `onClick`'s event as React's own, `React.MouseEvent<HTMLButtonElement>`, and says that with `href` the avatar is a link and the handler runs on the link's click. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: Writes data-loading while loading and data-disabled while a disabled link or button, for selectors; the record lists what it promises for restyling. A link is drawn with `linkAs`, or the Theme's link setting. The status words read from the Phrasebook.
- 0.1.0 (2026-11-28), fixed: In right to left the status mark and the badge sit on the left-hand corners, mirrored.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-21), added: First version of Avatar.

## Related

- [Avatar Group](/docs/components/avatar-group): An overlapping avatar stack of your people with a "+N" overflow chip.
