# Radio Group

Free · Forms, Choices · React (web) · since 0.1.0

Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).

There is one selection dot per group: when the choice changes it travels from the old ring to the new one on a spring, stretching along its direction of travel and settling round, and the new ring tightens around it as it lands. Also exports Radio for markup between options.

## When to use it

Use for one choice out of a few (two to six) where every option should stay visible and each is explained by a line of text: how often a digest is sent, a shipping speed, a seat type. Pass `options` ([{ value, label, description?, disabled? }]), `label` (rendered as the <legend>), then `value` + `onChange(value, option, event)` (controlled) or `defaultValue`. Inside a <form> set `name` (generated when absent, so the radios still form one group); `required` blocks the submit natively and a form reset returns to `defaultValue`. `bordered` draws the options as hairline rows in one card, like a settings list; `orientation="horizontal"` puts short options in wrapping rows. `readOnly` keeps the choice focusable and announced but fixed. When options need a card each with an icon, price or artwork, use Choice Cards; for two to five one-word options that switch a view, use Segmented Control; for a long list, use Select; for several choices at once, use CheckboxGroup (from Checkbox). Need markup between options? Use children: <RadioGroup label="..."><Radio value="a" label="..." /></RadioGroup>. The ref goes to the <fieldset>, and ref.current.focus() focuses the checked radio, or the first enabled one.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/radio-group/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "radio-group" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/radio-group.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { RadioGroup, Radio } from "./components/radio-group";

<Theme preset="tweensmith" mode="dark">
  <RadioGroup
    label="Delivery"
    name="delivery"
    options={[
      { value: "standard", label: "Standard", description: "3 to 5 working days." },
      { value: "express", label: "Express", description: "Next working day if ordered by 2pm." },
      { value: "pickup", label: "Collect in store", description: "Ready in two hours.", disabled: !storeOpen },
    ]}
    value={delivery}
    onChange={(value) => setDelivery(value)}
    required
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string \| node` | `""` |  | The group's <legend>; it names the radiogroup. |
| `description` | `string \| node` | `""` |  | A line under the legend, linked with aria-describedby. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` |  | Orientation |
| `bordered` | `boolean` | `false` |  | Bordered rows |
| `controlPlacement` | `"start" \| "end"` | `"start"` |  | Ring placement |
| `disabled` | `boolean` | `false` |  | Disabled |
| `readOnly` | `boolean` | `false` |  | Read-only |
| `required` | `boolean` | `false` |  | Required |
| `demo` | `boolean` | `false` |  | Sample content |
| `options` | `Array<{ value: string; label?: node; description?: node; disabled?: boolean }>` |  |  | The choices, in order. A disabled one is skipped by the arrow keys. An option's own data-… and aria-… keys go onto its row. |
| `value` | `string \| null` |  |  | Controlled choice. Pass it with onChange; null shows nothing chosen. Leave undefined to let the group keep its own. |
| `defaultValue` | `string \| null` |  |  | Starting choice when uncontrolled; also what a form reset returns to (null: nothing chosen). |
| `onChange` | `(value: string \| null, option: { value: string; label?: node; description?: node; disabled?: boolean } \| null, event: React.ChangeEvent<HTMLInputElement> \| null) => void` |  |  | (value, option, event) => void, on every change, and with option and event null on a form reset that changes the choice. |
| `name` | `string` |  |  | Form name shared by the radios; generated with useId when absent. |
| `id` | `string` |  |  | Id of the fieldset. |
| `error` | `string` |  |  | An error you already have, shown under the group and announced. |
| `maxWidth` | `number` | `480` |  | Widest the group grows, in px. 0 fills the container. |
| `children` | `node` |  |  | Radio elements (and any markup between them), used instead of options. |
| `ref` | `Ref<HTMLFieldSetElement>` |  |  | Goes to the <fieldset>; ref.current.focus() focuses the checked radio, else the first enabled one. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <fieldset>. className and style are merged with the component's own. |

## Styling

Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<fieldset>`. The names listed here are kept from one version to the next.

### States

| Attribute | On | When |
|---|---|---|
| `data-disabled` | the root | `disabled` is on |
| `data-readonly` | the root | `readOnly` is on |
| `data-invalid` | the root | `error` is set |
| `data-checked` | each option (its `<label>`) | the option is chosen |
| `data-disabled` | each option (its `<label>`) | the option is disabled, or the whole group is |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `lg` | `md` |

## Presets

| Preset | Values |
|---|---|
| Settings card | `bordered=true` |
| Horizontal | `orientation="horizontal"` |

## States

`default`, `hover`, `focus`, `active`, `selected`, `disabled`, `error`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the checked option, or the first enabled one when none is checked; the group is one stop. |  |
| ArrowDown / ArrowRight | Moves to the next enabled option and chooses it, wrapping from the last to the first. |  |
| ArrowUp / ArrowLeft | Moves to the previous enabled option and chooses it, wrapping from the first to the last. |  |
| Space | Chooses the focused option. |  |
| ArrowDown / ArrowUp / ArrowRight / ArrowLeft | Moves focus between options without changing the choice; in right to left ArrowRight moves to the previous option and ArrowLeft to the next. | readOnly |

## Screen readers

A radiogroup named by `label` (its legend), with `description` and `error` read as the group's description; each radio says its label, its position, whether it is checked, and its own description. With `error` the group is marked invalid; disabled options are announced as unavailable.

## Radio

One option inside a RadioGroup, for callers who need markup between options. It reads the group (name, selection, size, disabled) through context; outside a group it renders nothing and warns once in development.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` | `string` |  | The value this option submits and reports. |
| `label` | `string \| node` |  | Visible label; it names the radio. |
| `description` | `string \| node` |  | Second line, linked with aria-describedby. |
| `disabled` | `boolean` | `false` | This option cannot be chosen and is skipped by the arrow keys. |

## Changelog

- 0.1.0 (2026-11-30), changed: The record types `onChange`'s event as React's own, `React.ChangeEvent<HTMLInputElement>` (still null on a form reset). It was typed as the browser's plain Event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: The fieldset carries data-disabled, data-readonly and data-invalid, and each option row data-checked when chosen and data-disabled when it cannot be chosen; data-size is written only for sm and lg. The record lists these in its styling field. An option's data- and aria- keys go onto its row. Descriptions read their size from the type scale's small step.
- 0.1.0 (2026-11-28), fixed: Right to left: the required star keeps its gap on the reading side, and read-only arrow keys follow a direction set on Theme before the page's own.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-21), added: First version of Radio Group.

## Related

- [Segmented Control](/docs/components/segmented-control): Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
- [Select](/docs/components/select): Dropdown select field for picking one value, or several, from a list of options: a country, a role, a time zone, a status.
- [Choice Cards](/docs/components/choice-cards): Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.
