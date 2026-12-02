# Choice Cards

Free · Forms, Choices · React (web) · since 0.1.0

Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.

Each group is one Tab stop; arrow keys move between cards. The chosen card lifts and its check draws in.

## When to use it

Use when options need a sentence of explanation (plans, roles, delivery methods). For short labels use a plain radio group or segmented control. 2–6 options. Pass `items`, a `legend` (or `aria-label`), and `value` + `onChange` (or `defaultValue`). In a <form> give it a `name` so the chosen value is submitted; `required` and `error` work like a text field's. Cards fill the width they are given (up to 640px; override with style={{ maxWidth }}), `columns` is the most per row and they wrap on narrow screens. With no items it renders nothing. To send focus back to the group (after a validation error), call `ref.current.focus()`: it lands on the checked card, else the first enabled one. `metaFont="text"` sets the meta line in the body font.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/choice-cards/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/field.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "choice-cards" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/choice-cards.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { ChoiceCards } from "./components/choice-cards";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [delivery, setDelivery] = useState("ground");

<ChoiceCards
  legend="Delivery"
  name="delivery"
  items={[
    { value: "ground", title: "Ground", description: "3–5 business days", meta: "Free" },
    { value: "express", title: "Express", description: "Next business day", meta: "$12" },
    { value: "pickup", title: "Pick up", description: "From the studio", disabled: !studioOpen },
  ]}
  value={delivery}
  onChange={(value) => { if (typeof value === "string") setDelivery(value); }}
/>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `mode` | `"single" \| "multiple"` | `"single"` |  | Mode |
| `columns` | `number` | `3` | 1 to 4, step 1 | Columns |
| `legend` | `string` | `""` |  | Legend |
| `showIcons` | `boolean` | `true` |  | Show each item's icon. Only items that have an `icon` draw one, so with no icons in `items` this has nothing to hide. |
| `showMeta` | `boolean` | `true` |  | Show each item's `meta` line (a price, a duration). |
| `metaFont` | `"mono" \| "text"` | `"mono"` |  | Face of the meta line: "mono" (the default, for prices and figures) or "text" to set it in the body font. |
| `disabled` | `boolean` | `false` |  | Disabled |
| `required` | `boolean` | `false` |  | The form will not submit until one card is chosen (at least one in multiple mode). |
| `demo` | `boolean` | `false` |  | Sample content |
| `items` | `Array<{ value: string; title: node; description?: node; meta?: node; icon?: string \| node; disabled?: boolean }>` | `[]` |  | The cards: [{ value, title, description?, meta?, icon?, disabled? }]. `icon` is a React node or a built-in icon name. An item's own data-… and aria-… keys go onto its card. |
| `value` | `string \| string[]` |  |  | Controlled selection: a value, or an array of values in multiple mode. Leave undefined to let it keep its own. |
| `defaultValue` | `string \| string[]` |  |  | Selected on first render when uncontrolled, and what a form reset returns to. |
| `onChange` | `(value: string \| string[] \| null, item: { value: string; title: node; description?: node; meta?: node; icon?: string \| node; disabled?: boolean } \| null) => void` |  |  | (value, item) => void; value is an array in multiple mode. On a form reset item is null. |
| `name` | `string` |  |  | Input name, so the selection is submitted with a <form> (one entry per ticked box in multiple mode). |
| `id` | `string` |  |  | id of the <fieldset>. |
| `error` | `string` |  |  | An error you already have, shown under the cards and announced; the inputs get aria-invalid. |
| `labels` | `{ required?: string; pickAny?: string }` |  |  | Replaces the component's own words one key at a time: `required` (the browser message when multiple mode needs a tick) and `pickAny` (the hint after the legend in multiple mode). The rest come from a Phrasebook on Theme, then English. |
| `legendHint` | `string` |  |  | Dim text after the legend. Defaults to "pick any" in multiple mode and nothing in single mode; pass "" to hide it. |
| `...rest` | `attributes` |  |  | Other attributes (aria-label when there is no legend, aria-describedby, data-*) go to the <fieldset>; className and style too. |
| `ref` | `Ref<HTMLFieldSetElement>` |  |  | Forwarded to the <fieldset> (measure it, scroll it into view). ref.current.focus() moves focus to the checked card (the first checked one in multiple mode), else the first enabled card; use it to send someone back to the group after a validation error. With every card disabled it does nothing. |

## Styling

Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<fieldset>`. The names listed here are kept from one version to the next.

### States

| Attribute | On | When |
|---|---|---|
| `data-disabled` | the root | `disabled` is on |
| `data-invalid` | the root | `error` is set |
| `data-checked` | each card (its `<label>`) | the card is chosen |
| `data-disabled` | each card (its `<label>`) | the card's item is disabled, or the whole group is |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-meta-font` | `text` | `mono` |

## Presets

| Preset | Values |
|---|---|
| Interests | `mode="multiple" legend="What will you use it for?" showMeta=false` |
| Stacked | `columns=1` |

## States

`default`, `hover`, `focus`, `selected`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the checked card, or the first enabled one; the cards are one stop. |  |
| ArrowRight / ArrowDown | Moves to the next enabled card and chooses it, wrapping from the last to the first. | single mode |
| ArrowLeft / ArrowUp | Moves to the previous enabled card and chooses it, wrapping from the first to the last. | single mode |
| Space | Chooses the focused card. | single mode |
| ArrowRight / ArrowDown / ArrowLeft / ArrowUp | Moves focus to the next or previous enabled card without changing it, wrapping at the ends. In right to left ArrowRight moves to the previous card and ArrowLeft to the next. | multiple mode |
| Home / End | Moves focus to the first or last enabled card. | multiple mode |
| Space | Checks or unchecks the focused card. | multiple mode |

## Screen readers

A group named by `legend`. Each card is a radio (single mode) or a checkbox (multiple mode) named by its `title`, with its `description` and `meta` read after it, and says whether it is checked as it changes. With `error` every card is marked invalid and the message is read as the group's description.

## Changelog

- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: its handler keeps the value when it is a string (it is an array in multiple mode and null after a form reset to nothing). The component did not change.
- 0.1.0 (2026-11-28), changed: The fieldset carries data-disabled and data-invalid, and each card data-checked when chosen and data-disabled when it cannot be chosen; the record lists them, with data-meta-font, in its styling field. An item's data- and aria- keys go onto its card. New `labels` prop: the component's words come from one English table, which `labels` or a Phrasebook on Theme can change one word at a time. Descriptions read their size from the type scale's small step.
- 0.1.0 (2026-11-28), fixed: Right to left: the check sits at the reading end of each card, the price on a phone lines up at the end, and in multiple mode ArrowRight moves to the previous card and ArrowLeft to the next.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Choice Cards.

## Related

- [Segmented Control](/docs/components/segmented-control): Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
- [Radio Group](/docs/components/radio-group): Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).
- [Checkbox](/docs/components/checkbox): Checkbox and CheckboxGroup on a real native checkbox: tick boxes for forms, terms agreement, multi-select filters and table row selection, with an indeterminate (mixed) state and a select-all parent.
