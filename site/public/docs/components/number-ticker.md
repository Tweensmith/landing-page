# Number Ticker

Free · Display, Numbers · React (web) · since 0.1.0

Animated number whose digits are physical wheels: pass `value` and each column springs on an endless 0–9 reel keyed by place value.

In carry mode it travels the true distance like a mechanical counter (9 → 0 carries the next wheel), or it takes the shortest path. Columns start from the right like a carry, smear with a vertical motion blur proportional to their speed, new thousands separators and digits grow in, and compact units roll (999.9K → 1.0M). Up and down changes flash an arrow and a tint (inverted or neutral when up is bad). Formats via Intl, inherits any font size, announces the settled value once, cuts straight to the value under reduced motion. `demo` shows it on a live crowdfunding launch page.

## When to use it

<NumberTicker value={n} format="currency" label="Raised so far" /> for any figure that changes in place: totals, prices, counts, KPIs. It inherits font size and weight, so the same component sits in a 13px table cell or a 96px hero. Format with `format` (integer, decimal, currency, compact, compact-currency, percent), `decimals`, `currency`, `locale`, or raw Intl.NumberFormat `options`; add units with `prefix` / `suffix`. Use carry mode for totals that only grow, `direction="shortest"` for values that wander (prices, rates); set `cueTone="inverted"` where up is bad (a cost) or `"neutral"`, or `cue={false}`. Give it a `label`; set `announce` on the one figure a screen reader should hear change (it speaks the settled value once). `Ticker` is the same component under its older name.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/number-ticker/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/page.jsx`, `components/_shared/icons.jsx`, `components/_shared/art.jsx`, `components/_shared/chart.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "number-ticker" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/number-ticker.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { NumberTicker } from "./components/number-ticker";

<Theme preset="tweensmith" mode="dark">
  <h2 style={{ fontSize: 48 }}>
    <NumberTicker value={raised} format="currency" currency="EUR" locale="de-DE" label="Raised so far" announce />
  </h2>
  
  <NumberTicker value={monthlyCost} format="currency" decimals={0} suffix=" /mo" direction="shortest" cueTone="inverted" label="Monthly cost" />
  
  <NumberTicker value={distance} options={{ style: "unit", unit: "kilometer", maximumFractionDigits: 1 }} />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `value` | `number \| null` | `0` | 0 to 2500000$, step 0.01 | The number to show. Changing it rolls the wheels to the new value. null shows the loading placeholder. |
| `format` | `"integer" \| "decimal" \| "currency" \| "compact" \| "compact-currency" \| "percent"` | `"integer"` |  | How the number is formatted (percent expects a fraction: 0.42 → 42%). |
| `direction` | `"carry" \| "shortest" \| "direct"` | `"carry"` |  | Which way the digits roll: carry, shortest, direct. |
| `blur` | `number` | `1` | 0 to 2, step 0.1 | Motion blur |
| `stiffness` | `number` | `170` | 60 to 600, step 10 | Stiffness |
| `damping` | `number` | `22` | 8 to 60, step 1 | Damping |
| `stagger` | `number` | `45` | 0 to 120ms, step 5 | Carry stagger |
| `cue` | `boolean` | `true` |  | Flash an up / down arrow and tint beside the number when the value changes. Space for the arrow is kept at all times (about half a character), so nothing shifts; turn it off for a number set inside a sentence. |
| `cueTone` | `"default" \| "inverted" \| "neutral"` | `"default"` |  | Colour of the up/down flash: default paints up green and down red; inverted paints up red (a cost, a latency); neutral uses the accent for both. |
| `countUp` | `boolean` | `false` |  | Count up on view |
| `live` | `boolean` | `true` |  | Live pledges |
| `interval` | `number` | `1600` | 600 to 4000ms, step 100 | Pledge interval |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` |  | Only with `demo`: font size of the board's hero total, sm 56px, md 84px, lg 104px; it still shrinks to fit a narrow board. A number sets it in px exactly. The ticker itself inherits its font size from its parent. |
| `demo` | `boolean` | `false` |  | Show the launch-day board (live pledges, reward table) instead of a single number. Leave off in real UI. `live`, `interval` and `size` only apply to it. |
| `decimals` | `number` |  |  | Fraction digits. Defaults per format (decimal and currency 2, percent 1, compact 1 above 1,000). With the default "integer" format a value that has a fraction keeps up to two places; pass 0 to round. |
| `currency` | `string` | `"USD"` |  | ISO currency code for currency formats. |
| `locale` | `string` |  |  | BCP 47 locale for separators and symbols (digits stay Latin). Default: the locale of the nearest <Theme> ("en-US" when none sets one). |
| `options` | `Intl.NumberFormatOptions` |  |  | Raw Intl options merged over the format's own, e.g. { style: "unit", unit: "kilometer" } or { signDisplay: "always" }. |
| `prefix` | `string \| ReactNode` |  |  | Text before the number ("~", "Up to "). Strings are included in what screen readers hear. |
| `suffix` | `string \| ReactNode` |  |  | Text after the number (" /mo", " users"). Sits right after the digits; the up/down arrow goes after it. |
| `cuePosition` | `"end" \| "start"` | `"end"` |  | Which side the arrow sits on (start for right-aligned table cells). |
| `from` | `number` | `0` |  | With countUp, the number it counts up from when it scrolls into view. |
| `label` | `string` |  |  | What the number is ("Raised so far"). Read before the value by screen readers. |
| `announce` | `boolean` | `false` |  | Speak changes in a polite live region: the settled value once (about 0.9s after it stops changing), never the frames in between. |
| `announceEvery` | `number` | `0` |  | Minimum ms between announcements, for values that change all the time (a live total). |
| `loading` | `boolean` | `false` |  | Show a placeholder bar instead of the number. |
| `placeholder` | `number` | `3.2` |  | Width of the loading placeholder in em. |
| `ref` | `Ref<HTMLSpanElement>` |  |  | The number's root span. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <span>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<span>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-loading` | `loading` is on: the placeholder bar shows |
| `data-empty` | `value` is null and not loading: the placeholder bar shows |

## Presets

| Preset | Values |
|---|---|
| Mechanical counter | `direction="carry" blur=1.6 stiffness=120 damping=20 stagger=75` |
| Snappy, shortest path | `direction="shortest" blur=0.4 stiffness=420 damping=34 stagger=15` |
| Million moment | `value=999640 format="compact-currency" interval=1100` |
| Count up on view | `countUp=true live=false` |
| Percent of goal | `format="percent"` |
| Quiet | `cue=false blur=0 size="sm" interval=2600` |

## States

`default`, `loading`, `empty`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves through + Pledge, + Studio order, Refund and Pause (or Resume); the number itself is not a stop. | the `demo` board |
| Enter / Space | Adds a pledge, adds a studio order, refunds one pledge, or pauses and resumes the live stream; the totals roll to their new values. | the `demo` board |

## Screen readers

The rolling digits are hidden from screen readers; a visually hidden copy reads `label` then the formatted value (with string `prefix` and `suffix`), or "loading". In a right-to-left page the digits still read left to right. With `announce` that copy is a polite, atomic status region that speaks the settled value once, about 0.9s after it stops changing, never the frames in between; `announceEvery` spaces announcements further apart. The up/down cue is decoration and is not read.

## Changelog

- 0.1.0 (2026-12-04), motion: A digit's wheel asks the browser for a layer of its own (`will-change: transform`) only while it turns, and gives it back when it comes to rest; it held one for as long as it was on the page. A page with many resting tickers keeps less memory. The turn itself is unchanged.
- 0.1.0 (2026-12-02), fixed: Under React's StrictMode in development, a number that grew by a digit left its new leading digits blank. They now roll in as they do in a production build.
- 0.1.0 (2026-11-28), changed: The number carries data-loading while loading and data-empty when it has no value, its promised names are listed in a styling field, and the words read to screen readers ("loading", and the label before the value) can come from a Phrasebook.
- 0.1.0 (2026-11-28), fixed: In a right-to-left page the digits keep their left-to-right order, and the up/down arrow sits at the end the space is kept for, not over the digits.
- 0.1.0 (2026-11-25), fixed: In the sample, the row of buttons keeps each label on one line on phones 360px wide and up; narrower than that, the row wraps as a whole.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel, except one that went down a half pixel so its text stays on one line.
- 0.1.0 (2026-11-23), motion: A digit or separator slot animates its width as it arrives or leaves, so the text around the number moves with it; the digits themselves roll by transform.
- 0.1.0 (2026-11-20), added: First version of Number Ticker.
