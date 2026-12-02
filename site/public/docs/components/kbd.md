# Kbd

Free · Feedback, Status · React (web) · since 0.1.0

A keyboard shortcut shown in text, a menu, a tooltip or a button: one key, a combination or a sequence, written once and right for the reader.

`keys="mod+k"` shows ⌘ K on Apple platforms and Ctrl K elsewhere, with the modifiers in the platform's own order. A combination is one flat face with the keys inside it; a sequence ("g i") is separate faces joined by a short wire. A screen reader hears the keys' names ("Command K", "G then I"), never the glyphs, and copying a selection gives the platform's text ("⌘K", "Ctrl+K"). With `listen` it hears the reader press it: each key lights while it is held, a completed shortcut gives one confirming ring on the kit's spring and calls `onMatch`, and in a sequence the wire drains over the time left to press the next key. Flat by design: a hairline outline and a quiet fill, no raised cap. It never changes the height of the line it sits on.

## When to use it

Use wherever a shortcut is named: in running text, a menu item, a tooltip, a button, a shortcuts help panel. Write the shortcut once in `keys`: `+` joins keys held together ("mod+shift+p"), a space separates keys pressed one after another ("g i"). `mod` is Command on Apple platforms and Control elsewhere; `alt` is Option there and Alt elsewhere; `meta` is Command, Windows or Super. Other names: shift, ctrl, enter, backspace, delete, escape, tab, space, up, down, left, right, home, end, pageup, pagedown, capslock, f1 to f24, and any single character. For keys a string cannot hold, pass an array of steps, each a string or an array of names taken literally ([["mod", "+"]]). Glyphs: Command ⌘, Control ⌃ on Apple and Ctrl elsewhere, Option ⌥ / Alt, Shift ⇧, Enter ↵, Backspace ⌫, Delete Del, Escape Esc, Tab Tab, Space Space, Caps Lock ⇪, arrows ↑ ↓ ← →, F1 to F24 as written, letters in capitals. The platform is read once per page (`platform` overrides it). On a server, and while React hydrates that HTML, a key that depends on the platform is an empty face held at the width of its widest form ("Ctrl"); it is filled in before the first hydrated frame is painted, so on Windows and Linux nothing moves, and on Apple platforms the face narrows once, sideways only, before the page is interactive. Don't use it for something that is not a key (a code value, a file name: use code), and don't make it the only way to do something: a shortcut is a faster way, never the only one. With `listen` it binds the shortcut: `onMatch(event)` is called when the reader completes it. It listens politely: never while focus is in a text field, a textarea, a select or anything editable (unless `allowInFields`), never on a key repeat, never when a modifier the shortcut does not name is also held, and it leaves the browser's own action alone unless `preventDefault` is set. A sequence must be finished within `sequenceMs`. Matching: letters match by the key the reader's layout produces, so a Dvorak or AZERTY reader presses the letter shown; when Option (or a non-Latin layout) changes what a letter key produces, it falls back to the physical key, which on a layout whose letters sit elsewhere (Dvorak with Option, for example) is the key in that position on a US layout. Digits fall back to the physical key under Shift or Option; other characters match by what is produced, with Shift ignored for a symbol such as "?" unless the shortcut names Shift. Some combinations never reach a page because the system or the browser keeps them (Command+Q, Command+W, Control+Alt+Delete). Touch: a Kbd is text, not a control, so it needs no target; on a touch screen with no keyboard nothing is pressed, and the keys are simply shown. Use tone `onAccent` inside a primary Button or a Tooltip (it takes the host's text colour) and `plain` for the glyphs alone in dense menus. `size` sets it against the surrounding text, so it follows the type it sits in and the look's --ts-size with it.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/kbd/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "kbd" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/kbd.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Kbd } from "./components/kbd";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <p>Press <Kbd keys="mod+k" /> to search, or <Kbd keys="g i" /> to go to your inbox.</p>
  
  {/* bind the action and the hint in one place */}
  <Kbd keys="mod+shift+p" listen preventDefault onMatch={() => openCommandMenu()} />
  
  {/* inside a primary button */}
  <Button aria-keyshortcuts="Meta+Enter">Send <Kbd keys="mod+enter" tone="onAccent" size="sm" /></Button>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `keys` | `string \| (string \| string[])[]` | `""` |  | The shortcut. "+" joins keys held together ("mod+shift+p"), a space separates keys pressed one after another ("g i"). Or an array of steps, each a string ("mod+k") or an array of key names taken literally (["mod", "+"]). |
| `platform` | `"auto" \| "mac" \| "windows" \| "linux"` | `"auto"` |  | Whose keys to show (and to listen for). auto reads the reader's platform once per page. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Its type against the surrounding text (0.78, 0.86 or 0.94 of it), so it scales with what it sits in. |
| `tone` | `"default" \| "onAccent" \| "plain"` | `"default"` |  | default: hairline outline and quiet fill from the theme. onAccent: drawn from the host's text colour, for a primary Button or a Tooltip. plain: the glyphs alone, for dense menus. |
| `listen` | `boolean` | `false` |  | Hear the reader press it: keys light while held, a completed shortcut confirms and calls onMatch. |
| `allowInFields` | `boolean` | `false` |  | Also listen while focus is in a text field, textarea, select or editable element. |
| `preventDefault` | `boolean` | `false` |  | Prevent the browser's own action for the keydown that completes the shortcut. |
| `sequenceMs` | `number` | `1000` | 300 to 3000ms, step 50 | Time allowed between the keys of a sequence, in ms. The wire between them drains over it. |
| `spring` | `"snappy" \| "settle" \| "soft" \| "entrance" \| "playful"` | `"snappy"` |  | The kit's named spring for the confirming ring. |
| `label` | `string` | `""` |  | Replaces the whole spoken name. |
| `disabled` | `boolean` | `false` |  | Dimmed, and it does not listen. |
| `demo` | `boolean` | `false` |  | With no keys: Northwind's keyboard shortcuts panel, every row listening. For the gallery and the docs: the sample panel is a file of its own beside the component, which an install does not include, and without that file `demo` changes nothing (with no keys the Kbd draws nothing, as without `demo`). |
| `children` | `string` |  |  | A single key, written literally, when `keys` is not given (<Kbd>Esc</Kbd>). |
| `onMatch` | `(event: KeyboardEvent) => void` |  |  | Called with the keydown that completes the shortcut (only with `listen`). |
| `labels` | `Record<string, string>` |  |  | Words by key, for other languages (a Phrasebook given to Theme does the same for every Kbd). A key's spoken name under the key's name ("meta", "ctrl", "alt", "shift", "enter", "/", "k"...), for every platform; a name that differs by platform also has a form per platform ("metaMac", "metaLinux", "metaOther"; "altMac", "enterMac", "backspaceMac", "deleteMac" and their "…Other"). "then" joins the steps of a sequence. The copy… keys are what a selection copies off Apple platforms ("copyCtrl": "Strg", "copyShift", "copyEnter", "copyMetaOther"...). |
| `as` | `string` | `"kbd"` |  | The root element. Keep it kbd unless it sits where kbd cannot. |
| `className` | `string` |  |  | Class on the root element. |
| `style` | `React.CSSProperties` |  |  | Style on the root element (--ts-kbd-radius, --ts-kbd-line, --ts-kbd-fill and the other variables in its styling list restyle it). |
| `ref` | `Ref<HTMLElement>` |  |  | The root <kbd>. |
| `...rest` | `attributes` |  |  | Any other attribute (id, data-*, aria-*) goes to the root <kbd>. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<kbd>`; the element `as` names. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-success` | with `listen`, once the reader completes the shortcut, until its keys change or it stops listening |
| `data-disabled` | `disabled` is on |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `md` `lg` | never; md by default |
| `data-tone` | `default` `onAccent` `plain` | never; default by default |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-kbd-fill` | `--ts-ink` at 5% (onAccent: the text colour at 14%; plain: none) | The face's fill |
| `--ts-kbd-ink` | the text colour (plain: at 78%) | The glyphs' colour |
| `--ts-kbd-line` | `--ts-ink` at 20% (onAccent: the text colour at 38%; plain: none) | The face's outline colour |
| `--ts-kbd-border` | 1px | The thickness of the outline, the hairline between keys and the wire |
| `--ts-kbd-radius` | `--ts-radius-sm`, at most .42em | The face's corners |
| `--ts-kbd-pad-x` | .42em (plain: .1em) | Space either side of each key's glyph |
| `--ts-kbd-pad-y` | .2em | Space above and below the glyphs (it does not change the line's height) |
| `--ts-kbd-divider-line` | `--ts-ink` at 13% (onAccent: the text colour at 26%; plain: none) | The hairline between the keys of a combination |
| `--ts-kbd-lit-fill` | `--ts-accent` (onAccent: `--ts-accent-ink`; plain: `--ts-accent` at 16%) | A key's fill while it is held (with `listen`) |
| `--ts-kbd-lit-ink` | `--ts-accent-ink` (onAccent: `--ts-accent`; plain: `--ts-accent-text`) | A key's glyph colour while it is held (with `listen`) |
| `--ts-kbd-success-line` | `--ts-accent` (onAccent: the text colour; plain: none on the step, `--ts-accent-text` for the wire's run and the ring) | The outline of a completed step, the wire's run and the confirming ring. Only with `success`. |
| `--ts-kbd-success-fill` | `--ts-accent` at 12% (onAccent: the text colour at 24%; plain: none) | The fill of a completed step. Only with `success`. |
| `--ts-kbd-success-ink` | `--ts-accent-text` (onAccent: the text colour) | The glyphs of a completed step. Only with `success`. |
| `--ts-kbd-wire-width` | .62em | The length of the wire between the steps of a sequence |

## Presets

| Preset | Values |
|---|---|
| Menu | `tone="plain" size="sm"` |
| Listening | `keys="mod+k" listen=true` |

## States

`default`, `active`, `success`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Character | Pressing the shortcut's own keys lights each one while it is held; completing the combination, or the sequence within sequenceMs, calls onMatch. | listen is on, focus is not in editable text (unless allowInFields) |
| Tab | Passes over it: a Kbd is text and takes no focus. |  |

## Screen readers

Each Kbd is read as the names of its keys: "Command K" ("Control K" off Apple platforms), "Control Shift P", "G then I". The drawn glyphs are hidden from assistive technology and the names are in visually hidden text, so the shortcut is read in place with the sentence around it. `label` replaces the whole name; `labels` replaces any key's spoken name and the word "then", for other languages. A Kbd is not focusable and has no role of its own; a control it labels should also carry aria-keyshortcuts. Listening announces nothing: what the shortcut does is the announcement.

## Changelog

- 0.1.0 (2026-11-30), changed: The keyboard shortcuts panel the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Button or the icons, so installing Kbd brings neither along. With `demo` and no sample file the Kbd draws from its props. The Kbd itself and the gallery's sample are unchanged.
- 0.1.0 (2026-11-30), fixed: Its --ts-kbd-* variables now take effect from a class of yours or from an element around the key, as well as from style, and a value you set wins in every tone, plain included (the lit key, a completed step's glyphs, the wire's run and the ring); the look is unchanged.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled while disabled (it was data-off) and data-success once a listened shortcut is completed (it was data-matched). Variables renamed to the kit's scheme: --ts-kbd-split is --ts-kbd-divider-line, --ts-kbd-lit is --ts-kbd-lit-fill, --ts-kbd-wire is --ts-kbd-wire-width, the --ts-kbd-done-* trio is --ts-kbd-success-*; the wire colour and the ring's reach are private now. The record lists what you can restyle in a styling field.
- 0.1.0 (2026-11-28), changed: Every word Kbd writes is in one table read through labels and the Theme's Phrasebook: the spoken key names, "then", and the names a selection copies off Apple platforms (so a German page can copy "Strg+C").
- 0.1.0 (2026-11-25), added: First version of Kbd.

## Related

- [Badge](/docs/components/badge): A short status label or tag on a row, a card or a heading: Paid, Draft, Beta, 3 new.
- [Badge Counter](/docs/components/badge-counter): A count bubble (or a dot) on your own element: wrap an icon, avatar or tab and it sits on its corner.
- [Alert Banner](/docs/components/alert-banner): Inline message with a tone, an action pair and dismiss.
