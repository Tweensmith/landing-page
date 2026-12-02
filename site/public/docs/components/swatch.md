# Swatch

Free · Display, Colour · React (web) · since 0.1.0

One colour shown as a chip, with its name and its value beside or under it.

The value is a CSS colour: a hex, an rgb() or oklch(), a named colour, or one of your variables. It can print the value as you wrote it or what it comes to as hex, read from the page, so a variable shows its real colour in the current theme and mode. The chip keeps an edge of its own, so white on a white card is still seen, and a colour that is not solid shows a checker through it. With `copy` the whole swatch is a button: a press copies what is printed and a check lands on the chip in ink that reads on that colour. What is not a colour shows the checker alone.

## When to use it

Use to show a colour, not to choose one: a brand page, a list of tokens, a colour dot beside a label in a table or a chart's legend. `value` is a CSS colour: a hex, `rgb()`, `oklch()`, a named colour, `color-mix()`, or a variable such as `var(--ts-accent)` or one of your own. It is written into a style, so only what a colour is written with is let through (letters, digits, `# . , % / + - * ( )`, the colour and maths functions, 200 characters at most): a semicolon, a `url()`, a comment or `inherit` is refused, and once the page is live the browser is asked whether the text is a colour at all. What is refused, and what is not a colour, shows the checker alone, prints nothing, cannot be copied and carries `data-empty`. On a server a word that is not a colour is printed until the page is live. A variable that holds something other than a colour paints nothing. `name` is the word beside it. `detail` is what is printed after the name: `"value"` (the default) prints the value as you wrote it, `"hex"` prints what the colour comes to as six hex digits (eight when it is not solid; a fully clear colour prints as written), and `"none"` prints nothing. The hex is read from the painted chip once the page is live, so a variable prints its colour in the current theme. It is read again after every render of the swatch, when the Theme above changes its mode or preset, and when the system's colour scheme turns; a variable changed on some other element with no render is not seen. On a server and before the page is live it prints the value as written, so the text, and a copy button's name, change once on load. A colour outside sRGB is printed as the nearest sRGB hex. `layout="stacked"` puts a wide tile above the words, as on a paint card; `shape="circle"` makes the chip a dot. Sizes: the chip is 16, 24 or 40px, the tile 64, 88 or 120px wide; `--ts-swatch-width` sets a tile's width (`100%` fills a grid cell). With no name and no detail it is a chip alone, an image named by its value for a screen reader; give it an `aria-label` when the value alone means nothing ("Status: paid"). An `aria-label` on a swatch that has words makes the whole swatch one image with that name. Colour should not be the only thing that tells two things apart: keep a word beside it. `copy` makes the whole swatch one button that copies what is printed (the value as written when nothing is printed); `onCopy` is given the copied text, also when the press closed whatever held the swatch. An `onClick` of your own runs first, and calling `preventDefault()` in it stops the copy. It falls back to the older copy command where the clipboard is not allowed, and says so when both fail. With `copy` a hidden status message follows the button as a second element: count it in `:last-child` and `:nth-child` rules. On a touch screen a copy swatch is at least 44px each way, which makes a line of text it sits in 44px tall. `disabled` dims the swatch, and with `copy` it cannot be pressed. `labels` holds the phrases to translate. With `demo` the ref and the other attributes go to the wrapper around the six samples. It adds no margin, and in print the chip keeps its colour. The attributes and variables you can restyle with are listed under styling.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/swatch/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/swatch/core.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "swatch" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/swatch.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Swatch } from "./components/swatch";

<Theme preset="tweensmith" mode="dark">
  {/* a brand colour, copied on a press */}
  <Swatch name="Signal" value="#c8ff3d" copy />
  
  {/* a token: prints the colour the variable comes to in the current mode */}
  <Swatch name="Accent" value="var(--ts-accent)" detail="hex" copy />
  
  {/* paint cards */}
  <div style={{ display: "flex", gap: 16 }}>
    {brand.map((c) => <Swatch key={c.name} layout="stacked" name={c.name} value={c.hex} />)}
  </div>
  
  {/* a dot beside a label in a legend */}
  <Swatch shape="circle" size="sm" value={series.colour} name={series.label} detail="none" />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `detail` | `"value" \| "hex" \| "none"` | `"value"` |  | What is printed after the name: the value as written, what it comes to as hex (read from the page, so a variable follows the theme and mode), or nothing. |
| `layout` | `"inline" \| "stacked"` | `"inline"` |  | inline puts the words beside a small chip; stacked puts them under a wide tile. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Chip 16, 24 or 40px; stacked tile 64, 88 or 120px wide. |
| `shape` | `"rounded" \| "circle"` | `"rounded"` |  | The chip's shape. |
| `copy` | `boolean` | `false` |  | Make the swatch a button that copies what is printed. |
| `disabled` | `boolean` | `false` |  | Dims the swatch; with `copy` it also cannot be pressed. |
| `demo` | `boolean` | `false` |  | With no value: six of the theme's own colours. Gallery only. |
| `value` | `string` | `""` |  | A CSS colour: a hex, rgb(), hsl(), oklch(), a named colour, color-mix() or var(--your-variable). Text that holds anything a colour is not written with is refused. |
| `name` | `string` | `""` |  | The colour's name, printed beside or under the chip. |
| `labels` | `{ copy?: string, copyThis?: string, copied?: string, copiedValue?: string, failed?: string }` |  |  | The phrases for the tooltip and the screen reader. Defaults: Copy, "{copy} {what}" (the button's name: {what} is the name and the value), Copied, "{copied} {value}" (said after a copy), Copy failed. A Theme's Phrasebook can give them too; these win. |
| `onCopy` | `(text: string) => void` |  |  | Called with the text that was copied, also when the press removed the swatch. |
| `className` | `string` |  |  | Class on the root, beside the component's own. |
| `style` | `React.CSSProperties` |  |  | Style on the root. The variables under styling can be set here or on any element above. |
| `ref` | `Ref<HTMLElement>` |  |  | The root: a span, or the button with `copy`. With `demo`, the wrapper around the samples. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <span> (the <button> with `copy`). An `aria-label` of your own replaces the built one, and makes a swatch without `copy` one image with that name. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<span>`; a button when `copy` is on. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-empty` | there is no colour to show |
| `data-success` | for 1.6s after a copy |
| `data-error` | after a copy that failed |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `lg` | `md` |
| `data-layout` | `stacked` | `inline` |
| `data-shape` | `circle` | `rounded` |
| `data-copy` | present when on | off |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-swatch-gap` | 8px, 10px or 12px by size (stacked: 8px at every size) | Chip to words |
| `--ts-swatch-width` | 64px, 88px or 120px by size | The tile's width. Only with `stacked`. |
| `--ts-swatch-ink` | `--ts-ink` | The name's colour |
| `--ts-swatch-detail-ink` | `--ts-ink2` | The printed value's colour |
| `--ts-swatch-chip-radius` | `--ts-radius-sm`, at most 30% (stacked: `--ts-radius-md`) | The chip's corners; a circle (`shape` circle) stays round and does not read it |
| `--ts-swatch-chip-line` | `--ts-ink` at 16% | The chip's edge |

## Presets

| Preset | Values |
|---|---|
| Paint cards | `layout="stacked" detail="hex" copy=true` |
| Dots | `shape="circle" size="sm" detail="none"` |
| Tokens | `detail="value" copy=true` |

## States

`default`, `hover`, `focus`, `success`, `error`, `disabled`, `empty`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | With `copy`: moves to the swatch. Without it the swatch is not a stop. |  |
| Enter / Space | With `copy`: copies what is printed. |  |

## Screen readers

Without `copy` it is plain text, the name and what is printed, and the chip is hidden from a screen reader. A chip with no words, and any swatch you give an `aria-label`, is one image with that name; a `role` of your own is kept. A chip with no words and no colour has no role and no name. With `copy` it is a button named "Copy", the name and the text that will be copied ("Copy Accent, #c8ff3d"), and it is disabled when there is nothing to copy. After a press "Copied #c8ff3d" (what was copied) or "Copy failed" is said through a polite status message, and a second copy is said again. In forced colours the chip keeps its true colour and gains an edge.

## Changelog

- 0.1.0 (2026-11-30), fixed: The sample (`demo`) works on React 18. It stopped there with "Unexpected ref object provided for button" and took the page around it down. Nothing changes on React 19, and a swatch used without `demo` was never affected.
- 0.1.0 (2026-11-28), changed: Its words are read through the Phrasebook: `labels` still wins, then a Theme's Phrasebook, then the English. The button's name and the message after a copy are each one entry (copyThis, copiedValue) built from the single words, so labels that give only copy, copied and failed read as before. The copy button's corners sit on a rule one class strong, so a class of yours can change them. Its restyling attributes and variables moved from the usage text to the record's styling field.
- 0.1.0 (2026-11-27), changed: Its record names the element other attributes go to, the root <span>, so its types say so. Nothing in the component changed.
- 0.1.0 (2026-11-27), added: First version of Swatch.

## Related

- [Hex Field](/docs/components/hex-field): A text field for one colour.
- [Swatch Group](/docs/components/swatch-group): A handful of colours to choose one from: a label colour, an accent, a tag.
