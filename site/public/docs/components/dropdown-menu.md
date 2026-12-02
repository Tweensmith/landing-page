# Dropdown Menu

Free · Overlays, Menus · React (web) · since 0.1.0

Action menu with nested submenus, checkbox items and typeahead.

A safe triangle from the pointer to the submenu keeps it open while you cut diagonally across other items.

## When to use it

Use for a list of actions behind one button (row actions, an overflow menu). Pass `items` as plain objects {id, label, icon, shortcut, disabled, danger, items (submenu), type:'checkbox'}, with {separator:true} between groups and {type:'label', label} for a group heading, and handle `onSelect(id, item)`. A label or an icon may be a node as well as a string (a string icon is an icon's name); give a node label a `textValue` for typeahead and the announcement, else its words are read. The menu closes on select unless `closeOnSelect` is false. Swap the button with `trigger`, control it with `open` / `onOpenChange`, and hold checkbox state with `checked` / `onCheckedChange`. Keep to 3 levels and put destructive actions last.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/dropdown-menu/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/overlay.jsx`, `components/_shared/menu.jsx`, `components/_shared/media.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "dropdown-menu" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/dropdown-menu.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { DropdownMenu } from "./components/dropdown-menu";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <DropdownMenu
    label="More"
    placement="bottom-end"
    items={[
      { id: "rename", label: "Rename", icon: "edit", shortcut: "F2" },
      { id: "copy", label: "Copy link", icon: "link" },
      { separator: true },
      { id: "delete", label: "Delete", icon: "trash", danger: true },
    ]}
    onSelect={(id) => run(id)}
  />
  
  {/* your own trigger, controlled checkboxes */}
  <DropdownMenu
    trigger={(props) => <Button {...props} variant="ghost" label="View" />}
    items={[{ type: "label", label: "Show" }, { id: "grid", label: "Grid", type: "checkbox" }]}
    checked={view}
    onCheckedChange={(id, on) => setView((v) => ({ ...v, [id]: on }))}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `"Options"` |  | Text of the built-in trigger button; also the menu's accessible name. |
| `placement` | `"bottom-start" \| "bottom-end" \| "top-start" \| "right-start"` | `"bottom-start"` |  | Placement |
| `showSafeArea` | `boolean` | `false` |  | Show safe triangle |
| `defaultOpen` | `boolean` | `false` |  | Open on mount when uncontrolled. |
| `demo` | `boolean` | `false` |  | Sample content |
| `items` | `Array<{ id?: string; label: string \| node; textValue?: string; icon?: string \| node; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: () => void; items?: Array<{ id?: string; label: string \| node; textValue?: string; icon?: string \| node; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: () => void; items?: Array<{ id?: string; label: string \| node; textValue?: string; icon?: string \| node; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: () => void } \| { separator: true } \| { type: "separator" } \| { type: "label" \| "group"; label: string } \| null> } \| { separator: true } \| { type: "separator" } \| { type: "label" \| "group"; label: string } \| null> } \| { separator: true } \| { type: "separator" } \| { type: "label" \| "group"; label: string } \| null>` |  |  | [{ id, label, icon, shortcut, disabled, danger, items, type: 'checkbox', closeOnSelect }], plus { separator: true } and { type: 'label', label } for group headings. Empty by default; with no items the menu does not open. `icon` is an icon name or a node, `label` a string or a node, `textValue` the text typeahead and the announcement read for a node label (else its words). An item's own data-* and aria-* keys go onto its row. The type spells out three levels of submenu, and deeper levels take the same shape. |
| `onSelect` | `(id: string, item: { id?: string; label: string \| node; textValue?: string; icon?: string \| node; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: () => void }) => void` |  |  | (id, item) => void when an item is chosen (not for checkbox items or submenu parents). id falls back to the label when an item has none. |
| `icon` | `string` | `"more"` |  | Icon before the label on the built-in trigger, or "none". |
| `trigger` | `node \| ((props: { ref: (el: HTMLElement \| null) => void; onClick: () => void; onKeyDown: (event: { key: string; preventDefault: () => void }) => void; disabled?: boolean; open: boolean; "aria-haspopup": "menu"; "aria-expanded": boolean; "aria-controls"?: string; "data-open"?: string }) => node)` |  |  | Your own trigger: an element (cloned with ref, onClick, onKeyDown, aria attributes and data-open while open) or (props) => node spreading { ref, onClick, onKeyDown, disabled, aria-haspopup, aria-expanded, data-open }. |
| `open` | `boolean` |  |  | Controlled open state. |
| `onOpenChange` | `(open: boolean, reason: "trigger" \| "select" \| "escape" \| "outside") => void` |  |  | (open: boolean, reason) => void; reason is "trigger", "select", "escape" (Escape or Tab) or "outside". |
| `closeOnSelect` | `boolean` | `true` |  | Close after an item is chosen. An item's own closeOnSelect wins. |
| `closeOnEscape` | `boolean` | `true` |  | Escape closes the menu (it still closes an open submenu). |
| `closeOnOutside` | `boolean` | `true` |  | A press outside closes the menu. |
| `checked` | `Record<string, boolean>` |  |  | Controlled checkbox state, { [id]: boolean }. |
| `defaultChecked` | `Record<string, boolean>` | `{}` |  | Initial checkbox state when uncontrolled. `defaultChecks` is the older name and still works. |
| `defaultChecks` | `Record<string, boolean>` |  |  | Older name for `defaultChecked`, kept so existing code works. Use `defaultChecked`. |
| `onCheckedChange` | `(id: string, checked: boolean, all: Record<string, boolean>) => void` |  |  | (id, checked, all) => void when a checkbox item is toggled. |
| `disabled` | `boolean` | `false` |  | Disables the trigger. |
| `labels` | `{ back?: string }` |  |  | Words the menu writes itself, for translation: back ("Back", the first row of a submenu opened in place on phones). Pass only the ones you change; a Phrasebook on <Theme> fills the rest. |
| `ref` | `Ref<HTMLElement>` |  |  | The trigger button. className, style and other props go to it too. |
| `portal` | `boolean \| Element \| RefObject<Element \| null>` | `true` |  | Where the menu renders. true: through a portal into document.body, carrying the theme tokens found at the trigger, so an ancestor with overflow:hidden, transform, filter or backdrop-filter can't clip or move it (it still opens above a Modal or Drawer it sits in, and stays part of it for focus and outside presses). false: in place inside the component, as before. An element or ref: portaled into that element instead. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the menu's <button>, and so do className and style, merged with the button's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<button>`; your own `trigger`, which gets `data-open` too; className reaches only the built-in button. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | the menu is open |
| `data-disabled` | `disabled` is on (the built-in button) |

## Presets

| Preset | Values |
|---|---|
| See the triangle | `showSafeArea=true` |
| Align end | `placement="bottom-end"` |

## States

`default`, `open`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space / ArrowDown | Opens the menu with focus on the first item. | on the button |
| ArrowUp | Opens the menu with focus on the last item. | on the button |
| ArrowDown / ArrowUp | Moves to the next or previous item, skipping disabled items and wrapping at the ends. |  |
| Home / End | Moves to the first or last item. |  |
| Character | Moves to the next item whose label starts with that letter; letters typed quickly match a longer start. |  |
| Enter / Space | Chooses the item, closes the menu and returns focus to the button. | on a plain item |
| Enter / Space | Ticks or unticks the item and keeps the menu open. | on a checkbox item |
| Enter / Space / ArrowRight | Opens the submenu and moves to its first item; in a right-to-left page ArrowLeft opens it, and the submenu opens to the left. | on an item with a submenu |
| ArrowLeft / Escape | Closes the submenu and returns to the item that opened it; in a right-to-left page ArrowRight closes it. | in a submenu |
| Escape | Closes the menu and returns focus to the button. |  |
| Tab | Closes the menu and leaves focus on the button. |  |
| Enter / Space | Opens the submenu in place of the list, with a Back row first that returns to the level above. | phones and touch screens |

## Screen readers

The button has aria-haspopup="menu", aria-expanded and aria-controls, and is named by `label` (or by your `trigger`'s own name). The menu is role menu named by `label`; items are menuitem, checkbox items menuitemcheckbox with aria-checked, items with a submenu carry aria-haspopup and aria-expanded, and disabled items aria-disabled. A chosen item's label is said through a polite live region.

## Changelog

- 0.1.0 (2026-11-30), fixed: An element given as `trigger` from a server component is kept. Next.js's development server hands such an element over in a form the menu did not recognise, and the page failed to hydrate. A trigger given from a client component behaves as before.
- 0.1.0 (2026-11-28), changed: The trigger carries data-open while the menu is open (your own trigger too) and the built-in button data-disabled, listed in a styling field. An item's label and icon take a node as well as a string; typeahead and the announcement read `textValue`, else a string label, else the label's words. The phone drill-down's Back row reads its word from a new `labels` prop, then a Phrasebook on <Theme>.
- 0.1.0 (2026-11-25), changed: Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Dropdown Menu.

## Related

- [Select](/docs/components/select): Dropdown select field for picking one value, or several, from a list of options: a country, a role, a time zone, a status.
