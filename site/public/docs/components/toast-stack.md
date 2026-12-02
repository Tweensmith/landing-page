# Toast Stack

Free · Feedback, Messages · React (web) · since 0.1.0

Render once, call toast() from anywhere.

Toasts stack like cards, fan open on hover or focus, flick away sideways, and pause their timers while you read or the tab is hidden.

## When to use it

Mount <ToastStack fixed /> once at the app root, then call toast({ title, description, tone, duration, action: { label, onClick }, onDismiss }) from anywhere: event handlers, effects, plain modules. It returns the toast's id; toast.dismiss(id), toast.update(id, patch), toast.success(title, opts), toast.error(title, opts), toast.warning, toast.info are there too, and useToast() gives the same functions plus the toasts on screen. Use danger tone only for failures (it is announced as an alert; other tones are polite status); one action at most. A toast's own keys that start with data- or aria- (a test id) go onto its list item. Timers pause while the stack is hovered or focused and while the tab is hidden. `demo` (old name `showDemo`) adds the gallery's sample toasts and their triggers: leave it off in real UI.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/toast-stack/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "toast-stack" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/toast-stack.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { ToastStack } from "./components/toast-stack";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
// once, at the app root
<ToastStack fixed position="bottom-right" offset={{ y: 72 }} />

// anywhere in the app
import { toast } from "./components/toast-stack";
const id = toast({
  title: "Invoice archived",
  description: "INV-0411 moved to Archive.",
  tone: "success",
  duration: 8000,
  action: { label: "Undo", onClick: () => restore("INV-0411") },
  onDismiss: (id, reason) => console.log(reason), // "timeout" | "close" | "swipe" | "action" | "dismiss"
});
toast.update(id, { title: "Invoice archived for good" });
toast.dismiss(id);
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `position` | `"bottom-right" \| "bottom-left" \| "bottom-center" \| "top-right" \| "top-left" \| "top-center"` | `"bottom-right"` |  | Corner or edge the stack grows from. On phones (≤640px) a fixed stack spans the width at the top or bottom edge. |
| `max` | `number` | `3` | 1 to 5, step 1 | How many toasts are visible at once; older ones wait behind. |
| `expand` | `boolean` | `false` |  | Always expanded |
| `duration` | `number` | `6000` | 0 to 12000, step 500 | Milliseconds before a toast dismisses itself; 0 keeps toasts until closed. A toast's own `duration` (or `persist: true`) overrides it. |
| `demo` | `boolean` | `false` |  | Show the gallery's sample toasts and trigger buttons. Same as the older `showDemo`, which still works. Leave off in real UI. |
| `height` | `number` | `360` | 240 to 520, step 10 | Demo height |
| `fixed` | `boolean` | `false` |  | Pin the stack to the viewport at `position`. Use this in an app; without it the stack sits in the flow (the gallery stage). |
| `offset` | `number \| string \| { x?: number \| string; y?: number \| string }` |  |  | Distance from the screen edges when fixed (px or any CSS length). Raise y to clear a bottom tab bar or dock; on phones it is added above the safe area. Defaults to 16px (12px above the safe area on phones). |
| `label` | `string` | `"Notifications"` |  | Accessible name of the notification list. |
| `labels` | `{ dismiss?: string }` |  |  | Words it writes itself, for translation: dismiss ("Dismiss notification", the × button's name). Pass only the ones you change; a Phrasebook on <Theme> fills the rest. |
| `showDemo` | `boolean` | `false` |  | Older name for `demo`, kept working. |
| `ref` | `Ref<HTMLOListElement>` |  |  | The list element that holds the toasts (focus it to let keyboard users reach them). |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the list of toasts, an <ol>, and so do className and style, merged with the list's own. |

## Styling

Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<ol>`. The names listed here are kept from one version to the next.

### States

| Attribute | On | When |
|---|---|---|
| `data-open` | each toast | while the toast is showing: not past `max` and not leaving |

## Presets

| Preset | Values |
|---|---|
| Expanded | `expand=true` |
| Top | `position="top-center"` |
| Sticky | `duration=0` |

## States

`default`, `open`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the front toast's action and × button; the stack fans open, its timers pause, and the toasts behind become Tab stops. | toasts are showing |
| Enter / Space | Runs the focused action or dismisses the toast; focus moves to the next toast, or back to where it was before the stack when none are left. |  |
| Escape | Dismisses the toast that holds focus, with the same focus move. |  |

## Screen readers

An ordered list named by `label` ("Notifications"); while the stack is collapsed the toasts behind the front one are inert and hidden, until hover, focus or a tap fans it open. Each new toast is spoken once through a polite status region, or an assertive alert region for danger toasts; the × is named "Dismiss notification" (`labels.dismiss`), and a swipe has the × as its button equivalent.

## toast

Shows a toast from anywhere, in React or outside it, and returns its id: `toast("Saved")` or `toast({ title, description, tone, duration, action })`. Passing an id already shown replaces that toast in place. `toast.dismiss(id)` removes one (or every toast with no id), `toast.update(id, patch)` changes one that is showing without restarting its timer, and `toast.success`, `toast.error`, `toast.warning` and `toast.info` set the tone. A <ToastStack> on the page draws them.

## useToast

The toast API as a hook, with the toasts on screen: const { toast, dismiss, update, success, error, toasts } = useToast(). `toast("Saved")` or `toast({ title, description, tone })` shows one and returns its id; `dismiss(id)` removes it (or every toast with no id); `update(id, patch)` changes a toast that is showing without restarting its timer. The same functions are on the plain `toast` export, which works outside React too.

## Recipes that use it

- [Sign in, whole flow on one screen](/docs/recipes/sign-in)

## Changelog

- 0.1.0 (2026-11-28), fixed: The record lists `toast` and `useToast` among the exports, so the generated types declare both and `import { toast }` compiles in TypeScript.
- 0.1.0 (2026-11-28), changed: Each toast carries data-open while it shows (it goes as the toast leaves) and takes the data- and aria- keys given to toast(); the promised names are listed in a styling field, the × button's name comes from a new `labels` prop or a Phrasebook, the title reads the type scale, and the edge-distance variables written from `offset` lost the prefix.
- 0.1.0 (2026-11-28), fixed: In a right-to-left page a toast's padding follows the text direction and its timer bar shrinks toward the start of the line (the right), as it does toward the left in left to right.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-23), motion: A toast animates its height when the stack fans open or closes, so the toasts around it move with it; everything else moves by transform.
- 0.1.0 (2026-11-20), added: First version of Toast Stack.

## Related

- [Empty State](/docs/components/empty-state): Generated illustration, one sentence of why, and one clear next action.
- [Tooltip](/docs/components/tooltip): A short hover or focus hint for an icon button, a truncated label or a keyboard shortcut, drawn as a small ink bubble with an arrow and optional keycaps.
