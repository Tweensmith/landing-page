# Text

Free · Display, Text · React (web) · since 0.1.0

Your own words on the kit's type scale, with no font size written by hand.

`kind` picks the step: hero, display, six headings, lead, body, small, caption, eyebrow and code. Each carries the weight, leading and tracking the kit uses for text of that size, so your headings and paragraphs match the components beside them. It sets itself: headings balance their lines, paragraphs avoid a last line of one word, the three largest kinds shrink toward the step below on a narrow screen with no media query, and a paragraph can be held to a readable line length. `as` chooses the element without changing the look. Every size, weight, leading and tracking is a variable a brand can retune in one place.

## When to use it

Use for any words of your own that sit beside the kit's components: a page title, a section heading, a paragraph, a caption, a label above a heading. Pick the step with `kind` and the element with `as`; the two are independent, so `<Text kind="h2" as="h1">` is the page's one heading at the second size, and `<Text kind="display" as="p">` is a big figure that is not a heading. Defaults: hero is an h1, display an h2, h1 to h6 their own elements, code a `<code>`, the rest a `<p>`. The look does not check your outline: keep one h1 and no skipped level with `as`, and inside a button, a label, a link or a table cell use `as="span"`, since a paragraph is not allowed there. Sizes in px: hero 76, display 44, h1 34, h2 28, h3 22, h4 18, h5 16, h6 14, lead 16, body 14, small 13, caption 12, eyebrow 11 (mono, capitals, for labels and metadata only, never body copy), code 13 as a block. With `fluid` (on by default) hero, display and h1 shrink toward the step below as their space narrows: full size from 768px, and 44, 34 and 28 at 390px and under, in whole pixels. The space is the nearest size container if you have made one and the screen if not, so a hero inside a narrow card is smaller than one on the page. Turn it off for a size that must not change. It adds no margin: put the pieces in a flex or grid column and space them with `gap`. It takes its alignment from what it sits in, so a centred section centres it; `align` sets it. `tone` colours the text from the theme. The default is the theme's ink whatever surrounds it; `inherit` takes the colour of what it sits in, for text on a coloured surface. muted is for secondary lines; danger, success and warning are for words that carry that meaning, and should not be the only sign of it. `wrap="auto"` balances headings and keeps lead, body and small text from ending on one word; `normal` turns both off. `measure` caps a paragraph at about 68 characters a line. It is a width in the text's own size, so it suits paragraphs, not headings; with `align="center"` or `"end"` the block moves as well. `lines` cuts the text off after that many lines with an ellipsis; with `wrap="nowrap"` it is one line that ends in an ellipsis. The full text stays in the page for a screen reader and for copying, so do not cut off anything a reader needs and cannot reach. `lines` turns `trim` off and does nothing to a block of code. `trim` removes the space above the capitals and below the baseline where the browser supports it (Chrome and Safari at the time of writing), so a heading's top lines up with the top of an icon or a card beside it; elsewhere nothing changes. Accents and descenders then reach outside the box, so do not clip it. `tabular` gives a changing number digits of equal width. For a word inside a sentence use a plain `<strong>`, `<em>` or `<a>`: they take the sentence's size and colour. A Text inside a Text is its own kind at its own size and needs `as="span"`; code is the exception. Code: inside a sentence `<Text kind="code">` follows the size of that sentence and is drawn in the theme's ink (`tone="inherit"` on a coloured surface); on its own in a column it keeps to the width of its text and is .93 of the size around it; with `as="pre"` it is a 13px block that scrolls sideways, for a few plain lines. Code reads left to right in a right-to-left page. It does not highlight syntax. Do not use Text for the label of a control (the control has its own), for a key (use Kbd) or for a status (use Badge). The type scale is the Theme's: `--ts-type-<kind>-size`, `-weight`, `-leading` (a number) and `-tracking` for each kind, set on a Theme or any element above the text (for code, size and leading apply to the block; in a sentence it follows the sentence). hero, display and h1 shrink toward the size of the kind below, so retuning display also moves the small end of hero. Every size also follows the look's `--ts-size`. Text's own attributes and variables are listed under styling.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/text/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "text" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/text.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Text } from "./components/text";

<Theme preset="tweensmith" mode="dark">
  <header style={{ display: "grid", gap: 10 }}>
    <Text kind="eyebrow" tone="muted">Release notes</Text>
    <Text kind="h1">Returns, settled</Text>
    <Text kind="lead" tone="muted" measure>A customer starts a return from the order page and has a label in under a minute.</Text>
  </header>
  
  <Text>The event your systems hear is <Text kind="code">refund.created</Text>, sent once.</Text>
  
  {/* the look of a second-level heading on the page's one h1 */}
  <Text kind="h2" as="h1">{project.name}</Text>
  
  {/* a figure, not a heading; a card title held to two lines */}
  <Text kind="display" as="p" tabular>{formatted}</Text>
  <Text kind="h5" as="h3" lines={2}>{article.title}</Text>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `tone` | `"default" \| "muted" \| "accent" \| "danger" \| "success" \| "warning" \| "inherit"` | `"default"` |  | Colour from the theme. default is the theme's ink; inherit takes the colour of what it sits in. |
| `weight` | `"auto" \| "regular" \| "medium" \| "semibold" \| "bold"` | `"auto"` |  | auto keeps the kind's own weight; the others set 400, 500, 600 or 700. |
| `align` | `"inherit" \| "start" \| "center" \| "end"` | `"inherit"` |  | Text alignment, following the writing direction. inherit leaves it to what the text sits in. |
| `wrap` | `"auto" \| "balance" \| "pretty" \| "normal" \| "nowrap"` | `"auto"` |  | auto balances a heading's lines and keeps lead, body and small text from ending on one word; normal turns both off. nowrap keeps it on one line. |
| `lines` | `number` | `0` | 0 to 6, step 1 | Cut the text off after this many lines, with an ellipsis; with wrap="nowrap", one line that ends in an ellipsis. 0 for no limit. Turns trim off; a block of code ignores it. |
| `measure` | `boolean` | `false` |  | Cap the line length at a readable measure (about 68 characters, --ts-text-measure). Centred or end-aligned text moves as a block too. |
| `trim` | `boolean` | `false` |  | Cut the box to the capitals' top and the baseline, where the browser supports it. Elsewhere it does nothing. Off while lines is set. |
| `fluid` | `boolean` | `true` |  | hero, display and h1 shrink toward the step below as the screen, or the size container they are in, narrows from 768 to 390px. The other kinds never change. |
| `tabular` | `boolean` | `false` |  | Digits of equal width, for a number that changes or lines up in a column. |
| `demo` | `boolean` | `false` |  | With no children: a sample release note set in every kind. Gallery only. |
| `kind` | `"hero" \| "display" \| "h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6" \| "lead" \| "body" \| "small" \| "caption" \| "eyebrow" \| "code"` | `"body"` |  | The step of the type scale: size, weight, leading and tracking together. |
| `children` | `ReactNode` |  |  | The text. It may hold links, emphasis and inline code (`<Text kind="code">`). Any other Text inside needs `as="span"`. |
| `as` | `string \| React.ElementType` |  |  | The element to render. Default: h1 for hero, h2 for display, h1 to h6 for those kinds, code for code, p for the rest. It never changes the look, with one exception: code given pre, div, p, section, figure or blockquote is a block. |
| `className` | `string` |  |  | Class on the element, beside the component's own. |
| `style` | `React.CSSProperties` |  |  | Style on the element. The variables under styling, and the Theme's --ts-type-* scale, can be set here or on any element above. |
| `ref` | `Ref<HTMLElement>` |  |  | The element. |
| `...rest` | `attributes` |  |  | Any other attribute (id, lang, title, aria-*, data-*) goes to the element. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<p>`; the kind's own element (h1 for hero, h2 for display, h1 to h6 for those kinds, code for code), or the one `as` names. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-kind` | `hero` `display` `h1` `h2` `h3` `h4` `h5` `h6` `lead` `body` `small` `caption` `eyebrow` `code` | never; body by default |
| `data-tone` | `muted` `accent` `danger` `success` `warning` `inherit` | `default` |
| `data-align` | `start` `center` `end` | `inherit` |
| `data-weight` | `regular` `medium` `semibold` `bold` | `auto` |
| `data-wrap` | `balance` `pretty` `normal` `nowrap` | `auto` |
| `data-lines` | the number of lines, 1 or more | 0 (no limit), and on a block of code |
| `data-measure` | present when on | off |
| `data-trim` | present when on | off, and while lines is set |
| `data-tabular` | present when on | off |
| `data-fluid` | present when on | off, and on every kind but hero, display and h1 |
| `data-block` | present when on | code in the line, and every other kind (not a prop: code given pre, div, p, section, figure or blockquote) |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-text-measure` | 52ch | The longest line. Only with `measure`. |
| `--ts-text-code-fill` | `--ts-ink` at 6% | Code's background. Only with kind code. |
| `--ts-text-code-line` | `--ts-ink` at 11% | Code's edge. Only with kind code. |
| `--ts-text-code-radius` | `--ts-radius-sm`, at most .42em, in a sentence; `--ts-radius-md` as a block | Code's corners. Only with kind code. |

## Presets

| Preset | Values |
|---|---|
| Muted | `tone="muted"` |
| Centred | `align="center" measure=true` |
| Two lines | `lines=2` |

## States

`default`

## Screen readers

Read as the element it is: a heading at its level when `as` (or the kind's default) is h1 to h6, a paragraph otherwise, inline code as plain text. The look never changes what is announced, so choose the heading level with `as`. Text cut off by `lines` is still read in full. An eyebrow's capitals are drawn by CSS and the text in the page stays as written; a browser may hand the capitals on, so write an eyebrow in plain words.

## Changelog

- 0.1.0 (2026-12-08), fixed: Fluid hero, display and h1 no longer fall to the surrounding text's size in a browser that refuses atan2() of a container length against a pixel length. Such a browser now steps, in whole pixels, from the step below at 390px of container to the kind's own at 768px, in sixteen even steps before rounding; a browser without container units takes the kind's own size. Where the smooth travel worked it is unchanged.
- 0.1.0 (2026-11-28), changed: The type scale moved to the Theme: each kind reads --ts-type-<kind>-size, -weight, -leading and -tracking in place of --ts-text-<kind>-…, with the same values. Text's own attributes and its four variables (measure and the three for code) are listed in the record's styling field.
- 0.1.0 (2026-11-27), added: First version of Text.

## Related

- [Badge](/docs/components/badge): A short status label or tag on a row, a card or a heading: Paid, Draft, Beta, 3 new.
- [Kbd](/docs/components/kbd): A keyboard shortcut shown in text, a menu, a tooltip or a button: one key, a combination or a sequence, written once and right for the reader.
