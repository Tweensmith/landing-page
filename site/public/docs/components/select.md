# Select

Free · Forms, Pickers · React (web) · since 0.1.0

Dropdown select field for picking one value, or several, from a list of options: a country, a role, a time zone, a status.

At rest it matches Text Field (label floating or above, hint and error line, focus ring). The popup springs out of the field, one highlight pill slides between options and stretches on long jumps, the tick draws on the option you pick, and the value rolls into the field in the direction of the move. Grouped options, descriptions, icons, multiple choice, a clear button, loading and empty states. Keyboard and screen-reader behaviour (combobox and listbox roles, arrows, Home / End, typeahead) come from the @base-ui/react package.

## When to use it

Use for one value (or several, with `multiple`) out of a list too long to show at once: a country, a role, a time zone, a status. Pass `options` (strings, `{ value, label, description, icon, disabled }`, or groups `{ label, options }`), a `label`, `name` for forms, and either `value` + `onChange(value, option, event)` (controlled) or `defaultValue` (it keeps its own; a form reset returns to it). With `multiple`, `value` is an array and `onChange(values, { value, selected, option }, event)`. Do not use it for two to five short options that fit on screen (use Segmented Control or Radio Group), for actions rather than values (use Dropdown Menu), or for a list people need to type to filter (use Combobox; Command Palette is for commands). It sits in a form beside Text Field: give every field the same `labelPlacement`. `error` shows a message you already have; `required` blocks an empty submit and focuses the field; bump `revealErrors` on every submit to show the required message and shake. `loading` shows skeleton rows while you fetch options; an empty `options` shows `labels.empty`. `clearable` adds a clear button. `renderOption(option, { selected, highlighted, disabled })` and `renderValue(option | options)` swap in your own markup and keep the keyboard behaviour. The popup does not lock page scroll and stays anchored on phones, as Dropdown Menu does. The ref and unknown props (aria-*, data-*) go to the trigger button. Keyboard and screen-reader behaviour come from the @base-ui/react package (install it beside motion). A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the trigger's height, its text, the label and the message line follow (the popup's options keep their size); on phones and touch screens the text stays 16px.

## Install

```bash
npm i motion react react-dom @base-ui/react   # React 18 or 19, motion >= 11
```

Files: `components/select/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`, `components/_shared/overlay.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "select" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/select.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Select } from "./components/select";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [tz, setTz] = useState<string | null>(null);

<Select
  label="Time zone"
  name="tz"
  autoComplete="off"
  placeholder="Choose a time zone"
  options={[
    { label: "Europe", options: ["Europe/Lisbon", "Europe/Berlin"] },
    { label: "Americas", options: [
      { value: "America/Bogota", label: "Bogotá", description: "UTC−5" },
      { value: "America/Toronto", label: "Toronto", description: "UTC−5, DST" },
    ] },
  ]}
  value={tz}
  onChange={(value) => setTz(value)}
  required
/>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `""` |  | Label |
| `hint` | `string` | `""` |  | Hint |
| `placeholder` | `string` | `""` |  | Placeholder |
| `labelPlacement` | `"float" \| "above"` | `"float"` |  | Label placement |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `placement` | `"bottom-start" \| "bottom" \| "bottom-end" \| "top-start" \| "top" \| "top-end"` | `"bottom-start"` |  | Popup placement |
| `matchTriggerWidth` | `boolean` | `true` |  | Popup as wide as field |
| `maxHeight` | `number` | `320` | 160 to 520, step 10 | Popup max height |
| `maxWidth` | `number` | `380` | 0 to 640, step 10 | Max width (0 = fill) |
| `multiple` | `boolean` | `false` |  | Multiple |
| `clearable` | `boolean` | `false` |  | Clear button |
| `disabled` | `boolean` | `false` |  | Disabled |
| `readOnly` | `boolean` | `false` |  | Read-only |
| `required` | `boolean` | `false` |  | Required |
| `loading` | `boolean` | `false` |  | Loading options |
| `demo` | `boolean` | `false` |  | Sample content |
| `options` | `Array<string \| number \| { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean } \| { label: string; options: Array<string \| number \| { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean }> }>` |  |  | Strings, { value, label, description?, icon?, disabled? } objects, or groups { label, options: [...] }. A string s is short for { value: s, label: s }. Empty shows labels.empty. An option's own data-* and aria-* keys go onto its row. |
| `value` | `string \| number \| null \| Array<string \| number>` |  |  | Controlled value (an array with multiple; null for none). Pass it with onChange. |
| `defaultValue` | `string \| number \| null \| Array<string \| number>` | `null` |  | Starting value when uncontrolled; also what a form reset returns to. |
| `onChange` | `(value: string \| number \| null \| Array<string \| number>, detail: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean } \| null \| { value: string \| number; selected: boolean; option: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean } \| null }, event?: Event) => void` |  |  | (value, option, event) => void; with multiple (values, { value, selected, option }, event). Also fires on clear and on a form reset that changes the value. |
| `open` | `boolean` |  |  | Controlled open state. Pass it with onOpenChange. |
| `defaultOpen` | `boolean` | `false` |  | Open on first render when uncontrolled. |
| `onOpenChange` | `(open: boolean, reason: "trigger" \| "select" \| "escape" \| "outside" \| "blur" \| "keyboard" \| "resize" \| "api" \| "other", event?: Event) => void` |  |  | (open, reason, event) => void. reason: trigger, select, escape, outside, blur, keyboard, resize, other. |
| `error` | `string` |  |  | An error you already have; shown under the field, announced, and the field shakes once when it arrives. |
| `revealErrors` | `number` | `0` |  | Bump on every submit: the field marks itself touched, shows the required message if empty, and shakes. |
| `name` | `string` |  |  | Form field name. A hidden input submits the value (one entry per value with multiple). |
| `id` | `string` |  |  | Id for the trigger button. |
| `autoComplete` | `string` |  |  | Autofill hint for the hidden input, e.g. "country". |
| `labels` | `Partial<{ clear: string; empty: node; loading: node; required: node }>` |  |  | The words the field writes, for translation; pass only the ones you change and a Phrasebook on <Theme> fills the rest: { clear: "Clear", empty: "No options", loading: "Loading options", required: "Choose an option" }. |
| `renderOption` | `(option: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean }, state: { selected: boolean; highlighted: boolean; disabled: boolean }) => node` |  |  | (option, { selected, highlighted, disabled }) => node, the content of one row (the tick stays). |
| `renderValue` | `(chosen: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean } \| Array<{ value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean }>) => node` |  |  | (option \| options) => node, what the field shows for the chosen value(s). |
| `ref` | `Ref<HTMLButtonElement>` |  |  | Goes to the trigger <button>, for focus(). |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the field's <button>. className and style go to the root <div> and are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | the list is open |
| `data-empty` | there are no options (not while loading) |
| `data-loading` | `loading` is on |
| `data-disabled` | `disabled` is on |
| `data-readonly` | `readOnly` is on |
| `data-invalid` | an error is shown under the field (`error`, or the required message) |

## Presets

| Preset | Values |
|---|---|
| Label above | `labelPlacement="above"` |
| Multiple with clear | `multiple=true clearable=true` |
| Compact | `size="sm" labelPlacement="above"` |

## States

`default`, `hover`, `focus`, `open`, `disabled`, `error`, `loading`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space / ArrowDown / ArrowUp | Opens the list with the chosen option highlighted. | on the closed field |
| Character | Chooses the next option starting with that letter without opening the list; repeating a letter cycles through its options. | on the closed field, not multiple |
| ArrowDown / ArrowUp | Moves the highlight to the next or previous option; a disabled option can be highlighted but not chosen. |  |
| Home / End | Moves the highlight to the first or last option. |  |
| Character | Moves the highlight to the next option starting with the letters typed. | the list is open |
| Enter / Space | Chooses the highlighted option, closes the list and returns focus to the field. | the list is open |
| Escape | Closes the list without changing the value and returns focus to the field. |  |
| Tab | Closes the list and moves focus to the next control. |  |
| Enter / Space | Clears the value and returns focus to the field. | on the Clear button (clearable) |

## Screen readers

The field is a button with role combobox, aria-haspopup="listbox" and aria-expanded, named by `label` (pass `aria-label` or `aria-labelledby` when there is none) and described by `hint` or the error; an error sets aria-invalid. The list is a listbox of options with aria-selected and aria-disabled, in groups named by their label. While `loading` the field and list are aria-busy and a status says `labels.loading`; an empty list's status says `labels.empty`.

## Changelog

- 0.1.0 (2026-11-28), changed: For TypeScript: a single Select's value, defaultValue and onChange take one value (V | null), and a multiple one takes a list. Code that passed an array to a single Select is now refused. The usage example declares its state as useState<string | null>(null).
- 0.1.0 (2026-11-28), changed: The root carries data-open, data-empty, data-loading, data-disabled, data-readonly and data-invalid while each is true, listed with its promised names in a styling field. An option's own data-* and aria-* keys go onto its row. Its words are read through `labels`, then a Phrasebook on <Theme>, then English. The description line under an option and the empty note read their size from the type scale.
- 0.1.0 (2026-11-28), fixed: In a right-to-left page the chevron and the clear button sit at the end of the field (the left) and the value keeps clear of them.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-25), changed: A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the trigger's height, its text, the label and the message line follow (the popup's options keep their size). On phones and touch screens the text stays 16px. Nothing changes where it is not set.
- 0.1.0 (2026-11-21), added: First version of Select.

## Related

- [Combobox](/docs/components/combobox): Searchable dropdown field: type to filter a long list and pick from it, or type free text with suggestions (autocomplete).
- [Radio Group](/docs/components/radio-group): Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).
- [Segmented Control](/docs/components/segmented-control): Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
