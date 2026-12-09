# Separator

Free · Display, Containers · React (web) · since 0.1.0

A hairline rule between two groups of content, the same weight as the kit's card edges.

It draws itself the first time it comes into view (outward from its label when it has one), once. It can carry a label in the line ("or" between sign-in options and a form), stand vertical between items in a toolbar or a row of actions, and be drawn solid, dashed or fading toward its ends.

## When to use it

Use between two groups that need a visible break: sections of a card or menu, sign-in options and a form (`label="or"`), groups of buttons in a toolbar (`orientation="vertical"`; it stretches to the row's height). Place it between the two groups; it brings its own space on the axis it separates (`spacing`, 16px by default, 0 for none) and `inset` shortens the line from both ends (px, or true for 16px). It draws itself once when it first comes into view; pass `draw={false}` where many separators appear at once (a long settings page) or the motion would distract. It is decorative by default and hidden from screen readers; pass `decorative={false}` when the break carries meaning a screen reader should hear (it becomes role="separator" and a text label names it). Often space alone separates better than a line: try a larger gap first. The row lines of a list or table belong to that list or table (Data Table, Accordion), not to separators between rows.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/separator/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "separator" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/separator.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Separator } from "./components/separator";
import { Button } from "./components/button";
import { TextField } from "./components/text-field";

<Theme preset="tweensmith" mode="dark">
  <Button variant="primary" fullWidth onClick={signInWithPasskey}>Continue with passkey</Button>
  <Separator label="or" spacing={20} />
  <TextField label="Work email" type="email" value={email} onChange={setEmail} />
  
  <div role="toolbar" aria-label="Formatting" style={{ display: "flex", alignItems: "center" }}>
    <button type="button" aria-label="Bold" onClick={toggleBold}>B</button>
    <button type="button" aria-label="Italic" onClick={toggleItalic}>I</button>
    <Separator orientation="vertical" spacing={6} inset={6} />
    <button type="button" aria-label="Add link" onClick={addLink}>Link</button>
  </div>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `ReactNode` | `""` |  | Text (or a node) that sits in the line, in the kit's small label type. Long text wraps; each line part keeps at least 24px. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  | Horizontal fills its container's width; vertical stretches to its flex parent's height (at least 16px) for toolbars and rows of actions. |
| `align` | `"center" \| "start" \| "end"` | `"center"` |  | Where the label sits. start and end put it flush at that edge with the line running to the other. |
| `spacing` | `number` | `16` | 0 to 48, step 2 | Margin on the axis it separates, in px (above and below a horizontal one, left and right of a vertical one). 0 for none. |
| `inset` | `number \| boolean` | `0` | 0 to 48, step 2 | Shortens the line from both ends, in px; true insets it 16px. |
| `kind` | `"line" \| "dashed" \| "fade"` | `"line"` |  | line: the kit's hairline. dashed: a dashed line. fade: the line fades out toward its ends (toward the outer ends when it has a label). |
| `draw` | `boolean` | `true` |  | Draw the line in (about 400ms) the first time it comes into view, once. Reduced motion: never drawn, just there. |
| `decorative` | `boolean` | `true` |  | true: role="none", hidden from assistive technology. false: role="separator" with aria-orientation, named by a text label. |
| `demo` | `boolean` | `false` |  | With no label: show a sample sign-in panel using all three kinds of separator. Gallery only. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root <div>. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-kind` | `line` `dashed` `fade` | never; line by default |
| `data-align` | `center` `start` `end` | never; center by default |

## Presets

| Preset | Values |
|---|---|
| Or | `label="or"` |
| Section heading | `label="Billing" align="start"` |
| Fading | `kind="fade"` |

## States

`default`

## Screen readers

Decorative by default: role="none" and hidden from assistive technology. With `decorative={false}` it is role="separator" with aria-orientation, named by a text `label`.

## Changelog

- 0.1.0 (2026-12-04), changed: The gallery's sample address uses the reserved `.example` ending (you@company.example) instead of a made-up domain that could be someone's real site. Only sample text changed.
- 0.1.0 (2026-11-28), changed: The margins from `spacing` and the width and margins from `inset` are set by the stylesheet now, not written on the element, so a single class of your own can change them. It looks the same.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-22), added: First version of Separator.

## Related

- [Card](/docs/components/card): The general surface: a titled card or panel for a block of anything (a settings section, an order summary, a sign-in panel, a feed).
- [Accordion / FAQ](/docs/components/accordion): A searchable FAQ accordion that takes your own questions (the sample content, behind `demo`, is the help centre of Northwind, a travel eSIM app: 13 questions in four topics, with numbered steps, a data-use table and a heads-up note).
- [Carousel](/docs/components/carousel): Flat slides in a row that you drag, flick, swipe sideways on a trackpad or step through with arrows, dots and keys.
