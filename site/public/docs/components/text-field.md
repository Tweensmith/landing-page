# Text Field

Free · Forms, Text entry · React (web) · since 0.1.0

Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.

## When to use it

Use for any single-line text entry: email, name, search, URL, phone, a password to sign in with. For several lines use Textarea. Give it `label` (or `aria-label` when there is no visible label), `name` and `autoComplete` so forms and autofill work, and `value` + `onChange` if you own the state. Pick the validate rule that matches the data (or pass your own function); validation runs on blur, then live once an error shows. Show a server-side error with `error`. The ref is the <input>, so `ref.current.focus()` works; unknown props (aria-*, data-*, onKeyDown) go to the <input>. A <form> reset puts it back to `defaultValue`. No success text unless you pass `successText`; `showSuccess={false}` also drops the check (useful when a valid email must not read as 'account exists'). To create a password use Password Field. The label floats inside the box by default; in a form that also has Password Field, Textarea or Tag Input, give every field the same `labelPlacement` ("above" matches their defaults) so the form reads as one design. Bump `revealErrors` on every submit so the field shakes again even when the error message has not changed. A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the box's height, the text, the label and the message line follow; on phones and touch screens the text stays 16px.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/text-field/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "text-field" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/text-field.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { TextField } from "./components/text-field";

<Theme preset="tweensmith" mode="dark">
  <form onSubmit={save}>
    <TextField
      ref={emailRef}
      label="Work email"
      name="email"
      autoComplete="email"
      required
      value={email}
      onChange={setEmail}
      error={serverError}
      messages={{ emailRequired: "Add an email so we can reach you" }}
      showSuccess={false}
      maxWidth={0}
    />
  </form>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `"Email address"` |  | Visible label. "" for none (then pass aria-label). |
| `hint` | `string` | `""` |  | Help line under the box. An error or success message replaces it while it shows. |
| `labelPlacement` | `"float" \| "above"` | `"float"` |  | "float": the label sits inside a 56px box and floats up on focus or once there is a value. "above": a static label over a 48px box (52px on phones and touch), as Password Field, Textarea and Tag Input draw it by default. Give every field in a form the same value so the labels read as one design. |
| `type` | `string` | `"email"` |  | Input type: "email" \| "text" \| "url" \| "tel" \| "password" \| "search" \| "number" (any <input> type works). |
| `validate` | `"email" \| "required" \| "url" \| "none" \| ((value: string, messages: { required?: string; emailRequired?: string; email?: string; urlRequired?: string; url?: string; tooLong?: string \| ((max: number) => string); invalid?: string; count?: (n: number, max: number) => string }) => string \| null)` | `"email"` |  | "email" \| "required" \| "url" \| "none", or a function (value, messages) => string \| null: return the error message, or null when the value is fine. |
| `icon` | `string` | `"mail"` |  | Leading icon (18px, --ts-ink2): any name from the kit's icon set, or "none". The gallery offers five; every name works: check, x, plus, minus, chevronRight, chevronDown, chevronLeft, chevronUp, arrowRight, arrowLeft, arrowDown, copy, heart, share, bookmark, message, more, trash, search, settings, bell, image, link, edit, sparkle, bold, italic, camera, doc, upload, user, users, calendar, lock, eye, eyeOff, star, mail, mailOpen, alert, sun, moon, home, folder, inbox, chart, grid, layers, globe, book, code, menu, panel, zap, box, help, logout, play, pause, skipForward, shuffle, music, radio, pin, phone, navigation, flag, archive, clock, refresh, coffee. |
| `maxLength` | `number` | `0` | 0 to 200, step 1 | Character limit. Shows the n/max counter (unless showCount is false), turns it red when over and shows the tooLong error after blur. Never cuts the text. 0 = no limit. |
| `disabled` | `boolean` | `false` |  | Not focusable, dimmed, left out of FormData. |
| `demo` | `boolean` | `false` |  | Sample content for the gallery: success text "Looks good". Off by default. |
| `value` | `string` |  |  | Controlled value: pass it with onChange and the field shows exactly this. Leave undefined to let the field keep its own (seeded by defaultValue). |
| `defaultValue` | `string` | `""` |  | Initial value when uncontrolled. A <form> reset returns to it. |
| `onChange` | `(value: string) => void` |  |  | (value: string) => void, on every keystroke (and on form reset). |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` |  |  | (event) => void, after the field marks itself touched and validates. |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` |  |  | (event) => void. |
| `ref` | `Ref<HTMLInputElement>` |  |  | Forwarded to the <input>: focus(), select(), measure. |
| `id` | `string` |  |  | id of the <input>. Generated when omitted. |
| `name` | `string` |  |  | Form field name; the <input> carries the value in FormData. |
| `autoComplete` | `string` |  |  | autocomplete token ("email", "name", "current-password", "one-time-code"…). Defaults by type: email→email, tel→tel, url→url, password→current-password; otherwise unset. |
| `inputMode` | `string` |  |  | Virtual-keyboard hint ("numeric", "decimal", "email", "tel", "search", "url"). |
| `autoFocus` | `boolean` | `false` |  | Focus the input on mount. |
| `placeholder` | `string` |  |  | Shown inside the box once the label has floated (or always when there is no label). |
| `required` | `boolean` | `false` |  | Marks the input required (native constraint and aria) and adds * to the label. With validate="none" it also applies the required rule. |
| `readOnly` | `boolean` | `false` |  | Value can be read and selected but not edited. |
| `error` | `string` |  |  | An error you already have (for example from the server). Shown as the field's error until you clear it; the box shakes once when it appears (bump revealErrors to shake again for the same message). |
| `messages` | `{ required?: string; emailRequired?: string; email?: string; urlRequired?: string; url?: string; tooLong?: string \| ((max: number) => string); invalid?: string; count?: string \| ((n: number, max: number) => string) }` |  |  | Copy, over a Phrasebook given to <Theme> and the English defaults: { required: "This field is required", emailRequired: "Enter your email address", email: "Enter a valid email address", urlRequired: "Enter a URL", url: "Enter a valid URL", tooLong: "Keep it under {max} characters", invalid: "Check this field", count: "{count} of {max} characters" (the counter as screen readers hear it) }. {max} is the limit and {count} the length; `tooLong` and `count` may also be functions, (max) and (n, max), as before. Pass only the keys you want to change. |
| `successText` | `string` | `""` |  | Message under the field once it validates. Empty by default: only the check mark shows. |
| `showSuccess` | `boolean` | `true` |  | Show the check mark and successText when the value passes validation. false keeps a valid field neutral. |
| `showCount` | `boolean` | `true` |  | With maxLength set, show the n/max counter on the message line (11px mono in --ts-ink2, which meets 4.5:1 in light and dark; --ts-danger when over). false keeps the length rule and the error without the counter. |
| `revealErrors` | `number` | `0` |  | Bump this on every submit (0 → 1 → 2…): marks the field touched and shakes it while anything is wrong, including an `error` you pass, so a second submit with the same message still shakes. |
| `maxWidth` | `number` | `380` |  | Widest the field grows, in px. 0 lets it fill its container. |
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
| Full name | `label="Full name" type="text" validate="required" icon="user" hint="As it appears on your ID."` |
| Website | `label="Website" type="url" validate="url" icon="link" hint=""` |
| Bio | `label="Short bio" type="text" validate="none" icon="none" maxLength=80 hint="Shown on your profile."` |

## States

`default`, `hover`, `focus`, `disabled`, `error`, `success`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves focus into the input; leaving it checks the value and shows any error. |  |
| Character | Types into the input; once an error shows, it clears or changes as you type. |  |

## Screen readers

A text input named by `label`. The hint, error or success line is linked with aria-describedby and read in a live region (assertive for an error), and an error sets aria-invalid. With `maxLength` the count is part of the description, read as "n of max characters" (`messages.count`) when the field takes focus.

## Recipes that use it

- [Sign in, whole flow on one screen](/docs/recipes/sign-in)

## Changelog

- 0.1.0 (2026-11-30), changed: The record types the event of `onFocus` and `onBlur` as React's own, `React.FocusEvent<HTMLInputElement>`, which is what they always received. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-30), accessibility: Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.
- 0.1.0 (2026-11-30), fixed: `defaultValue={null}` no longer crashes the field: it is the empty field. A number as `defaultValue` is read as text, so the character counter counts it, the label floats above it, and a form reset reports it to `onChange` as text.
- 0.1.0 (2026-11-28), changed: `data-readonly` on the root while `readOnly` is on, as on the other fields.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled, data-invalid and data-success while each state is on, so a stylesheet can hook every state; the record lists them in its styling field. The words come from one English table read through `messages`, then a Phrasebook on Theme; `tooLong` and `count` also take a string with {max} and {count}, and functions still work.
- 0.1.0 (2026-11-28), fixed: The character counter sits at the end of the message line in right-to-left pages too (it was pinned to the right).
- 0.1.0 (2026-11-25), changed: Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-25), changed: A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the box's height, the text, the label and the message line follow. On phones and touch screens the text stays 16px. Nothing changes where it is not set.
- 0.1.0 (2026-11-20), added: First version of Text Field.

## Related

- [Textarea](/docs/components/textarea): Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.
- [Password Field](/docs/components/password-field): Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.
- [Tag Input](/docs/components/tag-input): Chips input with suggestions, paste-to-split, a max count, and two-step Backspace removal.
