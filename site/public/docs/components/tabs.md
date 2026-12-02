# Tabs

Free · Navigation, Page navigation · React (web) · since 0.1.0

Everyday tabs for sections of one page or panel that share a place: Overview / Activity / Files / Settings, Details / Reviews.

One section shows at a time and its tab says which. One measured indicator for the whole list travels to the selected tab on two edge springs, so it stretches in the direction of travel and settles; a faint surface follows the pointer under the hovered tab. The new panel comes in from the side you moved toward while the old one leaves the other way, and the panel area's height springs to the new panel. Three surfaces (an underline, a pill, a boxed tray), three sizes with Button's heights, icons and count badges, vertical lists, a scrolling list with edge fades when the tabs do not fit, and tabs as links for routes. The full WAI-ARIA tabs pattern on native buttons: roving focus, arrow keys, Home / End, automatic or manual activation.

## When to use it

Use for two to about eight sections of one page or panel that share a place (Overview / Activity / Settings, Details / Reviews), when only one section needs to be seen at a time. Pass `tabs` (strings, or { id, label, icon?, badge?, disabled?, title?, href?, content?, ariaLabel?, panelId? }) and either `value` + `onChange(id, tab, event)` or `defaultValue` (left out: the first enabled tab). Panels: give each tab a `content` node, or pass `renderPanel(tab)` (or `children` as a function of the tab); the component renders the tabpanels, keeps only the selected one in the DOM, and animates between them. Set `keepMounted` when a panel holds a form that must keep what was typed. To draw panels yourself, pass no content and a `panelId` function (tab, index) => id: each tab gets aria-controls=<id> and the id <id>-tab, so your panel takes role="tabpanel", that id and aria-labelledby="<id>-tab". Give every list an accessible name with `label` (or aria-label / aria-labelledby); it is required when a page has more than one tablist. Tabs with `href` render as links in a nav, the selected one with aria-current="page", and no panels: use that shape when each tab is its own route, and keep `value` in step with the route. `surface` is "line" (an underline on a hairline), "pill" (a filled accent pill) or "boxed" (a quiet tray with a raised thumb). `activation="manual"` makes the arrow keys move focus only, with Enter or Space selecting, for panels that are slow to render. `fullWidth` shares the width equally; otherwise the list hugs its tabs and scrolls sideways inside itself when they do not fit. `orientation="vertical"` puts the list beside the panel; in a container narrower than 520px it falls back to horizontal. Do not use it to choose a value in a form (use Segmented Control) or to move between pages of an app (use Navbar or Sidebar); Liquid Tabs is the showpiece version of this for a landing page, Tabs is the everyday one.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/tabs/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "tabs" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/tabs.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Tabs } from "./components/tabs";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [section, setSection] = useState("details");

<Tabs
  label="Product"
  value={section}
  onChange={(id) => setSection(String(id))}
  tabs={[
    { id: "details", label: "Details", content: <ProductDetails /> },
    { id: "reviews", label: "Reviews", badge: reviews.length, content: <ReviewList reviews={reviews} /> },
    { id: "shipping", label: "Shipping", content: <ShippingInfo /> },
  ]}
/>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `string` | `""` |  | Accessible name |
| `surface` | `"line" \| "pill" \| "boxed"` | `"line"` |  | Surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Size |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  | Orientation |
| `fullWidth` | `boolean` | `false` |  | Full width |
| `activation` | `"auto" \| "manual"` | `"auto"` |  | Activation |
| `keepMounted` | `boolean` | `false` |  | Keep visited panels mounted |
| `disabled` | `boolean` | `false` |  | Disabled |
| `demo` | `boolean` | `false` |  | Sample content |
| `tabs` | `Array<string \| number \| { id?: string \| number; label?: node; icon?: string \| node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }>` | `[]` |  | Strings (id and label), or { id, label, icon?, badge?, disabled?, title?, href?, content?, ariaLabel?, panelId? }. icon is an icon name or a node; badge is a short count or word after the label, in tabular figures; title is a tooltip (say why a tab is disabled); href makes every tab a link; content is the tab's panel. No tabs renders nothing. A tab object's own data-* and aria-* keys go onto its tab (button or link). |
| `value` | `string \| number \| null` |  |  | Controlled selected tab id. Pass it with onChange and the list shows exactly this; null selects nothing. |
| `defaultValue` | `string \| number \| null` |  |  | Starting tab id when uncontrolled. Left out, the first enabled tab. |
| `onChange` | `(id: string \| number, tab: string \| number \| { id?: string \| number; label?: node; icon?: string \| node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }, event: React.MouseEvent<HTMLButtonElement> \| React.KeyboardEvent<HTMLDivElement>) => void` |  |  | (id, tab, event) => void when a tab is selected by a click, a tap, an arrow key (activation auto), Home / End, or Enter / Space (activation manual). tab is the object or string you passed. Selecting the selected tab fires nothing. A tab with href is a link, and its click is then the link's. |
| `renderPanel` | `(tab: { id?: string \| number; label?: node; icon?: string \| node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }) => node` |  |  | (tab) => node: the panel for a tab that has no `content`. tab is the normalised object ({ id, label, ...yours }). |
| `children` | `(tab: { id?: string \| number; label?: node; icon?: string \| node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }) => node` |  |  | (tab) => node, the same as renderPanel. Other children are ignored. |
| `panelId` | `(tab: { id?: string \| number; label?: node; icon?: string \| node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }, index: number) => string` |  |  | (tab, index) => id, for panels you render yourself: the tab gets aria-controls=<id> and the id <id>-tab. A tab's own `panelId` field wins. |
| `maxWidth` | `number` | `0` |  | Caps the width in pixels; 0 fills the container. |
| `linkAs` | `component` |  |  | The component tabs with `href` render as (your router's link), in place of <a>. It receives href, className, aria-current, aria-disabled, onClick and the tab's content. Left out, the Theme's `link` setting, else <a>. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The tablist element (the link list in link mode). ref.current.focus() focuses the selected tab, else the first enabled one. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `md` `lg` | never; md by default |
| `data-surface` | `line` `pill` `boxed` | never; line by default |

## Presets

| Preset | Values |
|---|---|
| Pill | `surface="pill"` |
| Boxed | `surface="boxed" size="sm"` |
| Vertical | `orientation="vertical"` |
| Full width | `fullWidth=true` |

## States

`default`, `hover`, `focus`, `active`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves focus to the selected tab, skipping the others; Tab again moves to the panel. |  |
| ArrowLeft / ArrowRight | Moves to the previous or next enabled tab and selects it, wrapping at the ends; disabled tabs are skipped. | horizontal, activation auto |
| ArrowLeft / ArrowRight | Moves focus to the previous or next enabled tab without selecting it. | horizontal, activation manual |
| ArrowUp / ArrowDown | Moves to the previous or next enabled tab, selecting it when activation is auto. | vertical |
| Home / End | Moves to the first or last enabled tab, selecting it when activation is auto. |  |
| Enter / Space | Selects the focused tab. | activation manual |

## Screen readers

A tablist named by `label` (or aria-label / aria-labelledby) with aria-orientation; each tab says its label, whether it is selected, and aria-disabled when it is disabled. The panel is a tabpanel named by its tab. With `href` tabs it is a nav of links instead, the current one marked aria-current="page".

## Changelog

- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: it keeps the id as `setSection(String(id))`, since a tab id may be a number. The component did not change.
- 0.1.0 (2026-11-30), changed: The record types `onChange`'s event as React's own: the click on a tab or the key press on the tab list, and says that a tab with `href` is a link whose click it then is. It was typed with the browser's events. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: data-disabled on the root is written with no value while disabled (it was "true"), tabs with href are drawn with `linkAs` or the Theme's link component when one is set, a tab object's own data-* and aria-* keys reach its tab, and the record lists what you can restyle in a styling field.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-22), added: First version of Tabs.

## Related

- [Segmented Control](/docs/components/segmented-control): Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
- [Section Nav](/docs/components/section-nav): The list of a long page's sections that shows where the reader is and takes them to any of them: a settings page, a docs page, a long form.
- [Liquid Tabs](/docs/components/liquid-tabs): Segmented tabs whose indicator behaves like liquid: the leading edge springs ahead, the trailing edge lags, a droplet follows behind, and a goo filter fuses them.
