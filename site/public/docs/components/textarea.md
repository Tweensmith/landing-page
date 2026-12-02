# Textarea

Free · Forms, Text entry · React (web) · since 0.1.0

Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.

## When to use it

Use for text that can run past one line: a bio, a message, a comment, a long answer. Give it `label` (or `aria-label` when there is no visible label), `name`, and `value` + `onChange` if you own the state. It starts at `rows` lines (3) and grows with a spring as lines are added, up to `maxRows` (8; 0 = no limit), then scrolls; `autoGrow={false}` keeps it at `rows`, and `resize="vertical"` gives a manual drag handle instead. `maxLength` shows an n/max counter and a "Keep it under N characters" error once the text runs over (it never cuts the text); `showCount={false}` hides the counter. Show a server error with `error`; bump `revealErrors` on every submit so the field shakes even when the message is the same as last time. In a form with Text Field, Password Field and Tag Input, give every field the same `labelPlacement` ("above" or "float") so the labels read as one design. Enter adds a new line (it does not submit). The ref is the <textarea>; unknown props (aria-*, data-*, onKeyDown, spellCheck) go to it. A <form> reset puts it back to `defaultValue`. A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the text, its line height, the label and the message line follow, and the box grows by the same lines; on phones and touch screens the text stays 16px.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/textarea/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "textarea" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/textarea.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Textarea } from "./components/textarea";
import { TextField } from "./components/text-field";

<Theme preset="tweensmith" mode="dark">
  <form onSubmit={save}>
    <TextField label="Display name" labelPlacement="above" type="text" icon="none" validate="none" name="name" maxWidth={0} />
    <Textarea
      ref={bioRef}
      label="Bio"
      labelPlacement="above"
      name="bio"
      placeholder="What you make and how, in a sentence or two."
      rows={3}
      maxRows={8}
      maxLength={200}
      value={bio}
      onChange={setBio}
      error={serverError}
      revealErrors={submits}
      maxWidth={0}
    />
  </form>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `""` |  | Visible label. Empty by default: then pass aria-label so the box still has a name. |
| `hint` | `string` | `""` |  | Help line under the box. An error or success message replaces it while it shows. |
| `labelPlacement` | `"above" \| "float"` | `"above"` |  | "above": a static label over the box (as Password Field and Tag Input draw it). "float": the label sits inside the box on the first line and floats up on focus or once there is text (as Text Field draws it). Use the same value on every field of a form. |
| `rows` | `number` | `3` | 1 to 10, step 1 | Lines the box shows when empty; it never gets shorter than this. |
| `maxRows` | `number` | `8` | 0 to 20, step 1 | Lines the box grows to before it scrolls. 0 lets it grow with the text. |
| `maxLength` | `number` | `0` | 0 to 1000, step 10 | Character limit. Shows the n/max counter, turns it red when over and shows the tooLong error after blur. Never cuts the text. 0 = no limit. |
| `validate` | `"none" \| "required" \| ((value: string, messages: { required?: string; tooLong?: string \| ((max: number) => string); invalid?: string; count?: (n: number, max: number) => string }) => string \| null)` | `"none"` |  | "none" \| "required", or a function (value, messages) => string \| null: return the error message, or null when the value is fine. Runs on blur, then live once an error shows. |
| `resize` | `"none" \| "vertical"` | `"none"` |  | "vertical" shows the browser's drag handle so the person sets the height; auto-grow is off then. |
| `disabled` | `boolean` | `false` |  | Not focusable, dimmed, left out of FormData. |
| `demo` | `boolean` | `false` |  | Sample content for the gallery: label "Message", a hint and a placeholder. Your own label, hint and placeholder win. Off by default. |
| `placeholder` | `string` |  |  | Shown inside the empty box (with labelPlacement="float", once the label has floated). |
| `value` | `string` |  |  | Controlled value: pass it with onChange and the box shows exactly this. Leave undefined to let it keep its own (seeded by defaultValue). |
| `defaultValue` | `string` | `""` |  | Initial value when uncontrolled. A <form> reset returns to it. |
| `onChange` | `(value: string) => void` |  |  | (value: string) => void, on every keystroke (and on form reset). |
| `onBlur` | `(event: React.FocusEvent<HTMLTextAreaElement>) => void` |  |  | (event) => void, after the field marks itself touched and validates. |
| `onFocus` | `(event: React.FocusEvent<HTMLTextAreaElement>) => void` |  |  | (event) => void. |
| `minRows` | `number` |  |  | Same as rows (the shortest the box gets); wins over rows when both are set. |
| `autoGrow` | `boolean` | `true` |  | Grow with the text (a spring per added line; instant under reduced motion). false keeps the box at rows and scrolls. |
| `showCount` | `boolean` | `true` |  | With maxLength set, show the n/max counter (11px mono, --ts-ink2). false keeps the length rule without the counter. |
| `messages` | `{ required?: string; tooLong?: string \| ((max: number) => string); invalid?: string; count?: string \| ((n: number, max: number) => string) }` |  |  | Copy, over a Phrasebook given to <Theme> and the English defaults: { required: "This field is required", tooLong: "Keep it under {max} characters", invalid: "Check this field", count: "{count} of {max} characters" (the counter as screen readers hear it) }. {max} is the limit and {count} the length; `tooLong` and `count` may also be functions, (max) and (n, max), as before. |
| `error` | `string` |  |  | An error you already have (for example from the server). Shown as the field's error until you clear it; the box shakes once when it appears. |
| `successText` | `string` | `""` |  | Message under the box once it validates (only with a validate rule). Empty by default: only the check shows. |
| `showSuccess` | `boolean` | `true` |  | Show the check and successText when the value passes a validate rule. false keeps a valid field neutral. |
| `revealErrors` | `number` | `0` |  | Bump on every submit (0 → 1 → 2…): marks the field touched and shakes it while anything is wrong, including an `error` you pass, even if the message is the same as last time. |
| `required` | `boolean` | `false` |  | Marks the textarea required (native constraint and aria) and adds * to the label. With validate="none" it also applies the required rule. |
| `readOnly` | `boolean` | `false` |  | Text can be read and selected but not edited. |
| `id` | `string` |  |  | id of the <textarea>. Generated when omitted. |
| `name` | `string` |  |  | Form field name; the <textarea> carries the value in FormData. |
| `autoComplete` | `string` |  |  | autocomplete token, passed to the <textarea>. Unset by default. |
| `autoFocus` | `boolean` | `false` |  | Focus the textarea on mount. |
| `maxWidth` | `number` | `380` |  | Widest the field grows, in px. 0 lets it fill its container. |
| `ref` | `Ref<HTMLTextAreaElement>` |  |  | Forwarded to the <textarea>: focus(), select(), setSelectionRange(), measure. |
| `className` | `string` |  |  | Added to the root (the element that holds label, box and message line). |
| `style` | `React.CSSProperties` |  |  | Inline style on the root. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-invalid` | an error shows: a rule failed after the field was left, the text is over `maxLength`, or `error` is set |
| `data-success` | the value passed its rule after the field was left, while `showSuccess` is on (the check shows) |
| `data-readonly` | `readOnly` is on |

## Presets

| Preset | Values |
|---|---|
| Bio | `label="Bio" hint="Shown on your profile." maxLength=200 rows=3` |
| Floating label | `label="Message" labelPlacement="float" rows=4` |
| Feedback | `label="What could we do better?" validate="required" rows=4 maxRows=12` |

## States

`default`, `hover`, `focus`, `disabled`, `error`, `success`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves focus into the text box; leaving it checks the value and shows any error. |  |
| Enter | Starts a new line; the box grows with the text up to `maxRows`, then scrolls. |  |
| Character | Types into the box; once an error shows, it clears or changes as you type. |  |

## Screen readers

A multi-line text box named by `label`. The hint, error or success line is linked with aria-describedby and read in a live region (assertive for an error), and an error sets aria-invalid. With `maxLength` the count is part of the description, read as "n of max characters" (`messages.count`) when the box takes focus.

## Changelog

- 0.1.0 (2026-11-30), changed: The record types the event of `onFocus` and `onBlur` as React's own, `React.FocusEvent<HTMLTextAreaElement>`, which is what they always received. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-30), accessibility: Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.
- 0.1.0 (2026-11-28), changed: `data-readonly` on the root while `readOnly` is on, as on the other fields.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled, data-invalid and data-success while each state is on, so a stylesheet can hook every state; the record lists them in its styling field. The words come from one English table read through `messages`, then a Phrasebook on Theme; `tooLong` and `count` also take a string with {max} and {count}, and functions still work.
- 0.1.0 (2026-11-28), fixed: In right-to-left pages the check mark sits at the end of the box with room kept for it there, and the character counter sits at the end of the message line (both were pinned to the right).
- 0.1.0 (2026-11-25), changed: Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-25), changed: A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the text, its line height, the label and the message line follow, and the box grows by the same lines. On phones and touch screens the text stays 16px. Nothing changes where it is not set.
- 0.1.0 (2026-11-21), added: First version of Textarea.

## Related

- [Text Field](/docs/components/text-field): Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.
- [Password Field](/docs/components/password-field): Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.
- [Tag Input](/docs/components/tag-input): Chips input with suggestions, paste-to-split, a max count, and two-step Backspace removal.
