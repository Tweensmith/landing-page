# Button Group

Free · Actions, Buttons · React (web) · since 0.1.0

A set of actions that belong together (Save / Save and close; Reply, Forward, Archive; Previous / Next), drawn and behaving as one object that always fits where it is put.

When its row is too narrow, the trailing actions (lowest priority first) fold into one More button that opens the kit's Dropdown Menu with exactly those actions, decided by measuring before paint, so a narrow first paint never shows a wrapped or clipped row; when room returns they come back. An action that leaves closes into the More button and one that returns opens out of it on a named spring, the neighbours sliding by transform. Attached, it is one outline: outer corners follow the theme's button shape, inner corners are square, and there is exactly one hairline between neighbours whatever their variants; the seam beside a hovered or pressed button steps back, and the focused button's ring draws whole above its neighbours.

## When to use it

Use for two to about eight actions that belong to one thing (a record, a view, a selection) and should read as one object. Not for choosing one option out of several (use Segmented Control: a group chooses nothing), not for a row of icon-only tools with tooltips and arrow-key movement (use Icon Toolbar), and not for one main action with alternatives under it (Split Button). Children are Buttons: `<ButtonGroup label="Message"><Button>Reply</Button><Button>Forward</Button></ButtonGroup>`. The group's `size`, `variant` and `disabled` reach every Button that did not set its own (the child's own prop wins); a child's ref, handlers and aria-* are untouched. A DropdownMenu child gets a Button trigger in the group's style and, folded, becomes a submenu of More; a wrapper around one Button (a Tooltip) passes the defaults to that Button; any other child keeps its own look and takes its slot, seam and outline. `priority` (higher stays longer) and `menuLabel` (the menu text of an icon-only button) are read from a child and never reach the DOM. Folding needs a box: a horizontal group asks for its natural width and may shrink below it, so put it in a flex row (give it `flex: 0 1 auto`) or a block; two groups in one row share the room in proportion to their natural widths. `fullWidth` shares the row equally between the actions that show. A vertical group never folds. `overflow="none"` keeps every action in the row and lets the group keep its natural width. Right to left mirrors corners, seams and the fold. Touch: every button is at least 44px tall on a touch screen, the More button at least 44px wide, and folded actions are rows of the menu, 44px on touch. Name the group with `label` (or aria-labelledby): it is required for an icon-only set and the group warns in development without one. Under reduced motion actions fold and return at once, in place; the seams still step back (a colour change). Print shows every action, none in a menu.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/button-group/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/button/index.jsx`, `components/dropdown-menu/index.jsx`, `components/_shared/overlay.jsx`, `components/_shared/menu.jsx`, `components/_shared/media.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "button-group" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/button-group.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { ButtonGroup } from "./components/button-group";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <ButtonGroup label="Invoice actions" onFoldChange={(n) => track("folded", n)}>
    <Button variant="primary" priority={2} onClick={send}>Send</Button>
    <Button onClick={duplicate}>Duplicate</Button>
    <Button onClick={download}>Download PDF</Button>
    <Button variant="danger" onClick={remove}>Delete</Button>
  </ButtonGroup>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `attached` | `boolean` | `true` |  | Join the buttons into one outline with one hairline between neighbours. false: the same set with a gap (--ts-button-group-gap) and every button its own shape. |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger"` | `"secondary"` |  | The Button variant passed to every child that does not set its own, and the More button's. A child may use any Button variant. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Passed to every Button that does not set its own, and to the More button. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  | A vertical group stacks the actions, gives them one width and never folds. |
| `fullWidth` | `boolean` | `false` |  | Fill the row and share it equally between the actions that show. |
| `overflow` | `"fold" \| "none"` | `"fold"` |  | fold: trailing actions fold into More when the row is too narrow. none: every action stays in the row, at the group's natural width. |
| `spring` | `"snappy" \| "settle" \| "soft" \| "entrance" \| "playful"` | `"snappy"` |  | The kit's named spring that folding and returning move on. |
| `disabled` | `boolean` | `false` |  | Disables every Button that does not set its own `disabled`, and the More button. |
| `demo` | `boolean` | `false` |  | With no children: a Northwind schedule whose toolbar folds as its panel is narrowed by a handle. Gallery only. |
| `children` | `ReactNode` |  |  | The actions, in order: Buttons, a DropdownMenu, a wrapper around one Button (a Tooltip), or another element. A child may carry `priority` (number, higher stays in the row longest; default 0) and `menuLabel` (the text its menu item shows, for an icon-only button); both are read by the group and never reach the DOM. |
| `label` | `string` |  |  | The group's accessible name. Required for an icon-only set (or pass aria-labelledby); the group warns in development without one. |
| `labels` | `{ more?: string; count?: string \| { one?: string; other?: string }; options?: string; action?: string }` |  |  | Every fixed string: `more` names the menu ("More"), `count` names the More button, with {n} for how many actions it holds ("{n} more actions"; a { one, other } pair picks by the count); `options` and `action` are the menu text of a Dropdown Menu or a Button that gives none ("Options", "Continue"). A Phrasebook on <Theme> sets them for every group. |
| `onFoldChange` | `(count: number) => void` |  |  | Called with how many actions are in the menu, each time that number changes (not on a first measure that folds none). |
| `as` | `string` | `"div"` |  | The root element's tag. |
| `className` | `string` |  |  | Class on the root element. |
| `style` | `React.CSSProperties` |  |  | Style on the root element (set the variables listed under styling here). |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root element. |
| `...rest` | `attributes` |  |  | Any other attribute (id, data-*, aria-labelledby, event handlers) goes to the root <div> (or the `as` tag). |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`; the `as` tag when it is set. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-orientation` | `horizontal` `vertical` | never; horizontal by default |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-button-group-radius` | `--ts-radius-button` (`--ts-radius-md` when the theme sets none) | The outer corners of the joined outline. Only with `attached`. |
| `--ts-button-group-line` | `--ts-line` | The joined outline's edge. Only with `attached`. |
| `--ts-button-group-seam-line` | `--ts-ink` at 16% | The hairline between two buttons that are not filled. Only with `attached`. |
| `--ts-button-group-seam-fill` | `--ts-bg` at 58% | The seam between two filled buttons (primary, danger), the page showing through. Only with `attached`. |
| `--ts-button-group-gap` | 8px | Space between the buttons. Only with `attached` off. |

## Presets

| Preset | Values |
|---|---|
| Apart | `attached=false` |
| Quiet | `variant="ghost"` |

## States

`default`, `hover`, `focus`, `active`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab / Shift+Tab | Moves between the buttons in order: each is its own tab stop, and the More button is the last when actions are folded. The group takes no arrow keys. |  |
| Enter / Space | Presses the focused button; on More, opens the menu on its first item. |  |
| ArrowDown / ArrowUp | Opens the menu on its first or last item. | on the More button |
| ArrowDown / ArrowUp / Home / End | Moves between the folded actions; Enter or Space does what the button did and closes the menu. | in the More menu |
| Escape | Closes the menu and puts focus back on More. | in the More menu |

## Screen readers

A group (role="group") named by `label`. Each action is announced as its own button. When actions are folded the last button is the More button, named "3 more actions" (from `labels.count`), a menu button that says whether it is expanded; its menu items carry each action's label, and a disabled action is a disabled item. An action that folds while it has focus hands focus to More, and takes it back when it returns, so focus is never lost to the page.

## Changelog

- 0.1.0 (2026-12-01), fixed: In the gallery sample, the handle that resizes the panel takes a finger: its touch area is 45px wide (it was 36px, part of it past the screen's edge on a phone). The component itself did not change.
- 0.1.0 (2026-11-30), fixed: Its --ts-button-group-* variables now take effect from a class of yours or from an element around the group, as well as from style; the look is unchanged.
- 0.1.0 (2026-11-28), fixed: With one folded action, the More button's name reads "1 more action"; it read "1 more actions".
- 0.1.0 (2026-11-28), changed: Its variables take the component's full name: --ts-bgrp-gap, -line and -radius are now --ts-button-group-gap, -line and -radius, and the two seam colours can be set as --ts-button-group-seam-line and --ts-button-group-seam-fill; the rest are private. The root carries `data-disabled` while disabled, the record lists all of these in a `styling` field, and `labels` can be set for every group from a Phrasebook on <Theme>, with `options` and `action` for the menu's fallback names.
- 0.1.0 (2026-11-25), added: First version of Button Group: related actions drawn as one outline with one hairline between neighbours, folding the trailing ones into a More menu when the row is too narrow.

## Related

- [Icon Toolbar](/docs/components/icon-toolbar): A row of icon buttons with tooltips and toggle states.
- [Segmented Control](/docs/components/segmented-control): Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
- [Button](/docs/components/button): Themed button in primary, secondary, ghost, danger and danger-quiet variants.
