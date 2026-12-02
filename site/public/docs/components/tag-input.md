# Tag Input

Free · Forms, Text entry · React (web) · since 0.1.0

Chips input with suggestions, paste-to-split, a max count, and two-step Backspace removal.

Adding a tag that already exists nudges the existing chip instead of duplicating it.

## When to use it

Use for free-form lists (skills, topics, recipients, keywords). Pass `value` + `onChange(tags)` if you own the list (or `defaultValue`), `suggestions` for the menu, and `name` to send the tags with a <form> (one hidden input per tag, so FormData.getAll(name) returns them). Set `allowCustom` false to restrict to `suggestions`; check each new tag with `validate(tag, tags)`; show a server error with `error`. `maxTags` 0 means no limit, otherwise the counter shows it. Text left in the box is added on blur; if it is refused, the reason shows and the text stays. Enter on an empty box submits the form. The ref is the text input. In a form with Text Field, Password Field or Textarea, give every field the same `labelPlacement` so the labels read as one design. A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the box's height, the typing text, the label and the message line follow (chips keep their size); on phones and touch screens the text stays 16px.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/tag-input/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`, `components/_shared/overlay.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "tag-input" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/tag-input.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { TagInput } from "./components/tag-input";

<Theme preset="tweensmith" mode="dark">
  <form onSubmit={save}>
    <TagInput
      ref={tagsRef}
      label="Topics"
      name="topics"
      placeholder="Add a topic…"
      value={topics}
      onChange={setTopics}
      suggestions={allTopics}
      maxTags={5}
      validate={(t) => (t.length > 24 ? "Keep each topic under 24 characters" : null)}
      error={serverError}
    />
  </form>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `"Tags"` |  | Label |
| `labelPlacement` | `"above" \| "float"` | `"above"` |  | "above": a static label over the box (as Password Field and Textarea draw it by default). "float": the label sits inside the box on the first line and floats up on focus or once there is a tag or text, as Text Field draws it by default. Give every field in a form the same value so the labels read as one design. |
| `placeholder` | `string` | `"Add a tag…"` |  | Placeholder |
| `hint` | `string` | `"Press Enter or comma to add. Backspace removes."` |  | Hint |
| `maxTags` | `number` | `0` | 0 to 12, step 1 | Max tags |
| `allowCustom` | `boolean` | `true` |  | Allow custom tags |
| `showSuggestions` | `boolean` | `true` |  | Suggestions |
| `disabled` | `boolean` | `false` |  | Disabled |
| `demo` | `boolean` | `false` |  | Sample content for the gallery: tags Motion and Typography, a list of design-skill suggestions. Off by default. |
| `value` | `string[]` |  |  | Controlled tags. Pass with onChange. |
| `defaultValue` | `string[]` |  |  | Initial tags when uncontrolled. A <form> reset returns to them. |
| `defaultTags` | `string[]` |  |  | Older name for defaultValue; still works. |
| `onChange` | `(tags: string[]) => void` |  |  | (tags: string[]) => void after any add, remove, paste or reset. |
| `onAdd` | `(tag: string) => void` |  |  | (tag: string) => void for each tag added. |
| `onRemove` | `(tag: string) => void` |  |  | (tag: string) => void for each tag removed. |
| `suggestions` | `string[]` |  |  | Options for the menu, filtered as you type. Empty by default. |
| `validate` | `(tag: string, tags: string[]) => string \| null \| undefined` |  |  | (tag, tags) => string \| null. Return a message to refuse the tag (shown as the error, text kept), or null to accept. |
| `error` | `string` |  |  | An error you already have (for example from the server), shown under the field. |
| `messages` | `{ max?: string \| ((n: number) => string); notInList?: string; armed?: string; remove?: string \| ((tag: string) => string); suggestions?: string \| ((label: string) => string); suggestionsUnnamed?: string; summary?: string \| ((tags: string[]) => string); exists?: string \| ((tag: string) => string) }` |  |  | Copy, over a Phrasebook given to <Theme> and the English defaults: { max: "You can add up to {count}", notInList: "Pick one from the list", armed: "Press Backspace again to remove", remove: "Remove {tag}", suggestions: "{label} suggestions", suggestionsUnnamed: "Suggestions" (the list's name when there is no label), summary: "{count} tags: {list}", exists: "{tag} is already added" (read out when a typed tag is already in the list) }. The keys that took functions before, (n), (tag), (label) and (tags), still take them. |
| `ref` | `Ref<HTMLInputElement>` |  |  | Forwarded to the text input: focus(). |
| `id` | `string` |  |  | id of the text input. Generated when omitted. |
| `name` | `string` |  |  | Form field name. Each tag is a hidden input with this name. |
| `autoComplete` | `string` | `"off"` |  | autocomplete of the text input. |
| `autoFocus` | `boolean` | `false` |  | Focus the text input on mount. |
| `required` | `boolean` | `false` |  | At least one tag: the text input is required (native constraint) while the list is empty, and the label gets *. |
| `readOnly` | `boolean` | `false` |  | Show the tags without remove buttons; nothing can be added. |
| `maxWidth` | `number \| string` | `440` |  | Widest the field grows, in px or a CSS length. 0 removes the cap so it fills its container. |
| `portal` | `boolean \| Element \| RefObject<Element \| null>` | `true` |  | Where the suggestion list renders. true: through a portal into document.body, carrying the theme tokens found at the field, so an ancestor with overflow:hidden, transform or filter can't clip or move it; it keeps the field's width, follows it and flips above it when there is no room below. false: in the field's own DOM (still placed against the viewport). An element or ref: portaled into that element instead. |
| `...rest` | `attributes` |  |  | Any other attribute (name, autoComplete, aria-*, data-*) goes to the text <input>. className and style go to the root <div> and are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | the suggestion list is open |
| `data-invalid` | an error shows: a tag was refused (over `maxTags`, not in the list, or by `validate`), or `error` is set |
| `data-disabled` | `disabled` is on |
| `data-readonly` | `readOnly` is on |

## Presets

| Preset | Values |
|---|---|
| From list only | `allowCustom=false` |
| Unlimited | `maxTags=0` |

## States

`default`, `hover`, `focus`, `open`, `error`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Character | Types into the box and filters the suggestions. |  |
| Enter | Adds the typed text as a tag, or the suggestion highlighted with the arrows; a tag that already exists is nudged instead of added twice. While an input method is composing, Enter (and every other key) belongs to it: it confirms the word and adds nothing. | there is text or a highlight |
| Character | A comma adds the typed text as a tag, as Enter does. | the character is a comma |
| ArrowDown / ArrowUp | Moves the highlight through the suggestions; after Escape, ArrowDown opens them again. |  |
| Escape | Closes the suggestions and keeps focus in the box; a second Escape leaves the box. |  |
| Backspace | Marks the last tag; a second Backspace removes it. | the box is empty |
| Tab | Stops on each tag's remove button, then on the text box. |  |
| Enter / Space | Removes that tag and puts focus back in the box. | on a remove button |

## Screen readers

The text box is a combobox named by `label`, with aria-expanded and aria-activedescendant for the suggestion listbox (named `messages.suggestions`). A polite live region reads the tag list after every add or remove (`messages.summary`) and says when a typed tag already exists (`messages.exists`); the hint line says when Backspace has marked a tag, and each remove button is named "Remove <tag>" (`messages.remove`). An error is linked with aria-describedby, read assertively and sets aria-invalid.

## Changelog

- 0.1.0 (2026-11-30), changed: The record types a ref given as `portal` as `RefObject<Element | null>`, which is what `useRef<HTMLDivElement>(null)` gives under React 19's types; a plain ref was refused before. Nothing in the component changed.
- 0.1.0 (2026-11-30), accessibility: Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.
- 0.1.0 (2026-11-28), changed: `data-readonly` on the root while `readOnly` is on, as on the other fields.
- 0.1.0 (2026-11-28), changed: The root carries data-open while the suggestion list is open, and data-invalid and data-disabled while each state is on, so a stylesheet can hook every state; the record lists them in its styling field. The words come from one English table read through `messages`, then a Phrasebook on Theme; each key also takes a string with {count}, {tag}, {label} or {list}, and functions still work.
- 0.1.0 (2026-11-28), fixed: Typing with an input method (Japanese, Chinese, Korean): the Enter that confirms a conversion no longer adds the half-typed text as a tag, and the arrows and Escape no longer act mid-conversion. In right-to-left pages the tags' padding, their remove buttons' margins and the n/max count follow the reading direction (they were set by the left and right sides).
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-25), changed: A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the box's height, the typing text, the label and the message line follow (chips keep their size). On phones and touch screens the text stays 16px. Nothing changes where it is not set.
- 0.1.0 (2026-11-20), added: First version of Tag Input.

## Related

- [Password Field](/docs/components/password-field): Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.
- [Textarea](/docs/components/textarea): Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.
- [Text Field](/docs/components/text-field): Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.
