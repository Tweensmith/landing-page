# Avatar Group

Free · Display, People · React (web) · since 0.1.0

An overlapping avatar stack of your people with a "+N" overflow chip.

Hover or keyboard focus fans the stack apart on a spring, the face under the pointer lifts, and a name tooltip appears; the chip's tooltip and accessible name list everyone it hides. Photos fall back to initials when missing or broken, each person keeps an identity colour, and an optional presence dot is always backed by text. One person (or max 1) renders a single avatar. `demo` shows it in the header of a shared launch brief with live presence, follow mode and a searchable people list.

## When to use it

Pass `people` as an array of { id, name, src, initials, color, presence, href or onClick }. Keep `max` at 3–6 so the stack reads at a glance; the rest go into the "+N" chip, whose label names them, and `onOverflowClick(hiddenPeople)` lets you open your own full list. `onSelect(person, index)` makes every face a button; a person's `href` makes it a link. For a single avatar pass one person (or max={1}). Use in a document, project or channel header to show who is here, next to Share. For a full member directory, use a table.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/avatar-group/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/media.js`, `components/_shared/page.jsx`, `components/_shared/icons.jsx`, `components/_shared/art.jsx`, `components/_shared/rolling-number.jsx`, `components/_shared/chart.jsx`, `components/_shared/overlay.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "avatar-group" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/avatar-group.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { AvatarGroup } from "./components/avatar-group";

<Theme preset="tweensmith" mode="dark">
  <AvatarGroup
    max={4}
    people={members.map((m) => ({ id: m.id, name: m.name, src: m.photoUrl, presence: m.online ? "active" : "offline", href: `/people/${m.id}` }))}
    onOverflowClick={(hidden) => openMembers(hidden)}
  />
  
  {/* a single avatar */}
  <AvatarGroup people={[{ name: user.name, src: user.photoUrl }]} size="lg" />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` |  | Avatar diameter: sm 28, md 36, lg 44, or px. |
| `max` | `number` | `5` | 1 to 8, step 1 | How many faces show before the rest collapse into "+N". 1 shows a single avatar. |
| `overlap` | `number` | `30` | 10 to 50, step 5 | Overlap % |
| `stackOrder` | `"first-on-top" \| "last-on-top"` | `"first-on-top"` |  | Stack order |
| `live` | `boolean` | `true` |  | Live presence |
| `interval` | `number` | `3000` | 1500 to 6000, step 500 | Live interval (ms) |
| `showPresence` | `boolean` | `true` |  | Draw each person's presence dot (active, idle, offline); the word is added to their accessible name. |
| `lift` | `number` | `10` | 0 to 20, step 2 | Magnet lift (px) |
| `demo` | `boolean` | `false` |  | Show the gallery's live collaboration header (sample team, presence script, follow mode, people list). Ignored when you pass people. Leave off in real UI; `live` and `interval` only apply to it. |
| `people` | `Array<{ id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" \| "idle" \| "offline"; description?: string; alt?: string; href?: string; target?: string; onClick?: (event: React.MouseEvent<HTMLButtonElement>, person: { id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" \| "idle" \| "offline"; description?: string; alt?: string; href?: string; target?: string; key: string }) => void }>` |  |  | Who to show, in order. name is required (it is the accessible name and the tooltip); src falls back to initials (given or taken from the name) when missing or broken; color is the identity colour behind initials; description is a second tooltip line. Any data-… or aria-… key on a person goes onto that face's element. |
| `onSelect` | `(person: { id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" \| "idle" \| "offline"; description?: string; alt?: string; href?: string; target?: string; key: string }, index: number, event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | Called when a face is clicked or activated, with the person you passed (plus the `key` the stack gave it), its index and the click event; makes every face a button. A face with href is a link, and the event is then the link's. |
| `onOverflowClick` | `(hiddenPeople: Array<{ id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" \| "idle" \| "offline"; description?: string; alt?: string; href?: string; target?: string; key: string }>, event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | Makes the "+N" chip a button and gets the people it hides (as passed, plus `key`) and the click event, so you can open your own list. Without it the chip is a focusable label that lists them in its tooltip. |
| `label` | `string` |  |  | Accessible name of the group. Defaults to the names shown and the overflow count ("Ada, Lin and 3 more"). |
| `labels` | `{ active?: string; idle?: string; offline?: string; more?: string; moreNamed?: string; chip?: string }` |  |  | Your own words for any of the stack's, by key: the presence words (active, idle, offline), "more" ("{count} more", the chip's tooltip and the end of the group's name), "moreNamed" ("{count} more: {names}", the chip's accessible name) and "chip" ("+{count}"). Unset keys come from the Theme's Phrasebook, then English. |
| `linkAs` | `component` |  |  | The component a person with `href` is drawn with (a router's link, which takes `href`). Defaults to the Theme's `link` setting, else a plain <a>. |
| `disabled` | `boolean` | `false` |  | Faces and chip stop acting (links lose their href, buttons are disabled) and dim. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root element. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | the stack is fanned out: on hover or keyboard focus, and always on a touch screen when a face can be tapped |
| `data-disabled` | `disabled` is on |

## Presets

| Preset | Values |
|---|---|
| Compact toolbar | `size="sm" max=4 overlap=35` |
| Roomy header | `size="lg" max=6 overlap=20` |
| Right on top | `stackOrder="last-on-top" overlap=40` |
| Static roster | `live=false showPresence=false lift=0` |

## States

`default`, `hover`, `open`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves through each face that is a link or button, then the "+N" chip, one stop each; the focused face shows its name tooltip. | with `people` |
| Enter | Opens a face's link, or calls `onSelect` for a face button. | with `people` |
| Tab | Moves focus into the stack once, onto the last face that had focus (the first face at the start), and fans the stack out; Tab again leaves the stack. | the `demo` header |
| ArrowLeft / ArrowRight / ArrowUp / ArrowDown | Moves focus to the previous or next face or the "+N" chip, and the tooltip follows it. | focus is in the stack |
| Home / End | Moves focus to the first face or to the "+N" chip. | focus is in the stack |
| Enter / Space | On a face, follows that person or stops following; on the chip, opens the people list with focus in its search field. | focus is in the stack |
| Escape | Stops following the person you follow. | following someone, focus in the stack |
| Character | Filters the people list by name or role. | the people list is open |
| ArrowDown / ArrowUp | Moves the highlight to the next or previous person who is here; offline people are skipped. | the people list is open |
| Enter | Follows the highlighted person (or the only match) and closes the list, returning focus to the chip. | the people list is open |
| Escape | Closes the people list and returns focus to the chip. | the people list is open |
| Tab | Cycles between the close button and the search field without leaving the sheet. | the people list is open as a sheet on a phone |

## Screen readers

With `people`, a group named by `label` (default: the names shown and the overflow count, joined in the locale's way); each face is a button, link or image named by the person's `alt` or name plus presence in words, and the "+N" chip is named by the people it hides. The `demo` header is a toolbar whose faces say name, role, presence and what the person is doing, with follow as a pressed state; on touch the stack is a single button that opens the people list. The people list is a dialog with a search combobox over a listbox, a polite count of matches, and a polite live region for joins, leaves and follow changes.

## Changelog

- 0.1.0 (2026-12-03), fixed: A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them.
- 0.1.0 (2026-12-03), fixed: A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it.
- 0.1.0 (2026-11-30), changed: The record types the click event of a person's `onClick`, `onSelect` and `onOverflowClick` as React's own, `React.MouseEvent<HTMLButtonElement>`, and says that a face with `href` is a link whose click it then is. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: Writes data-open while the stack is fanned out and data-disabled while disabled, for selectors; the record lists what it promises for restyling. A `labels` prop and the Theme's Phrasebook give the stack's words, and names are joined in the locale's way. A face with `href` is drawn with `linkAs`, or the Theme's link setting. A person's data-… and aria-… keys reach its face.
- 0.1.0 (2026-11-28), fixed: Right to left: the stack runs from the right, the faces fan out to the left, the presence dot and the chip's number sit on the mirrored side.
- 0.1.0 (2026-11-28), accessibility: The gallery demo's people search ignores Enter and the arrows while an input method is composing.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-23), fixed: The faces' stacking order stays inside the component, so a stack no longer paints over a menu, sheet or sticky bar that sits above the page. While a face shows its name the group lets go, so the name is still over what follows it.
- 0.1.0 (2026-11-20), added: First version of Avatar Group.

## Related

- [Avatar](/docs/components/avatar): One person or team: their profile picture when there is one, otherwise initials on a tint that is always the same for the same name (the identity colours, the same hash Avatar Group uses).
