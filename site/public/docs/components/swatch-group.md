# Swatch Group

Free · Forms, Choices · React (web) · since 0.1.0

A handful of colours to choose one from: a label colour, an accent, a tag.

Each colour is a chip; the chosen one carries a ring and a check drawn in ink that reads on that colour, so the choice never rests on colour alone. When the choice changes a ring travels from the old chip to the new one. Underneath it is a group of native radios, so the arrow keys and a form's reset work as they do for any radio group, and with a `name` the choice is sent with a form and `required` holds the form back. An option with no colour is the choice of "none" and shows a checker.

## When to use it

Use to choose one colour from a few that you offer (about three to twelve): a label colour, an accent, a calendar's colour. For any colour at all use a full colour picker; to show colours without choosing use Swatch. `options` is the list: each is a CSS colour as a string, or an object with `value` (what is stored and sent with a form), `color` (what is painted, when it differs from the value, such as a variable: `{ value: "red", color: "var(--tag-red)", label: "Red" }`), `label` (what a screen reader says and the tooltip shows) and `disabled`. Give each option its own value; when two share one, the first is the chosen one. A colour is written into a style, so only what a colour is written with is let through, as in Swatch; an option whose colour is empty, refused or not a colour shows a checker and is the choice of "none", named by its `label` or by `labels.none`. A variable that holds no colour, and `transparent`, show the checker too but keep their own text as the name. Give every option a `label`: without one a screen reader hears the colour as written ("#e5484d"), which tells a person little, and the name is the only way a colour is told to someone who cannot see it. The tooltip is seen with a mouse only; print the chosen option's label yourself (it is the second thing `onChange` is given) where a keyboard or touch user should read it. Controlled: pass `value` and set it in `onChange`. Uncontrolled: leave `value` out and seed it with `defaultValue`. `onChange` is given the value, the option and the event; after a form's reset it is given the default value, `null` and `null`. With no choice (`value={null}`) no ring is drawn. `label` is the group's legend; without one give the group an `aria-label`. `name` sends the chosen value with a form. With no `name` nothing is sent and the group stays out of the form, so `required` needs a `name` to hold a form back; give two groups in one form two names. An `error` is drawn under the group and read as its description. Do not wrap the group in a `<label>`: a press on the label's words would choose the first colour. `shape` is `"circle"` (the default) or `"rounded"`; chips are 20, 28 or 36px, each in a box 14px larger that holds its ring and its focus ring, and the first chip lines up with the legend, so the first box reaches 7px to the left of the group. On a touch screen or a window 640px wide or less the chips are 30, 36 or 40px and every option's box is at least 44px. The options wrap onto more lines when the group is narrow; set a width on the group to choose how many sit on a line. The arrow keys follow the order of the list, not the lines it wraps into. `disabled` on the group, on one option, or from a disabled `<fieldset>` around it. The check's ink is known at once for a colour written as hex or `rgb()`, on a server too; for a variable or a colour's name it is read from the page once it is live, and again when the Theme above, the page's own root element or the system's colour scheme changes, and until then the check is drawn so that it reads on any colour. The ring at rest is drawn by the chosen option itself, so a server's page shows the choice. It adds no margin. The attributes and variables you can restyle with are listed under styling.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/swatch-group/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`, `components/swatch/index.jsx`, `components/swatch/core.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "swatch-group" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/swatch-group.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { SwatchGroup } from "./components/swatch-group";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
// a label colour: the stored value is a word, the paint is one of your variables
const COLOURS = [
  { value: "red", color: "var(--tag-red)", label: "Red" },
  { value: "amber", color: "var(--tag-amber)", label: "Amber" },
  { value: "green", color: "var(--tag-green)", label: "Green" },
  { value: "blue", color: "var(--tag-blue)", label: "Blue" },
  { value: "", label: "No colour" },
];

const [colour, setColour] = useState<string | null>("blue");
<SwatchGroup label="Label colour" options={COLOURS} value={colour} onChange={setColour} />;

// in a form, uncontrolled
<SwatchGroup label="Accent" name="accent" required defaultValue="#2f6fed"
  options={[{ value: "#2f6fed", label: "Blue" }, { value: "#14a078", label: "Green" }, { value: "#e5484d", label: "Red" }]} />;
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string \| node` | `""` |  | The group's legend. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Chips 20, 28 or 36px (30, 36 or 40px on a touch screen or a narrow window). |
| `shape` | `"circle" \| "rounded"` | `"circle"` |  | The chips' shape. |
| `disabled` | `boolean` | `false` |  | Nothing in the group can be chosen. |
| `required` | `boolean` | `false` |  | With a `name`: a form cannot be sent with no colour chosen. The legend gains a star. |
| `demo` | `boolean` | `false` |  | With no options: seven label colours, "No colour" and a legend. Gallery only. |
| `options` | `Array<string \| { value: string; color?: string; label?: string; disabled?: boolean }>` |  |  | The colours to choose from. A string is a CSS colour and its own value. In an object, `value` is stored and sent, `color` is painted (default: the value), `label` is said and shown as a tooltip. An option's own data-* and aria-* keys go onto its radio. |
| `value` | `string \| null` |  |  | The chosen value (controlled). null for no choice. |
| `defaultValue` | `string \| null` |  |  | The value chosen at first (uncontrolled), and after a form's reset. |
| `onChange` | `(value: string \| null, option: { value: string; color?: string; label?: string; disabled?: boolean } \| null, event: React.ChangeEvent<HTMLInputElement> \| null) => void` |  |  | Called when a colour is chosen. After a form's reset: the default value, null, null. |
| `name` | `string` |  |  | The field's name in a form. With none, nothing is sent and `required` does not hold a form back. |
| `id` | `string` |  |  | The fieldset's id. |
| `error` | `string` |  |  | A message under the group; marks it invalid. |
| `labels` | `{ none?: string }` |  |  | The name said for an option with no colour and no label. Default: None. A Theme's Phrasebook can give it too; this wins. |
| `className` | `string` |  |  | Class on the root, beside the component's own. |
| `style` | `React.CSSProperties` |  |  | Style on the root. The variables under styling can be set here or on any element above. |
| `ref` | `Ref<HTMLFieldSetElement>` |  |  | The fieldset. Its focus() focuses the chosen radio, or the first enabled one. |
| `...rest` | `attributes` |  |  | Any other attribute (aria-label, data-*) goes to the <fieldset>. |

## Styling

Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<fieldset>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | On | When |
|---|---|---|
| `data-disabled` | the root | `disabled` is on (a disabled fieldset around it disables the radios but does not write this) |
| `data-invalid` | the root | `error` holds a message |
| `data-checked` | each option's label | the option is the chosen one |
| `data-disabled` | each option's label | the option cannot be chosen (its own `disabled`, or the group's) |
| `data-empty` | each option's label | the option has no colour: the choice of none |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `lg` | `md` |
| `data-shape` | `rounded` | `circle` |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-swatch-group-gap` | 0px | Between two options' boxes (each box already holds 7px of room around its chip) |
| `--ts-swatch-group-ring-line` | `--ts-ink` | The ring around the chosen chip, at rest and while it travels |
| `--ts-swatch-group-chip-radius` | `--ts-radius-sm` | The chips' corners; the ring follows, 4px out. Only with `rounded`. |
| `--ts-swatch-group-chip-line` | `--ts-ink` at 16% | A chip's edge |

## Presets

| Preset | Values |
|---|---|
| Squares | `shape="rounded"` |
| Small | `size="sm"` |
| Large | `size="lg"` |

## States

`default`, `hover`, `focus`, `selected`, `disabled`, `error`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the chosen colour, or the first enabled one when none is chosen; the group is one stop. |  |
| ArrowRight / ArrowDown | Moves to the next enabled colour and chooses it, wrapping from the last to the first. In a right-to-left page ArrowLeft does this, and ArrowRight goes back. |  |
| ArrowLeft / ArrowUp | Moves to the previous enabled colour and chooses it, wrapping from the first to the last. |  |
| Space | Chooses the focused colour. |  |

## Screen readers

A radiogroup named by `label` (its legend) or your `aria-label`, with `error` read as its description. Each colour is a radio named by its `label`, or by the colour as written when it has none, or "None" when it has no colour; it says its position and whether it is checked. The chips, the ring and the check are hidden from a screen reader. In forced colours each chip keeps its true colour and gains an edge, the choice's ring is drawn in the system's text colour and the focus ring in its highlight colour.

## Changelog

- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: its state is `useState<string | null>`, since `onChange` hands back null when nothing is chosen. The component did not change.
- 0.1.0 (2026-11-30), changed: The record types `onChange`'s event as React's own, `React.ChangeEvent<HTMLInputElement>` (still null after a form's reset). It was typed as the browser's plain Event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: The chosen option's label carries data-checked in place of data-selected. The word for an option with no colour is read through the Phrasebook (`labels` still wins). An option's own data-* and aria-* keys reach its radio. Its restyling attributes and variables moved from the usage text to the record's styling field.
- 0.1.0 (2026-11-27), fixed: Its hints to a developer (no name, two options alike, `required` with no `name`) are now logged in the browser once the group is on the page, never while a server renders, and a group with no swatches is not asked for a name. Its record names the element other attributes go to, the <fieldset>.
- 0.1.0 (2026-11-27), added: First version of Swatch Group.

## Related

- [Swatch](/docs/components/swatch): One colour shown as a chip, with its name and its value beside or under it.
- [Mode Switch](/docs/components/mode-switch): The reader's choice of light, dark or their system's setting, drawn as a sun, a moon and a screen and never as words.
- [Choice Cards](/docs/components/choice-cards): Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.
