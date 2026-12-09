# Password Field

Free · Forms, Text entry · React (web) · since 0.1.0

Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.

## When to use it

Use wherever someone types a password. To create or change one, keep the meter and rules (autocomplete is "new-password"). To sign in, set showRules and showStrength to false: the field becomes a plain password box with autocomplete="current-password". Give it `name`, and `value` + `onChange` if you own the state; show a wrong-password or server error with `error`. The ref is the <input>; unknown props (aria-*, data-*) go to it. A <form> reset clears it back to `defaultValue`. Replace the checklist with your own policy through `rules` ([{ label, test }]); all copy can be changed through `messages`. The label sits above the box by default; in a form with Text Field (which floats its label by default), Textarea or Tag Input, give every field the same `labelPlacement` so the form reads as one design, and `icon="none"` when the other fields have no icon. Bump `revealErrors` on every submit so a repeated error still shakes. A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the box's height, the text, the label and the message line follow; on phones and touch screens the text stays 16px.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/password-field/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "password-field" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/password-field.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { PasswordField } from "./components/password-field";

<Theme preset="tweensmith" mode="dark">
  {/* sign-in */}
  <PasswordField
    ref={pwRef}
    label="Password"
    name="password"
    showRules={false}
    showStrength={false}
    value={password}
    onChange={setPassword}
    error={wrongPassword ? "That password doesn't match" : undefined}
    maxWidth={0}
  />
  
  {/* sign-up */}
  <PasswordField label="Create a password" name="new-password" minLength={10} onChange={setNext} />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `"Create a password"` |  | Visible label. "" for none (then pass aria-label). |
| `labelPlacement` | `"above" \| "float"` | `"above"` |  | "above": a static label over a 48px box (52px on phones and touch). "float": the label sits inside a 56px box and floats up on focus or once there is a value, as Text Field draws it by default. Give every field in a form the same value so the labels read as one design. |
| `minLength` | `number` | `8` | 6 to 20, step 1 | Length the built-in length rule asks for. |
| `showRules` | `boolean` | `true` |  | Show the rule checklist under the meter. Turn off for sign-in. |
| `showStrength` | `boolean` | `true` |  | Show the strength meter and the strength line. Turn off for sign-in. |
| `segments` | `number` | `4` | 2 to 8, step 1 | Number of meter segments. |
| `disabled` | `boolean` | `false` |  | Not focusable (input and show/hide button), dimmed, left out of FormData. |
| `icon` | `string` | `"lock"` |  | Leading icon (18px, --ts-ink2): any name from the kit's icon set, or "none" to match fields that have no icon. |
| `value` | `string` |  |  | Controlled value: pass it with onChange. Leave undefined to let the field keep its own (seeded by defaultValue). |
| `defaultValue` | `string` | `""` |  | Initial value when uncontrolled. A <form> reset returns to it. |
| `onChange` | `(value: string) => void` |  |  | (value: string) => void, on every keystroke (and on form reset). |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` |  |  | (event) => void. |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` |  |  | (event) => void. |
| `onStrengthChange` | `(strength: { score: number; max: number; level: string; strong: boolean }) => void` |  |  | ({ score, max, level, strong }) => void when the number of rules met changes. |
| `ref` | `Ref<HTMLInputElement>` |  |  | Forwarded to the <input>: focus(), select(). |
| `error` | `string` |  |  | An error you already have (wrong password, breached password, server error). Shown under the field in the error style; the box shakes once when it appears. Bump revealErrors on each submit to shake again for the same message. |
| `hint` | `string` |  |  | Replaces the line under the field (normally the strength once something is typed; before that "At least N characters." when the checklist is hidden, and nothing when the checklist shows, since it already says the length). Pass "" for none. |
| `rules` | `Array<{ label: string; test: (value: string) => boolean }>` |  |  | Your password policy as [{ label: string, test: (value) => boolean }]. Replaces the built-in four (length, number, upper & lower case, symbol). The meter fills by the share of rules met. |
| `messages` | `{ hint?: string \| ((min: number) => string); strength?: string \| ((level: string) => string); strong?: string; levels?: string[]; levelTooWeak?: string; levelWeak?: string; levelFair?: string; levelGood?: string; levelStrong?: string; show?: string; hide?: string; rulesLabel?: string; met?: string; notMet?: string; invalid?: string; ruleLength?: string; ruleNumber?: string; ruleCase?: string; ruleSymbol?: string }` |  |  | Copy, over a Phrasebook given to <Theme> and the English defaults: { hint: "At least {min} characters." (shown before typing when showRules is off; a hint you pass here shows even with the checklist), strength: "Strength: {level}", strong: "Strong password", levelTooWeak: "Too weak", levelWeak: "Weak", levelFair: "Fair", levelGood: "Good", levelStrong: "Strong" (the strength words; a `levels` list of your own still replaces all five), show: "Show password" (the show/hide button's name; aria-pressed says whether the password is shown), hide: "Hide password" (no longer read; kept so existing overrides still work), rulesLabel: "Password requirements", met: ", met", notMet: ", not met", invalid: "Check your password" (shown only in the gallery's forced error state), ruleLength: "{min}+ characters", ruleNumber: "A number", ruleCase: "Upper & lower case", ruleSymbol: "A symbol" (the built-in rules' labels) }. {min} is minLength; `hint` and `strength` may also be functions, (min) and (level), as before. |
| `id` | `string` |  |  | id of the <input>. Generated when omitted. |
| `name` | `string` |  |  | Form field name; the <input> carries the value in FormData. |
| `autoComplete` | `string` |  |  | autocomplete token. Defaults to "new-password" while the meter or rules show, otherwise "current-password". |
| `autoFocus` | `boolean` | `false` |  | Focus the input on mount. |
| `placeholder` | `string` |  |  | Placeholder inside the box. |
| `required` | `boolean` | `false` |  | Marks the input required (native constraint and aria) and adds * to the label. |
| `readOnly` | `boolean` | `false` |  | Value can be selected but not edited. |
| `revealErrors` | `number` | `0` |  | Bump on every submit (0 → 1 → 2…): shakes the box again while an `error` shows, even when the message is the same as last time ("Enter your password" twice). Same prop as on Text Field and Textarea. |
| `maxWidth` | `number` | `380` |  | Widest the field grows, in px. 0 lets it fill its container. |
| `className` | `string` |  |  | Added to the root (the element that holds label, box, meter, message and checklist). |
| `style` | `React.CSSProperties` |  |  | Inline style on the root. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-invalid` | `error` is set |
| `data-success` | every rule is met while the meter or the checklist shows, and no error shows |
| `data-readonly` | `readOnly` is on |

## Presets

| Preset | Values |
|---|---|
| Sign in | `label="Password" showRules=false showStrength=false` |
| Strict | `minLength=14 segments=6` |

## States

`default`, `hover`, `focus`, `disabled`, `error`, `success`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves from the input to the show/hide button. |  |
| Character | Types into the input; the strength line and the checklist update as you type. |  |
| Enter / Space | Shows the password, or hides it again. | on the show/hide button |

## Screen readers

A password input named by `label`. The strength level, "Strong password" or `error` is linked with aria-describedby and read in a live region, and an error sets aria-invalid. The show/hide button keeps the name `messages.show` and says whether the password is shown with aria-pressed; the checklist is a list named `messages.rulesLabel` whose items each say met or not met, and the bar meter is hidden from screen readers.

## Recipes that use it

- [Sign in, whole flow on one screen](/docs/recipes/sign-in)

## Changelog

- 0.1.0 (2026-12-03), fixed: A rule already met by the value at first render has its tick written visible in a server's HTML and still while the page hydrates; a rule met later, as the person types, still ticks in.
- 0.1.0 (2026-11-30), changed: The record types the event of `onFocus` and `onBlur` as React's own, `React.FocusEvent<HTMLInputElement>`, which is what they always received. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-30), accessibility: Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.
- 0.1.0 (2026-11-28), changed: `data-readonly` on the root while `readOnly` is on, as on the other fields.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled, data-invalid and data-success while each state is on, so a stylesheet can hook every state; the record lists them in its styling field. Every word, the built-in rules' labels and the five strength words included, comes from one English table read through `messages`, then a Phrasebook on Theme; `hint` and `strength` also take a string with {min} and {level}, and functions and a `levels` list still work. `defaultRules` takes the field's words as an optional second argument.
- 0.1.0 (2026-11-28), fixed: In right-to-left pages the strength meter fills from the start side, and on phones the show button keeps its room at the end of the box (both were set by the left and right sides).
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-25), changed: A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the box's height, the text, the label and the message line follow. On phones and touch screens the text stays 16px. Nothing changes where it is not set.
- 0.1.0 (2026-11-20), added: First version of Password Field.

## Related

- [Text Field](/docs/components/text-field): Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.
- [Textarea](/docs/components/textarea): Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.
- [Tag Input](/docs/components/tag-input): Chips input with suggestions, paste-to-split, a max count, and two-step Backspace removal.
