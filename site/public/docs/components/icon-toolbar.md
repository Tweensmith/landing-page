# Icon Toolbar

Free · Actions, Buttons · React (web) · since 0.1.0

A row of icon buttons with tooltips and toggle states.

The first tooltip waits; moving to a neighbour shows its tooltip instantly. role=toolbar with roving focus (arrow keys and Home/End inside, Tab leaves; disabled buttons are skipped). Also exports IconButton.

## When to use it

Use for groups of compact actions: text editors, canvas tools, card action rows, media controls. Pass `items` (each needs an `id` and a `label`: the label is the tooltip and the accessible name) and `onSelect(id, item, event)`. Mark toggles with `toggle: true` and read their pressed set from `onChange(ids)`; control it with `value`, or seed it with `defaultValue`. Give the toolbar a `label` ("Text formatting") when the page has more than one. With no items it renders nothing.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/icon-toolbar/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "icon-toolbar" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/icon-toolbar.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { IconToolbar } from "./components/icon-toolbar";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [marks, setMarks] = useState<string[]>([]);

<IconToolbar
  label="Text formatting"
  items={[
    { id: "bold", label: "Bold", icon: "bold", shortcut: "⌘B", toggle: true },
    { id: "italic", label: "Italic", icon: "italic", toggle: true },
    { sep: true },
    { id: "link", label: "Add link", icon: <LinkIcon />, disabled: !selection },
  ]}
  value={marks}
  onChange={setMarks}
  onSelect={(id) => id === "link" && openLinkDialog()}
/>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` |  | Width and height of each button: sm 30px (a dense panel), md 38px, lg 46px (touch-first and media controls); the bar adds 4px around them. On a phone or a touch screen every button is at least 44px. A number sets it in px exactly. |
| `shape` | `"square" \| "circle"` | `"square"` |  | Shape |
| `tooltipDelay` | `number` | `450` | 0 to 1200ms, step 10 | First tooltip delay |
| `showShortcuts` | `boolean` | `true` |  | Show shortcuts |
| `label` | `string` | `""` |  | Accessible name of the toolbar (role=toolbar). Not shown. |
| `disabled` | `boolean` | `false` |  | Disables every button (each item can also set `disabled`). |
| `demo` | `boolean` | `false` |  | Sample content |
| `items` | `Array<{ id: string; label: string; icon: node \| string; shortcut?: string; disabled?: boolean; toggle?: boolean; pressed?: boolean; variant?: "ghost" \| "solid" } \| { sep: true }>` | `[]` |  | [{ id, label, icon, shortcut?, disabled?, toggle?, pressed?, variant? } \| { sep: true }]. `icon` is a React node or a built-in icon name ("bold", "link"…). `pressed` (boolean) controls that one toggle directly. An item's own `data-*` and `aria-*` keys go onto its button (or its separator). |
| `onSelect` | `(id: string, item: { id: string; label: string; icon: node \| string; shortcut?: string; disabled?: boolean; toggle?: boolean; pressed?: boolean; variant?: "ghost" \| "solid" }, event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (id, item, event) => void. Called when a button is activated by click, Enter or Space. Not called for disabled buttons. |
| `value` | `string[]` |  |  | Controlled: ids of the toggle items that are pressed. Pair with onChange. |
| `defaultValue` | `string[]` | `[]` |  | Pressed toggle ids on first render when uncontrolled. |
| `onChange` | `(ids: Array<string>, change: { id: string; pressed: boolean; item: { id: string; label: string; icon: node \| string; shortcut?: string; disabled?: boolean; toggle?: boolean; pressed?: boolean; variant?: "ghost" \| "solid" } }) => void` |  |  | (ids, { id, pressed, item }) => void. Called when a toggle item flips. |
| `onAction` | `(id: string) => void` |  |  | Old handler, (id) => void. Still called; prefer onSelect. |
| `...rest` | `attributes` |  |  | Other attributes (id, aria-*, data-*) go to the toolbar root <div>; className and style too. |
| `ref` | `Ref<HTMLDivElement>` |  |  | Forwarded to the toolbar root <div>. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |

## Presets

| Preset | Values |
|---|---|
| Round | `shape="circle" size=42` |
| Dense | `size="sm" tooltipDelay=250` |

## States

`default`, `hover`, `focus`, `active`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves focus into the toolbar, onto the last focused button (the first enabled one at first); the toolbar is a single Tab stop. |  |
| ArrowLeft / ArrowRight | Moves to the previous or next enabled button, wrapping at the ends, and shows its tooltip. In right to left the two swap: ArrowLeft moves to the next button, ArrowRight to the previous one. |  |
| Home / End | Moves to the first or last enabled button. |  |
| Enter / Space | Activates the focused button; a toggle flips its pressed state. |  |
| Escape | Hides the tooltip without moving focus. | a tooltip shows |

## Screen readers

A toolbar named by `label` (or aria-label). Each button is named by its item's `label`, and the tooltip is hidden from screen readers so the name is not read twice; toggle items report aria-pressed and shortcuts are exposed as aria-keyshortcuts.

## Changelog

- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: its state is `useState<string[]>([])`. The component did not change.
- 0.1.0 (2026-11-30), changed: The record types `onSelect`'s event as React's own, `React.MouseEvent<HTMLButtonElement>`, which is what it always received. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: The toolbar root carries data-disabled while disabled, an item's own data-* and aria-* keys reach its button, and the record lists what you can restyle in a styling field.
- 0.1.0 (2026-11-28), accessibility: In right to left the arrow keys follow the direction they point: ArrowLeft moves to the next button and ArrowRight to the previous one.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-24), fixed: Enter activates a button while its tooltip is showing. The key press was taken for a finger peeking at the tooltip and did nothing once the tooltip had appeared, about half a second after focus; Space already worked. A long press on a touch screen still only shows the tooltip.
- 0.1.0 (2026-11-20), added: First version of Icon Toolbar.

## Related

- [Button Group](/docs/components/button-group): A set of actions that belong together (Save / Save and close; Reply, Forward, Archive; Previous / Next), drawn and behaving as one object that always fits where it is put.
- [Copy Button](/docs/components/copy-button): A value (install command, API key, link) with a copy action.
- [Button](/docs/components/button): Themed button in primary, secondary, ghost, danger and danger-quiet variants.
