# Date Picker

Free · Forms, Pickers · React (web) · since 0.1.0

Single-date or range calendar with one or two months.

Months slide in the direction you travel, the range band follows the pointer before you commit, and the header counts the days (or nights). Takes a value, works in a form, formats through Intl.

## When to use it

Use `mode="range"` for stays, bookings and reporting periods, `single` for one day. Pass `value` + `onChange` (or `defaultValue`): range mode takes { start, end }, single mode a date; dates may be Date objects or "YYYY-MM-DD" strings, and onChange(next, iso) gives both. With no value nothing is selected. Bound what can be picked with `disablePast` (on by default), `min`, `max` and `isDateDisabled`. In a form give it `name` (range mode posts `${name}Start` and `${name}End`, as "YYYY-MM-DD") and `required`; show a server message with `error`. Dates and weekday names follow `locale` (the Theme's by default) or your `formatDate`; set `unit` ("night" for stays) or `formatCount` for the count, and any wording through `labels` (emptyRange, emptySingle, pickStart, pickEnd, chooseOne, range, rangeOpen, dayCount, nightCount, unitCount, preview, confirm, today, daysAgo, daysAway, clear, previousMonth, nextMonth, withMark, startMark, endMark, selectedMark, todayMark, requiredRange, requiredSingle); a Phrasebook on <Theme> fills the rest. Give it `aria-label` when no heading names it. Arrow keys, PageUp/PageDown and Home/End move focus; Enter or Space picks. In a right-to-left page the calendar mirrors: the first month and the first day of the week are on the right, the band runs leftward from the start day, the previous-month arrow is on the right and points right, and the left and right arrow keys and a sideways swipe follow the screen (the left arrow moves to the next day). It is an inline calendar: to open it from a field, put it in a Popover.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/date-picker/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "date-picker" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/date-picker.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { DatePicker } from "./components/date-picker";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [stay, setStay] = useState<{ start: Date | null; end: Date | null }>({ start: null, end: null });

<form onSubmit={book}>
  <DatePicker
    aria-label="Stay dates"
    value={stay}
    onChange={(next) => setStay(next)}
    unit="night"
    max="2027-12-31"
    isDateDisabled={(d, iso) => soldOut.has(iso)}
    name="stay"   /* posts stayStart and stayEnd */
    required
    error={serverError}
  />
</form>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `mode` | `"range" \| "single"` | `"range"` |  | Mode |
| `months` | `number` | `2` | 1 to 2, step 1 | Months shown |
| `weekStartsOn` | `0 \| 1` | `1` |  | Week starts |
| `cell` | `number` | `40` | 32 to 52, step 1 | Cell size |
| `disablePast` | `boolean` | `true` |  | Block days before today. |
| `startOffset` | `number` | `-1` | -1 to 30, step 1 | Start (days from today, −1 none) |
| `length` | `number` | `5` | 0 to 21, step 1 | Length |
| `unit` | `string` | `"day"` |  | Word for the count under a range ("night" for stays). "day" and "night" are written through labels.dayCount and labels.nightCount (so a Phrasebook translates them); any other word through labels.unitCount, pluralised with s. |
| `required` | `boolean` | `false` |  | A form will not submit until a day (range mode: both ends) is picked; the picker then shows labels.requiredSingle / requiredRange and takes focus. |
| `readOnly` | `boolean` | `false` |  | The value shows and months can be browsed, but no day can be picked or cleared. |
| `disabled` | `boolean` | `false` |  | Not focusable, dimmed, left out of FormData, every button inert. |
| `demo` | `boolean` | `false` |  | Gallery sample: booking wording (check-in, check-out). The gallery also sets startOffset 3 and unit "night". Leave off in real UI. |
| `value` | `{ start?: Date \| string \| null; end?: Date \| string \| null } \| Date \| string \| null` |  |  | Controlled value. Range mode: { start, end } (end null while picking). Single mode: a date, or { start }. Dates are Date objects or "YYYY-MM-DD" strings. Pass it with onChange; leave undefined to let the picker keep its own. |
| `defaultValue` | `{ start?: Date \| string \| null; end?: Date \| string \| null } \| Date \| string` |  |  | Starting value when uncontrolled. A form reset returns to it. Leave it out for no selection. |
| `onChange` | `(next: { start: Date \| null; end: Date \| null }, iso: { start: string \| null; end: string \| null }) => void` |  |  | (next: { start: Date \| null, end: Date \| null }, iso: { start: string \| null, end: string \| null }) => void, on every pick, Clear and form reset. iso holds the same days as "YYYY-MM-DD". |
| `month` | `Date \| string` |  |  | Controlled first month in view (any day of it). Pass with onMonthChange. |
| `defaultMonth` | `Date \| string` |  |  | First month in view when uncontrolled. Defaults to the month of the value, else of today. |
| `onMonthChange` | `(iso: string, detail: { date: Date }) => void` |  |  | (iso: string, { date }) => void with the first day of the new first month, when the arrows, a swipe or keyboard focus turns the page. |
| `min` | `Date \| string` |  |  | Earliest day that can be picked. |
| `max` | `Date \| string` |  |  | Latest day that can be picked; the next-month arrow stops there. |
| `isDateDisabled` | `(date: Date, iso: string) => boolean` |  |  | (date: Date, iso: string) => boolean: true blocks that day (struck through, skipped by Enter). |
| `today` | `Date \| string` |  |  | The day treated as today (dot, past days, "Today"). Defaults to the browser's own date; set it for tests or another time zone. A server cannot know the reader's day, so on a server-rendered page with no `today` the calendar keeps its place, hidden, and appears as soon as the page has loaded; give `today` from the server to have it in the first HTML. |
| `locale` | `string` |  |  | BCP 47 locale for month, day and weekday names ("fr-FR", "ja-JP"). Default: the locale of the nearest <Theme> ("en-US" when none sets one). English locales show two-letter weekdays. |
| `formatDate` | `(date: Date, kind: "short" \| "medium" \| "long" \| "month" \| "weekday" \| "weekdayLong") => string \| undefined` |  |  | (date: Date, kind: "short" \| "medium" \| "long" \| "month" \| "weekday" \| "weekdayLong") => string, to replace any formatted date; return undefined to keep the Intl one. "medium" is the picked date in the header ("Thu, Dec 10, 2026"); "long" is what a screen reader is given there and each day's name. |
| `formatCount` | `(n: number) => string` |  |  | (n: number) => string for the count under a range, replacing labels.dayCount / nightCount / unitCount; it wins over `labels` and a Phrasebook. |
| `labels` | `Partial<{ emptyRange: string; emptySingle: string; pickStart: string; pickEnd: string; chooseOne: string; range: string; rangeOpen: string; dayCount: string \| { one: string; other: string }; nightCount: string \| { one: string; other: string }; unitCount: string \| { one: string; other: string }; preview: string; confirm: string; today: string; daysAgo: string \| { one: string; other: string }; daysAway: string \| { one: string; other: string }; relative: (days: number) => string; clear: string; previousMonth: string; nextMonth: string; withMark: string; startMark: string; endMark: string; selectedMark: string; todayMark: string; requiredRange: string; requiredSingle: string }>` |  |  | Words the picker writes or announces, for translation; pass only the ones you change and a Phrasebook on <Theme> fills the rest. Headings: emptyRange ("Add dates"), emptySingle ("Pick a date"), range ("{start} – {end}"), rangeOpen ("{start} – ?"). Lines under them: pickStart ("Pick a start date"), pickEnd ("Pick an end date"), chooseOne ("Choose one day"), the range's length dayCount / nightCount / unitCount ({ one: "{number} day", other: "{number} days" }; unitCount has {unit}), preview ("{length} · {confirm}") with confirm ("pick to confirm") while the band follows the pointer, and in single mode today ("Today"), daysAgo and daysAway ({ one: "{number} day ago" … }). Buttons: clear ("Clear"), previousMonth, nextMonth. A day's name for screen readers: withMark ("{label}, {mark}") with startMark, endMark, selectedMark, todayMark. Messages: requiredRange, requiredSingle. The older relative: (days) => string still writes the single-mode line when you pass it. |
| `name` | `string` |  |  | Form field name. Single mode posts the day as "YYYY-MM-DD" under it; range mode posts `${name}Start` and `${name}End` (empty while unset). |
| `startName` | `string` |  |  | Range mode: field name of the start day, instead of `${name}Start`. |
| `endName` | `string` |  |  | Range mode: field name of the end day, instead of `${name}End`. |
| `id` | `string` |  |  | id of the root group. The root is role="group": name it with aria-label (or aria-labelledby) when no visible heading does; aria-describedby is kept and the error message's id is added to it while one shows. |
| `error` | `string` |  |  | A message you already have (for example from the server), shown under the calendar with a red outline until you clear it. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root. ref.current.focus() moves focus to the day a keyboard user would land on (the selected or focused day, else the first open day shown). |
| `...rest` | `attributes` |  |  | Any other attribute (data-*, aria-*, event handlers) goes to the root, a <div> with the role group, and so do className and style, merged with the root's own. |

## Styling

Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<div>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | On | When |
|---|---|---|
| `data-disabled` | the root | `disabled` is on |
| `data-readonly` | the root | `readOnly` is on |
| `data-invalid` | the root | a message shows under the calendar (`error`, or the required message after a blocked submit) |
| `data-selected` | each day (its `<button>`) | the day is the picked day, or in the picked range (its start, its end and the days between; not the span previewed while picking) |
| `data-current` | each day (its `<button>`) | the day is today (the `today` prop, else the real date) |
| `data-disabled` | each day (its `<button>`) | the day cannot be picked (before `min`, after `max`, in the past with `disablePast`, blocked by `isDateDisabled`, or the whole picker is disabled) |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-date-picker-fill` | `--ts-surface` | The calendar's background |
| `--ts-date-picker-radius` | `--ts-radius-lg` + 2px | The calendar's corners |
| `--ts-date-picker-line` | `--ts-line` | The calendar's edge (while a message shows, the edge is the danger colour instead) |
| `--ts-date-picker-range-fill` | `--ts-accent` at 16% | In range mode, the band behind a picked range, from its start day to its end day (the lighter band previewed while picking keeps its own colour) |

## Presets

| Preset | Values |
|---|---|
| Single date | `mode="single" months=1` |
| Compact | `months=1 cell=34` |
| Empty | `startOffset=-1` |

## States

`default`, `focus`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab / Shift+Tab | Moves through Clear (shown once a day is picked), Previous month, Next month, then one day of the calendar: the day last focused, else the first day that can be picked. Tab from that day leaves the picker. A month button that cannot go further is disabled and skipped; with `disabled` nothing in the picker takes focus. |  |
| ArrowLeft / ArrowRight | Moves to the day before or after. Right to left the two swap: ArrowLeft is the next day. | on a day |
| ArrowUp / ArrowDown | Moves to the same weekday a week before or after. | on a day |
| Home / End | Moves to the first or last day of the week. | on a day |
| PageUp / PageDown | Moves to the same day in the month before or after, or to that month's last day when it is shorter (31 January to 28 February). | on a day |
| ArrowLeft / ArrowRight / ArrowUp / ArrowDown / Home / End / PageUp / PageDown | A move past the first or last day that can be picked (`min`, `max`, `disablePast`) stops on that day, and a move into a month that is not showing slides to it. A day `isDateDisabled` switches off does not take focus: a move that would land on one carries on to the next day that can be picked. Arrows keep going the same way, a day at a time or a week at a time on the same weekday; Home and End stop at the first or last day of that week that can be picked; PageUp and PageDown take the nearest such day of the month they land in. With none to reach, focus stays where it is. | on a day |
| Enter / Space | Picks the focused day. In range mode the first pick is the start and a later day picked second is the end; a pick once the range is whole, or on or before the start, starts again from that day. With `readOnly` the arrow keys still move focus and these two pick nothing. | on a day |
| Enter / Space | Removes the pick and moves focus to the day that takes Tab. | on Clear |
| Enter / Space | Shows the month before or after; focus stays on the button. A button that cannot go further after the press turns disabled and hands focus to the other month button. | on Previous month or Next month |

## Screen readers

A group with no name of its own: name it with `aria-label` or `aria-labelledby`. The error line is its description while one shows. The header is a polite live region: it reads the picked date in full ("Thursday, December 10, 2026", where the eye gets "Thu, Dec 10, 2026") or the range, and the line under it, which is the count of days or what to do next ("Pick an end date"), and while a range is half picked each move reads the range it would make. Each month is a grid named by its month and year ("December 2026") with the weekdays as column headers read in full ("Monday"). Each day is a button named by its whole date and then what applies: "today", "start", "end", or "selected" in single mode ("Tuesday, December 1, 2026, today"); today's button is also `aria-current="date"`. A picked start or end day is pressed, and its cell and the cells between the two are selected; a day that cannot be picked is disabled. Clear, Previous month and Next month are named buttons, and a month button that cannot go further is disabled. An error, yours or the one `required` shows, is an alert. `disabled` marks the group and its grids aria-disabled; `readOnly` marks the grids aria-readonly.

## Changelog

- 0.1.0 (2026-12-04), accessibility: Today's day button carries `aria-current="date"`, so a screen reader that reports the current date says so as well as reading "today" in the name. Nothing you see changed.
- 0.1.0 (2026-12-01), changed: The header shows a picked date in a short form, "Thu, Dec 10, 2026", on one line; the long form wrapped onto two or three lines in a one-month calendar and the header changed height from date to date. A screen reader is still given the date in full. `formatDate` is asked for a new kind, "medium", for that text (it was asked for "long"): return undefined for it to keep ours. Clear's side padding went from 10px to 6px to give the date room.
- 0.1.0 (2026-12-01), changed: While a range is being previewed the line under the heading reads "27 nights · pick to confirm"; it read "click to confirm", which did not fit someone moving the band with the arrow keys. The new words are slightly narrower, so no layout changed. Your own `labels.confirm`, or a Phrasebook's, is used as before.
- 0.1.0 (2026-12-01), fixed: A key that would move focus onto a day `isDateDisabled` switches off did nothing you could see, and the next press jumped past it; PageUp or PageDown onto such a day dropped focus to the page. The move now carries on to the next day that can be picked: arrows keep going the same way, Home and End stop at the first or last usable day of the week, PageUp and PageDown take the nearest usable day of the month. With none to reach, focus stays where it is. With no days switched off nothing changed.
- 0.1.0 (2026-12-01), fixed: Two keyboard faults. Once the arrow keys had been used, Enter or Space on Previous month or Next month could move focus off the button onto a day, and one more press picked that day; focus now stays on the button, and it stays where it is when your app changes `month` too. Enter or Space on Clear dropped focus on the page; it now goes to the day that takes Tab. A month button that turns disabled as it is pressed hands focus to the other month button, and a key held down on a day picks nothing.
- 0.1.0 (2026-12-01), changed: The record now says what each key does and what a screen reader is told, written from pressing every key and reading what the picker reports. The component did not change.
- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: its state is typed `{ start: Date | null; end: Date | null }`, which is what `onChange` hands back. The component did not change.
- 0.1.0 (2026-12-01), changed: The card is as wide as its months and no wider. A one-month calendar on a desktop used to widen with a long header date (from 312px up to 450px), leaving an empty strip beside the month and changing width as a day was picked; now the date wraps there as it does on a phone. Two-month and phone-width calendars are drawn as before.
- 0.1.0 (2026-12-01), fixed: The date in the header wraps onto a second or third line when the calendar is too narrow for it, instead of running under Clear. This showed in a one-month calendar on a phone and inside Date Field's popover, most with a long date ("Wednesday, December 23, 2026") or a long language. A date that fits on one line is drawn as before.
- 0.1.0 (2026-11-30), fixed: A page that draws the date picker with no `today` no longer stops the build of a Next.js app that has Cache Components on (the setting a new app starts with). The picker read the clock while the server drew it, which Next.js refuses, and the server's day could differ from the reader's. Now the server, and the first drawing over its HTML, keep the picker's place with a hidden stand-in, and the calendar appears as soon as the page has loaded, on the reader's own day; it can be one row of days taller or shorter than the stand-in. With `today` given, and in an app drawn in the browser alone, nothing changes.
- 0.1.0 (2026-11-30), changed: Date Picker is now part of the free set, and its look and its left-to-right behaviour are unchanged. You can restyle it through the variables its record lists (fill, corners, edge, the range band), replace every word it writes or announces with `labels` or a Phrasebook (the range heading, the count, the screen-reader marks and the single-mode line are now entries too; an older `relative` function still works), and use it right to left: the grid, the band and the month arrows mirror, and the arrow keys and a swipe follow the screen. Day numbers and counts are written in the locale's own digits (Arabic in "ar-EG"; unchanged for English and other Latin-digit locales). The root carries `data-disabled`, `data-readonly` and `data-invalid`, and each day `data-selected`, `data-current` and `data-disabled`. In single mode a picked day one day ahead now reads "1 day away" (it read "1 days away"). In languages whose short weekday names are whole words (Arabic, Hebrew, Persian) the headers now use the one-letter names; the words overlapped.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Date Picker.

## Related

- [Date Field](/docs/components/date-field): A date someone types, part by part, in the order their language writes it, with the calendar one press away for a date they need to find.
- [Range Slider](/docs/components/range-slider): Dual-thumb range with a histogram behind the track that lights up inside the selected range, so people see how much their filter keeps.
- [Slider](/docs/components/slider): One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.
