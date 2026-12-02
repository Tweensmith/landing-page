# OTP Input

Free · Forms, Text entry · React (web) · since 0.1.0

One-time code entry: auto-advance, Backspace steps back, paste fills every cell, arrows move, SMS autofill supported.

You check the code in onComplete and show the result with error or success; with Sample content on, 424242 turns the cells green in sequence and a wrong code shakes and clears.

## When to use it

Use on verify-your-email/phone and 2FA screens. Check the code in `onComplete(code)`: set `busy` while you verify, then set `error` (a message) or `success`; clear the cells by setting `value` to "" (or with a form reset). Give it `name` to send the code with a <form> (a hidden input carries it) and keep autocomplete "one-time-code" so SMS codes autofill. The ref is the first cell. Keep a 'resend code' link nearby. There is no built-in right code: `expected` is for tests, and the sample 424242 only applies with `demo` on. After a wrong code, set `value=""` (and `error`): if the person is still in the group, the caret moves to the first cell by itself, so the next code types from the start; a new `error` does the same when a cell is empty.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/otp-input/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "otp-input" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/otp-input.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { OtpInput } from "./components/otp-input";

<Theme preset="tweensmith" mode="dark">
  <OtpInput
    ref={codeRef}
    name="code"
    label="Code from the email"
    hint="Paste it or type it."
    value={code}
    onChange={(c) => { setCode(c); setError(null); }}
    onComplete={async (c) => {
      setBusy(true);
      const ok = await api.verify(c);
      setBusy(false);
      if (ok) setVerified(true); else { setError("That code didn't match"); setCode(""); }
    }}
    busy={busy}
    error={error}
    success={verified}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `length` | `number` | `6` | 4 to 8, step 1 | Length |
| `groupAfter` | `number` | `3` | 0 to 6, step 1 | Group after (0 = off) |
| `expected` | `string` | `""` |  | For tests and demos only: the right code. When set, the component checks it itself (green on a match, shake and clear on a miss). Leave empty in real use. |
| `mask` | `boolean` | `false` |  | Mask digits |
| `cellSize` | `number` | `52` | 36 to 68px, step 1 | Cell size |
| `label` | `string` | `"Verification code"` |  | Label |
| `hint` | `string` | `""` |  | Hint |
| `disabled` | `boolean` | `false` |  | Disabled |
| `demo` | `boolean` | `false` |  | Sample content for the gallery: hint "Sent to •••• 0193. Try 424242." and the built-in check against 424242. Off by default. |
| `value` | `string` |  |  | Controlled code (digits). Pass it with onChange; "" clears the cells. |
| `defaultValue` | `string` | `""` |  | Initial code when uncontrolled. A <form> reset returns to it. |
| `onChange` | `(code: string) => void` |  |  | (code: string) => void whenever a digit is typed, pasted, autofilled or removed. |
| `onComplete` | `(code: string) => void` |  |  | (code: string) => void once every cell is filled. Verify here, then set busy / error / success. |
| `error` | `string \| boolean` |  |  | Show the code as wrong: red cells, a single shake, and this message (true uses messages.error). Clear it when the person edits the code. |
| `success` | `boolean \| string` | `false` |  | Show the code as accepted: cells turn green in sequence, with this message (true uses messages.success, "Verified"). |
| `busy` | `boolean` | `false` |  | You are checking the code: the cells are read-only and marked aria-busy, so onComplete cannot fire again. |
| `messages` | `{ error?: string; success?: string; digit?: string \| ((i: number, n: number) => string) }` |  |  | Copy, over a Phrasebook given to <Theme> and the English defaults: { error: "That code didn't match. Try again.", success: "Verified", digit: "Digit {index} of {total}" }. {index} is the cell's place and {total} the code's length; `digit` may also be a function (i, n), as before. |
| `ref` | `Ref<HTMLInputElement>` |  |  | Forwarded to the first cell: focus() puts the caret there. |
| `id` | `string` |  |  | id of the first cell (so an external <label htmlFor> can point at it). |
| `name` | `string` |  |  | Form field name. A hidden input carries the joined code in FormData. |
| `autoComplete` | `string` | `"one-time-code"` |  | autocomplete of the first cell. Keep "one-time-code" for SMS autofill. |
| `autoFocus` | `boolean` | `false` |  | Focus the first cell on mount. |
| `required` | `boolean` | `false` |  | Marks the cells aria-required. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-invalid` | `error` is set, or a wrong code was entered against `expected` (until the cells clear) |
| `data-success` | `success` is set, or the code matched `expected` |
| `data-disabled` | `disabled` is on |
| `data-loading` | `busy` is on, while the code is being checked |

## Presets

| Preset | Values |
|---|---|
| 4-digit PIN | `length=4 groupAfter=0 mask=true expected="4242" label="Enter your PIN" hint="Try 4242."` |
| Compact | `cellSize=40` |

## States

`default`, `focus`, `error`, `success`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Character | A digit fills the cell and moves to the next one; letters and other characters are ignored. |  |
| Backspace | Clears the cell, or when it is already empty clears the one before and moves there. |  |
| Delete | Clears the cell and stays on it. |  |
| ArrowLeft / ArrowRight | Moves to the previous or next cell. The code reads left to right on every page, right-to-left ones included, so ArrowLeft always goes to the previous cell. |  |
| Home / End | Moves to the first or last cell. |  |
| Tab | Moves to the next cell; each cell is its own stop, like separate fields. |  |

## Screen readers

A group named by `label`; each cell is named "Digit i of n" (`messages.digit`) and described by the message line. The hint, error or success text is read in a live region (assertive for an error), every cell gets aria-invalid on an error, and the group sets aria-busy while `busy`.

## Recipes that use it

- [Sign in, whole flow on one screen](/docs/recipes/sign-in)

## Changelog

- 0.1.0 (2026-11-28), changed: `data-loading` on the root while `busy` is on.
- 0.1.0 (2026-11-28), changed: The root carries data-invalid, data-success and data-disabled while each state is on, so a stylesheet can hook every state; the record lists them in its styling field. The words come from one English table read through `messages`, then a Phrasebook on Theme; `digit` also takes a string with {index} and {total}, and a function still works.
- 0.1.0 (2026-11-28), fixed: The row of cells reads left to right on right-to-left pages too, as a code does, so the first digit is on the left and ArrowLeft and ArrowRight keep their sides.
- 0.1.0 (2026-11-25), changed: Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of OTP Input.

## Related

- [Text Field](/docs/components/text-field): Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.
- [Textarea](/docs/components/textarea): Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.
- [Password Field](/docs/components/password-field): Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.
