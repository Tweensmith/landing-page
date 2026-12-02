# Tooltip

Free · Overlays, Popovers · React (web) · since 0.1.0

A short hover or focus hint for an icon button, a truncated label or a keyboard shortcut, drawn as a small ink bubble with an arrow and optional keycaps.

Inside a TooltipGroup every tooltip shares one bubble: after the first waits its delay, moving to a neighbour slides the same bubble there on a spring, morphs its width to the new label and swaps the text in the direction of travel. Opens at once on keyboard focus; Escape, a press of the trigger or scrolling the trigger away closes it. It flips and shifts to stay 8px inside the viewport with the arrow on the trigger, and renders through the kit's layer so it keeps its trigger's theme and no overflow clips it. The trigger gets the text as its accessible name or description. Built on the @base-ui/react tooltip.

## When to use it

Use for a short name or hint on a control that has no room for visible text: an icon button, a truncated file name, a keyboard shortcut. Wrap exactly one element that forwards its ref and spreads props (a native element or a kit component such as Button or Copy Button) and pass `label`; add `shortcut` ("⌘K" or ["⌘", "K"]) to draw keycaps and set aria-keyshortcuts. Wrap a toolbar or a row of icon buttons in `TooltipGroup` so one bubble glides between them. The tooltip is never the only place information lives, never holds a link or a button (use Popover for that), and it does not open on a tap: on touch a long press of about half a second shows it without firing the control, so `label` must still name the control (it becomes the trigger's aria-label when the trigger has no name of its own, otherwise its description; force either with `describes`). A disabled native button gets no pointer events, so the tooltip wraps it in an inline span for you; keyboard users cannot reach a disabled button, so put anything they must know in visible text. For a message after an action use Toast Stack; for rich or interactive content use Popover.

## Install

```bash
npm i motion react react-dom @base-ui/react   # React 18 or 19, motion >= 11
```

Files: `components/tooltip/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/overlay.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "tooltip" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/tooltip.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Tooltip, TooltipGroup } from "./components/tooltip";

<Theme preset="tweensmith" mode="dark">
  <TooltipGroup>
    <div role="group" aria-label="Formatting">
      <Tooltip label="Bold" shortcut="⌘B">
        <button type="button" onClick={toggleBold}><BoldIcon /></button>
      </Tooltip>
      <Tooltip label="Add link" shortcut={["⌘", "K"]}>
        <button type="button" onClick={addLink}><LinkIcon /></button>
      </Tooltip>
    </div>
  </TooltipGroup>
  
  {/* a truncated name: the button keeps its own text, the tooltip becomes its description */}
  <Tooltip label={file.name} placement="bottom-start">
    <button type="button" className="file-name">{file.name}</button>
  </Tooltip>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string \| node` | `""` |  | The tooltip text. Empty: the child renders alone and nothing else happens. |
| `shortcut` | `string \| string[]` | `""` |  | Keys drawn as keycaps after the label ("⌘⇧K", "Ctrl+S" or ["⌘", "K"]); also set as aria-keyshortcuts when it can be parsed, else read as part of the description. Hidden on touch screens. |
| `description` | `string \| node` | `""` |  | An optional second line, for the rare tooltip that needs one. Keep the bubble narrow. |
| `placement` | `"top" \| "bottom" \| "left" \| "right" \| "top-start" \| "top-end" \| "bottom-start" \| "bottom-end"` | `"top"` |  | Preferred side |
| `offset` | `number` | `10` | 4 to 24px, step 1 | Gap |
| `surface` | `"solid" \| "soft"` | `"solid"` |  | How the bubble is drawn: "solid" is an ink bubble with light text, and "soft" is the page surface with ink text, a hairline ring and a ringed arrow. |
| `arrow` | `boolean` | `true` |  | Arrow |
| `maxWidth` | `number` | `240` | 120 to 360px, step 10 | Max width |
| `describes` | `"auto" \| "label" \| "description"` | `"auto"` |  | How the text reaches assistive technology. label: becomes the trigger's aria-label. description: linked with aria-describedby to a hidden copy that is always in the DOM. auto: label when the trigger has no name of its own (no text, aria-label or aria-labelledby), else description. |
| `disabled` | `boolean` | `false` |  | Disabled |
| `demo` | `boolean` | `false` |  | Sample content |
| `children` | `element` |  |  | Exactly one element that takes a ref and event handlers (a button, a link, a kit component that forwards its ref). Its own props, handlers, ref and aria attributes are kept. |
| `delay` | `number` | `500` |  | Milliseconds of hover before it opens. Inside a TooltipGroup the group's delay applies unless this is set. |
| `closeDelay` | `number` | `0` |  | Milliseconds before it closes after the pointer leaves the trigger and the bubble. |
| `open` | `boolean` |  |  | Controlled open state. Pass it with onOpenChange; leave undefined to let the tooltip keep its own. |
| `defaultOpen` | `boolean` | `false` |  | Open on first render when uncontrolled. |
| `onOpenChange` | `(open: boolean, reason: "hover" \| "focus" \| "press" \| "escape" \| "outside" \| "scroll" \| "touch" \| "move" \| "disabled" \| "imperative" \| "none", event?: Event) => void` |  |  | (open: boolean, reason, event) => void. reason: "hover", "focus", "press", "escape", "outside", "scroll", "touch", or "move" when a TooltipGroup's bubble leaves this trigger for a neighbour. |
| `id` | `string` |  |  | Id of the hidden description element (the bubble gets `${id}-bubble`). Generated when omitted. |
| `labels` | `{ shortcut?: string }` |  |  | Words the tooltip writes itself, for translation: shortcut ("Shortcut {keys}", said in the description for a shortcut that cannot be written as aria-keyshortcuts). Pass only the ones you change; a Phrasebook on <Theme> fills the rest. |
| `ref` | `Ref<HTMLElement>` |  |  | Goes to the trigger element (merged with the child's own ref), for focus() or measuring. |
| `...rest` | `attributes` |  |  | Any other attribute (id, data-*) goes to the bubble, a <div>, and so do className and style, merged with the bubble's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`; the bubble, rendered only while shown; your child, the trigger, gets `data-open` too. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | the bubble is shown for this trigger (inside a TooltipGroup, the trigger it is at) |

## Presets

| Preset | Values |
|---|---|
| Soft bubble | `surface="soft"` |
| Below, no arrow | `placement="bottom" arrow=false` |

## States

`default`, `open`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Focusing the trigger shows its tooltip at once; moving to the next trigger in a TooltipGroup slides the same bubble there. |  |
| Escape | Hides the tooltip; focus stays on the trigger. |  |
| Enter / Space | Presses the trigger as usual and hides the tooltip. |  |

## Screen readers

When the trigger has no name of its own (an icon button), `label` becomes its aria-label; otherwise the label is tied to it with aria-describedby, as is `description`. A `shortcut` sets aria-keyshortcuts (or joins the description when it cannot be parsed), and the drawn keys are hidden. The bubble has role tooltip; on touch it opens on a long press, not on a tap.

## TooltipGroup

Wrap a toolbar or a row of icon buttons: every Tooltip inside shares one bubble. Once one is open, moving to a neighbour (pointer or Tab) slides the same bubble there with no second delay; leaving every trigger for longer than `grace` makes the next one wait `delay` again. Renders no element of its own.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` | `node` |  | Anything containing Tooltip elements. |
| `delay` | `number` | `500` | Milliseconds of hover before the first tooltip opens. |
| `closeDelay` | `number` | `0` | Milliseconds before the bubble closes after the pointer leaves. |
| `grace` | `number` | `400` | Milliseconds the pointer may be outside every trigger before the delay applies again. |
| `disabled` | `boolean` | `false` | No tooltip in the group opens. |

## Changelog

- 0.1.0 (2026-11-30), fixed: An element given as the child from a server component is used as the trigger. Next.js's development server hands such an element over in a form the tooltip did not recognise, and the page failed to hydrate. A child given from a client component behaves as before.
- 0.1.0 (2026-11-28), changed: The trigger carries data-open while its bubble is shown (inside a TooltipGroup, only the trigger the bubble is at), listed in a styling field. The words said for a shortcut that cannot be written as aria-keyshortcuts come from a new `labels` prop or a Phrasebook on <Theme>. The bubble's text and description read their sizes from the type scale.
- 0.1.0 (2026-11-28), fixed: In a right-to-left page the keycaps' small pull toward the bubble's edge is on their outer side, the left.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-21), added: First version of Tooltip.

## Related

- [Popover](/docs/components/popover): Small non-modal panel anchored to your own trigger.
- [Toast Stack](/docs/components/toast-stack): Render once, call toast() from anywhere.
- [Copy Button](/docs/components/copy-button): A value (install command, API key, link) with a copy action.
