# Date Field

Free · Forms, Pickers · React (web) · since 0.1.0

A date someone types, part by part, in the order their language writes it, with the calendar one press away for a date they need to find.

Each part is a spinbutton whose digits roll in the direction of the step; a picked or pasted date rolls every part that changes, together, once; a day past its month's end comes to rest on the last day and one line says why.

## When to use it

Use for a date someone already knows and wants to type: a date of birth, an expiry date, a due date, a date written on a document. The calendar button opens the kit's Date Picker in a Popover for a date they need to find; `calendar={false}` drops both (a date of birth rarely needs one). For a calendar that is always shown, or for a start and end, use Date Picker. The parts follow the Theme's locale (or `locale`): day, month and year in that language's order and with its separators and digits; `month="short"` writes the month as the locale's short name and still takes it typed by number or by its first letters. Each part takes digits and moves on by itself when another digit could not fit (a 4 in the day goes on, a 1 waits); the locale's separator keys (/ . - and space) move on too. The year wants all four digits: a two-digit year is never guessed, and the field says so when it is left at two. A day past its month's end (31, then February) is kept as typed until the field is left or the year is whole, then comes to rest on the last day with one line saying why. Value: `value` + `onChange` (controlled) or `defaultValue`, always an ISO "YYYY-MM-DD" string or null while the date is unfinished; `onChange(value, { segment, how })` says which part changed ("day", "month", "year" or "all") and how ("typed", "stepped", "picked", "settled", "pasted", "cleared" or "reset"). A `value` that is not a date the field can read (undefined, null, "", a malformed string, an impossible day, an invalid Date) shows the empty field. A controlled field keeps what the reader typed while `value` stays what it was, and takes a new `value` from outside in place of a half-typed date, without calling onChange. `min`, `max` ("YYYY-MM-DD") and `isDateDisabled(date, iso)` limit the calendar and, typed, show a line with the range written in the locale; the value is still reported so the app decides. `error` (your own message) wins over the field's lines; `invalid` marks it without a message. `name` puts the ISO value in a form through a hidden input; `required` is carried by a stand-in input, so the form's own validation stops a submit while the date is empty or unfinished, says "Enter a date." and puts focus in the first empty part; a form reset brings back `defaultValue`. Enter in a part submits the form around it. `clearable` adds a clear button while there is a date. Paste a date in ISO form or in the locale's own numeric form into any part to fill all three; anything else is refused with one line and nothing changes; copy gives the date as shown. Right to left the parts keep the order Intl gives and the left and right arrow keys move the way the parts are drawn; digits typed in Latin or in the locale's own script are both taken, and shown in the locale's digits. On touch every part and button is a 44px target, and each part opens the phone's number pad. `labels` replaces the words it writes: name, day, month, year, dayPlaceholder, monthPlaceholder, yearPlaceholder, empty, openCalendar, calendar, clear, settled, settledAnyYear, yearDigits, incomplete, required, between, from, until, unavailable and pasteRefused (`settled` and `settledAnyYear` are { one, other } and get {month} and {number}; `between` gets {start} and {end}, `from` {start}, `until` {end}, `unavailable` {date}); the calendar inside keeps its own words. A Phrasebook on <Theme> fills the rest.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/date-field/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`, `components/_shared/track.js`, `components/popover/index.jsx`, `components/_shared/overlay.jsx`, `components/date-picker/index.jsx`, `components/_shared/media.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "date-field" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/date-field.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { DateField } from "./components/date-field";

<Theme preset="tweensmith" mode="dark">
  <DateField
    label="Date of birth"
    name="birth"
    calendar={false}
    required
    max={todayIso}
    value={birth}
    onChange={(value) => setBirth(value)}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `"Date"` |  | Label |
| `hint` | `string` | `""` |  | Hint |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `month` | `"numeric" \| "short"` | `"numeric"` |  | Month |
| `calendar` | `boolean` | `true` |  | Calendar button |
| `clearable` | `boolean` | `false` |  | Clear button |
| `weekStartsOn` | `1 \| 0` | `1` |  | Week starts on |
| `spring` | `"snappy" \| "settle" \| "soft"` | `"snappy"` |  | Roll spring |
| `required` | `boolean` | `false` |  | Required |
| `invalid` | `boolean` | `false` |  | Invalid |
| `disabled` | `boolean` | `false` |  | Disabled |
| `readOnly` | `boolean` | `false` |  | Read only |
| `demo` | `boolean` | `false` |  | Sample content |
| `value` | `string \| null` |  |  | Controlled value, "YYYY-MM-DD" or null. Pass it with onChange. A value that is not a real day reads as the empty field. |
| `defaultValue` | `string \| null` |  |  | Starting value when uncontrolled, "YYYY-MM-DD"; also what a form reset brings back. |
| `onChange` | `(value: string \| null, detail: { segment: "day" \| "month" \| "year" \| "all"; how: "typed" \| "stepped" \| "picked" \| "settled" \| "pasted" \| "cleared" \| "reset" }) => void` |  |  | Called when the value changes: the ISO date once it is whole and real, null when it stops being whole. Not called for a change that came in through `value`. |
| `error` | `string` |  |  | Your own message: shown under the box in place of the field's own lines, and the box turns the danger colour. |
| `min` | `string` |  |  | The first day that can be chosen, "YYYY-MM-DD": days before it are off in the calendar, and a typed day before it shows a line with the range. |
| `max` | `string` |  |  | The last day that can be chosen, "YYYY-MM-DD", the same way. |
| `isDateDisabled` | `(date: Date, iso: string) => boolean` |  |  | Return true for a day that cannot be chosen (a weekend, a holiday): off in the calendar, and a line when typed. |
| `locale` | `string` |  |  | A BCP 47 locale for the parts' order, separators, digits and month names, and the calendar. Defaults to the Theme's locale. |
| `name` | `string` |  |  | Form field name: a hidden input carries the ISO value (empty while unfinished). Not submitted when disabled. |
| `labels` | `{ name?: string; day?: string; month?: string; year?: string; dayPlaceholder?: string; monthPlaceholder?: string; yearPlaceholder?: string; empty?: string; openCalendar?: string; calendar?: string; clear?: string; settled?: string \| { one?: string; other: string }; settledAnyYear?: string \| { one?: string; other: string }; yearDigits?: string; incomplete?: string; required?: string; between?: string; from?: string; until?: string; unavailable?: string; pasteRefused?: string }` |  |  | Replaces the words the field writes; see usage for each key and its placeholders. |
| `ref` | `Ref<HTMLDivElement>` |  |  | Goes to the root <div> (the element that holds the label, the box and the message line). |
| `...rest` | `attributes` |  |  | Any other attribute (id, data-*, onFocus, onBlur) goes to the root <div>; aria-label names the field when it has no label. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-readonly` | `readOnly` is on |
| `data-invalid` | the field is marked wrong: a line shows under the box, `error` is set, or `invalid` is on |
| `data-error` | an error line shows under the box (`error`, or one of the field's own) |
| `data-open` | the calendar is open |
| `data-empty` | no part holds anything |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `md` `lg` | never; md by default |
| `data-month` | `numeric` `short` | never; numeric by default |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-date-field-fill` | `--ts-surface` | The box's background |
| `--ts-date-field-line` | `--ts-line` | The box's line at rest (hover, focus and error keep the field family's rings) |
| `--ts-date-field-radius` | `--ts-radius-md` | The box's corners |
| `--ts-date-field-height` | 34px, 48px or 52px by size (on touch 44px, 52px or 52px), times --ts-size | The box's height |
| `--ts-date-field-segment-fill` | `--ts-accent` | The part that has focus |
| `--ts-date-field-segment-ink` | `--ts-accent-ink` | The digits of the part that has focus |
| `--ts-date-field-placeholder-ink` | `--ts-ink2` | An empty part's placeholder |

## Presets

| Preset | Values |
|---|---|
| Date of birth | `label="Date of birth" calendar=false required=true hint="As it appears on your ID."` |
| Month as a word | `label="Due date" month="short" clearable=true` |

## States

`default`, `focus`, `open`, `error`, `disabled`, `empty`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves through the parts, then the clear button and the calendar button. |  |
| Character | A digit types into the part and moves on when no other digit could fit; a separator (/ . - space) moves on; with month "short", letters pick the month by its name. |  |
| ArrowUp / ArrowDown | One more or one less, wrapping within the part (the day within its month when the month is known). An empty part starts at its first or last value; the year starts at this year. |  |
| PageUp / PageDown | A larger step: a week of days, three months, ten years. |  |
| Home / End | The part's first or last value (the year's come from `min` and `max`). |  |
| ArrowLeft / ArrowRight | The part before or after, the way the parts are drawn (right to left, ArrowLeft goes on). |  |
| Backspace | Clears the part; on an empty part, steps back to the one before. |  |
| Delete | Clears the part. |  |
| Enter | Submits the form around the field. |  |
| Escape | Closes the calendar without a change, back on the calendar button. |  |

## Screen readers

A group named by `label` (else `aria-label`, else "Date") holding one spinbutton per part, named "Day", "Month" and "Year", each with aria-valuenow, aria-valuemin and aria-valuemax; aria-valuetext says the whole date in words once it is whole ("Friday, 12 March 2027"), else the part's own value, or "Empty". The hint, error or note line is each part's description and is read in a live region (assertive for an error). `required`, `readOnly`, `disabled` and an error are set on every part. The calendar button is named "Open calendar" and says whether the calendar is open; the calendar is a dialog named by the field's label, and the Date Picker inside speaks for itself.

## Changelog

- 0.1.0 (2026-12-01), changed: With a mouse too, the calendar in the popover is one card, not a padded card inside the popover's padded card: the calendar gives up its own padding and edge and the popover is 312px wide (it was 344px). The days keep their size and place. On a phone or a touch screen nothing changed.
- 0.1.0 (2026-12-01), fixed: On a phone or any touch screen the calendar's days are 44px wide (they were 40px, under the size a finger needs). The calendar sat as a padded card inside the popover's padded card; on a small screen it now gives up its own padding and edge, so the popover is its one card. With a mouse on a wide screen nothing changed. On a screen 320px wide the days are 39px: seven of 44px do not fit.
- 0.1.0 (2026-11-30), added: First version of Date Field.

## Related

- [Date Picker](/docs/components/date-picker): Single-date or range calendar with one or two months.
- [Range Slider](/docs/components/range-slider): Dual-thumb range with a histogram behind the track that lights up inside the selected range, so people see how much their filter keeps.
- [Slider](/docs/components/slider): One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.
