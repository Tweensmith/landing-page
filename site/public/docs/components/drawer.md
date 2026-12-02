# Drawer

Free · Overlays, Dialogs · React (web) · since 0.1.0

Side sheet or bottom sheet you can throw closed: release decides by distance and velocity, the bottom sheet snaps between half and full, and the backdrop fades with the drag.

Holds any content: a title, a description, your children as the scrolling body and a pinned footer. Modal: focus trap, inert page behind, scroll lock, focus returns.

## When to use it

Use for secondary tasks that keep page context (cart, filters, details, navigation on a phone). Pass `title`, `description`, the body as `children` and actions as `footer` (a node or ({ close, busy }) => node). Pick `side` (right, left, bottom) and `size` (sm, md, lg) or `width`. It opens from its own trigger button; pass `trigger` as your own element or `(props) => <Button {...props} />`, or control it with `open` / `onOpenChange` (opened by state with no `trigger`, it renders no button). Set `busy` while your save runs: the drawer cannot be closed until you clear it. On phones it becomes a bottom sheet; `sheetOnPhone={false}` keeps a side drawer. Keep the header as the drag handle so content can still scroll. `side` names the screen's own side, left or right: in a right-to-left page it does not swap, so there the default `side="right"` is the start of the line and `side="left"` is the end; the header, the Close button and the body follow the page's direction. `labels` replaces the words the drawer writes itself (close, sheetHeight, fullHeight, halfHeight, panel); a Phrasebook on <Theme> fills the rest.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/drawer/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/art.jsx`, `components/_shared/overlay.jsx`, `components/button/index.jsx`, `components/_shared/media.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "drawer" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/drawer.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Drawer } from "./components/drawer";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <Drawer
    title="Filters"
    description="Narrow the list. Changes apply when you press Show."
    side="right"
    size="sm"
    trigger={<Button variant="secondary" label="Filters" />}
    footer={({ close }) => <Button label={`Show ${count} results`} fullWidth onClick={() => { apply(); close(); }} />}
  >
    <FilterForm />
  </Drawer>
  
  {/* app navigation on a phone, opened by state */}
  <Drawer
    side="left"
    sheetOnPhone={false}
    title="Menu"
    open={navOpen}
    onOpenChange={setNavOpen}
  >
    <NavLinks onNavigate={() => setNavOpen(false)} />
  </Drawer>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `side` | `"right" \| "left" \| "bottom"` | `"right"` |  | right, left or bottom. On phones every drawer is a bottom sheet unless sheetOnPhone is false. |
| `width` | `number` | `400` | 300 to 560, step 10 | Width of a side sheet in px (capped at the screen width). |
| `snapPoints` | `boolean` | `true` |  | Half / full snap (bottom) |
| `closeThreshold` | `number` | `0.35` | 0.15 to 0.7, step 0.05 | Close past (fraction) |
| `defaultOpen` | `boolean` | `false` |  | Open on mount when uncontrolled. |
| `sheetOnPhone` | `boolean` | `true` |  | On phones, turn a side drawer into a bottom sheet. false keeps it a side drawer, at most the screen width minus 48px. |
| `triggerLabel` | `string` | `"Open"` |  | Label of the built-in trigger button; when you pass one it is also the drawer's name for screen readers when there is no title. The default, "Open", is never used as that name: give a drawer with no title an `aria-label`. Left at its default the button's word is the `open` label, so `labels` or a Phrasebook translates it. |
| `title` | `string` | `""` |  | Heading of the drawer; also its accessible name. |
| `description` | `string` | `""` |  | One line under the title, linked as the dialog's description. |
| `demo` | `boolean` | `false` |  | Show the gallery's cart when there are no children and no footer. |
| `children` | `node \| ((api: { close: () => void; busy: boolean }) => node)` |  |  | The scrolling body: any content, or ({ close, busy }) => node. Empty by default; the gallery's cart appears only with `demo`. |
| `footer` | `node \| ((api: { close: () => void; busy: boolean }) => node) \| null` |  |  | Pinned actions under the body: any node, or ({ close, busy }) => node. None by default. |
| `size` | `"sm" \| "md" \| "lg"` |  |  | sm, md or lg. Side sheets: 320, 400 or 560px wide (overrides width). Bottom sheets: hug the content up to half the screen, 88% of the screen, or 94%. Left unset, a bottom sheet hugs its content up to 88% of the screen. |
| `open` | `boolean` |  |  | Controlled open state. Leave undefined to let the drawer manage itself. |
| `onOpenChange` | `(open: boolean, reason: "trigger" \| "button" \| "drag" \| "footer" \| "escape" \| "outside") => void` |  |  | (open: boolean, reason) => void. reason: "trigger", "button" (Close), "drag", "footer" (your footer or children called close()), "escape" or "outside". |
| `onClose` | `(reason: "button" \| "drag" \| "footer" \| "escape" \| "outside") => void` |  |  | (reason) => void when the drawer closes, with the same reasons. |
| `closeOnEscape` | `boolean` | `true` |  | Escape closes the drawer. |
| `closeOnOutside` | `boolean` | `true` |  | A press on the backdrop closes the drawer. |
| `showClose` | `boolean` | `true` |  | Show the Close (X) button in the header. If you hide it, give the footer a way out. |
| `busy` | `boolean` | `false` |  | Your own busy flag: Escape, outside press, Close and drag do nothing until it clears; the footer's close() still works. |
| `closeWhileBusy` | `boolean` | `false` |  | Let the drawer close while busy. |
| `trigger` | `element \| ((props: { ref: Ref<HTMLButtonElement>; onClick: () => void; "aria-haspopup": "dialog"; "aria-expanded": boolean; disabled?: boolean }) => node) \| null` |  |  | Your own trigger: an element (cloned with a ref, onClick and aria attributes), or (props) => node spreading { ref, onClick, aria-haspopup, aria-expanded, disabled }. Left out, a built-in button labelled `triggerLabel` shows, unless you pass `open`. null renders none. |
| `triggerIcon` | `string` | `"none"` |  | Icon name on the built-in trigger button, or "none". |
| `disabled` | `boolean` | `false` |  | Disables the trigger so the drawer can't be opened from it. |
| `returnFocusTo` | `RefObject<HTMLElement \| null> \| HTMLElement \| string \| (() => RefObject<HTMLElement \| null> \| HTMLElement \| string \| null) \| false` |  |  | Where focus goes on close: a ref, an element, a CSS selector or a function returning one. Default: the trigger, else what had focus before opening, else the control nearest to it. false leaves focus alone. |
| `labels` | `{ close?: string; sheetHeight?: string; fullHeight?: string; halfHeight?: string; panel?: string; open?: string }` |  |  | Words the drawer writes itself, for translation: close ("Close", the Close button's name for screen readers), sheetHeight ("Sheet height", the bottom sheet's grabber), fullHeight and halfHeight ("Full height", "Half height", the grabber's value), panel ("Panel", the dialog's name when there is no title, no `aria-label` and no `triggerLabel` of yours), open ("Open", the built-in trigger's word while `triggerLabel` is left at its default). Pass only the ones you change; a Phrasebook on <Theme> fills the rest. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The dialog panel (null while closed). className, style and other props go to it too. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the dialog panel, a <div>, and so do className and style, merged with the panel's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`; the dialog panel, not the trigger; rendered only while open or closing. The backdrop is its sibling, so it does not take className or style. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | while the drawer is open (off while it slides away) |
| `data-loading` | `busy` is on |
| `data-dragging` | while the header is being dragged |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-side` | `right` `left` `bottom` | never: always written; it is the side the drawer is shown at, so bottom on a phone with `sheetOnPhone` |
| `data-size` | `sm` `md` `lg` | not set: a side sheet takes `width`, a bottom sheet hugs its content |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-drawer-fill` | `--ts-surface` | The panel's background |
| `--ts-drawer-radius` | `--ts-radius-lg` + 4px (bottom sheet: + 6px, on phones + 8px) | The corners on the panel's open edge; the edges against the screen stay square |
| `--ts-drawer-line` | `--ts-line` | The panel's edge and the line above the footer |
| `--ts-drawer-gap` | 10px | The space between the body's children |
| `--ts-drawer-width` | the `width` prop, or 320px, 400px or 560px by `size` | A side sheet's width, still capped at the screen (on phones the screen less 48px); set, it wins over `width` and `size`. Only with side left or right. |

## Presets

| Preset | Values |
|---|---|
| Bottom sheet | `side="bottom"` |
| Left | `side="left"` |

## States

`default`, `open`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space | Opens the drawer and moves focus to the element marked `data-autofocus`, else to Close. | on the trigger |
| Tab / Shift+Tab | Moves through the drawer's controls and wraps at the ends; focus does not leave the drawer. The order is Close, the body's controls, then the footer's; on a bottom sheet the grabber comes first. Tab onto a control below the fold of a half-height sheet raises the sheet to full height. |  |
| Escape | Closes the drawer and returns focus to the trigger. Opened by state with no trigger, focus returns to what had it before, or to `returnFocusTo` when that is given. | closeOnEscape, and not `busy` (unless `closeWhileBusy`) |
| Enter / Space | Closes the drawer and returns focus the same way. | on Close, or on a footer control that calls `close` |
| ArrowUp / ArrowRight / PageUp / End | Raises the sheet to full height. | on a bottom sheet's grabber |
| ArrowDown / ArrowLeft / PageDown / Home | Lowers the sheet to half height. | on a bottom sheet's grabber |
| Enter / Space | Switches the sheet between half and full height. | on a bottom sheet's grabber |

## Screen readers

A modal dialog (aria-modal) named by `title`, else `aria-label`, else a `triggerLabel` you passed, else "Panel", and described by `description`; the title is a heading. While it is open the page behind is inert, so nothing outside the drawer is read or reached. The trigger says aria-haspopup="dialog" and whether the drawer is open (aria-expanded). Close is a button named "Close". On a bottom sheet the grabber is a vertical slider named "Sheet height" whose value reads "Half height" or "Full height". While `busy` the dialog is aria-busy and, unless `closeWhileBusy` is set, Close is disabled and Escape and a press outside do nothing until it clears. If Close holds focus when it turns disabled, focus moves to the dialog itself and returns to Close when `busy` clears, unless the reader has moved on.

## Changelog

- 0.1.0 (2026-12-01), changed: The built-in trigger's word, "Open", is now one of the drawer's labels (`open`): left at its default, `labels` or a Phrasebook translates it with the drawer's other words. A `triggerLabel` of yours shows as before.
- 0.1.0 (2026-12-01), fixed: A drawer with no `title` and no `triggerLabel` of yours was announced to screen readers as "Open", the built-in button's default word, even with your own trigger or none. It is now announced as "Panel" (the `panel` label, which a Phrasebook translates). A `triggerLabel` you pass still names it, and so do `title`, `aria-label` and `aria-labelledby`. Nothing you see changed. A drawer with no title should be given an `aria-label`.
- 0.1.0 (2026-12-01), fixed: When `busy` turned on while Close held focus, focus fell to the page behind the drawer and stayed there, so a keyboard or screen reader user lost their place. Focus now moves to the dialog itself for that time and returns to Close when `busy` clears, unless the reader has moved on. With `closeWhileBusy`, or with focus anywhere else, nothing changed.
- 0.1.0 (2026-12-01), changed: The record now says what each key does and what a screen reader is told, written from pressing every key and reading what the drawer reports. The component did not change.
- 0.1.0 (2026-11-30), changed: The record types a ref given as `returnFocusTo` as `RefObject<HTMLElement | null>`, which is what `useRef<HTMLButtonElement>(null)` gives under React 19's types; as the record was worded, types generated from it would have refused a plain ref. Nothing in the component changed.
- 0.1.0 (2026-11-30), fixed: An element given as `trigger` from a server component is kept. Next.js's development server hands such an element over in a form the drawer did not recognise, so it drew its own Open button in its place and the page failed to hydrate. A trigger given from a client component behaves as before.
- 0.1.0 (2026-11-30), changed: The record now gives the exact types of `children`, `footer`, `side`, `onOpenChange`, `onClose`, `trigger`, `returnFocusTo` and `ref`, so the TypeScript declaration checks them. Nothing in the component changed.
- 0.1.0 (2026-11-30), changed: Drawer is now part of the free set, and nothing about its look or behaviour changed. You can restyle it through the variables its record lists (fill, corners, line, gap, a side sheet's width), replace the words it writes with the new `labels` prop or a Phrasebook, and use it right to left: the header and the Close button follow the page's direction. The panel carries `data-open`, `data-loading` and `data-dragging` while those states are on.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Drawer.

## Related

- [Modal](/docs/components/modal): Dialog that grows out of the button that opened it and shrinks back on close, over a dimmed, blurred background.
