# Pagination

Free · Navigation, Page navigation · React (web) · since 0.1.0

Page numbers with gaps that stay readable.

The current page sits on a pill that slides to the new page while the numbers glide into their new slots, and the control keeps a constant width so nothing moves under the pointer. Hovering a gap turns it into a multi-page jump. A compact layout rolls the page number.

## When to use it

Use when people need to reach a specific page or share a page link. Pass the number of pages as `count` (or `total` items with `pageSize`), own the page with `page` + `onPageChange(page)`, and set `busy` while the next page loads. Pass `getHref(page)` when pages have URLs, so every page is a real link. For feeds people only scroll forward through, use infinite loading with a Load more button instead.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/pagination/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/rolling-number.jsx`, `components/_shared/page.jsx`, `components/_shared/art.jsx`, `components/_shared/media.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "pagination" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/pagination.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Pagination } from "./components/pagination";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [page, setPage] = useState(1);

<Pagination
  total={results.total}
  pageSize={25}
  page={page}
  onPageChange={setPage}
  busy={isFetching}
  caption={({ from, to, total }) => `Showing ${from}–${to} of ${total}`}
/>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `total` | `number` | `1` | 1 to 60, step 1 | With pageSize: the number of items (pages = ceil(total / pageSize)). Without pageSize: the number of pages. |
| `defaultPage` | `number` | `1` | 1 to 60, step 1 | Uncontrolled starting page. |
| `siblings` | `number` | `1` | 0 to 3, step 1 | Neighbours each side |
| `boundaries` | `number` | `1` | 1 to 2, step 1 | Pages kept at each end |
| `layout` | `"numbers" \| "compact"` | `"numbers"` |  | How the pages are shown between previous and next: "numbers" is the row of page buttons with a sliding pill and … jumps, "compact" is one line ("Page 7 of 24") whose number rolls. |
| `showEdges` | `boolean` | `false` |  | First / last buttons |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` |  | Height of each page button: sm 30px (under a dense table), md 36px, lg 44px (beside 52px buttons); the bar adds 4px around them. On a touch screen every size is at least 44px, and on a narrow row buttons shrink before neighbours drop. A number sets it in px exactly. |
| `disabled` | `boolean` | `false` |  | Every control inert and out of the tab order. |
| `busy` | `boolean` | `false` |  | You are loading a page: the nav is aria-busy and nothing fires until you clear it. |
| `demo` | `boolean` | `false` |  | Sample content |
| `page` | `number` |  |  | Controlled current page (1-based). Pass with onPageChange. |
| `onPageChange` | `(page: number, event: React.MouseEvent<HTMLButtonElement> \| React.KeyboardEvent<HTMLUListElement>) => void` |  |  | (page, event) => void when the user picks a page (number, previous / next, a … jump, arrow keys, Home / End). With getHref the event is the link click, so a router can preventDefault. |
| `count` | `number` |  |  | Number of pages. Wins over total. |
| `pageSize` | `number` |  |  | Items per page; turns total into an item count and gives caption its from / to. |
| `getHref` | `(page: number) => string` |  |  | (page) => URL. Every page, previous / next and jump becomes a link (an <a href>, or `linkAs`); unavailable ends are aria-disabled links with no href. |
| `linkAs` | `component` |  |  | The component the links are drawn with when `getHref` is given (a router's link, which takes `href`). Default: the Theme's `link` setting, else <a>. |
| `caption` | `node \| ((info: { page: number; count: number; from?: number; to?: number; total?: number }) => node)` |  |  | Line under the control: a node, or ({ page, count, from, to, total }) => node (from / to / total need pageSize). |
| `labels` | `Partial<{ previous: string; next: string; first: string; last: string; page: string \| ((page: number) => string); jumpBack: string \| { one: string; other: string } \| ((pages: number) => string); jumpForward: string \| { one: string; other: string } \| ((pages: number) => string); back: string; forward: string; pageOf: string \| ((page: number, pages: number) => string); compact: node; of: node }>` |  |  | Words, for translation; pass only the ones you change (a Phrasebook on <Theme> fills the rest). Defaults: previous "Previous page", next "Next page", first "First page", last "Last page", page "Page {page}", jumpBack and jumpForward "Jump back {count} pages" / "Jump forward {count} pages" (plural forms { one, other }), back and forward "Back {count}" / "Forward {count}" (the … tooltips), pageOf "Page {page} of {pages}" (the compact line; the rolling number goes where {page} is). The older forms still work: functions for page, jumpBack and jumpForward, and `compact` + `of` building the compact line when pageOf is not given. |
| `ariaLabel` | `string` | `"Pagination"` |  | Accessible name of the nav landmark. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The root element (wraps the nav). |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |
| `data-loading` | `busy` is on |

## Presets

| Preset | Values |
|---|---|
| Compact | `layout="compact"` |
| Wide | `siblings=2 showEdges=true` |

## States

`default`, `disabled`, `loading`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves through previous, each page, the … jumps and next; a disabled arrow is skipped. |  |
| Enter / Space | Goes to the focused page, to the page before or after, or jumps several pages; when the pressed control goes away or turns disabled, focus moves to the new current page (in the compact layout, to the arrow still enabled). |  |
| ArrowLeft / ArrowRight | Goes to the previous or next page and focuses it; in a right-to-left page ArrowRight goes to the previous page and ArrowLeft to the next. |  |
| Home / End | Goes to the first or last page and focuses it. |  |

## Screen readers

A nav landmark named by `ariaLabel` ("Pagination" by default). Each page button is named "Page N" (`labels.page`) and the current one carries aria-current="page"; the arrows are "Previous page" and "Next page", natively disabled at the ends, and each … is named "Jump forward 5 pages" or "Jump back 5 pages". While `busy` the nav is aria-busy; the caption line and the compact "Page N of M" are polite live regions.

## Changelog

- 0.1.0 (2026-12-03), fixed: A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them.
- 0.1.0 (2026-12-03), fixed: A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it.
- 0.1.0 (2026-11-30), fixed: On a server-rendered page opened on a phone, React no longer warns that the control size it drew first differs from the server's. The first drawing over server HTML now agrees with the server and the touch size follows at once; the sizes it ends at are the same as before.
- 0.1.0 (2026-11-30), changed: The record types `onPageChange`'s event as React's own: the click on a control or the key press on the list. It was typed with the browser's events. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: The root carries data-disabled and data-loading, its promised names are listed in a styling field, its words go through the Phrasebook (with one "Page {page} of {pages}" entry for the compact line, so word order can change), and a new `linkAs` prop draws the `getHref` links with a router's link.
- 0.1.0 (2026-11-28), fixed: In a right-to-left page the arrows and the … jumps point the way they go, and ArrowRight goes to the previous page.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Pagination.

## Related

- [Section Nav](/docs/components/section-nav): The list of a long page's sections that shows where the reader is and takes them to any of them: a settings page, a docs page, a long form.
- [Breadcrumbs](/docs/components/breadcrumbs): A location trail that truncates by meaning.
- [Page Header](/docs/components/page-header): The top of a page inside an app: breadcrumbs or a back link, the page's title with a badge or two, one line of context, the page's actions and tabs under it.
