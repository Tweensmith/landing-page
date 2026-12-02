# Checkbox

Free · Forms, Choices · React (web) · since 0.1.0

Checkbox and CheckboxGroup on a real native checkbox: tick boxes for forms, terms agreement, multi-select filters and table row selection, with an indeterminate (mixed) state and a select-all parent.

One mark, three shapes: the box fills from its centre on a spring, a single stroked path draws the tick a beat later with a small overshoot, and the same three points travel to the dash for the indeterminate state. Unchecking retracts the tick faster than it drew. The box squashes under the pointer.

## When to use it

Use a Checkbox for a choice that applies when the form is saved: accept the terms, opt in to email, pick several filters, select rows in a table. For a setting that takes effect the moment it flips (dark mode, notifications on), use Switch instead; Switch's own usage points back here for form choices. For one choice out of a few, use Radio Group; for options that each need a card with an icon or price, use Choice Cards. Give a Checkbox `label` (and `description` if it needs one), then `checked` + `onChange(checked, event)` (controlled) or `defaultChecked` (it keeps its own state). Set `name` (and `value`, default "on") inside a <form>; `required` blocks the submit with the browser's own message and a form reset returns to `defaultChecked`. `indeterminate` shows the mixed dash and is announced as mixed; a click on it checks the box, and clearing `indeterminate` is the caller's job. `showRow={false}` with `aria-label` gives a bare box for a table's row selector. `readOnly` stays focusable and announced but does not change. `controlPlacement="end"` puts the box on the trailing edge so it lines up under a Switch in a settings list; `bordered` draws the row as a card as Switch does. For a labelled set use the second export, CheckboxGroup: `options`, `value` / `defaultValue` (arrays), `onChange(values, { value, checked, option }, event)`, `label` (the legend), and `selectAll` for a parent box that is checked, cleared or indeterminate from its children. `min` / `max` limit how many may be chosen. The ref goes to the native input.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/checkbox/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "checkbox" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/checkbox.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Checkbox, CheckboxGroup } from "./components/checkbox";

<Theme preset="tweensmith" mode="dark">
  <Checkbox
    label="Send me the release notes"
    description="One email when a new version ships."
    name="releaseNotes"
    checked={notes}
    onChange={setNotes}
  />
  
  <CheckboxGroup
    label="Export"
    selectAll="All columns"
    name="columns"
    options={[
      { value: "date", label: "Date" },
      { value: "amount", label: "Amount" },
      { value: "payee", label: "Payee", description: "As written on the statement." },
    ]}
    value={columns}
    onChange={(values) => setColumns(values)}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string \| node` | `""` |  | Visible label beside the box; it names the input. Empty gives a bare box (pass aria-label then). |
| `description` | `string \| node` | `""` |  | Second line under the label, linked with aria-describedby. |
| `defaultChecked` | `boolean` | `false` |  | Starting state when uncontrolled; also what a form reset returns to. |
| `indeterminate` | `boolean` | `false` |  | Shows the mixed dash and sets input.indeterminate (announced as mixed). A click on it checks the box; clear it yourself. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `showRow` | `boolean` | `true` |  | Show label row |
| `bordered` | `boolean` | `false` |  | Bordered row |
| `controlPlacement` | `"start" \| "end"` | `"start"` |  | Box placement |
| `disabled` | `boolean` | `false` |  | Disabled |
| `readOnly` | `boolean` | `false` |  | Read-only |
| `required` | `boolean` | `false` |  | Required |
| `demo` | `boolean` | `false` |  | Sample content |
| `checked` | `boolean` |  |  | Controlled state. Pass it with onChange and the box shows exactly this. Leave undefined to let it keep its own state. |
| `onChange` | `(checked: boolean, event: React.ChangeEvent<HTMLInputElement> \| null) => void` |  |  | (checked: boolean, event) => void, on every toggle, and with event null on a form reset that changes the state. |
| `name` | `string` |  |  | Form field name. The input submits `value` under this name when checked, nothing when not. |
| `value` | `string` | `"on"` |  | Value submitted when checked. |
| `id` | `string` |  |  | Id of the native input (for an outside <label htmlFor>). |
| `error` | `string` |  |  | An error you already have, shown under the label in the danger colour and announced. |
| `maxWidth` | `number` | `400` |  | Widest the labelled row grows, in px. 0 lets it fill its container. |
| `ref` | `Ref<HTMLInputElement>` |  |  | Goes to the native <input type="checkbox">: ref.current.focus(), ref.current.checked. |
| `...rest` | `attributes` |  |  | Any other attribute (name, value, form, aria-*, data-*) goes to the native <input>. className and style go to the root <label> and are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<label>`; a span when the box is bare (`showRow={false}`, or no label or description). The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-checked` | the box is ticked (not while it shows the indeterminate dash) |
| `data-indeterminate` | `indeterminate` is on: the box shows the dash |
| `data-disabled` | `disabled` is on |
| `data-readonly` | `readOnly` is on |
| `data-invalid` | `error` is set |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `lg` | `md` |

## Presets

| Preset | Values |
|---|---|
| Terms | `label="I agree to the terms of service" required=true` |
| Bordered row | `label="Keep me signed in" description="On this device for 30 days." bordered=true` |
| Mixed | `label="Select all" indeterminate=true` |

## States

`default`, `hover`, `focus`, `active`, `selected`, `disabled`, `error`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the next box; in a CheckboxGroup every enabled box is its own stop. |  |
| Space | Checks or unchecks the focused box; a mixed box becomes checked. |  |
| Space | Checks every enabled option, or clears them all when all are already checked. | on the select-all box |

## Screen readers

A native checkbox named by `label` (or `aria-label` with showRow={false}), with `description` read after it; it says checked, not checked or mixed (`indeterminate`) as it changes. With `error` it is marked invalid and the message is read as its description. CheckboxGroup is a group named by its `label` legend; the boxes under `selectAll` sit in a nested group named by that label.

## CheckboxGroup

A labelled set of checkboxes in a <fieldset>, the label rendered as its <legend>. Each box submits name=value. With `selectAll`, a parent box above the options is checked when every enabled option is, unchecked when none is and indeterminate otherwise; clicking it checks all, or clears all when everything is already checked (this is where the tick turns into the dash). `required` or `min` asks for at least that many with the browser's own validation message; at `max` the unchecked boxes go inert and a hint, linked by aria-describedby, says why. A form reset returns to defaultValue. The ref goes to the <fieldset>; its focus() moves to the first enabled box.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `options` | `Array<{ value: string; label: node; description?: node; disabled?: boolean }>` |  | The boxes, in order. A disabled option keeps its state and is left out of select-all. |
| `value` | `string[]` |  | Controlled list of checked values. Leave undefined to let the group keep its own. |
| `defaultValue` | `string[]` | `[]` | Starting values when uncontrolled; also what a form reset returns to. |
| `onChange` | `(values: string[], change: { value: string \| null; checked: boolean; option: { value: string; label: node; description?: node; disabled?: boolean } \| null; all?: boolean } \| { reset: true }, event: React.ChangeEvent<HTMLInputElement> \| null) => void` |  | (values, { value, checked, option, all? }, event) => void. From the parent box value and option are null and all is true. |
| `label` | `string \| node` | `""` | The group's <legend>. |
| `description` | `string \| node` | `""` | A line under the legend, linked to the fieldset. |
| `selectAll` | `string \| node` | `""` | Label of a parent box above the options. Empty: no parent box. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Options in a column, or in wrapping rows. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Box size and row height, the same steps as Switch. |
| `bordered` | `boolean` | `false` | All rows in one hairline card with dividers, like a settings list. |
| `controlPlacement` | `"start" \| "end"` | `"start"` | Box on the leading or trailing edge of each row. |
| `disabled` | `boolean` | `false` | Disables the whole fieldset. |
| `readOnly` | `boolean` | `false` | Every box stays focusable and announced but does not change. |
| `required` | `boolean` | `false` | At least one box must be checked before the form submits. |
| `min` | `number` | `0` | At least this many must be checked to submit (native validation). 0: no minimum. |
| `max` | `number` | `0` | At most this many. At the limit unchecked boxes go inert and say why. 0: no limit. |
| `name` | `string` |  | Form name for every box; generated when absent. |
| `id` | `string` |  | Id of the fieldset. |
| `error` | `string` |  | An error you already have, shown under the group and announced. |
| `messages` | `{ required?: string; min?: string \| ((n: number) => string); max?: string \| ((n: number) => string); error?: string }` |  | Replaces the neutral validation and limit copy, one key at a time; the rest come from a Phrasebook on Theme, then English. In `min` and `max` a string fills {count} ("Choose at least {count}."); a function is called with the number. |
| `maxWidth` | `number` | `400` | Widest the group grows, in px. 0 fills the container. |
| `demo` | `boolean` | `false` | Sample options with a select-all parent, for the gallery. |
| `ref` | `Ref<HTMLFieldSetElement>` |  | Goes to the <fieldset>; focus() moves to the first enabled box. |

## Changelog

- 0.1.0 (2026-11-30), changed: The record types the event of `onChange`, on Checkbox and on CheckboxGroup, as React's own, `React.ChangeEvent<HTMLInputElement>` (still null on a form reset). It was typed as the browser's plain Event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: The root carries data-checked, data-indeterminate, data-disabled, data-readonly and data-invalid while each state is on, and CheckboxGroup's fieldset data-disabled and data-invalid, so a stylesheet can hook every state. data-size is written only for sm and lg. The record lists these in its styling field. The group's words come from one English table read through `messages`, then a Phrasebook on Theme; `min` and `max` also take a string with {count}. Descriptions read their size from the type scale's small step.
- 0.1.0 (2026-11-28), fixed: The required star in a group's legend keeps its gap on the reading side in right to left.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-21), added: First version of Checkbox.

## Related

- [Switch](/docs/components/switch): On/off setting with label and description.
- [Radio Group](/docs/components/radio-group): Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).
- [Choice Cards](/docs/components/choice-cards): Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.
