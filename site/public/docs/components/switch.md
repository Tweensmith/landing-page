# Switch

Free · Forms, Choices · React (web) · since 0.1.0

On/off setting with label and description.

Under the `porcelain` preset the on track is green with a white thumb. The thumb stretches as it travels and settles with a squash; the whole row is clickable. role=switch, with a hidden checkbox that carries the value in a form.

## When to use it

Use for a setting that takes effect as soon as it flips (notifications, dark mode). Give it `label` (and `description` if it needs one), then either `checked` + `onChange` (controlled) or `defaultChecked` (it keeps its own state). Inside a <form>, set `name` and the value is submitted like a checkbox. Pass `bordered={false}` for plain rows in a list, `showRow={false}` with `aria-label` (or `label`, which then becomes the accessible name) for a bare switch, and `error` for a message you already have. If the choice only applies after a Save button, a switch reads wrong: say so in the label or description, or use a Checkbox, the kit's control for a choice that applies when a form is saved. The on track uses the preset's on-state colour (green in `porcelain`; presets without one use their accent). The thumb takes the surface colour in every preset. Porcelain's green is under 3:1 against its light canvas by choice: the thumb's position carries the state. A look can make every switch larger or smaller with one number: set `--ts-size` on any element around them (1 when unset) and the track, its padding and the thumb's travel follow.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/switch/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "switch" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/switch.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Switch } from "./components/switch";

<Theme preset="tweensmith" mode="dark">
  <Switch
    label="Weekly digest"
    description="Mentions, replies and what shipped."
    name="digest"
    checked={digest}
    onChange={setDigest}
    bordered={false}
    maxWidth={0}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `""` |  | Label |
| `description` | `string` | `""` |  | Description |
| `defaultChecked` | `boolean` | `false` |  | Starting state when uncontrolled; also what a form reset returns to. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `showIcons` | `boolean` | `false` |  | Icons in thumb |
| `showRow` | `boolean` | `true` |  | Show as settings row |
| `bordered` | `boolean` | `true` |  | Draw the labelled row as a bordered card. false gives a plain row for lists of settings. |
| `disabled` | `boolean` | `false` |  | Disabled |
| `required` | `boolean` | `false` |  | The form will not submit while the switch is off (native validation). |
| `demo` | `boolean` | `false` |  | Sample content |
| `checked` | `boolean` |  |  | Controlled state. Pass it with onChange and the switch shows exactly this. Leave undefined to let the switch keep its own state. |
| `onChange` | `(checked: boolean, event?: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (checked: boolean, event) => void, on every toggle (and on form reset if the state changes, with no event). The event is the click on the switch, or on its row when the row is shown. |
| `name` | `string` |  |  | Form field name. The hidden checkbox submits `value` under this name when on, nothing when off. |
| `value` | `string` | `"on"` |  | Value submitted when on. |
| `id` | `string` |  |  | Id for the switch button (and the base for its label and description ids). |
| `error` | `string` |  |  | An error you already have, shown under the label and announced. |
| `maxWidth` | `number` | `400` |  | Widest the labelled row grows, in px. 0 lets it fill its container. |
| `ref` | `Ref<HTMLButtonElement>` |  |  | Goes to the switch <button>, for focus(). |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`; the switch's button when there is no row (`showRow={false}`, or no label or description). The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-checked` | the switch is on |
| `data-disabled` | `disabled` is on |
| `data-invalid` | `error` is set |

## Presets

| Preset | Values |
|---|---|
| Bare switch | `showRow=false` |
| Dark mode | `label="Dark mode" description="Follows your system by default." defaultChecked=true` |
| Plain row | `bordered=false` |

## States

`default`, `hover`, `focus`, `selected`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Space / Enter | Turns the switch on or off. |  |

## Screen readers

A switch named by `label` (or `aria-label` when there is no row), with `description` read after it; it says on or off as it changes. With `error` it is marked invalid and the message is read as its description.

## Changelog

- 0.1.0 (2026-11-30), changed: The record types `onChange`'s event as React's own, `React.MouseEvent<HTMLButtonElement>`, and says where it comes from: the click on the switch, or on its row when the row is shown; none on a form reset. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-30), accessibility: The off track is stronger: 48% of the ink in light mode and 40% in dark (it was 16%), so an off switch stands at least 3 to 1 against its surface in every preset. Its hover tone follows (56% and 48%). On is unchanged.
- 0.1.0 (2026-11-28), changed: The root (the row, or the bare switch) carries data-checked, data-disabled and data-invalid while each state is on; the record lists them in its styling field. The description reads its size from the type scale's small step.
- 0.1.0 (2026-11-28), fixed: Right to left: the switch is mirrored, so off sits at the right and the thumb travels left to on, instead of running past the end of the track.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-25), changed: A look can scale every switch with one number, `--ts-size` (1 when unset): the track, its padding and the thumb's travel follow. Nothing changes where it is not set.
- 0.1.0 (2026-11-20), added: First version of Switch.

## Related

- [Checkbox](/docs/components/checkbox): Checkbox and CheckboxGroup on a real native checkbox: tick boxes for forms, terms agreement, multi-select filters and table row selection, with an indeterminate (mixed) state and a select-all parent.
- [Segmented Control](/docs/components/segmented-control): Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
- [Mode Switch](/docs/components/mode-switch): The reader's choice of light, dark or their system's setting, drawn as a sun, a moon and a screen and never as words.
