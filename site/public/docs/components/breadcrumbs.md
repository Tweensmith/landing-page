# Breadcrumbs

Free · Navigation, Page navigation · React (web) · since 0.1.0

A location trail that truncates by meaning.

As space runs out, middle levels fold into a … menu one at a time, always keeping the root and the levels nearest the current page; the current page is ellipsised only as a last resort. Crumbs slide to their new positions instead of jumping.

## When to use it

Use on pages three or more levels deep. Pass `items` ({ label, href, icon? }, root first, current page last); the last item is the current page and is not a link. With a client-side router pass `linkAs={Link}` (it receives href, to, className, onClick and children) or `renderLink(item, props)`, and `onNavigate` so levels picked from the … menu route too. The trail folds its middle to fit its container; `maxItems` also caps how many crumbs show. Don't use breadcrumbs as the only navigation.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/breadcrumbs/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/overlay.jsx`, `components/_shared/menu.jsx`, `components/_shared/page.jsx`, `components/_shared/art.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "breadcrumbs" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/breadcrumbs.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Breadcrumbs } from "./components/breadcrumbs";

<Theme preset="tweensmith" mode="dark">
  <Breadcrumbs
    items={[
      { label: "Acme", href: "/", icon: "home" },
      { label: "Projects", href: "/projects" },
      { label: "Website", href: "/projects/website" },
      { label: "Launch plan" },
    ]}
    linkAs={Link}
    onNavigate={(item) => navigate(item.href)}
    maxItems={4}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `separator` | `string \| node` | `"chevron"` |  | "chevron", "slash", "dot", or your own node. |
| `showIcons` | `boolean` | `true` |  | Icons |
| `maxItems` | `number` | `0` | 0 to 7, step 1 | Most crumbs shown before the middle folds into the … menu (root and the levels nearest the current page stay). 0 = fold only when out of room. |
| `demo` | `boolean` | `false` |  | Sample content |
| `width` | `number` | `640` | 220 to 760, step 10 | Width |
| `items` | `Array<{ label: node; href?: string; onClick?: (event: React.MouseEvent<HTMLAnchorElement> \| null, item: { label: node; href?: string; icon?: string \| node; disabled?: boolean }, index: number) => void; icon?: string \| node; disabled?: boolean }>` | `[]` |  | The path, root first: [{ label, href?, onClick?, icon?, disabled? }]. The last item is the current page (aria-current="page", never a link). onClick is (event, item, index). An item without href renders as a button, and the event is then the button's. icon is an icon name or a node. Empty renders nothing. Any data-… or aria-… key on an item goes onto that crumb's element (the link, button or current-page text), and into the props renderLink gets. |
| `linkAs` | `component` |  |  | Component rendered for linked crumbs instead of <a>, e.g. your router's Link. Receives href, to (same value), className, onClick and children. Without it, crumbs use the Theme's `link` setting (given href, className, onClick and children), else a plain <a>. |
| `renderLink` | `(item: { label: node; href?: string; onClick?: (event: React.MouseEvent<HTMLAnchorElement> \| null, item: { label: node; href?: string; icon?: string \| node; disabled?: boolean }, index: number) => void; icon?: string \| node; disabled?: boolean }, props: { href?: string; className: string; onClick: (event: React.MouseEvent<HTMLAnchorElement>) => void; children: node }, index: number) => node` |  |  | (item, props, index) => node: render a crumb link yourself. Spread props (href, className, onClick, children, and the item's own data-… and aria-… keys) onto your link. |
| `onNavigate` | `(item: { label: node; href?: string; onClick?: (event: React.MouseEvent<HTMLAnchorElement> \| null, item: { label: node; href?: string; icon?: string \| node; disabled?: boolean }, index: number) => void; icon?: string \| node; disabled?: boolean }, index: number, event: React.MouseEvent<HTMLAnchorElement> \| null) => void` |  |  | (item, index, event) => void when a crumb is clicked or picked from the … menu. For menu picks event is null; without onNavigate or an item onClick the menu follows the item's href. |
| `open` | `boolean` |  |  | Controlled: whether the … menu of folded levels is open (only shows while something is folded). Pass with onOpenChange. |
| `defaultOpen` | `boolean` | `false` |  | Uncontrolled: the … menu starts open. |
| `onOpenChange` | `(open: boolean) => void` |  |  | (open: boolean) => void when the … menu opens or closes. |
| `ariaLabel` | `string` | `"Breadcrumb"` |  | Accessible name of the nav landmark. Without it, the `labels` or Phrasebook entry "navLabel", else "Breadcrumb". |
| `labels` | `{ navLabel?: string; showHidden?: string \| { one: string; other: string }; hiddenLevels?: string }` |  |  | Your own words for any of the component's, by key: "navLabel" (the landmark's name when `ariaLabel` is not given, "Breadcrumb"), "showHidden" (the … button's name, { one: "Show {count} hidden level", other: "Show {count} hidden levels" }) and "hiddenLevels" (the menu's name). Unset keys come from the Theme's Phrasebook, then English. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root element (wraps the nav). |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-open` | the … menu of folded levels is open |

## Presets

| Preset | Values |
|---|---|
| Narrow | `width=340` |
| Slashes | `separator="slash" showIcons=false` |

## States

`default`, `open`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves through the linked crumbs and the … button; the current page is not a Tab stop. |  |
| Enter | Follows the focused crumb. |  |
| Enter / Space | Opens the menu of folded levels and focuses its first level. | on the … button |
| ArrowDown / ArrowUp | Moves to the next or previous folded level. | the menu is open |
| Home / End | Moves to the first or last folded level. | the menu is open |
| Enter | Goes to the focused level and closes the menu. | the menu is open |
| Escape | Closes the menu and returns focus to the … button. | the menu is open |

## Screen readers

A nav landmark named by `ariaLabel` ("Breadcrumb" by default) holding an ordered list; the last crumb carries aria-current="page" and the separators are hidden. The … button is named "Show N hidden levels" and reports aria-haspopup="menu" and aria-expanded; the folded levels open as a menu of menu items, and a polite live region names the level picked from it.

## Changelog

- 0.1.0 (2026-11-30), changed: The record types the click event of an item's `onClick`, of the `onClick` that `renderLink` is given and of `onNavigate` as React's own, `React.MouseEvent<HTMLAnchorElement>` (still null for a pick from the … menu). It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: The root writes data-open while the … menu is open, for selectors; the record lists what it promises for restyling. Without `linkAs`, crumbs are drawn with the Theme's link setting. A `labels` prop and the Theme's Phrasebook give the component's words. An item's data-… and aria-… keys reach its crumb.
- 0.1.0 (2026-11-28), fixed: Right to left: the chevron separator points the way the trail reads.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Breadcrumbs.

## Related

- [Page Header](/docs/components/page-header): The top of a page inside an app: breadcrumbs or a back link, the page's title with a badge or two, one line of context, the page's actions and tabs under it.
- [Pagination](/docs/components/pagination): Page numbers with gaps that stay readable.
- [Tabs](/docs/components/tabs): Everyday tabs for sections of one page or panel that share a place: Overview / Activity / Files / Settings, Details / Reviews.
