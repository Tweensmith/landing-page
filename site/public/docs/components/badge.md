# Badge

Free · Feedback, Status · React (web) · since 0.1.0

A short status label or tag on a row, a card or a heading: Paid, Draft, Beta, 3 new.

When its text changes the old word rolls out, the new one rolls in, the colour cross-fades to the new tone and the width springs to the new word, so the row does not jump. Optional status dot that can pulse for something live. The same part is the kit's tag and filter chip: pressable (a button with a tick when selected) or removable (a real × button); BadgeGroup animates tags in and out of a wrapping row.

## When to use it

Use for a short word or two that labels or classifies something (a status on a row, "Beta" on a heading, a category on a card), and for tags a person presses or removes (filter chips, labels on an issue). Pass the label as `children`, a `tone` for its meaning (neutral, accent, info, success, warning, danger) and `surface` for its weight (soft by default, solid for the one that must stand out, outline for the quietest). Keep a status badge mounted and change its children and tone: the change animates instead of swapping. `dot` adds a status dot, `pulse` makes it breathe for something live (Live, Recording). For a filter chip pass `onClick` and `selected` (true or false); it is announced as a toggle (aria-pressed). `onClick` alone is a plain button. For a link pass `href`. For a removable tag pass `onRemove(event)` and remove the item from your array there; put the badges in a BadgeGroup so the removal and the neighbours' slide animate and focus moves to the next tag. `maxWidth` truncates long text with an ellipsis and puts the full text in `title`. An icon-only badge (an `icon` and no children) needs an `aria-label`. Uppercase is your choice: pass the text as you want it shown. Do not use it for a count on the corner of an icon or avatar (use Badge Counter), for typing tags into a field (use Tag Input), or for a message with a title and actions (use Alert Banner). Note that Badge Counter's file also exports a function named `Badge`; import this one from components/badge.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/badge/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "badge" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/badge.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Badge, BadgeGroup } from "./components/badge";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const STATUS = { draft: ["Draft", "neutral"], sent: ["Sent", "info"], paid: ["Paid", "success"], overdue: ["Overdue", "danger"] } as const;
const [word, tone] = STATUS[invoice.status];

<h2>Invoice {invoice.number} <Badge tone={tone}>{word}</Badge></h2>;

<BadgeGroup label="Filters">
  <Badge key="mine" selected={onlyMine} onClick={() => setOnlyMine((v) => !v)}>Assigned to me</Badge>
  {filters.map((f) => (
    <Badge key={f.id} onRemove={() => setFilters((all) => all.filter((x) => x.id !== f.id))} removeLabel="Remove filter">{f.label}</Badge>
  ))}
</BadgeGroup>;
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `children` | `ReactNode` | `""` |  | The label. A string or number rolls and springs its width when it changes; other nodes swap without the roll. |
| `icon` | `string \| ReactNode` | `""` |  | An icon before the label: a kit icon name ("check", "clock", "alert"...) or your own node. Alone, with no children, it makes an icon-only badge that needs an aria-label. |
| `tone` | `"neutral" \| "accent" \| "info" \| "success" \| "warning" \| "danger"` | `"neutral"` |  | Colour role. info uses the accent colour, as Alert Banner does. A change cross-fades the colours. |
| `surface` | `"soft" \| "solid" \| "outline"` | `"soft"` |  | How it is drawn: soft is a tint of the tone, solid fills it with the tone, outline is a hairline in the tone on a clear ground. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Height 18, 22 or 26px (labels, not controls). Pressable and removable badges still get a 44px touch target on a coarse pointer. |
| `shape` | `"pill" \| "rounded"` | `"pill"` |  | Fully round ends, or small corners for a squarer tag. |
| `dot` | `boolean` | `false` |  | A status dot before the label in the tone's colour. |
| `pulse` | `boolean` | `false` |  | With dot: one soft ring leaves the dot, slowly and endlessly, for something live. Reduced motion: a still halo instead. |
| `maxWidth` | `number` | `0` | 0 to 320, step 10 | Widest it may get, in px; longer text ends in an ellipsis and the full text goes in title. 0: no cap. |
| `disabled` | `boolean` | `false` |  | Faded; a pressable badge and its × cannot be used and leave the tab order. |
| `demo` | `boolean` | `false` |  | With no children, icon or dot: show a sample order list. Gallery only. |
| `onRemove` | `(event: React.MouseEvent<HTMLButtonElement> \| React.KeyboardEvent<HTMLSpanElement>) => void` |  |  | (event) => void. Adds a × button named "<removeLabel> <label>"; Delete or Backspace on the focused badge calls it too. Remove the item from your data here. |
| `removeLabel` | `string` | `"Remove"` |  | First words of the × button's accessible name; the label text follows. Without it, the Theme's Phrasebook, else "Remove". |
| `onClick` | `(event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (event) => void. Makes the badge a <button> that gives under the press; with href the badge is a link, this runs on its click and the event is the link's. Pass `selected` (true or false) as well and it is announced as a toggle (aria-pressed); without it, a plain button. |
| `href` | `string` |  |  | Makes the badge a link (<a>). selected sets aria-current. |
| `linkAs` | `component` |  |  | The component the link is drawn with when `href` is given (a router's link, which takes `href`). Defaults to the Theme's `link` setting, else a plain <a>. |
| `selected` | `boolean` |  |  | The chosen state of a filter chip: accent fill with a tick that draws in. Passing it (true or false) with onClick makes the badge a toggle button. |
| `ref` | `Ref<HTMLElement>` |  |  | The root element: <span>, or the <button> / <a> of a pressable badge. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the badge's root: a <span>, an <a> with href, a <button> with onClick. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<span>`; a `<button>` with `onClick`, an `<a>` with `href` (or the `linkAs` component); with `onRemove` it stays a `<span>` holding the control and the ×. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-selected` | `selected` is on |
| `data-disabled` | `disabled` is on |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-tone` | `neutral` `accent` `info` `success` `warning` `danger` | never; neutral by default |
| `data-surface` | `soft` `solid` `outline` | never; soft by default |
| `data-size` | `sm` `md` `lg` | never; md by default |
| `data-shape` | `pill` `rounded` | never; pill by default |

## Presets

| Preset | Values |
|---|---|
| Paid | `children="Paid" tone="success"` |
| Live | `children="Live" tone="danger" dot=true pulse=true` |
| Beta, solid | `children="Beta" tone="accent" surface="solid" size="sm"` |
| Square tag | `children="design-system" surface="outline" shape="rounded"` |

## States

`default`, `hover`, `focus`, `active`, `selected`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space | Presses the badge; a toggle badge flips its selected state and its tick. | the badge has onClick |
| Enter / Space | Removes the badge; focus moves to the next badge, else the previous one, else the group. | the × is focused |
| Delete / Backspace | Removes the focused badge, as its × would. | the badge has onRemove |

## Screen readers

A plain badge is text; a pressable one is a button (aria-pressed when `selected` is passed) or a link (aria-current when selected), named by its text. The remove button is named "`removeLabel` <text>" ("Remove Wholesale"); the dot, icon and tick are hidden. An icon-only badge needs an aria-label.

## BadgeGroup

A wrapping row of badges with a gap that owns their motion: an added badge fades and scales in, a removed one fades out where it stood while its neighbours slide into the gap, across rows too. Map your array into Badge children with your own keys and remove the item in onRemove; the animation comes for free. When a focused badge is removed, focus moves to the next badge's button, else the previous one, else the group itself (it has tabIndex -1). With label it is a named group (role="group"). Reduced motion: badges come and go at once.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` | `node` |  | Badge elements with stable keys (other elements work too). |
| `gap` | `number \| string` | `6` | Space between badges (number = px). At least 10px on a coarse pointer, so touch targets do not meet. |
| `wrap` | `boolean` | `true` | Wrap onto more rows when the row is full. false keeps one line. |
| `label` | `string` | `""` | Accessible name; makes the row role="group" ("Filters", "Labels"). |
| `className` | `string` |  | Class on the row. |
| `style` | `React.CSSProperties` |  | Style on the row; other props go to the root too. |
| `ref` | `Ref<HTMLDivElement>` |  | The row's <div>. |

```tsx
<BadgeGroup label="Labels">
  {labels.map((l) => (
    <Badge key={l.id} tone={l.tone} onRemove={() => removeLabel(l.id)}>{l.name}</Badge>
  ))}
</BadgeGroup>
```

## Changelog

- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: its status table is `as const`, so each tone is one of Badge's tones. The component did not change.
- 0.1.0 (2026-11-30), changed: The record types the events of `onClick` and `onRemove` as React's own (a click on the button, or Delete / Backspace on the badge), and says that with `href` the badge is a link whose click `onClick` then gets. They were typed with the browser's events. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: Writes data-selected and data-disabled on the root, for selectors; the record lists what it promises for restyling. A link is drawn with `linkAs`, or the Theme's link setting. The remove button's words read from the Phrasebook when `removeLabel` is not given.
- 0.1.0 (2026-11-28), fixed: Right to left: on a touch screen the remove button's and the label's larger touch areas reach toward each other on the mirrored sides.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-22), added: First version of Badge.

## Related

- [Badge Counter](/docs/components/badge-counter): A count bubble (or a dot) on your own element: wrap an icon, avatar or tab and it sits on its corner.
- [Alert Banner](/docs/components/alert-banner): Inline message with a tone, an action pair and dismiss.
- [Tag Input](/docs/components/tag-input): Chips input with suggestions, paste-to-split, a max count, and two-step Backspace removal.
