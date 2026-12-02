# Combobox

Free · Forms, Pickers · React (web) · since 0.1.0

Searchable dropdown field: type to filter a long list and pick from it, or type free text with suggestions (autocomplete).

For an assignee among hundreds of people, a city, an airport, an email domain. At rest it matches Text Field and Select (label floating or above, hint and error line, focus ring); its popup is Select's. As you type the list re-forms: rows that stay slide to their new places on a spring, rows that leave fade where they were, the popup's height springs to fit, the highlight travels with the first match, and the typed part of each label is underlined as it is typed. Accent- and case-insensitive matching at the start of words, grouped options, descriptions and avatars, multiple choice as chips, create-from-text, server-side search with a loading state, and an empty state that names the query. Keyboard and screen-reader behaviour (combobox and listbox roles, arrows, Enter, Escape, active-descendant) come from the @base-ui/react package.

## When to use it

Use when people choose from a list by typing: an assignee among hundreds, a city, an airport, a tag. Pick mode (default): pass `options` (strings, `{ value, label, description, icon, disabled, keywords }`, or groups `{ label, options }`, the same shape as Select, so you can switch by changing the tag), a `label`, `name` for forms, and `value` + `onChange(value, option, event)` or `defaultValue`. Typing filters; leaving without picking puts the last chosen label back; an emptied input clears the value when the field is left. Suggest mode (`allowCustom`): the value is the text (`value` / `defaultValue` / `onChange(text, option | null, event)`) and the list only suggests; nothing is highlighted until the arrow keys move, so Enter keeps what was typed. `multiple` (pick mode) keeps the popup open after each pick and shows chips; `onChange(values, { value, selected, option }, event)`. `creatable` adds a "Create …" row when nothing matches exactly and calls `onCreate(text, event)`; the value becomes the text. Matching is accent- and case-insensitive at the start of any word in the label or `keywords`; `filter(option, query)` replaces it and `filter={false}` turns client filtering off for server-side search: control `inputValue` / `onInputChange(text, event)`, set `loading` while you fetch (earlier results stay, dimmed), and pass the results as `options`. `minChars` keeps the list closed until enough is typed. `openOnFocus` (default) opens the list on a click or tap in the field; focus from the Tab key does not open it, the arrow keys or typing do. Keys: ArrowDown / ArrowUp move through the list, Enter picks, Escape closes, a second Escape clears only with `clearable`, Home / End and the left and right arrows move the caret in the text, Tab leaves without picking, Backspace in an empty input removes the last chip. Do not use it for a short list that needs no typing (use Select), two to five visible choices (Segmented Control or Radio Group), many free-form tags (Tag Input), or app commands (Command Palette). `error` shows a message you already have; `required` blocks an empty submit and focuses the input; bump `revealErrors` on every submit. The popup renders through the kit's layer: it keeps the theme, is never clipped, counts as inside a Modal or Popover, and does not lock page scroll. The ref and unknown props (aria-*, data-*) go to the <input>. Keyboard and screen-reader behaviour come from the @base-ui/react package (install it beside motion). A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the box's height, the text, the label and the message line follow (the popup's options and chips keep their size); on phones and touch screens the text stays 16px.

## Install

```bash
npm i motion react react-dom @base-ui/react   # React 18 or 19, motion >= 11
```

Files: `components/combobox/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`, `components/_shared/overlay.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "combobox" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/combobox.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Combobox } from "./components/combobox";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [tz, setTz] = useState<string | null>(null);

<Combobox
  label="Time zone"
  name="tz"
  placeholder="Search time zones"
  options={[
    { label: "Europe", options: [
      { value: "Europe/Lisbon", label: "Lisbon", description: "UTC+0" },
      { value: "Europe/Berlin", label: "Berlin", description: "UTC+1" },
    ] },
    { label: "Americas", options: [
      { value: "America/Bogota", label: "Bogotá", description: "UTC−5" },
      { value: "America/Sao_Paulo", label: "São Paulo", description: "UTC−3", keywords: ["Brasil"] },
    ] },
  ]}
  value={tz}
  onChange={(value) => setTz(value)}
  required
/>;

// server-side search
<Combobox
  label="Assign to"
  options={people}
  filter={false}
  inputValue={query}
  onInputChange={(text) => setQuery(text)}
  loading={isFetching}
  value={assignee}
  onChange={setAssignee}
/>;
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
| `fullWidth` | `boolean` | `false` |  | Full width |
| `allowCustom` | `boolean` | `false` |  | Free text (suggest) |
| `multiple` | `boolean` | `false` |  | Multiple |
| `creatable` | `boolean` | `false` |  | Create from text |
| `clearable` | `boolean` | `false` |  | Clear button |
| `openOnFocus` | `boolean` | `true` |  | Open on click |
| `autoHighlight` | `boolean` | `true` |  | Highlight first match |
| `minChars` | `number` | `0` | 0 to 3, step 1 | Characters before opening |
| `disabled` | `boolean` | `false` |  | Disabled |
| `readOnly` | `boolean` | `false` |  | Read-only |
| `required` | `boolean` | `false` |  | Required |
| `loading` | `boolean` | `false` |  | Loading results |
| `demo` | `boolean` | `false` |  | Sample content |
| `options` | `Array<string \| number \| { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> } \| { label: string; options: Array<string \| number \| { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }> }>` |  |  | Strings, { value, label, description?, icon?, disabled?, keywords? } objects, or groups { label, options: [...] }. A string s is short for { value: s, label: s }. keywords are extra words that match but are not shown. An option's own data-* and aria-* keys go onto its row. |
| `value` | `string \| number \| null \| Array<string \| number>` |  |  | Controlled value: an option's value (pick), an array of values (multiple), or the text (allowCustom). Pass it with onChange. |
| `defaultValue` | `string \| number \| null \| Array<string \| number>` | `null` |  | Starting value when uncontrolled; also what a form reset returns to. |
| `onChange` | `(value: string \| number \| null \| Array<string \| number>, detail: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> } \| null \| { value: string \| number; selected: boolean; option: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> } \| null }, event?: Event) => void` |  |  | (value, option, event) => void; with multiple (values, { value, selected, option }, event); with allowCustom (text, option \| null, event) on every change of the text. Also fires on clear, create and a form reset that changes the value. |
| `inputValue` | `string` |  |  | Controlled text in the input (for server-side search). Pass it with onInputChange. |
| `defaultInputValue` | `string` |  |  | Starting text when the text is uncontrolled. Defaults to the chosen option's label (pick) or defaultValue (allowCustom). |
| `onInputChange` | `(text: string, event?: Event) => void` |  |  | (text, event) => void, on every change of the text, including the label put back after a pick. Debounce in your own code. |
| `open` | `boolean` |  |  | Controlled open state. Pass it with onOpenChange. |
| `defaultOpen` | `boolean` | `false` |  | Open on first render when uncontrolled. |
| `onOpenChange` | `(open: boolean, reason: "typing" \| "input" \| "trigger" \| "keyboard" \| "select" \| "escape" \| "outside" \| "blur" \| "clear" \| "api" \| "other", event?: Event) => void` |  |  | (open, reason, event) => void. reason: typing, input, trigger, keyboard, select, escape, outside, blur, clear, other. |
| `onCreate` | `(text: string, event?: Event) => void` |  |  | (text, event) => void, when the "Create …" row is picked (with creatable). Add the option to your list; the value becomes the text. |
| `filter` | `((option: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }, query: string) => boolean) \| false` |  |  | (option, query) => boolean to replace the matching, or false to show options as given (server-side search). The typed part is still marked when it can be found. |
| `error` | `string` |  |  | An error you already have; shown under the field, announced, and the field shakes once when it arrives. |
| `revealErrors` | `number` | `0` |  | Bump on every submit: the field marks itself touched, shows the required message if empty, and shakes. |
| `name` | `string` |  |  | Form field name. Pick mode submits the option's value (one entry per value with multiple); allowCustom submits the text. |
| `id` | `string` |  |  | Id for the <input>. |
| `autoComplete` | `string` | `"off"` |  | The input's autocomplete attribute. "off" keeps the browser's own autofill list from covering the popup. |
| `labels` | `Partial<{ clear: string \| (() => string); toggle: string \| (() => string); empty: string \| ((query: string) => string); none: string \| (() => string); create: string \| ((query: string) => string); loading: string \| (() => string); remove: string \| ((option: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }) => string); required: string; results: string \| { zero?: string; one?: string; two?: string; few?: string; many?: string; other: string } \| ((count: number, formatted: string, plural: string) => string) }>` |  |  | The words the field writes, for translation; pass only the ones you change and a Phrasebook on <Theme> fills the rest. Each is a string ({query}, {label}, {count} and {formatted} are filled in) or, as before, a function: { clear: "Clear", toggle: "Show options", empty: "No results for “{query}”", none: "No options", create: "Create “{query}”", loading: "Loading options", remove: "Remove {label}", required: "Choose an option", results: { one: "1 result", other: "{formatted} results" } }. results is a plural, picked by the number of results ({count} is the number, {formatted} the number written in the locale); a plain string given here fills {count} with the written number too, as before. |
| `renderOption` | `(option: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }, state: { selected: boolean; highlighted: boolean; disabled: boolean; query: string }) => node` |  |  | (option, { selected, highlighted, disabled, query }) => node, the content of one row (the tick, keyboard and screen-reader behaviour stay). |
| `renderValue` | `(option: { value: string \| number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }) => node` |  |  | (option) => node, a chip's content with multiple. In single pick mode the input shows the label as text. |
| `ref` | `Ref<HTMLInputElement>` |  |  | Goes to the <input>, for focus(). |
| `...rest` | `attributes` |  |  | Any other attribute (name, autoComplete, aria-*, data-*) goes to the text <input>. className and style go to the root <div> and are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | the list is open |
| `data-empty` | no option matches what was typed, or there are no options (not while loading) |
| `data-loading` | `loading` is on |
| `data-disabled` | `disabled` is on |
| `data-readonly` | `readOnly` is on |
| `data-invalid` | an error is shown under the field (`error`, or the required message) |

## Presets

| Preset | Values |
|---|---|
| Label above | `labelPlacement="above"` |
| Suggest (free text) | `allowCustom=true clearable=true` |
| Multiple as chips | `multiple=true clearable=true` |
| Create from text | `creatable=true` |
| Compact | `size="sm" labelPlacement="above"` |

## States

`default`, `hover`, `focus`, `open`, `empty`, `disabled`, `error`, `loading`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves focus to the text input; the chevron button is skipped, and the list stays closed until you type or press an arrow. |  |
| Character | Types into the input, opens the list and filters it to the options that match; the first match is highlighted. |  |
| ArrowDown / ArrowUp | Opens the list, or moves the highlight to the next or previous option while focus stays in the input. |  |
| Home / End | Move the caret to the start or end of the text. |  |
| Enter | Chooses the highlighted option, puts its label in the input and closes the list; a disabled option is not chosen. | the list is open |
| Enter | Adds the highlighted option as a chip and keeps the list open for the next one. | multiple |
| Escape | Closes the list and puts back the chosen option's label; a second press on a closed field clears it only when it is clearable. |  |
| ArrowLeft / ArrowRight | Moves focus from an empty input into the chips and between them, and back to the input; in a right-to-left page the two keys swap, so each moves toward the side it points at. | multiple |
| Backspace / Delete | Removes the focused chip; Backspace in an empty input removes the last chip. | multiple |
| Enter / Space | Clears the field and returns focus to the input. | on the Clear button (clearable) |

## Screen readers

The input is a combobox with aria-expanded and aria-autocomplete="list", named by `label` (pass `aria-label` when there is none) and described by `hint` or the error; an error sets aria-invalid. The highlighted option is announced through aria-activedescendant while focus stays in the input; a polite status says the number of results once typing settles, "No results for …" when nothing matches, and the `labels.loading` text while `loading` (the list is aria-busy). Chips are named by their label and each remove button by `labels.remove`; the clear and chevron buttons are named by `labels.clear` and `labels.toggle`.

## Changelog

- 0.1.0 (2026-11-30), accessibility: Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.
- 0.1.0 (2026-11-28), changed: For TypeScript: a single Combobox's value, defaultValue and onChange take one value (V | string | null), and a multiple one takes a list of V | string. Code that passed an array to a single Combobox is now refused. The usage example declares its state as useState<string | null>(null).
- 0.1.0 (2026-11-28), changed: The root carries data-open, data-empty, data-loading, data-disabled, data-readonly and data-invalid while each is true, listed with its promised names in a styling field. An option's own data-* and aria-* keys go onto its row. Its words are read through `labels`, then a Phrasebook on <Theme>, then English; `results` is a plural ({ one, other }), and a label given as a function still works. The description line under an option and the empty note read their size from the type scale.
- 0.1.0 (2026-11-28), fixed: In a right-to-left page the chevron and the clear button sit at the end of the field (the left) and the text keeps clear of them, a chip's padding and a leaving chip's collapse follow the direction, the typed part's underline wipes in from the right, and ArrowLeft / ArrowRight move between chips toward the side they point at.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-25), changed: A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the box's height, the text, the label and the message line follow (the popup's options and chips keep their size). On phones and touch screens the text stays 16px. Nothing changes where it is not set.
- 0.1.0 (2026-11-22), added: First version of Combobox.

## Related

- [Select](/docs/components/select): Dropdown select field for picking one value, or several, from a list of options: a country, a role, a time zone, a status.
- [Stepper](/docs/components/stepper): Increment/decrement with odometer digits.
- [Slider](/docs/components/slider): One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.
