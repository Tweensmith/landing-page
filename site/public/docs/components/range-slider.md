# Range Slider

Free · Forms, Pickers · React (web) · since 0.1.0

Dual-thumb range with a histogram behind the track that lights up inside the selected range, so people see how much their filter keeps.

Two keyboard sliders, and hidden inputs that carry both ends in a form.

## When to use it

Use in filter panels for numeric ranges (price, size, year). Set `min`, `max`, `step` and `label` (or `aria-label`), then `value` + `onChange` (controlled, [low, high]) or `defaultValue`. Use `onChangeEnd` to fetch results once a drag or key press is done instead of on every move. `formatValue` formats the numbers on screen and for screen readers (or use `prefix`). Pass real counts in `data` so the histogram tells the truth; with no `data` there is no histogram. Set `name` to submit both ends in a <form>.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/range-slider/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "range-slider" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/range-slider.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { RangeSlider } from "./components/range-slider";

<Theme preset="tweensmith" mode="dark">
  <RangeSlider
    label="Price"
    min={0}
    max={500}
    step={5}
    name={["priceMin", "priceMax"]}
    value={price}
    onChange={setPrice}
    onChangeEnd={(range) => refetch({ price: range })}
    formatValue={(n) => `$${n}`}
    data={countsPerBin}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `min` | `number` | `0` | 0 to 500, step 10 | Min |
| `max` | `number` | `100` | 100 to 5000, step 10 | Max |
| `step` | `number` | `1` | 1 to 100, step 1 | Step |
| `bins` | `number` | `32` | 8 to 64, step 1 | Bins |
| `showHistogram` | `boolean` | `true` |  | Show histogram |
| `openEnded` | `boolean` | `false` |  | Add "+" to the max end label ("$1,000+"). |
| `prefix` | `string` | `""` |  | Prefix |
| `label` | `string` | `""` |  | Label |
| `disabled` | `boolean` | `false` |  | Disabled |
| `demo` | `boolean` | `false` |  | Sample content |
| `value` | `[number, number]` |  |  | Controlled range [low, high]. Pass it with onChange and the thumbs show exactly this. Leave undefined to let the slider keep its own. |
| `defaultValue` | `[number, number]` |  |  | Starting range when uncontrolled; also what a form reset returns to. Defaults to [min, max]. |
| `low` | `number` |  |  | Older way to seed the low end when uncontrolled; defaultValue wins. |
| `high` | `number` |  |  | Older way to seed the high end when uncontrolled; defaultValue wins. |
| `onChange` | `(range: [number, number]) => void` |  |  | ([low, high]) => void, on every move (drag, click, key). |
| `onChangeEnd` | `(range: [number, number]) => void` |  |  | ([low, high]) => void, once when a drag ends and after each key press: the committed range. |
| `formatValue` | `(value: number) => string` |  |  | (n: number) => string, used for the readout, the drag bubble, the end labels and aria-valuetext. Overrides `prefix`. |
| `data` | `number[]` |  |  | Counts per bin for the histogram, low to high across min-max; bars are scaled to the largest count. |
| `minLabel` | `string` |  |  | Accessible name of the low thumb. When left out: "Minimum", or the Phrasebook's word on Theme. |
| `maxLabel` | `string` |  |  | Accessible name of the high thumb. When left out: "Maximum", or the Phrasebook's word on Theme. |
| `name` | `string \| [string, string]` |  |  | Form field name. One string submits both ends under that name (read with formData.getAll); a pair names them separately. |
| `id` | `string` |  |  | Id for the root group. |
| `error` | `string` |  |  | An error you already have, shown under the slider and announced. |
| `ref` | `Ref<HTMLSpanElement>` |  |  | Goes to the low thumb (role=slider), for focus(). |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-invalid` | `error` is set |
| `data-dragging` | a thumb is held under the pointer |

## Presets

| Preset | Values |
|---|---|
| No histogram | `showHistogram=false` |
| Fine | `bins=60 step=5` |

## States

`default`, `focus`, `dragging`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the low thumb, then to the high thumb. |  |
| ArrowRight / ArrowUp | Moves the focused thumb up one step. In right to left ArrowLeft moves it up. |  |
| ArrowLeft / ArrowDown | Moves the focused thumb down one step. In right to left ArrowRight moves it down. |  |
| PageUp / PageDown | Moves the focused thumb ten steps up or down. |  |
| Shift+ArrowRight / Shift+ArrowUp / Shift+ArrowLeft / Shift+ArrowDown | Moves the focused thumb ten steps. |  |
| Home / End | Moves the focused thumb to the lowest or highest value it may take; the thumbs stay one step apart and never cross. |  |

## Screen readers

A group named by `label` (or `aria-label`) holding two sliders named by `minLabel` and `maxLabel`. Each says its value through `formatValue` (or `prefix`), with a trailing + at the top when `openEnded`, and its range stops one step short of the other thumb; the readout of both ends is a polite live region, so a drag is announced too. With `error` both thumbs are marked invalid and the message is read as their description.

## Changelog

- 0.1.0 (2026-11-30), fixed: An end of `value` or `defaultValue` that is not a number (undefined, null, an empty string) no longer shows "NaN": the low end rests at `min` and the high end at `max` until a number arrives. Numbers passed as strings are read as numbers, so the arrow keys step them instead of jumping.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled, data-invalid, and data-dragging while a thumb is held; the record lists them in its styling field. The thumbs' default names ("Minimum", "Maximum") come from one English table, so a Phrasebook on Theme can change them; `minLabel` and `maxLabel` still win.
- 0.1.0 (2026-11-28), fixed: Right to left: the track runs from the right, so the selection, the thumbs and a pointer press land where they should, ArrowLeft moves a thumb up and ArrowRight down, and the readout sits at the end of the header.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Range Slider.

## Related

- [Slider](/docs/components/slider): One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.
- [Date Picker](/docs/components/date-picker): Single-date or range calendar with one or two months.
- [Stepper](/docs/components/stepper): Increment/decrement with odometer digits.
