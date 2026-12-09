# Stepper

Free · Forms, Pickers · React (web) · since 0.1.0

Increment/decrement with odometer digits.

Press-and-hold repeats and accelerates; bounds disable the button. The value is a spinbutton (arrows, PageUp/PageDown, Home/End) with a hidden input that carries it in a form.

## When to use it

Use for small bounded quantities (guests, seats, items in cart). Give it `label` (or `aria-label`, or `hideLabel` to keep the name but not show it), `min`/`max`/`step`, then `value` + `onChange` (controlled) or `defaultValue`. Set `name` to submit it in a <form>; `error` shows a message you already have. For large ranges or exact numbers people type, use a text field with inputMode="numeric".

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/stepper/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`, `components/_shared/rolling-number.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "stepper" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/stepper.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Stepper } from "./components/stepper";

<Theme preset="tweensmith" mode="dark">
  <Stepper
    label={`Quantity, ${item.name}`}
    hideLabel
    name="qty"
    min={1}
    max={6}
    size="sm"
    value={item.qty}
    onChange={(qty) => setQty(item.id, qty)}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `defaultValue` | `number` | `0` | 0 to 100, step 1 | Starting value when uncontrolled (clamped to min–max); also what a form reset returns to. |
| `min` | `number` | `0` | 0 to 50, step 1 | Min |
| `max` | `number` | `12` | 1 to 999, step 1 | Max |
| `step` | `number` | `1` | 1 to 10, step 1 | Step |
| `label` | `string` | `""` |  | Label |
| `hideLabel` | `boolean` | `false` |  | Keep `label` as the accessible name but hide it visually. |
| `unit` | `string` | `""` |  | Unit |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `disabled` | `boolean` | `false` |  | Disabled |
| `readOnly` | `boolean` | `false` |  | Shows the value, announced as read-only; buttons and keys do nothing. |
| `demo` | `boolean` | `false` |  | Sample content |
| `value` | `number` |  |  | Controlled value. Pass it with onChange and the stepper shows exactly this (clamped to min–max). Leave undefined to let it keep its own. |
| `onChange` | `(value: number) => void` |  |  | (value: number) => void, on every step, key press, held repeat and form reset. |
| `name` | `string` |  |  | Form field name; a hidden input submits the current value. |
| `id` | `string` |  |  | Base id; the spinbutton gets `${id}v`, the label `${id}l`. |
| `incrementLabel` | `string` |  |  | Accessible name of the + button. Defaults to "Increase <label>". |
| `decrementLabel` | `string` |  |  | Accessible name of the − button. Defaults to "Decrease <label>". |
| `error` | `string` |  |  | An error you already have, shown under the control and announced. |
| `labels` | `{ increase?: string; decrease?: string; withUnit?: string }` |  |  | Replaces the component's own words one key at a time: `increase` and `decrease` (the buttons' names, {name} filled with the label: "Increase {name}") and `withUnit` (the value read with its unit: "{value} {unit}"). The rest come from a Phrasebook on Theme, then English. `incrementLabel` and `decrementLabel` still win. |
| `ref` | `Ref<HTMLDivElement>` |  |  | Goes to the spinbutton element, for focus(). |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-readonly` | `readOnly` is on |
| `data-invalid` | `error` is set |

## Presets

| Preset | Values |
|---|---|
| Seats | `label="Seats" defaultValue=5 min=1 max=200 unit="seats"` |
| Large | `size="lg"` |

## States

`default`, `hover`, `focus`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the value; the − and + buttons are skipped, because the arrow keys do their job. |  |
| ArrowUp / ArrowRight | Adds one step. In right to left ArrowLeft adds it. |  |
| ArrowDown / ArrowLeft | Takes away one step. In right to left ArrowRight takes it away. |  |
| PageUp / PageDown | Adds or takes away ten steps, stopping at max or min. |  |
| Home / End | Jumps to min or max. |  |

## Screen readers

A spinbutton named by `label` (or `aria-label`; `hideLabel` keeps the name without showing it) that says its value, with `unit` after it, and the new value as it changes. The − and + buttons are named by `decrementLabel` and `incrementLabel` ("Decrease …" / "Increase …" by default); a press on one while focus is elsewhere is spoken through a polite status line. With `error` it is marked invalid and the message is read as its description.

## Changelog

- 0.1.0 (2026-12-03), fixed: A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them.
- 0.1.0 (2026-12-03), fixed: A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled, data-readonly and data-invalid while each state is on; the record lists them in its styling field. New `labels` prop: the buttons' names ("Increase {name}", "Decrease {name}") and the value with its unit come from one English table, which `labels` or a Phrasebook on Theme can change; `incrementLabel` and `decrementLabel` still win.
- 0.1.0 (2026-11-28), fixed: Right to left: ArrowLeft adds a step and ArrowRight takes one away (ArrowUp and ArrowDown are unchanged), and the unit keeps its gap on the reading side.
- 0.1.0 (2026-11-25), changed: Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Stepper.

## Related

- [Slider](/docs/components/slider): One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.
- [Combobox](/docs/components/combobox): Searchable dropdown field: type to filter a long list and pick from it, or type free text with suggestions (autocomplete).
- [Range Slider](/docs/components/range-slider): Dual-thumb range with a histogram behind the track that lights up inside the selected range, so people see how much their filter keeps.
