# Rating

Free · Forms, Choices · React (web) · since 0.1.0

Stars that fill to the pointer in half steps; click commits, leaving reverts.

A slider for assistive tech, with a hidden input that carries the value in a form. The star under the pointer lifts; committing pops the filled stars in sequence.

## When to use it

Use for reviews and quick feedback. Give it `label` (or `aria-label`), then `value` + `onChange` (controlled) or `defaultValue`; set `name` to submit it in a <form> and `required` to block an empty rating. `clearable` lets people take a rating back to 0. For an average, pass `value` with `readOnly`. Pass `words` (one per whole star, index 0 unused) to show a word under the stars. Pair with a text box when the rating is low; that's when people have something to say.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/rating/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "rating" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/rating.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Rating } from "./components/rating";

<Theme preset="tweensmith" mode="dark">
  <Rating
    label="How was your order?"
    name="rating"
    required
    clearable
    value={rating}
    onChange={setRating}
    words={["", "Poor", "Fair", "Good", "Great", "Excellent"]}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `defaultValue` | `number` | `0` | 0 to 10, step 0.5 | Starting rating when uncontrolled; also what a form reset returns to. 0 is no rating. |
| `max` | `number` | `5` | 3 to 10, step 1 | Stars |
| `allowHalf` | `boolean` | `true` |  | Half steps |
| `clearable` | `boolean` | `false` |  | Clicking the current value, Backspace, Delete or 0 clears to 0. |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` |  | Size of one star: sm 20px (a table row or review card), md 30px, lg 40px (the one question on a feedback screen). On a phone smaller stars grow to about 36px so a finger can scrub them. A number sets it in px exactly. |
| `gap` | `number` | `6` | 0 to 16px, step 1 | Gap |
| `tone` | `"accent" \| "danger" \| "success"` | `"accent"` |  | Tone |
| `showValue` | `boolean` | `true` |  | Show number |
| `showWords` | `boolean` | `true` |  | Show words |
| `label` | `string` | `""` |  | Label |
| `readOnly` | `boolean` | `false` |  | Read only |
| `disabled` | `boolean` | `false` |  | Disabled |
| `required` | `boolean` | `false` |  | The form will not submit while the rating is 0 (native validation). |
| `demo` | `boolean` | `false` |  | Sample content |
| `value` | `number` |  |  | Controlled rating, 0 to max. Pass it with onChange and the stars show exactly this. Leave undefined to let the component keep its own. |
| `onChange` | `(value: number) => void` |  |  | (value: number) => void, when the committed rating changes (click, tap, keys, clear, form reset). |
| `words` | `string[]` |  |  | A word per whole star, e.g. ["", "Poor", "Fair", "Good", "Great", "Excellent"]; shown under the stars and added to the announced value. |
| `formatValue` | `(value: number, max: number) => string` |  |  | (value, max) => string, the announced value. Default: "3.5 out of 5 stars". |
| `name` | `string` |  |  | Form field name; a hidden input submits the rating (empty when 0). |
| `id` | `string` |  |  | Id for the slider element. |
| `error` | `string` |  |  | An error you already have, shown under the stars and announced. |
| `labels` | `{ valueText?: string \| { one: string; other: string }; withWord?: string }` |  |  | Replaces the component's own words one key at a time: `valueText` (the announced value, {value} and {max} filled, plural on {max}: "{value} out of {max} stars") and `withWord` ("{text}, {word}", the value followed by the word from `words`). The rest come from a Phrasebook on Theme, then English. `formatValue` still wins over `valueText`. |
| `ref` | `Ref<HTMLDivElement>` |  |  | Goes to the slider element (the row of stars), for focus(). |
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
| Average | `readOnly=true defaultValue=4.5 showWords=false label="4,218 reviews"` |
| Compact | `size=18 gap=2 showWords=false` |

## States

`default`, `hover`, `focus`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the stars, one stop; read-only and disabled ratings are skipped. |  |
| ArrowRight / ArrowUp | Raises the rating by half a star, or a whole star with allowHalf off. In right to left ArrowLeft raises it. |  |
| ArrowLeft / ArrowDown | Lowers the rating by the same step, down to the lowest rating. In right to left ArrowRight lowers it. |  |
| Home / End | Sets the lowest rating (one step, or 0 when clearable) or the highest. |  |
| Backspace / Delete / 0 | Clears the rating to 0. | clearable |

## Screen readers

A slider named by `label` (or `aria-label`). It says its value as "3.5 out of 5 stars" (`formatValue`), followed by the word from `words` for that star, and says the new value as it changes. Read-only and disabled are announced; with `error` it is marked invalid and the message is read as its description.

## Changelog

- 0.1.0 (2026-11-28), changed: The root carries data-disabled, data-readonly and data-invalid while each state is on; the record lists them in its styling field. The star colour's variable is private now (--rate-tone, still set by `tone`). New `labels` prop: the announced value comes from one English table ("3.5 out of 5 stars", plural on the number of stars), which `labels` or a Phrasebook on Theme can change; `formatValue` still wins.
- 0.1.0 (2026-11-28), fixed: Right to left: ArrowLeft raises the rating and ArrowRight lowers it, and a pointer picks the star under it, counted from the right.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Rating.

## Related

- [Slider](/docs/components/slider): One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.
- [Choice Cards](/docs/components/choice-cards): Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.
- [Swatch Group](/docs/components/swatch-group): A handful of colours to choose one from: a label colour, an accent, a tag.
