# Button

Free · Actions, Buttons · React (web) · since 0.1.0

Themed button in primary, secondary, ghost, danger and danger-quiet variants.

Presses on a spring; while `loading` it morphs into a circle with a spinner (keeping its place in the layout), and on `success` draws a check before the label returns. It never plays that cycle on its own: you drive it from your async work.

## When to use it

Use for every clickable action. One primary per view; secondary and ghost for the rest; danger only for destructive actions, danger-quiet for a destructive action that should not shout (a Remove link in a list, a Cancel subscription in settings). Start with `label` (or children) and `onClick`; set `type="submit"` inside a form. Drive `loading` / `success` from your own async call: while either is on the button will not fire `onClick` or submit again, so a double click cannot run the action twice. `demo` (old name `simulate`) fakes a working-then-done cycle on click for the gallery; it is off by default, leave it off in real UI. One shape per surface, not a mix: to round every button, set `buttonShape="pill"` on `<Theme>`, which also reaches the buttons that Modal, Card, CTA Band and the other components draw. `shape="pill"` rounds this one button whatever the Theme says; the default, `"rounded"`, follows the Theme (its corner size unless `buttonShape` is set). A look can make every button larger or smaller with one number: set `--ts-size` on any element around them (1 when unset; 1.12 is 12% larger) and the height, side padding and type follow, the loading circle included.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/button/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "button" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/button.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Button } from "./components/button";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [saving, setSaving] = useState(false);

<Button
  label="Save changes"
  type="submit"
  loading={saving}
  onClick={async () => {
    setSaving(true);
    try { await save(); } finally { setSaving(false); }
  }}
/>;

<Button variant="danger-quiet" label="Remove member" onClick={() => remove(id)} />;
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `"Continue"` |  | The button text. Also its accessible name while it shows the spinner or the check. |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger" \| "danger-quiet"` | `"primary"` |  | Emphasis. danger-quiet is an outlined danger for destructive actions that should not be the loudest thing on screen. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Height of the button: 34px, 42px or 52px. On a phone or a touch screen every size is at least 44px tall. |
| `shape` | `"rounded" \| "pill"` | `"rounded"` |  | Shape |
| `fullWidth` | `boolean` | `false` |  | Fill the width of the container. Use it for the one action of a form or a phone bar. |
| `loading` | `boolean` | `false` |  | You own it: set it when your async work starts and clear it when it ends. Shows the spinner and blocks clicks. |
| `success` | `boolean` | `false` |  | Set it briefly after the work succeeds to draw the check; clicks are blocked while it shows. |
| `disabled` | `boolean` | `false` |  | Native disabled: not focusable, not clickable, dimmed. |
| `pressScale` | `number` | `0.96` | 0.85 to 1, step 0.01 | Press scale |
| `demo` | `boolean` | `false` |  | Sample content (fake async on click) |
| `children` | `node` |  |  | Content instead of `label`, when you need markup. Wins over `label`; pass `aria-label` if it is not plain text. |
| `onClick` | `(event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (event) => void. Called on click unless the button is loading, showing success or disabled. Two clicks in the same tick call it once. With href the button is a link and the event is the link's. |
| `icon` | `node` |  |  | Optional leading icon, rendered before the label. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` |  | Native button type. Use "submit" inside a <form>; while loading or success a submit button does not submit again. |
| `href` | `string` |  |  | Makes the button a link to this address, with the same look and states. While disabled it has no href, is aria-disabled and leaves the Tab order; while loading or showing success it has no href, so it cannot be followed twice. |
| `linkAs` | `component` |  |  | The component the link is drawn with when `href` is set: a router's link, which takes `href` and an anchor's props and forwards its ref. Defaults to the Theme's `link` setting, else <a>. |
| `priority` | `number` |  |  | Only inside a Button Group: which actions stay in the row longest when it is too narrow (higher stays longer; the group counts a missing one as 0). The group reads it from its children. On a button outside a group it does nothing and never reaches the DOM. |
| `menuLabel` | `string` |  |  | Only inside a Button Group: the text this action's menu item shows when it folds into More, for an icon-only button. The group reads it from its children. On a button outside a group it does nothing and never reaches the DOM. |
| `simulate` | `boolean` | `false` |  | Old name for `demo`. Still works. |
| `labels` | `{ working?: string, done?: string, fallbackName?: string }` |  |  | Change any of the button's words. `working` and `done` are what the live region says, with {label} for the button's text (defaults "{label}: working" and "{label}: done"); `fallbackName` stands in for a label that is not plain text (default "Button"). A Phrasebook on <Theme> sets them for every button. |
| `...rest` | `attributes` |  |  | Any other button attribute (name, value, form, aria-label, aria-describedby, data-*, tabIndex) goes to the <button>, or to the link with `href`. className and style are merged with the button's own; its size is set in the stylesheet, so a class can change its height, padding or type size. |
| `ref` | `Ref<HTMLButtonElement>` |  |  | Forwarded to the <button> (or the link with `href`), so a Button can be a Modal `trigger`, a popover anchor, or be focused after an error. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<button>`; a link (an `<a>`, or `linkAs` or the Theme's link) when `href` is set. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-loading` | `loading` is on: the spinner shows |
| `data-success` | `success` is on and it is not loading: the check shows |

## Presets

| Preset | Values |
|---|---|
| Delete | `variant="danger" label="Delete project"` |
| Quiet | `variant="ghost" label="Skip for now"` |
| Checkout | `size="lg" fullWidth=true label="Pay now"` |
| Quiet delete | `variant="danger-quiet" label="Remove"` |
| Pill | `shape="pill" label="Get started"` |

## States

`default`, `hover`, `focus`, `active`, `disabled`, `loading`, `success`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space | Presses the button and calls onClick. | not loading, showing success or disabled |
| Enter / Space | Does nothing: the press is dropped, so the action cannot run twice. | loading or showing success |
| Enter | Follows the link and calls onClick. Space does not, as with any link. | with `href`, not loading, showing success or disabled |

## Screen readers

A native button named by `label` or its text (pass `aria-label` when children are not plain text). While loading it is aria-busy and keeps its label as its name, and a polite live region says "<label>: working", then "<label>: done" on success. Disabled is the native disabled state, so it leaves the Tab order. With `href` it is a link named the same way; disabled, it has no href, says aria-disabled and leaves the Tab order; loading or showing success, it has no href, so it cannot be followed, and stays in the Tab order.

## Recipes that use it

- [Sign in, whole flow on one screen](/docs/recipes/sign-in)

## Changelog

- 0.1.0 (2026-12-01), changed: `priority` and `menuLabel`, which Button Group reads from its child buttons, are now props of Button, so `<Button priority={2}>` inside a group compiles under TypeScript. A button outside a group ignores them, and they no longer land on the element as attributes there (React used to warn about `menuLabel`). Nothing else about the button changed.
- 0.1.0 (2026-11-30), changed: The record types `onClick`'s event as React's own, `React.MouseEvent<HTMLButtonElement>`, which is what it always received, and says that with `href` it is the link's. It was typed with the browser's event, which refused a handler written the usual React way in strict TypeScript. Nothing in the component changed.
- 0.1.0 (2026-11-30), motion: The loading morph shrinks from the button's own width instead of dropping to a sliver first, and coming back from the tick no longer overshoots and pushes what is beside it.
- 0.1.0 (2026-11-28), changed: New `href` and `linkAs`: with `href` the button is a link (an <a>, or your router's link) with the same look and states; while disabled or busy it cannot be followed. New `labels` to change the words the live region says. The root carries `data-disabled`, `data-loading` and `data-success` while those states are on, and the record lists them in a `styling` field.
- 0.1.0 (2026-11-28), fixed: Height, side padding, type size and full width are set in the button's stylesheet rather than inline, so a class of yours can change them. Nothing looks different.
- 0.1.0 (2026-11-25), changed: A look can scale every button with one number, `--ts-size` (1 when unset): height, side padding and type follow, and a loading button stays a centred circle. Nothing changes where it is not set.
- 0.1.0 (2026-11-25), fixed: A full-width button in its loading state keeps its round shape inside a flex row; it used to shrink to a sliver the width of its spinner.
- 0.1.0 (2026-11-20), added: First version of Button.

## Related

- [Button Group](/docs/components/button-group): A set of actions that belong together (Save / Save and close; Reply, Forward, Archive; Previous / Next), drawn and behaving as one object that always fits where it is put.
- [Icon Toolbar](/docs/components/icon-toolbar): A row of icon buttons with tooltips and toggle states.
- [Copy Button](/docs/components/copy-button): A value (install command, API key, link) with a copy action.
