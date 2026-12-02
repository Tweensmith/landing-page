# Mode Switch

Free · Forms, Choices · React (web) · since 0.1.0

The reader's choice of light, dark or their system's setting, drawn as a sun, a moon and a screen and never as words.

The thumb travels to the chosen icon on a spring and the sun turns in to meet it. It works out what the choice comes to, light or dark, and tells you, including when the system changes while the choice is System, so you hand one value to your Theme. Give it a storage key and it remembers the choice in the browser and keeps every switch with that key in step, on the page and in other tabs. It can drop the system choice, or become a single button that steps to the next choice.

## When to use it

Use where the reader chooses how the whole interface looks: a navbar, a footer, a settings page. Keep the mode in your own state and hand it to the Theme: `const [mode, setMode] = useState("dark")`, `<Theme mode={mode}>`, and inside it `<ModeSwitch storageKey="mode" onModeChange={setMode} />`. In a framework with server components that state and the Theme live in a client component. `value`, `defaultValue` and `onChange` are the choice, one of "light", "dark" and "system"; `onModeChange` is what that comes to, "light" or "dark". It is called once when the page is live, before the browser paints, and again on every change, including when the system changes while the choice is System. With `storageKey` the choice is kept in the browser's local storage under that name and read when the page is live; every switch with the same key stays in step, on the same page (a desktop and a mobile navbar) and in other tabs. It is written when the choice has changed, so a controlling parent that turns a choice down stores nothing. The switch does the remembering, so it has to be on the page for a stored choice to apply: put it in a layout every page shares. A page built in the browser is in the right mode from its first paint. A page built on a server is drawn in whatever mode your state starts with, and changes once it is live if the stored choice or the system says otherwise. To avoid that change, keep two cookies yourself, the choice (`onChange`) and the mode it came to (`onModeChange`); on the server start your `mode` state from the second and pass the first as `value`. A first visit with the choice on System is still a guess, since a server cannot see the reader's system. `system={false}` offers the two modes only (a stored or given "system" is then shown as the mode it comes to, and is still what `onChange` is handed from storage). `cycle` makes it one square button showing the current choice that steps to the next on each press, in the order light, dark, system, for a crowded navbar; the three-icon form shows every choice and is the default. The icons are the kit's sun, moon and desktop. There is no text and no option for one: `label` names the control and `labels` names each choice for a screen reader and the tooltip, so translate those. Sizes are Button's heights: 34, 42 and 52px; on a phone or a touch screen it is 44 tall at least and each choice is 44 wide. Its corners follow Button's (`buttonShape` on the Theme). Do not use it for an on/off setting (use Switch) or for a choice among your own options (use Segmented Control). The attributes and variables you can restyle with are listed under styling.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/mode-switch/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "mode-switch" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/mode-switch.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { ModeSwitch } from "./components/mode-switch";
import { useState, type ReactNode } from "react";

// Theme is the kit's own (components/_shared/theme)
export function App({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<"light" | "dark">("dark");
  return (
    <Theme mode={mode} page>
      <header>
        {/* remembers the choice and follows the system while the choice is System */}
        <ModeSwitch storageKey="mode" onModeChange={setMode} />
      </header>
      {children}
    </Theme>
  );
}

{/* a single button for a crowded navbar, light and dark only */}
<ModeSwitch cycle system={false} storageKey="mode" onModeChange={setMode} />

{/* controlled, with your own names for a translated page */}
<ModeSwitch value={choice} onChange={setChoice} onModeChange={setMode}
  label="Farbmodus" labels={{ light: "Hell", dark: "Dunkel", system: "System" }} />
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `defaultValue` | `"light" \| "dark" \| "system"` | `"system"` |  | The choice to start with when you do not control it. A stored choice replaces it once the page is live. |
| `disabled` | `boolean` | `false` |  | Shown but not usable. |
| `system` | `boolean` | `true` |  | Offer the system choice. Off leaves light and dark. |
| `cycle` | `boolean` | `false` |  | One button showing the current choice; each press steps to the next. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Height: 34, 42 or 52px. On a phone or touch screen 44 at least, with each choice 44 wide. |
| `demo` | `boolean` | `false` |  | Adds a drawing of a page that follows the choice. Gallery only. |
| `value` | `"light" \| "dark" \| "system"` |  |  | The choice, when you control it. Update it in `onChange`. |
| `onChange` | `(value: "light" \| "dark" \| "system", event: React.MouseEvent<HTMLButtonElement> \| React.KeyboardEvent<HTMLDivElement> \| null) => void` |  |  | Called with the new choice. The event is the click on a choice or the key press on the group, and null when the choice came from storage. |
| `onModeChange` | `(mode: "light" \| "dark") => void` |  |  | Called with what the choice comes to: once when the page is live, before the browser paints, then on every change, including a change of the system's setting while the choice is System. Hand it to your Theme's `mode`. |
| `storageKey` | `string` |  |  | Remember the choice in the browser's local storage under this name. Every switch with the same key stays in step, on this page and in other tabs. Left out, nothing is stored. |
| `label` | `string` |  |  | The control's name for a screen reader: "Colour mode" when left out, or the Phrasebook's `name`. An `aria-label` of your own replaces it. |
| `labels` | `{ name?: string, light?: string, dark?: string, system?: string, buttonName?: string }` |  |  | Each choice's name, for a screen reader and the tooltip. Defaults: Light, Dark, System; name is the control's own when `label` is not given (Colour mode). buttonName is the one button's name with `cycle`, default "{name}: {mode}" ({name} is the label, {mode} the current choice's name). A Theme's Phrasebook can give them too; these win. |
| `className` | `string` |  |  | Class on the root, beside the component's own. |
| `style` | `React.CSSProperties` |  |  | Style on the root. The variables under styling can be set here or on any element above. |
| `ref` | `Ref<HTMLElement>` |  |  | The radio group, or the button with `cycle`. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root. |

## Styling

Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<div>`; a button with `cycle`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | On | When |
|---|---|---|
| `data-disabled` | the root | `disabled` is on |
| `data-checked` | each option (not with `cycle`) | the option is the chosen one |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `lg` | `md` |
| `data-cycle` | present when on | off |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-mode-switch-fill` | `--ts-surface2` | The track |
| `--ts-mode-switch-line` | `--ts-line` | The track's edge |
| `--ts-mode-switch-thumb-fill` | `--ts-surface` (a lifted grey in dark mode) | The thumb under the chosen icon. Only with three icons, not `cycle`. |
| `--ts-mode-switch-ink` | `--ts-ink2` | Icons at rest |
| `--ts-mode-switch-checked-ink` | `--ts-ink` | The chosen icon, an icon under the pointer, and the one button's icon |
| `--ts-mode-switch-radius` | Button's corners (`--ts-radius-button`, else `--ts-radius-md`) | The track's corners; the thumb and options follow, less the inner space |

## Presets

| Preset | Values |
|---|---|
| Two modes | `system=false defaultValue="dark"` |
| One button | `cycle=true defaultValue="dark"` |
| Small | `size="sm"` |

## States

`default`, `hover`, `focus`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the chosen icon; the control is one stop. |  |
| ArrowRight / ArrowDown | Chooses the next mode, wrapping from the last to the first. Left and right swap in a right-to-left page. |  |
| ArrowLeft / ArrowUp | Chooses the previous mode, wrapping from the first to the last. |  |
| Home / End | Chooses the first or the last mode. |  |
| Enter / Space | With `cycle`: steps to the next mode. |  |

## Screen readers

A radio group named by `label` ("Colour mode") with one radio per choice, each named by `labels` ("Light", "Dark", "System") and marked checked or not; the icons are hidden from it. Each choice's name is also its tooltip. With `cycle` it is one button whose name is the label and the current choice ("Colour mode: Dark"), with the choice alone as its tooltip; after a press the new name is also said through a polite status message, since not every screen reader re-reads a focused button whose name changed. Disabled is announced and skipped by Tab. In forced colours the track keeps an edge and the chosen icon takes the system's highlight.

## Changelog

- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: `children` and the mode's state are typed. The component did not change.
- 0.1.0 (2026-11-30), changed: The record types `onChange`'s event as what it is: React's click on a choice or React's key press on the group, and null when the choice came from storage. It was typed as the browser's plain Event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: The chosen option carries `data-checked` (it was `data-selected`), as every radio set in the kit does, and its colour variable is `--ts-mode-switch-checked-ink` (it was `--ts-mode-switch-selected-ink`). Nothing is released, so the old names are not kept.
- 0.1.0 (2026-11-28), changed: Its words are read through the Phrasebook: `labels` still wins, then a Theme's Phrasebook, then the English. The one button's name with `cycle` is one entry, buttonName ("{name}: {mode}"). Its restyling attributes and variables moved from the usage text to the record's styling field.
- 0.1.0 (2026-11-27), added: First version of Mode Switch.

## Related

- [Segmented Control](/docs/components/segmented-control): Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
- [Switch](/docs/components/switch): On/off setting with label and description.
- [Radio Group](/docs/components/radio-group): Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).
