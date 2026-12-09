# Progress

Free · Feedback, Loading · React (web) · since 0.1.0

Linear bar, ring or segmented steps, determinate or indeterminate.

Indeterminate states drift and breathe rather than race; values spring and the percentage rolls like an odometer, becoming a check at 100%.

## When to use it

Use determinate whenever you know the fraction: pass `value` (and `max` if it is not 100) with a `label` that says what is happening; `hint` adds a line under it. Use `indeterminate` only for unknown waits under ~10s. For a sequence pass `kind="steps"` with `steps` (a count or an array of step labels) and `current` (0-based). `valueText` replaces the readout and what screen readers hear ("3 of 5 done"). For a usage meter (seats used, storage) pass `showComplete={false}` and `width="100%"`. Nothing loops at rest; with no props it renders an empty bar.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/progress/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/rolling-number.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "progress" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/progress.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Progress } from "./components/progress";

<Theme preset="tweensmith" mode="dark">
  <Progress
    label="Uploading 3 files"
    hint="About 20 seconds left"
    value={bytesSent}
    max={bytesTotal}
  />
  
  <Progress kind="steps" steps={["Account", "Workspace", "Invite"]} current={step} label="Setting up" />
  
  <Progress label="Seats used" value={18} max={20} valueText="18 of 20 seats" tone="warning" showComplete={false} width="100%" />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `kind` | `"linear" \| "ring" \| "steps"` | `"linear"` |  | Which progress: "linear" is a bar with a label and a readout, "ring" is a circle with the readout in its centre (sized by `size`), "steps" is a bar cut into segments (see `steps` and `current`). |
| `value` | `number` | `0` | 0 to 100, step 1 | How far along, from 0 to `max`. Ignored when `indeterminate` is on or when steps get a `current`. |
| `indeterminate` | `boolean` | `false` |  | Unknown progress: a calm drifting band (ring: a breathing arc). The only state that moves on its own. |
| `simulate` | `boolean` | `false` |  | Simulate progress |
| `tone` | `"accent" \| "success" \| "warning" \| "danger"` | `"accent"` |  | Tone |
| `thickness` | `number` | `6` | 2 to 14, step 1 | Thickness |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` |  | Diameter of the ring (kind "ring"): sm 60px, md 72px, lg 96px. The centre readout is 20% of it. A number sets the diameter in px exactly. |
| `steps` | `number \| Array<string \| { label: string }>` | `5` | 2 to 8, step 1 | Steps kind: the number of segments, or the steps themselves (their labels go to the tooltip and to screen readers). |
| `width` | `number \| string` | `380` | 200 to 560, step 10 | Widest the bar grows: px as a number, or any CSS length. "100%" fills the container. |
| `label` | `string` | `""` |  | What is happening ("Uploading 3 files"). Names the progressbar for screen readers. Without it, pass `aria-label`. |
| `hint` | `string` | `""` |  | Second line under the bar ("12 of 19 files"). |
| `showValue` | `boolean` | `true` |  | Show value |
| `demo` | `boolean` | `false` |  | Fill empty label and hints with the gallery's sample upload copy. Leave off in real UI. |
| `max` | `number` | `100` |  | The value that means complete. |
| `valueText` | `string \| ((info: { value: number; max: number; percent: number; step: number; steps: number; current: number; done: boolean; busy: boolean }) => string)` |  |  | Replaces the visible readout and the aria-valuetext. A function gets { value, max, percent, step, steps, current, done, busy }. Use it for checklists ("3 of 5 done") or units ("18 of 20 seats"). |
| `current` | `number` |  |  | Steps kind: the 0-based index of the step you are on. Setting it (or passing `steps` as an array) makes the bar step-by-step instead of value-driven; current = steps.length means all done. |
| `showComplete` | `boolean` | `true` |  | At 100% turn green, draw a check and swap in the done copy. Right for a task that finishes; set false for a meter (plan usage, storage) so 100% stays a number in its tone. |
| `doneLabel` | `string` | `"Done"` |  | Label shown at 100% when showComplete is on. "" keeps your label. |
| `doneHint` | `string` | `""` |  | Hint shown at 100% when showComplete is on. "" keeps your hint. |
| `labels` | `{ stepOf?: string; stepOfNamed?: string; working?: string; complete?: string }` |  |  | Words it writes itself, for translation; pass only the ones you change (a Phrasebook on <Theme> fills the rest): stepOf "Step {step} of {steps}" (the steps readout), stepOfNamed "Step {step} of {steps}: {name}" (read when the steps have labels), working "Working" (read while indeterminate), complete "Complete" (read at 100%). |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root element, for measuring or scrolling to. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-loading` | `indeterminate` is on: the band drifts |
| `data-success` | the value reaches the max with `showComplete` on: green, a check and `doneLabel` |

## Presets

| Preset | Values |
|---|---|
| Ring | `kind="ring"` |
| Steps | `kind="steps" value=50` |
| Indeterminate | `indeterminate=true` |
| Live | `simulate=true` |

## States

`default`, `loading`, `success`

## Screen readers

A role="progressbar" named by `label` (or an aria-label you pass), with aria-valuemin, aria-valuemax, aria-valuenow and an aria-valuetext of the percent, "Step 2 of 5: <step>", "Complete" or your `valueText`. Indeterminate drops aria-valuenow, sets aria-busy and reads "Working" (or `valueText`).

## Changelog

- 0.1.0 (2026-12-03), fixed: A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them.
- 0.1.0 (2026-12-03), fixed: A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it.
- 0.1.0 (2026-11-28), changed: The root carries data-loading while indeterminate and data-success when complete, its promised names are listed in a styling field, and its words ("Step 2 of 5", "Working", "Complete") come from a new `labels` prop or a Phrasebook.
- 0.1.0 (2026-11-28), fixed: In a right-to-left page the bar and the steps fill from the right, and the indeterminate band drifts from right to left.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Progress.

## Related

- [Loader](/docs/components/loader): Five pure-CSS loaders with their own personalities: orbit for thinking, pulse for listening, bars for audio and data, dots for typing, ring for generic waits.
- [Skeleton](/docs/components/skeleton): Placeholder drawn in the shape of the content it stands in for: whole blocks (card, list, article) or primitives (text lines, circle, rect) you compose into your own row.
