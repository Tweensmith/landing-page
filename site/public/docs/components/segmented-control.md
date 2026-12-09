# Segmented Control

Free · Forms, Choices · React (web) · since 0.1.0

Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.

One thumb sits under the selected segment and travels on two edge springs, stretching in the direction of travel while each label's weight and colour follow it. The thumb can be grabbed and dragged; it previews the segment under it and snaps to the nearest enabled one on release, carrying the release velocity, so a flick selects the neighbour. Built on native radios under one name, so arrow keys, Tab, form submit and reset work. A toggle button group with exactly one choice.

## When to use it

Use for two to five short options that change a view or a setting in place (Monthly / Yearly, List / Board / Calendar). Pass `options` (strings, or { value, label, icon, count, disabled, ariaLabel }), a `label` (the group's accessible name; `showLabel` shows it above; or `aria-label`, and `aria-describedby` for extra help text), and either `value` + `onChange(value, option, event)` or `defaultValue`. With no `defaultValue` it starts on the first enabled option; pass `null` to start with nothing selected (then `required` blocks a form submit). In a <form> set `name` and the value submits like a radio group; reset returns to the starting value. `fill` stretches it to its container with equal segments (long labels truncate and keep their full text as the accessible name and a title); without `fill` it hugs its content and scrolls sideways inside itself when the options do not fit. `iconOnly` hides the labels visually and keeps them as accessible names (tooltips are yours to add). `onPreview(value | null)` reports the segment under a drag before release. `tone="accent"` puts the thumb in the accent colour; the default neutral thumb matches the chart cards' small toggle. Do not use it to move between sections of a page: that is Tabs (Liquid Tabs is the showpiece version for a landing page). When each option needs a sentence of explanation, use Choice Cards (or a radio group); for an on/off setting use Switch.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/segmented-control/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "segmented-control" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/segmented-control.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { SegmentedControl } from "./components/segmented-control";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [view, setView] = useState("board");

<SegmentedControl
  label="View"
  name="view"
  options={[
    { value: "list", label: "List", icon: "menu" },
    { value: "board", label: "Board", icon: "grid", count: 18 },
    { value: "calendar", label: "Calendar", icon: "calendar" },
  ]}
  value={view}
  onChange={(v) => setView(String(v))}
/>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `""` |  | Label |
| `showLabel` | `boolean` | `false` |  | Show label above |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `fill` | `boolean` | `false` |  | Fill the width |
| `iconOnly` | `boolean` | `false` |  | Icons only |
| `shape` | `"rounded" \| "pill"` | `"rounded"` |  | Shape |
| `tone` | `"neutral" \| "accent"` | `"neutral"` |  | Thumb |
| `disabled` | `boolean` | `false` |  | Disabled |
| `readOnly` | `boolean` | `false` |  | Read only |
| `required` | `boolean` | `false` |  | Required |
| `demo` | `boolean` | `false` |  | Sample content |
| `options` | `Array<string \| number \| { value: string \| number; label?: node; icon?: string \| element; count?: number; disabled?: boolean; ariaLabel?: string }>` | `[]` |  | Strings (value and label), or { value, label, icon?, count?, disabled?, ariaLabel? }. icon is an icon name or a node; count is a small number after the label in tabular figures. An option's own data-* and aria-* keys go onto its radio. No options renders nothing. |
| `value` | `string \| number \| null` |  |  | Controlled value. Pass it with onChange and the control shows exactly this; null shows no selection. |
| `defaultValue` | `string \| number \| null` |  |  | Starting value when uncontrolled, and what a form reset returns to. Left out, the first enabled option; null starts with nothing selected. |
| `onChange` | `(value: string \| number, option: string \| number \| { value: string \| number; label?: node; icon?: string \| element; count?: number; disabled?: boolean; ariaLabel?: string }, event: PointerEvent \| React.KeyboardEvent<HTMLDivElement> \| React.ChangeEvent<HTMLInputElement> \| null) => void` |  |  | (value, option, event) => void, once per change: on a click, an arrow key, the release of a drag, or a form reset. The event is the browser's own pointer event for a click or a drag, React's for an arrow key or a choice made through a screen reader, and null on a form reset. A click on the selected segment and a drag that returns to it fire nothing. |
| `onPreview` | `(value: string \| number \| null) => void` |  |  | (value \| null) => void while a drag is held: the segment under the thumb, then null when the drag ends or is cancelled. |
| `name` | `string` |  |  | Form field name for the radios. Left out, each control gets its own generated name, so two controls never share one. |
| `id` | `string` |  |  | Id of the radiogroup element. |
| `error` | `string` |  |  | An error you already have, shown under the control and announced; the track gets the danger ring. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root element. ref.current.focus() focuses the selected segment (else the first enabled one). |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | On | When |
|---|---|---|
| `data-disabled` | the root | `disabled` is on |
| `data-invalid` | the root | `error` holds a message |
| `data-readonly` | the root | `readOnly` is on |
| `data-checked` | each segment | the segment is the chosen one |
| `data-disabled` | each segment | the segment cannot be chosen (its option's `disabled`, or the whole control's) |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `md` `lg` | never; md by default |
| `data-shape` | `rounded` `pill` | never; rounded by default |
| `data-tone` | `neutral` `accent` | never; neutral by default |
| `data-fill` | present when on | off |

## Presets

| Preset | Values |
|---|---|
| Full width | `fill=true` |
| Accent thumb | `tone="accent"` |
| Pill | `shape="pill" size="sm"` |

## States

`default`, `hover`, `focus`, `active`, `disabled`, `error`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the selected segment; the control is one stop. |  |
| ArrowRight / ArrowDown | Selects the next enabled segment, wrapping from the last to the first. Right to left, ArrowRight selects the previous one. |  |
| ArrowLeft / ArrowUp | Selects the previous enabled segment, wrapping from the first to the last. Right to left, ArrowLeft selects the next one. |  |
| Home / End | Selects the first or last enabled segment. |  |

## Screen readers

A radiogroup named by `label` (or `aria-label`); each segment is a radio named by its label and count (by `ariaLabel`, or the label text, when `iconOnly`) that says whether it is checked. With `error` the group is marked invalid and the message is read as its description.

## Changelog

- 0.1.0 (2026-12-04), motion: The thumb asks the browser for a layer of its own (`will-change: transform`) only while it moves, and gives it back 300ms after its last frame; it held one for as long as the control was on the page. The thumb's movement is unchanged.
- 0.1.0 (2026-12-04), accessibility: Every segment takes a 44px press on a touch screen or a narrow window. The 3px ring between the track's edge and the segments now counts as part of the segment it lines up with (it took no press before, so the segments' 38px was all there was), and outside `fill` a segment is at least 44px wide there, which mostly changes icon-only segments, 38px before. Nothing you see changed otherwise.
- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: it keeps the value as `setView(String(v))`, since an option's value may be a number. The component did not change.
- 0.1.0 (2026-11-30), changed: The record types `onChange`'s event as what it is: the browser's own pointer event for a click or a drag, React's for an arrow key or a choice made through a screen reader, and null on a form reset. It was typed as the browser's plain Event. Nothing in the component changed.
- 0.1.0 (2026-11-30), changed: The sample (`demo`) draws its controls through the exported component, as Swatch's sample now does. Swatch's sample failed on React 18 for calling the component the other way; no fault was seen here, and nothing on screen changes.
- 0.1.0 (2026-11-28), changed: `data-readonly` on the root while `readOnly` is on (it was the private `data-ro=true`), and `data-checked` and `data-disabled` on each segment, as on the kit's other radio sets.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled with no value while disabled and data-invalid while it shows an error; the record lists them in its styling field. An option's own data-* and aria-* keys reach its radio.
- 0.1.0 (2026-11-25), changed: Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-21), added: First version of Segmented Control.

## Related

- [Switch](/docs/components/switch): On/off setting with label and description.
- [Choice Cards](/docs/components/choice-cards): Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.
- [Tabs](/docs/components/tabs): Everyday tabs for sections of one page or panel that share a place: Overview / Activity / Files / Settings, Details / Reviews.
