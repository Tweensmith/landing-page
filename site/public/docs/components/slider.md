# Slider

Free · Forms, Pickers · React (web) · since 0.1.0

One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.

The thumb is held, not teleported: a press on the track sends it there on a spring, a drag takes it over without a jump, and while it is held a value tag rises above it and leans against the travel, standing upright again when the hand stops.

## When to use it

Use for one number on a scale where the place matters more than the exact digits: a volume, a brightness, an opacity, a zoom level, a tip, a price cap. For two ends of a range use Range Slider; for an exact count use Stepper; for a score use Rating. Set `min`, `max` and `step` (or `step="any"` for a continuous value; a step that does not divide the range still reaches `max` with End), a `label` (or `aria-label`), then `value` + `onChange` (controlled) or `defaultValue`. `onChange` fires as the value changes; `onChangeEnd` once when a drag, a press or a key press is done, never for a value that did not change: save there. A controlled slider follows the hand while it is held and then rests on the value it reported; when `value` has not followed 300ms after the hand or key lets go, it goes back to `value`. A value outside `min`..`max` is drawn at the nearest end and never written back; a `value` that is not a number (still loading) rests at `min`, or at `origin` when that is set. `origin` is where the fill grows from (default `min`): `origin={0}` on -50..50 fills from the middle, for a balance, a pan or an exposure. `marks` is `true` for a tick at every step (past 20 steps, one tick every few steps so there are at most 21) or a list of `{ value, label? }`; labelled marks are written under the track and a pointer press on one sends the thumb there. `snap="marks"` makes the marks the only values: the thumb follows the finger freely while held, the value changes once each time it comes nearest another mark, and it lands on that mark when let go. `tag` is "hold" (the default: while held or focused from the keyboard), "always" or "never"; `showValue` writes the value at the end of the label row. `formatValue(value)` writes the number on screen and for screen readers; without it numbers are written through Intl in the Theme's locale. `name` puts the value in a form through a hidden input; a form reset brings back `defaultValue`; `disabled` is not submitted. `required` means nothing for a slider (it always has a value), so there is no such prop. `readOnly` keeps it focusable and announced but it does not move. `orientation="vertical"` puts min at the bottom and takes its height from `length` (px or any CSS length) or from its container. A wheel over the slider scrolls the page, never the value. On touch: a horizontal slider lets a vertical page scroll that starts on it go on as a scroll (nothing changes until it is a tap or a drag along the track), and the thumb's target is 44px or more at every size. `labels` replaces the words it writes itself: `name` (the accessible name when there is no label) and `markValue` ("{value}, {mark}", said on a labelled mark when `formatValue` is not given); a Phrasebook on <Theme> fills the rest.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/slider/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`, `components/_shared/track.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "slider" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/slider.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Slider } from "./components/slider";

<Theme preset="tweensmith" mode="dark">
  <Slider
    label="Volume"
    min={0}
    max={100}
    name="volume"
    value={volume}
    onChange={setVolume}
    onChangeEnd={(v) => save({ volume: v })}
    formatValue={(v) => `${v}%`}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `min` | `number` | `0` | -100 to 0, step 10 | Min |
| `max` | `number` | `100` | 10 to 1000, step 10 | Max |
| `step` | `number \| "any"` | `1` | 1 to 50, step 1 | The gap between the values the thumb can rest on; 1 when left out. `"any"` lets it rest anywhere under a pointer, and an arrow key then moves a hundredth of the range. |
| `snap` | `"step" \| "marks"` | `"step"` |  | Snap to |
| `tag` | `"hold" \| "always" \| "never"` | `"hold"` |  | Value tag |
| `spring` | `"snappy" \| "settle" \| "soft"` | `"snappy"` |  | Spring |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  | Orientation |
| `showValue` | `boolean` | `true` |  | Value in the label row |
| `label` | `string` | `""` |  | Label |
| `hint` | `string` | `""` |  | Hint |
| `disabled` | `boolean` | `false` |  | Disabled |
| `readOnly` | `boolean` | `false` |  | Read only |
| `demo` | `boolean` | `false` |  | Sample content |
| `value` | `number` |  |  | Controlled value. Pass it with onChange; the thumb rests where it says (drawn at the nearest end when outside min..max, never written back). Leave undefined to let the slider keep its own. |
| `defaultValue` | `number` |  |  | Starting value when uncontrolled, put on the nearest step; also what a form reset brings back. Defaults to `origin`, else `min`. |
| `onChange` | `(value: number) => void` |  |  | Called as the value changes: each step a drag crosses, a press on the track or a mark, each key press. |
| `onChangeEnd` | `(value: number) => void` |  |  | Called once when a drag, a press or a key press is done, with the value it left; not called when the value did not change. |
| `origin` | `number` |  |  | The value the fill grows from. Defaults to `min`; `origin={0}` on -50..50 fills from the middle to the thumb on either side. |
| `marks` | `boolean \| Array<{ value: number; label?: string } \| null>` |  |  | `true`: a tick at every step (one every few steps past 20). A list: a tick at each value, and its label under the track; a pointer press on a label sends the thumb there. Entries that are null, have no value, sit outside min..max or repeat a value are left out. |
| `largeStep` | `number` |  |  | How far PageUp and PageDown move. Defaults to a tenth of the range, at least one step. |
| `formatValue` | `(value: number) => string` |  |  | Writes the value for the label row, the tag and aria-valuetext. Without it numbers are written through Intl in the Theme's locale. |
| `error` | `string` |  |  | An error you already have: the thumb ring and the fill turn the danger colour and the message shows under the slider and is announced. |
| `name` | `string` |  |  | Form field name: a hidden input carries the value in a <form>. A form reset brings back defaultValue; when disabled it is not submitted. |
| `length` | `number \| string` |  |  | The track's height when vertical: px as a number, or any CSS length. Left out, a vertical slider fills its container's height (160px when the container gives none). |
| `labels` | `{ name?: string; markValue?: string }` |  |  | Replaces the words the slider writes itself: `name` ("Value", the accessible name when there is no label) and `markValue` ("{value}, {mark}"). |
| `ref` | `Ref<HTMLDivElement>` |  |  | Goes to the root <div>. |
| `...rest` | `attributes` |  |  | Any other attribute (id, data-*, aria-*) goes to the root <div>; aria-label and aria-describedby go to the slider itself. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-readonly` | `readOnly` is on |
| `data-invalid` | `error` is set |
| `data-dragging` | the thumb is held under a pointer (a drag, or a press on the track until it is let go) |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `md` `lg` | never; md by default |
| `data-orientation` | `horizontal` `vertical` | never; horizontal by default |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-slider-track-thickness` | 3px, 4px or 6px by size | The track's thickness |
| `--ts-slider-track-fill` | `--ts-ink` at 48% (40% in dark mode) | The track's colour where the value has not filled it |
| `--ts-slider-value-fill` | `--ts-accent` (with an error: `--ts-danger`) | The filled part of the track and the ticks it has passed |
| `--ts-slider-radius` | fully round | The track's corners |
| `--ts-slider-thumb-size` | 18px, 22px or 26px by size (on touch 24px, 28px or 32px); its target stays 44px or more | The thumb's width and height |
| `--ts-slider-thumb-fill` | `--ts-surface` | The thumb's face |
| `--ts-slider-thumb-border` | 2px | The thickness of the thumb's ring |
| `--ts-slider-thumb-line` | `--ts-accent` (with an error: `--ts-danger`) | The colour of the thumb's ring |
| `--ts-slider-thumb-radius` | fully round | The thumb's corners |
| `--ts-slider-mark-size` | 6px | The length of each tick under the track |
| `--ts-slider-mark-fill` | `--ts-ink` at 50% | The ticks the value has not passed |
| `--ts-slider-tag-fill` | `--ts-ink` | The value tag's background |
| `--ts-slider-tag-ink` | `--ts-bg` | The value tag's text |

## Presets

| Preset | Values |
|---|---|
| Vertical | `orientation="vertical" label="Level" tag="always"` |
| Large, tag always | `size="lg" tag="always" label="Brightness"` |

## States

`default`, `focus`, `dragging`, `disabled`, `error`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the thumb (not when disabled). |  |
| ArrowRight / ArrowUp | One step up; with snap "marks", the next mark. In right to left ArrowLeft is the one that adds, ArrowRight takes away. |  |
| ArrowLeft / ArrowDown | One step down; with snap "marks", the mark before. |  |
| PageUp / PageDown | A tenth of the range up or down (or `largeStep`), at least one step; with snap "marks", to the mark nearest that far on. |  |
| Home / End | To `min` or `max` (with snap "marks", the first or the last mark). |  |

## Screen readers

One slider (role slider) named by `label`, else `aria-label`, else "Value". It says its value through `formatValue` as aria-valuetext (on a labelled mark without `formatValue`: "50, Half"), with aria-valuemin, aria-valuemax, aria-valuenow and aria-orientation. `readOnly` is aria-readonly, `disabled` aria-disabled and out of the Tab order, `error` aria-invalid with the message read as its description (a hint is read the same way). The label row's readout, the tag and the mark labels are hidden from screen readers: the slider says the value itself.

## Changelog

- 0.1.0 (2026-12-04), accessibility: The part of the track the value has not filled is drawn in ink at 48% (40% in dark mode), as Switch's off track is, so the track stands at 3:1 or more against the page in every preset; it was the second surface, which some presets drew close to the page. `--ts-slider-track-fill` still overrides it.
- 0.1.0 (2026-11-30), changed: The record types `step` as a number or "any", which the slider always took, and lets a `marks` list hold a null entry, which it always left out. Nothing in the component changed.
- 0.1.0 (2026-11-30), added: First version of Slider.

## Related

- [Range Slider](/docs/components/range-slider): Dual-thumb range with a histogram behind the track that lights up inside the selected range, so people see how much their filter keeps.
- [Stepper](/docs/components/stepper): Increment/decrement with odometer digits.
- [Rating](/docs/components/rating): Stars that fill to the pointer in half steps; click commits, leaving reverts.
