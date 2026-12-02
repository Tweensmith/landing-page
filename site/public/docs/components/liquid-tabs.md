# Liquid Tabs

Free · Navigation, Page navigation · React (web) · since 0.1.0

Segmented tabs whose indicator behaves like liquid: the leading edge springs ahead, the trailing edge lags, a droplet follows behind, and a goo filter fuses them.

## When to use it

Use for 2–6 peer views: dashboard sections, settings panes, pricing period switches, filter modes. Keep labels to one word. Pass `tabs` (labels, or { id, label, icon, disabled, badge }) and own the selection with `value` + `onChange(index, label, id)`, or seed it with `defaultValue`. For real tabs, give each tab a `content` node or pass `renderPanel`, and the component renders the tabpanel; to render panels yourself, pass `panelId` (a function (index, tab) => id, or `panelId` on each tab), give each panel role="tabpanel", that id and aria-labelledby="<id>-tab", and set `showContent={false}`. Colours follow the theme; `accent` overrides the pill. `align="start"` stops it centring itself; `align="stretch"` fills the width with equal tabs.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/liquid-tabs/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/media.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Hero component: art-directed, carries its own stage colours.

With the MCP server: `get_component { "slug": "liquid-tabs" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/liquid-tabs.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { LiquidTabs } from "./components/liquid-tabs";

const [tab, setTab] = useState("activity");

<LiquidTabs
  tabs={[
    { id: "overview", label: "Overview", content: <Overview /> },
    { id: "activity", label: "Activity", badge: 3, content: <Activity /> },
    { id: "billing", label: "Billing", disabled: !isOwner, content: <Billing /> },
  ]}
  value={tab}
  onChange={(index, label, id) => setTab(String(id))}
  ariaLabel="Workspace sections"
  align="start"
/>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `goo` | `number` | `8` | 0 to 16, step 0.5 | Goo |
| `droplet` | `boolean` | `true` |  | Trailing droplet |
| `lead` | `number` | `520` | 60 to 900, step 10 | Lead stiffness |
| `trail` | `number` | `130` | 30 to 600, step 10 | Trail stiffness |
| `damping` | `number` | `26` | 8 to 60, step 1 | Damping |
| `pillRadius` | `number` | `30` | 4 to 30px, step 1 | Pill radius |
| `padding` | `number` | `6` | 2 to 14px, step 1 | Padding |
| `accent` | `"" \| "var(--ts-ink)" \| "#6b4dff"` | `""` |  | Accent |
| `demo` | `boolean` | `false` |  | Sample content |
| `tabs` | `Array<string \| { id?: string \| number; label?: node; icon?: string \| node; disabled?: boolean; badge?: node; panelId?: string; content?: node }>` | `[]` |  | The tabs: plain labels, or { id, label, icon?, disabled?, badge?, panelId?, content? }. icon is an icon name or a node; badge is a short count or node; content is that tab's panel. Empty renders nothing. A tab object's own data-* and aria-* keys go onto its tab button. |
| `value` | `string \| number` |  |  | Controlled selection: the selected tab's id (or its index). Pass with onChange. |
| `defaultValue` | `string \| number` |  |  | Uncontrolled starting tab: an id or index. Defaults to the first enabled tab. |
| `onChange` | `(index: number, label: node, id: string \| number) => void` |  |  | (index, label, id) => void when the user picks another tab (click, arrows, Home/End). |
| `showContent` | `boolean` | `true` |  | Render the tabpanel under the tabs when there is panel content (renderPanel, a tab's content, or demo). false gives the tab bar alone. |
| `renderPanel` | `(label: node, index: number, tab: { id?: string \| number; label?: node; icon?: string \| node; disabled?: boolean; badge?: node; panelId?: string; content?: node }) => node` |  |  | (label, index, tab) => node: the panel for the selected tab. The component wraps it in role="tabpanel". |
| `panelId` | `string \| ((index: number, tab: { id?: string \| number; label?: node; icon?: string \| node; disabled?: boolean; badge?: node; panelId?: string; content?: node }) => string)` |  |  | Panels you render yourself: (index, tab) => id of that tab's panel (the tab's own id is that + "-tab"), or one id string for a single panel you swap. A tab's own panelId wins. |
| `disabled` | `boolean \| Array<number \| string>` | `[]` |  | true disables every tab; an array of indexes, ids or labels disables those. Disabled tabs are aria-disabled and skipped by the arrow keys. |
| `ariaLabel` | `string` | `"Sections"` |  | Accessible name of the tab list. |
| `accentInk` | `string` |  |  | Colour of the selected label. Defaults to --ts-accent-ink with the theme accent, and white with a custom accent. |
| `align` | `string` | `"center"` |  | "center" \| "start" \| "end" \| "stretch": where the bar and panel sit in the component's box. "stretch" fills the width and gives every tab the same width. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root element. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is true (every tab disabled) |

## Presets

| Preset | Values |
|---|---|
| Mercury | `goo=14 lead=800 trail=70 damping=18` |
| Solid | `goo=0 droplet=false lead=400 trail=400` |
| Squircle | `pillRadius=12 accent="var(--ts-ink)"` |

## States

`default`, `focus`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves focus to the selected tab, skipping the others; Tab again moves to the panel. |  |
| ArrowLeft / ArrowRight | Moves to the previous or next enabled tab and selects it, wrapping at the ends; disabled tabs are skipped. In right to left the two swap: ArrowLeft moves to the next tab, ArrowRight to the previous one. |  |
| Home / End | Moves to the first or last enabled tab and selects it. |  |

## Screen readers

A tablist named by `ariaLabel` ("Sections" by default); each tab says its label and whether it is selected, and disabled tabs are aria-disabled. The panel is a tabpanel named by its tab, and is itself a Tab stop.

## Changelog

- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: it keeps the id as `setTab(String(id))`, since a tab id may be a number. The component did not change.
- 0.1.0 (2026-11-30), fixed: On a server-rendered page opened on a phone, React no longer warns that a style it drew first differs from the server's. The first drawing over server HTML now agrees with the server and the phone layout follows at once; where the bar ends up is the same as before.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled while every tab is disabled, a tab object's own data-* and aria-* keys reach its button, and the root's text colour is a stylesheet rule rather than an inline style, so a class of your own can set it. The record lists what you can restyle in a styling field.
- 0.1.0 (2026-11-28), accessibility: In right to left the arrow keys follow the direction they point (ArrowLeft moves to the next tab), the panel slides in from the side the selection moved toward, and an overflowing rail scrolls the selected tab into view and fades the right edges.
- 0.1.0 (2026-11-23), motion: The pill animates the position and width of its SVG shapes between tabs, because scaling them would distort the rounded caps; the panel moves by transform.
- 0.1.0 (2026-11-20), added: First version of Liquid Tabs.

## Related

- [Tabs](/docs/components/tabs): Everyday tabs for sections of one page or panel that share a place: Overview / Activity / Files / Settings, Details / Reviews.
- [Page Header](/docs/components/page-header): The top of a page inside an app: breadcrumbs or a back link, the page's title with a badge or two, one line of context, the page's actions and tabs under it.
- [Breadcrumbs](/docs/components/breadcrumbs): A location trail that truncates by meaning.
