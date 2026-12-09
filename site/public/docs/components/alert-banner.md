# Alert Banner

Free · Feedback, Status · React (web) · since 0.1.0

Inline message with a tone, an action pair and dismiss.

Dismissing folds the height away so content below closes the gap smoothly; non-urgent banners can count down and dismiss themselves.

## When to use it

Use for page-level state that persists until handled (billing, quota, outages, a failed load). Pass `tone`, `title`, `description` and, if the user can act, `actionLabel` with `onAction`; set `loading` while that action runs. Keep it mounted and drive `open`/`onOpenChange`, or mount it conditionally (it animates in). Closed, it leaves no box in the layout (the root is hidden once the fold ends), so it never takes a slot in a parent's `gap`. Spacing: in a flex column with `gap`, just place it; the banner folds that gap with itself. In normal block flow, give it `gapAfter` (or `gapBefore`) instead of a margin or a wrapper: that space folds with it. In a grid with a row gap the gap appears and goes at once at the ends of the animation; put the banner in a flex column instead if that matters. Use toasts for passing events.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/alert-banner/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "alert-banner" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/alert-banner.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { AlertBanner } from "./components/alert-banner";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [error, setError] = useState<Error | null>(null);
const [busy, setBusy] = useState(false);

{error && (
  <AlertBanner
    tone="danger"
    title="We couldn't load your figures"
    description={error.message}
    actionLabel="Try again"
    loading={busy}
    onAction={async () => { setBusy(true); await reload(); setBusy(false); }}
    onDismiss={() => setError(null)}
    fullWidth
  />
)}
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `tone` | `"info" \| "success" \| "warning" \| "danger"` | `"warning"` |  | Tone |
| `surface` | `"soft" \| "outline" \| "solid"` | `"soft"` |  | How the banner is drawn: "soft" is a light wash of the tone with a tinted border, "outline" is the plain surface with a hairline and a bar of the tone down the left edge, and "solid" fills the banner with the tone. |
| `title` | `ReactNode` | `""` |  | One-line heading. Blank shows no title. |
| `description` | `ReactNode` | `""` |  | Body text, a string or markup (links, bold). Blank shows none. |
| `actionLabel` | `string` | `""` |  | Primary button text. Empty renders no button. |
| `secondaryLabel` | `string` | `""` |  | Secondary (outlined) button text. Empty renders no button. |
| `dismissible` | `boolean` | `true` |  | Dismissible |
| `autoDismiss` | `number` | `0` | 0 to 15, step 1 | Auto-dismiss (s, info/success) |
| `showIcon` | `boolean` | `true` |  | Icon |
| `fullWidth` | `boolean` | `false` |  | Fill the container instead of capping at maxWidth. |
| `maxWidth` | `number \| string` | `560` | 280 to 960, step 10 | Width cap when not fullWidth (number = px, or any CSS length). |
| `loading` | `boolean` | `false` |  | The primary action is running: shows a spinner and the button will not fire again until you clear it. |
| `disabled` | `boolean` | `false` |  | Disables both action buttons and the close button. |
| `showRestore` | `boolean` | `false` |  | Restore link |
| `demo` | `boolean` | `false` |  | Fill a blank title and description with sample copy per tone. Gallery only; leave off in real UI. |
| `children` | `ReactNode` |  |  | Extra content under the description (a list, a code, a link row). |
| `onAction` | `(which: "primary" \| "secondary", event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | Called for either action button, with which one was pressed. |
| `onSecondary` | `(event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (event) => void, for the secondary button only (onAction is also called with "secondary"). |
| `onDismiss` | `() => void` |  |  | () => void, when the close button (or auto-dismiss) closes the banner. |
| `open` | `boolean` |  |  | Controlled open state. Pass it with onOpenChange; leave it out to let the banner keep its own. |
| `defaultOpen` | `boolean` | `true` |  | Initial open state when uncontrolled. |
| `onOpenChange` | `(open: boolean) => void` |  |  | (open: boolean) => void, when dismiss, auto-dismiss or the restore link wants to change it. |
| `icon` | `ReactNode` |  |  | Replaces the tone's icon (16px works best). Hide the icon with showIcon={false}. |
| `appear` | `boolean` | `true` |  | Animate in when first mounted. Set false if the banner is on screen at page load. |
| `role` | `string` |  |  | Overrides the live-region role. Default: "alert" for warning and danger, "status" for info and success. |
| `restoreLabel` | `string` | `"Show the banner again"` |  | Text of the link shown after dismissing when showRestore is on. Left out, it is the Phrasebook's word when a <Theme> gives one. |
| `dismissLabel` | `string` | `"Dismiss"` |  | Accessible name of the close button. Left out, it is the Phrasebook's word when a <Theme> gives one. |
| `gapBefore` | `number \| string` | `0` |  | Space the banner owns above itself (number = px, or a CSS length). It opens and folds with the banner's height on the same spring, so nothing jumps; reduced motion: instant. Use it instead of a margin or wrapper of your own. |
| `gapAfter` | `number \| string` | `0` |  | Space the banner owns below itself, folding with it the same way (e.g. 20 between the banner and the next section in normal block flow). |
| `foldParentGap` | `boolean` | `true` |  | In a flex column with a row `gap`, also fold that one gap with the banner (a negative bottom margin on the same spring), so opening and closing slide instead of jumping by the gap. Closed, the root is hidden either way and takes no slot in the gap. No effect in other layouts. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root wrapper, for measuring or scrolling to the banner. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | the banner is showing (not closed, not folded away) |
| `data-empty` | there is nothing to show: no title, description, children or action labels |
| `data-disabled` | `disabled` is on: its buttons are turned off |
| `data-loading` | `loading` is on: the main action is busy |

## Presets

| Preset | Values |
|---|---|
| Payment failed | `tone="danger" actionLabel="Update card" secondaryLabel=""` |
| Update ready | `tone="info" surface="outline" actionLabel="Reload" secondaryLabel="Later"` |
| Solid success | `tone="success" surface="solid" actionLabel="" secondaryLabel="" autoDismiss=6` |

## States

`default`, `empty`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space | Runs the focused action button. | an action is focused |
| Enter / Space | Dismisses the banner; focus moves to the restore link when it is shown. | the × is focused |
| Enter / Space | Brings the banner back and moves focus to its ×. | the restore link is focused |

## Screen readers

Warning and danger banners are role="alert" and info and success banners role="status" (`role` overrides it), so the title and description are read when the banner appears. The × is a button named by `dismissLabel` ("Dismiss"); a busy action has aria-busy.

## Recipes that use it

- [Sign in, whole flow on one screen](/docs/recipes/sign-in)

## Changelog

- 0.1.0 (2026-12-04), changed: The sample's addresses use the reserved `.example` ending (studio.example) instead of a made-up domain that could be someone's real site. Only sample text changed.
- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: its error state is `useState<Error | null>(null)`. The component did not change.
- 0.1.0 (2026-11-30), changed: The record types the event of `onAction` and `onSecondary` as React's own, `React.MouseEvent<HTMLButtonElement>`, which is what they always received. It was typed with the browser's event, which refused a handler written the usual React way in strict TypeScript. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: The root carries data-empty when there is nothing to show, data-open while the banner shows, and data-disabled and data-loading while those props are on, for your own CSS to hook. The default words of the restore link and the × ("Show the banner again", "Dismiss") are kept in a table, so a Phrasebook given to <Theme> translates them; `restoreLabel` and `dismissLabel` still win. The title and the description read their sizes from the theme's type scale (h6 and small); with no scale set they look the same.
- 0.1.0 (2026-11-28), fixed: Right to left: the outline surface's tone bar, the countdown line and the padding sit on the reading side's start, and the countdown shrinks toward it.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Alert Banner.

## Related

- [Badge](/docs/components/badge): A short status label or tag on a row, a card or a heading: Paid, Draft, Beta, 3 new.
- [Badge Counter](/docs/components/badge-counter): A count bubble (or a dot) on your own element: wrap an icon, avatar or tab and it sits on its corner.
- [Kbd](/docs/components/kbd): A keyboard shortcut shown in text, a menu, a tooltip or a button: one key, a combination or a sequence, written once and right for the reader.
