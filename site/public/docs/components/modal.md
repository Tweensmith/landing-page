# Modal

Free · Overlays, Dialogs · React (web) · since 0.1.0

Dialog that grows out of the button that opened it and shrinks back on close, over a dimmed, blurred background.

It holds any content: a title, a description, your children as the body and a footer of actions. Focus trap, inert page behind, Escape, press outside, scroll lock, and focus goes back to the trigger (or somewhere sensible if the trigger is gone).

## When to use it

Use for short, focused tasks that block the page (invite, confirm, edit one thing). Pass `title`, `description` and the body as `children`; the default footer is Cancel plus one confirm button wired to `onConfirm` (return false to keep it open, or a promise to show loading until it settles). Pass `footer` for your own actions or `footer={null}` for none. It opens from its own trigger button by default; pass `trigger` as your own element or `(props) => <Button {...props} />`, or `trigger={null}` and control it with `open` / `onOpenChange`. Set `busy` while your own save runs: the confirm button shows loading and the dialog cannot be closed until you clear it. If the trigger can disappear (a delete that removes its row), pass `returnFocusTo`. `closeOnEscape` / `closeOnOutside` switch off those exits. Keep one primary action. For long forms or browsing, use a Drawer.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/modal/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/overlay.jsx`, `components/button/index.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "modal" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/modal.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Modal } from "./components/modal";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <Modal
    triggerLabel="Delete workspace"
    triggerIcon="none"
    title="Delete this workspace?"
    description="This removes every inbox and cannot be undone."
    size="sm"
    confirmLabel="Delete"
    confirmVariant="danger"
    confirmDisabled={name !== workspace.slug}
    onConfirm={async () => { await deleteWorkspace(); }}
    returnFocusTo="#restore-button"
  >
    <p>Type the workspace name to confirm.</p>
    <input data-autofocus value={name} onChange={(e) => setName(e.target.value)} />
  </Modal>
  
  {/* opened by state, your own actions, your own busy flag */}
  <Modal
    title="Change plan"
    open={open}
    onOpenChange={setOpen}
    trigger={null}
    busy={saving}
    footer={({ close, busy }) => <Button label="Save" loading={busy} onClick={save} />}
  >
    <PlanPicker />
  </Modal>
  
  {/* a kit Button as the trigger: the dialog grows from it and focus returns to it */}
  <Modal title="Invite people" trigger={<Button label="Invite" />}>
    <InviteForm />
  </Modal>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `triggerLabel` | `string` | `"Open"` |  | Label of the built-in trigger button; also the dialog's name when there is no title. |
| `title` | `string` | `""` |  | Heading of the dialog; also its accessible name. |
| `description` | `string` | `""` |  | One line under the title, linked as the dialog's description. |
| `confirmLabel` | `string` | `"Confirm"` |  | Label of the default confirm button. "" hides it. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `blur` | `number` | `6` | 0 to 20, step 1 | Backdrop blur |
| `grow` | `boolean` | `true` |  | Grow from trigger |
| `closeOnOutside` | `boolean` | `true` |  | A press on the backdrop closes the dialog. |
| `closeOnEscape` | `boolean` | `true` |  | Escape closes the dialog. |
| `defaultOpen` | `boolean` | `false` |  | Open on mount when uncontrolled. |
| `demo` | `boolean` | `false` |  | Sample content |
| `children` | `node \| ((api: { close: () => void; busy: boolean }) => node)` |  |  | The dialog body: any content, or ({ close, busy }) => node. Empty by default; the gallery's invite sample appears only with `demo`. |
| `footer` | `node \| ((api: { close: () => void; busy: boolean }) => node) \| null` |  |  | Replaces the default actions: any node, or ({ close, busy }) => node. null removes the footer. Left undefined you get Cancel + a confirm button. |
| `onConfirm` | `() => boolean \| void \| { then: (onFulfilled: (value: boolean \| void) => void, onRejected: (reason: unknown) => void) => unknown }` |  |  | Called by the default confirm button. Return false to keep the dialog open; return a promise and the button shows loading until it settles (a rejection or false keeps it open). Otherwise the dialog closes. |
| `cancelLabel` | `string` | `"Cancel"` |  | Label of the default cancel button. "" hides it. |
| `confirmVariant` | `"primary" \| "secondary" \| "ghost" \| "danger" \| "danger-quiet"` | `"primary"` |  | Variant of the default confirm button, as Button's `variant`: primary, secondary, ghost, danger or danger-quiet. Use danger for destructive actions. |
| `confirmDisabled` | `boolean` | `false` |  | Disables the default confirm button, for example until a typed confirmation matches. |
| `busy` | `boolean` | `false` |  | Your own busy flag: the confirm button shows loading and won't fire, and Escape, outside press, Close and Cancel do nothing until it clears. |
| `closeWhileBusy` | `boolean` | `false` |  | Let the dialog close while busy. |
| `open` | `boolean` |  |  | Controlled open state. Leave undefined to let the modal manage itself. |
| `onOpenChange` | `(open: boolean, reason: "trigger" \| "button" \| "confirm" \| "footer" \| "escape" \| "outside") => void` |  |  | (open: boolean, reason) => void, whenever the modal wants to open or close. reason: "trigger", "button", "confirm", "footer" (your own footer or children called close()), "escape" or "outside". |
| `onClose` | `(reason: "button" \| "confirm" \| "footer" \| "escape" \| "outside") => void` |  |  | (reason) => void with "button", "confirm", "footer", "escape" or "outside". |
| `trigger` | `element \| ((props: { ref: Ref<HTMLButtonElement>; onClick: () => void; "aria-haspopup": "dialog"; "aria-expanded": boolean; disabled?: boolean }) => node) \| null` |  |  | Your own trigger: an element (cloned with a ref, onClick and aria attributes), or (props) => node spreading { ref, onClick, aria-haspopup, aria-expanded, disabled }. The dialog grows from it. Left out, a built-in button labelled `triggerLabel` is shown, unless you pass `open`: a dialog opened by state has no built-in button. null always renders none. |
| `triggerIcon` | `string` | `"user"` |  | Icon name on the built-in trigger button, or "none". |
| `disabled` | `boolean` | `false` |  | Disables the trigger so the dialog can't be opened from it. |
| `returnFocusTo` | `RefObject<HTMLElement \| null> \| HTMLElement \| string \| (() => RefObject<HTMLElement \| null> \| HTMLElement \| string \| null) \| false` |  |  | Where focus goes on close: a ref, an element, a CSS selector or a function returning one. Default: the trigger, else what had focus before opening, else the control nearest to where the trigger was. false leaves focus alone. |
| `labels` | `{ close?: string }` |  |  | Words the dialog writes itself, for translation: close ("Close", the close button's name for screen readers). Pass only the ones you change; a Phrasebook on <Theme> fills the rest. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The dialog element (null while closed). className, style and other props go to it too. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the dialog panel, a <div>, and so do className and style, merged with the panel's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`; the dialog panel inside the scrim, not the outermost element; rendered only while open. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | while the dialog is shown |

## Presets

| Preset | Values |
|---|---|
| Plain fade | `grow=false` |
| Large | `size="lg" blur=12` |

## States

`default`, `open`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space | Opens the dialog and moves focus to its first input, else its first control. | on the trigger |
| Tab / Shift+Tab | Cycles through the dialog's controls; focus does not leave the dialog. |  |
| Escape | Closes the dialog and returns focus to the trigger. | closeOnEscape on, not busy |
| Enter / Space | Closes the dialog and returns focus to the trigger. | on Close or Cancel |

## Screen readers

A dialog with aria-modal, named by `title` (by `triggerLabel` when there is no title) and described by `description`; the page behind is inert while it is open. The trigger reports aria-haspopup="dialog" and aria-expanded; while busy the dialog is aria-busy and the confirm button is announced as working.

## Changelog

- 0.1.0 (2026-12-04), fixed: A dialog taller than the screen stays on it and scrolls only between its title and its buttons, which stay in view. On a phone it used to grow past the screen (964px tall on a 560px one) and could not be scrolled at all; on a wider screen the title and buttons scrolled away with the content. What you pass as children now sits in a `.ts-modal__body` element, with room around it (6px above and below, 10px at the sides) so a field's focus ring is not cut. A dialog that fits looks exactly as before.
- 0.1.0 (2026-12-01), fixed: The record types `confirmVariant` as Button's five variants (primary, secondary, ghost, danger, danger-quiet) where it said any string, so a misspelt variant is caught by TypeScript. The component did not change.
- 0.1.0 (2026-11-30), changed: The invite form the gallery shows inside the dialog moved out of the component into a file of its own, which an install does not include. The component no longer imports Text Field, so installing Modal no longer brings it along; Button stays, for the dialog's own confirm button. With `demo` and no sample file the dialog shows the props it was given. The dialog itself and the gallery's sample are unchanged.
- 0.1.0 (2026-11-30), changed: The record types a ref given as `returnFocusTo` as `RefObject<HTMLElement | null>`, which is what `useRef<HTMLButtonElement>(null)` gives under React 19's types; a plain ref was refused before. Nothing in the component changed.
- 0.1.0 (2026-11-30), fixed: An element given as `trigger` from a server component is kept. Next.js's development server hands such an element over in a form the dialog did not recognise, so it drew its own Open button in its place and the page failed to hydrate. A trigger given from a client component behaves as before.
- 0.1.0 (2026-11-30), fixed: The default Confirm button works again after a parent that controls `open` refuses to close the dialog. It went dead after the first refused press, with or without `onConfirm`. A double press still calls `onConfirm` once.
- 0.1.0 (2026-11-28), changed: The dialog carries data-open while it is shown, its promised names are listed in a styling field, the close button's name comes from a new `labels` prop or a Phrasebook, and the description reads its size from the type scale.
- 0.1.0 (2026-11-28), fixed: In a right-to-left page the close button sits at the far end of the heading row (the left), not against the title, on phones too.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-25), fixed: The blur of the page behind the dialog now shows in Safari before version 18: the prefixed property is set beside the standard one.
- 0.1.0 (2026-11-20), added: First version of Modal.

## Related

- [Drawer](/docs/components/drawer): Side sheet or bottom sheet you can throw closed: release decides by distance and velocity, the bottom sheet snaps between half and full, and the backdrop fades with the drag.
- [Popover](/docs/components/popover): Small non-modal panel anchored to your own trigger.
