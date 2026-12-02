# Page Header

Free · Navigation, Page navigation · React (web) · since 0.1.0

The top of a page inside an app: breadcrumbs or a back link, the page's title with a badge or two, one line of context, the page's actions and tabs under it.

With sticky="condense" the page's own scrolling folds this one header into a slim bar: the title in the bar is the same heading as the large title and the actions are the same buttons, so nothing is rendered twice and focus, hover and an open menu stay put. It folds continuously, tied to the scroll: over the header's own height the title travels and shrinks to its place in the bar, the breadcrumbs and description fade and give up their room, and the bar's background and hairline come in only when content really passes under it. The header's box never changes height, so the content under it never moves. Also an ordinary header (sticky="none") or one that stays whole ("pin").

## When to use it

Use at the top of a page inside an app (a record, a list, a settings page) under the app's own bar. Not for a marketing page's hero, not for the app's global navigation (that is the bar above it) and not for a section heading inside a page (use a plain heading). Slots, each optional and each any node: `before` (Breadcrumbs or a back link), `title`, `meta` (a Badge or two beside the title), `actions` (a Button Group is best: it folds its own actions when the row is narrow), `description` and `children` (context that leaves when the header folds), `after` (Tabs or filters, kept in the bar with `keepAfter`). Without actions the title takes the row; a missing slot leaves no gap. Narrow rooms: the title wraps to two lines at most and keeps at least --ts-page-header-title-min (9rem) while the actions keep --ts-page-header-reserve (13rem, room for a primary action and the More button) and fold inside it; when the header's content box is narrower than 460px the actions go under the title, on a row of their own (in the bar too). It responds to its own width (a container query), not the screen's. `level` picks h1–h6 without changing the size; `size` (sm, md, lg) is the title's scale. Sticky: "condense" needs the header to be a direct child of the scrolling content (sticky only works inside its parent); pass `offset` for a bar above it and `scroller` (an element or a ref) when the page scrolls inside a box rather than the window. In the bar a two-line title shows its first line ending in an ellipsis; the whole title stays in the page for screen readers and find-in-page, and scrolling back a header's height shows it whole. Focus that lands on a part the bar has faded (a breadcrumb, a link in the description) opens the header. `onCondenseChange(condensed)` is called once at each end (true at the bar, false fully open), never per frame. There is no `disabled`: the header has nothing to disable of its own, its buttons take their own. Touch: the header itself takes no gesture, a finger scroll folds it like a wheel, and its buttons and tabs are 44px on touch screens; the bar's row grows to 60px there. Reduced motion: the header scrolls whole with the page and, near the end of its height, its open parts fade where they are and the bar's title and actions fade in where they will rest; nothing slides or scales by itself. Print shows it whole and not sticky. `demo` shows a Northwind depot page that scrolls in its own box (gallery only).

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/page-header/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "page-header" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/page-header.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { PageHeader } from "./components/page-header";
import { Breadcrumbs } from "./components/breadcrumbs";
import { ButtonGroup } from "./components/button-group";
import { Button } from "./components/button";
import { Badge } from "./components/badge";
import { Tabs } from "./components/tabs";

<Theme preset="tweensmith" mode="dark">
  <PageHeader
    sticky="condense"
    offset={56}
    before={<Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: "Website" }]} />}
    title="Website relaunch"
    meta={<Badge tone="success" size="sm" dot>On track</Badge>}
    description="Due 12 March · 6 people"
    actions={
      <ButtonGroup label="Project actions">
        <Button variant="primary" priority={2} onClick={addTask}>New task</Button>
        <Button onClick={share}>Share</Button>
        <Button onClick={archive}>Archive</Button>
      </ButtonGroup>
    }
    after={<Tabs label="Project" tabs={["Overview", "Tasks", "Files"]} value={tab} onChange={(id) => setTab(String(id))} />}
    onCondenseChange={(folded) => track("header", folded)}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `title` | `ReactNode` | `""` |  | The page's title, rendered as one heading (h1 by default). Wraps to two lines at most when open; one line ending in an ellipsis in the bar. |
| `description` | `ReactNode` | `""` |  | One line of context under the title. Fades and gives up its room as the header folds. |
| `level` | `number` | `1` |  | The heading element (h1–h6) for the title. Does not change its size. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | The open title's scale: 22, 28 or 36px. In the bar it is 16, 17 or 18px. |
| `divider` | `boolean` | `false` |  | A hairline under the header while it is not stuck. |
| `sticky` | `"none" \| "condense" \| "pin"` | `"none"` |  | none: an ordinary header that scrolls away. condense: the page's scrolling folds it into a slim bar that stays. pin: it stays whole. |
| `offset` | `number` | `0` | 0 to 120px, step 4 | Pixels to leave above it when it sticks (the height of an app bar above). |
| `keepAfter` | `boolean` | `true` |  | Keep `after` (tabs) in the bar. false: it fades as the header folds. |
| `label` | `string` | `""` |  | A name for the root, only when you make it a landmark (as="section" becomes a region when named). Empty by default: the heading is how the header is found. |
| `demo` | `boolean` | `false` |  | A Northwind depot page in a box that scrolls by itself, under a 56px app bar (offset 56). `title` and `description`, when set, replace its own. For the gallery and the docs: the sample page is a file of its own beside the component, which an install does not include, and without that file `demo` changes nothing (the header draws from its props). |
| `before` | `ReactNode` |  |  | Above the title: Breadcrumbs or a back link. Fades as the header folds. |
| `meta` | `ReactNode` |  |  | Beside the title: a Badge or two. Follows the title's end into the bar, unscaled. |
| `actions` | `ReactNode` |  |  | At the end of the title's row: Buttons or, best, a Button Group (it folds itself when the row is narrow). The same buttons go into the bar. |
| `after` | `ReactNode` |  |  | Under everything: Tabs or filters. Stays with the bar when `keepAfter`. |
| `children` | `ReactNode` |  |  | Extra content under the description that leaves with it when the header folds. |
| `scroller` | `HTMLElement \| RefObject<HTMLElement \| null>` |  |  | What scrolls, when the page scrolls inside a box. Default: the window. |
| `onCondenseChange` | `(condensed: boolean) => void` |  |  | Called once at each end: true when the header has folded into the bar (pin: when content starts to pass under it), false when it is fully open again. Never per frame. |
| `as` | `string` | `"header"` |  | The root element's tag. |
| `className` | `string` |  |  | Class on the root element. |
| `style` | `React.CSSProperties` |  |  | Style on the root element, where the variables listed under Styling are set. |
| `ref` | `Ref<HTMLElement>` |  |  | The root element. |
| `...rest` | `attributes` |  |  | Any other attribute (id, data-*, aria-*, event handlers) goes to the root <header> (or the `as` tag). |

## Styling

The attributes are on the root, where your `className` lands. The root is `<header>`; the `as` tag when given. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `lg` | `md` |
| `data-divider` | present when on | off |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-page-header-pad-x` | 0px | Space at the header's sides |
| `--ts-page-header-bleed` | 0px | How far the sticky bar's background reaches past the header's sides |
| `--ts-page-header-bar-fill` | `--ts-bg` | The sticky bar's background |
| `--ts-page-header-bar-line` | `--ts-line` | The sticky bar's hairline |
| `--ts-page-header-divider-line` | `--ts-line` | The hairline under the header. Only with `divider`. |
| `--ts-page-header-gap` | 10px | Room between `before` and the title's row |
| `--ts-page-header-lead-gap` | 6px | Room between the title's row and the description |
| `--ts-page-header-after-gap` | 14px | Room above `after` |
| `--ts-page-header-meta-gap` | 10px | Room between the title and `meta` |
| `--ts-page-header-actions-gap` | 12px | Room between the title and the actions |
| `--ts-page-header-title-size` | the type scale's h3, h2 size or 36px by size | The open title's font size |
| `--ts-page-header-title-leading` | 1.15 | The open title's line height |
| `--ts-page-header-title-weight` | 680 | The title's weight |
| `--ts-page-header-title-tracking` | -0.025em | The title's letter spacing |
| `--ts-page-header-description-size` | 14.5px | The description's font size |
| `--ts-page-header-bar-size` | 16px, 17px or 18px by size | The title's font size in the condensed bar, in px |
| `--ts-page-header-title-min` | 9rem | The least width the title keeps beside the actions |
| `--ts-page-header-reserve` | 13rem | The width kept for the actions beside the title |

## Presets

| Preset | Values |
|---|---|
| Pinned | `sticky="pin"` |
| Static | `sticky="none" divider=true` |

## States

`default`, `active`, `focus`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab / Shift+Tab | Moves through the header's parts in reading order (before, actions, after); each is met once whatever the header's state, and focus stays on the same button as the header folds or opens. |  |
| Tab | Landing on a part the bar has faded (a breadcrumb, a link in the description) scrolls the page back so the header is open. | the header is folded |
| PageDown / PageUp / Space / ArrowDown / ArrowUp / Home / End | Scroll the page; the header folds and opens with it. The header takes no keys of its own. |  |

## Screen readers

The root is a <header> (or `as`) with no landmark role or name of its own unless `label` is set: the page's heading (h1 by default, `level` picks it) is how a screen reader finds it, and the app's own bar above is already the banner. The title is one heading in the document and the accessibility tree at every point of the fold, and each action is one button: nothing is duplicated, hidden or announced as the page scrolls. Parts that fade stay in the page (they are read in order), and a two-line title cut to one line in the bar is still read whole.

## Changelog

- 0.1.0 (2026-12-01), fixed: The record's example compiles under strict TypeScript: the Tabs in it hand their id on as `setTab(String(id))`, since a tab id may be a number. The component did not change.
- 0.1.0 (2026-11-30), changed: The record types a ref given as `scroller` as `RefObject<HTMLElement | null>`, which is what `useRef<HTMLDivElement>(null)` gives under React 19's types; a plain ref was refused before. Nothing in the component changed.
- 0.1.0 (2026-11-30), changed: The sample page the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Button, Button Group, Breadcrumbs, Badge, Tabs, Card, Avatar, Progress, Switch or the icons, so installing Page Header brings none of them along; what you put in its slots is still yours to import. With `demo` and no sample file the header draws from its props. The header itself and the gallery's sample are unchanged.
- 0.1.0 (2026-11-30), fixed: Its --ts-page-header-* variables now take effect from a class of yours or from an element around the header, as well as from style, and a value you set wins at every size; the look is unchanged.
- 0.1.0 (2026-11-28), changed: Its variables are renamed to --ts-page-header-…: the side padding is --ts-page-header-pad-x, the bar's background --ts-page-header-bar-fill, the title's size, leading, weight and tracking --ts-page-header-title-size, -title-leading, -title-weight and -title-tracking; the ones it writes for itself lost the prefix. The promised names are listed in a styling field, data-size is no longer written at the default size, and the title's sm and md sizes read the type scale.
- 0.1.0 (2026-11-25), added: First version of Page Header: breadcrumbs, title, badges, context, actions and tabs in one header that the page's own scrolling folds into a slim bar, the same heading and buttons throughout, with the content under it never moving.

## Related

- [Tabs](/docs/components/tabs): Everyday tabs for sections of one page or panel that share a place: Overview / Activity / Files / Settings, Details / Reviews.
- [Breadcrumbs](/docs/components/breadcrumbs): A location trail that truncates by meaning.
- [Pagination](/docs/components/pagination): Page numbers with gaps that stay readable.
