# Popover

Free · Overlays, Popovers · React (web) · since 0.1.0

Small non-modal panel anchored to your own trigger.

It takes any content, flips to the other side or slides along its edge before it would leave the viewport, and its arrow keeps pointing at the anchor.

## When to use it

Use for light, dismissable content tied to one element (a profile card, quick settings, a short explanation). Pass `trigger` (your element, or `(props) => <Button {...props} />`) and the content as `children`; give it a `title` or `aria-label`. Control it with `open` / `onOpenChange`, or anchor it to an element you already have with `anchorRef` and open it by state. `placement` and `offset` set where it sits. Escape and outside press close it (`closeOnEscape` / `closeOnOutside`). Don't put forms that need saving in a popover; use a Modal.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/popover/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/overlay.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "popover" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/popover.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Popover } from "./components/popover";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <Popover
    trigger={<Button variant="secondary" label="Maya Chen" />}
    title="Maya Chen"
    placement="bottom"
  >
    <p>Design lead. Usually replies within a day.</p>
    <Button label="Message" onClick={openChat} />
  </Popover>
  
  {/* controlled, with a render-prop trigger */}
  <Popover open={open} onOpenChange={setOpen} aria-label="Filters"
    trigger={(props) => <button {...props}>Filters</button>}>
    <FilterList />
  </Popover>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `placement` | `string` | `"top"` |  | Preferred side: top, bottom, left, right, with -start or -end. Flips when there is no room. |
| `offset` | `number` | `12` | 4 to 24, step 1 | Gap between anchor and panel in px. |
| `contain` | `boolean` | `true` |  | Stay inside the box (demo stage) |
| `width` | `number \| string` | `280` | 220 to 360, step 10 | Panel width (px, or any CSS width). Never wider than the viewport less 16px. |
| `showArrow` | `boolean` | `true` |  | Arrow pointing at the anchor. |
| `areaHeight` | `number` | `400` | 300 to 560, step 10 | Box height |
| `defaultOpen` | `boolean` | `false` |  | Open on mount when uncontrolled. |
| `demo` | `boolean` | `false` |  | Sample content |
| `trigger` | `node \| ((props: { ref: (el: HTMLElement \| null) => void; id: string; onClick: () => void; disabled?: boolean; open: boolean; "aria-haspopup": "dialog"; "aria-expanded": boolean; "aria-controls"?: string; "data-open"?: string }) => node)` |  |  | Your trigger: an element (cloned with ref, onClick, id, aria attributes and data-open while open) or (props) => node spreading { ref, id, onClick, disabled, aria-haspopup, aria-expanded, aria-controls, data-open }. |
| `anchorRef` | `RefObject<HTMLElement \| null>` |  |  | Anchor to an element you already have instead of a trigger; open it with `open`. |
| `children` | `node` |  |  | The panel's content. |
| `content` | `node` |  |  | Same as children (wins over them). |
| `title` | `string` |  |  | Visible heading at the top of the panel; also its accessible name. Without it, `aria-label` or the trigger's text names the dialog. |
| `open` | `boolean` |  |  | Controlled open state. |
| `onOpenChange` | `(open: boolean, reason: "trigger" \| "escape" \| "outside") => void` |  |  | (open: boolean, reason) => void; reason is "trigger", "escape" or "outside". |
| `closeOnEscape` | `boolean` | `true` |  | Escape closes it. |
| `closeOnOutside` | `boolean` | `true` |  | A press outside the panel and trigger closes it. |
| `autoFocus` | `boolean` | `true` |  | Move focus into the panel on open ([data-autofocus], else the first control, else the panel). |
| `disabled` | `boolean` | `false` |  | The trigger can't open it. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The panel element (null while closed). className, style and other props go to it too. |
| `portal` | `boolean \| Element \| RefObject<Element \| null>` | `true` |  | Where the panel renders. true: through a portal into document.body, carrying the theme tokens found at the anchor, so an ancestor with overflow:hidden, transform, filter or backdrop-filter can't clip or move it; Tab from the trigger still enters it and Tab from its last control continues after the trigger. false: in place, as before. An element or ref: portaled into that element instead. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-label, aria-labelledby, data-*) goes to the panel, a <div>, and so do className and style, merged with the panel's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`; the panel, rendered only while open; your `trigger` gets `data-open` too. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | the popover is open |

## Presets

| Preset | Values |
|---|---|
| Right side | `placement="right"` |
| No arrow | `showArrow=false` |

## States

`default`, `open`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space | Opens the panel and moves focus to its first control (or the panel), or closes it. | on the trigger |
| Tab / Shift+Tab | Moves through the panel's controls; Tab from the last continues after the trigger and Shift+Tab from the first returns to it, and the panel stays open (it does not trap focus). |  |
| Escape | Closes the panel and returns focus to the trigger. | closeOnEscape |
| ArrowLeft / ArrowRight / ArrowUp / ArrowDown | Moves the avatar 12px (36px with Shift) so the panel flips and its arrow follows. | the demo stage |

## Screen readers

The trigger carries aria-haspopup="dialog", aria-expanded and, while open, aria-controls. The panel is a non-modal dialog named by `title` (its visible heading), else `aria-label`, else the trigger's text; the arrow is hidden from assistive technology.

## Changelog

- 0.1.0 (2026-12-01), changed: A render-prop `trigger` gets its `ref` as a function that takes any element (it was a ref object typed for a generic element), so `<button {...props}>`, a link and your own component that forwards its ref all compile under strict TypeScript. Spread the props as before; only code that read `props.ref.current` needs to change. An element passed as `trigger` is untouched, and the popover opens, closes and returns focus as before.
- 0.1.0 (2026-12-01), fixed: Opening a popover no longer logs React's "unique key" warning in a Next.js development server. The panel carried a second key that did nothing; it opens and closes as before.
- 0.1.0 (2026-11-30), fixed: An element given as `trigger` from a server component is kept. Next.js's development server hands such an element over in a form the popover did not recognise, and the page failed to hydrate. A trigger given from a client component behaves as before.
- 0.1.0 (2026-11-28), changed: The panel and your trigger carry data-open while the popover is open, listed in a styling field, and the body text reads its size and line height from the type scale.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Popover.

## Related

- [Tooltip](/docs/components/tooltip): A short hover or focus hint for an icon button, a truncated label or a keyboard shortcut, drawn as a small ink bubble with an arrow and optional keycaps.
- [Modal](/docs/components/modal): Dialog that grows out of the button that opened it and shrinks back on close, over a dimmed, blurred background.
