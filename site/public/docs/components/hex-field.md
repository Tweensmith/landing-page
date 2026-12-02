# Hex Field

Free · Forms, Text entry · React (web) · since 0.1.0

A text field for one colour.

It takes hex digits with or without the #, a pasted rgb(), hsl() or oklch(), or a colour's name, and holds the colour as lowercase hex. A chip in the field shows the colour the text means as it is typed. The value changes when the field is left, on Enter or on a paste, and only when the text is a colour, so half-typed text never reaches your `onChange`. Text that is not a colour stays, with a message, and holds a form back.

## When to use it

Use where someone types or pastes one exact colour: a brand colour in settings, a theme's accent. To choose from a few preset colours use Swatch Group; to show a colour use Swatch. The field holds a colour as lowercase hex, `#rrggbb` (`#rrggbbaa` with `alpha` when the colour is not solid), or an empty string for no colour. Controlled: pass `value` and set it in `onChange`. Uncontrolled: seed it with `defaultValue`. Either may be given in any form the field reads. It reads three, four, six or eight hex digits with or without the # (four and eight carry an alpha, so with `alpha` off they pass only when it is full), `rgb()` written as CSS writes it, and, once the page is live, anything else a browser calls a colour: `hsl()`, `oklch()`, a colour's name. Full-width letters and digits are read as plain ones. A colour outside sRGB becomes the nearest sRGB hex. A variable (`var(--brand)`), `currentColor` and `light-dark()` are refused: they have no one colour until they are somewhere on a page. While someone types, the chip shows the colour the text means so far, and `onPreview` is given what the text means each time that changes: the hex, an empty string when the box is emptied, or `null` when the text is not a colour. It also hears the colour come back on Escape, on a form's reset and when a controlling parent keeps its own value, and it is not called for the first value; use it for a live preview elsewhere on the page. The value itself is taken when the field is left, on Enter, or when a colour is pasted as the whole of the text (a paste into text already there waits, like typing): then `onChange` is given the hex (or an empty string when the field was emptied) and the text is rewritten as that hex. `onChange` is never given text that is not a colour, nor a colour that was only passed through on the way to a longer one, so an app that saves on change never saves a colour nobody meant. Text that is not a colour stays in the box when the field is left, with `messages.invalid`; the box shakes once, the held colour and the chip stay the last good colour, and a form around the field is not sent. Escape puts the held colour's text back; inside a dialog that Escape is used up and the dialog stays open, and with nothing to put back it passes on. With `alpha` off a colour that is not solid is refused with `messages.solid`; if `alpha` is turned off while one is held, the text stays with that message, the field holds and sends nothing, and `onChange` is not called. `required` refuses an empty field with `messages.required`. A message appears when the field is left, or Enter is pressed, with something wrong; it stays until the text is a colour again, and is not shown again until the field is next left with something wrong. `error` shows a message of your own (for example from the server). `name` sends the held hex with a form through a hidden input (a `form` attribute you pass is carried to it), so a form never receives the text as typed; a form that skips validation is sent the last colour held while the box shows text that is not one. `hint` is the line under the field. `label` and `labelPlacement` ("float" or "above") work as on Text Field, and `revealErrors` (a number a form raises on each submit) shows the message without a blur. A controlling parent that keeps its own value sees the field return to it when the field is left; one that sets the value only later (after a request) sees the old colour until it does, so keep the new value in state at once. The chip is not a button and not a picker: it only shows the colour. The text is set in the monospace font, and the box reads left to right on any page, chip first. The box takes 64 characters at most; pass `maxLength` to change that. Unknown props go to the `<input>`. A value given as a colour's name on a server is shown as written until the page is live, then as hex, and a form sent before then carries no colour for it: give the first value as hex where that matters. The box, label and message are the shared field's.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/hex-field/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`, `components/swatch/index.jsx`, `components/swatch/core.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "hex-field" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/hex-field.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { HexField } from "./components/hex-field";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
// a brand colour in settings, saved whenever it becomes a different colour
const [brand, setBrand] = useState("#2f6fed");
<HexField label="Brand colour" value={brand} onChange={setBrand} hint="Hex, rgb() or a colour's name." />;

// in a form, uncontrolled: the hex is what the form receives
<HexField label="Accent" labelPlacement="above" name="accent" required defaultValue="#14a078" />;

// a colour that may be see-through
<HexField label="Overlay" alpha defaultValue="#00000080" />;
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `"Colour"` |  | The field's label. An empty string for none (then give the input an aria-label). |
| `hint` | `string` | `""` |  | A line under the field. |
| `labelPlacement` | `"float" \| "above"` | `"float"` |  | float: the label sits in the box and rises on focus or with a value. above: a static label over the box. |
| `alpha` | `boolean` | `false` |  | Also accept a colour that is not solid, held as eight hex digits. |
| `required` | `boolean` | `false` |  | An empty field is an error on leaving and holds a form back. |
| `readOnly` | `boolean` | `false` |  | Shown and sent, not editable. |
| `disabled` | `boolean` | `false` |  | Shown but not editable or sent. |
| `demo` | `boolean` | `false` |  | With no value: a sample colour and a hint. Gallery only. |
| `value` | `string` |  |  | The colour (controlled), in any form the field reads; it is held and reported as lowercase hex. An empty string for none. |
| `defaultValue` | `string` | `""` |  | The first colour (uncontrolled), and the one a form's reset returns to. |
| `onChange` | `(value: string) => void` |  |  | Called with the hex when a different colour is taken (on leaving the field, Enter, or a colour pasted whole), and with an empty string when the field was emptied. Never with text that is not a colour. |
| `onPreview` | `(value: string \| null) => void` |  |  | Called with what the text means each time that changes: the hex, an empty string when the box is emptied, null when the text is not a colour. Not called for the first value. |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` |  |  | Called when the field loses focus. |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` |  |  | Called when the field takes focus. |
| `revealErrors` | `number` | `0` |  | Raise it on every submit: the field shows its message at once and shakes if anything is wrong. |
| `messages` | `{ required?: string; invalid?: string; solid?: string }` |  |  | The error copy, over a Phrasebook given to <Theme> and the English defaults: required "Enter a colour", invalid "Enter a valid colour", solid "Enter a colour with no transparency". |
| `error` | `string` |  |  | A message of your own; marks the field invalid. |
| `maxWidth` | `number` | `240` |  | The field's widest, in px. 0 for none. |
| `id` | `string` |  |  | The input's id. |
| `name` | `string` |  |  | The field's name in a form. The held hex is sent, never the text as typed. |
| `autoFocus` | `boolean` | `false` |  | Focus the field when it mounts. |
| `placeholder` | `string` |  |  | Shown in an empty box (with a floating label, once the label has risen). |
| `className` | `string` |  |  | Class on the root, beside the component's own. |
| `style` | `React.CSSProperties` |  |  | Style on the root. The --ts-hex-field-* variables can be set here or on any element above. |
| `ref` | `Ref<HTMLInputElement>` |  |  | The input. |
| `...rest` | `attributes` |  |  | Any other attribute (aria-*, data-*, onKeyDown, onPaste, maxLength) goes to the <input>; `form` goes to the hidden input too. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-invalid` | a message shows: the text is not a colour, a required field is empty, or `error` is set |
| `data-empty` | the chip shows no colour |
| `data-readonly` | `readOnly` is on |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-hex-field-chip-radius` | `--ts-radius-sm`, at most 30% | The chip's corners |
| `--ts-hex-field-chip-line` | `--ts-ink` at 16% | The chip's edge |

## Presets

| Preset | Values |
|---|---|
| Label above | `labelPlacement="above"` |
| With transparency | `alpha=true label="Overlay colour"` |

## States

`default`, `hover`, `focus`, `disabled`, `error`, `empty`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the field; leaving it takes the colour and rewrites the text as hex, or shows the message when it is not a colour. |  |
| Escape | Puts the held colour's text back, undoing what was typed since the colour was last taken. A dialog around the field stays open; with nothing to put back, Escape passes on to it. |  |
| Enter | Takes the colour without leaving the field, and sends the form around it. When the text is not a colour it shows the message instead. While an input method is composing, Enter confirms the word and takes nothing. |  |

## Screen readers

A text input named by `label`. The hint or the error line is linked with aria-describedby and read in a live region (assertive for an error), and an error sets aria-invalid. The chip is hidden from a screen reader: the value is the text itself. The message for text that is not a colour, and for an empty required field, is also the field's validation message to the browser, so a form says the same words. In forced colours the chip keeps its true colour and gains an edge.

## Changelog

- 0.1.0 (2026-11-30), changed: The record types the event of `onFocus` and `onBlur` as React's own, `React.FocusEvent<HTMLInputElement>`, which is what they always received. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-30), accessibility: Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.
- 0.1.0 (2026-11-28), changed: `data-readonly` on the root while `readOnly` is on, as on the other fields.
- 0.1.0 (2026-11-28), changed: The record lists what a stylesheet can rely on in its styling field (data-disabled, data-invalid and data-empty on the root; --ts-hex-field-chip-radius and --ts-hex-field-chip-line), in place of the list in its usage text. The words are read through `messages`, then a Phrasebook on Theme, then the English table.
- 0.1.0 (2026-11-28), fixed: Typing with an input method (Japanese, Chinese, Korean): the Enter that confirms a conversion no longer takes the half-typed text.
- 0.1.0 (2026-11-27), changed: Its record names the element other attributes go to, the <input>, so its types say so. Nothing in the component changed.
- 0.1.0 (2026-11-27), added: First version of Hex Field.

## Related

- [Swatch Group](/docs/components/swatch-group): A handful of colours to choose one from: a label colour, an accent, a tag.
- [Swatch](/docs/components/swatch): One colour shown as a chip, with its name and its value beside or under it.
- [Text Field](/docs/components/text-field): Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.
