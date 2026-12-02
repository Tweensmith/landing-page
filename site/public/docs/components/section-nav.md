# Section Nav

Free · Navigation, Page navigation · React (web) · since 0.1.0

The list of a long page's sections that shows where the reader is and takes them to any of them: a settings page, a docs page, a long form.

The marker follows the page the way the page moves: between two sections it sits between their two items in the same proportion, so it glides as you scroll and never snaps. A press marks the destination at once and the marker travels there on a named spring while the page scrolls under it; the sections passed on the way are not marked, and when the page arrives marker and page agree. At the very top the first item is current and at the very bottom the last one is, even when the last sections are too short to reach the reading line. Every item is a real link to #id. A rail beside the content, or a row above it that keeps the current item in view by scrolling itself.

## When to use it

Use beside or above one long page whose sections a reader moves between: a settings page, a docs article, a long form. Not for switching between views that replace each other (that is Tabs), not for moving between pages of an app (Sidebar, Navbar) or between pages of results (Pagination). Pass `items` ([{ id, label, children? }], one nested level; each id is the id of the section element on the page), or leave them out and the nav reads the headings matched by `from` (default "h2[id], h3[id]": the shallowest level found is the top, deeper ones nest under it) inside `root` (an element or ref; default the scroller, else the document) and keeps them current as the page changes. `scroller` is what scrolls (an element or ref; default the window). `offset` is the height of a sticky header in px; a section's own scroll-margin-top is honoured too (they add). The page's scroll is only ever changed by a press, and then by the browser's own smooth scrolling (instant under reduced motion) to the section's destination: its top at the scroller's top plus `offset` plus its scroll-margin-top. The current section is the last one whose destination has been reached; sections at the end too short to reach it share the last stretch of scrolling, so each is current for a while and the last one exactly at the bottom; a page shorter than its window marks the first. `value` / `defaultValue` / `onValueChange(id, reason)` (reason "scroll" or "press") is the current section's id; with `value` the marked item is exactly `value`, while the marker keeps following the page. With `hash` (default on) a press writes #id into the address with history.replaceState (no history entry); scrolling never writes the address. In an app that routes by the hash itself, set `hash` to false: a press would replace the route. With `focusTarget` (default on) a press moves focus to the section's heading, made focusable for that moment only. Place the nav yourself: make the vertical rail position: sticky in a side column, and the horizontal row sticky under your header. Touch: rows are 44px on phones and touch screens; the horizontal row scrolls sideways under a finger.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/section-nav/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "section-nav" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/section-nav.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { SectionNav } from "./components/section-nav";

<Theme preset="tweensmith" mode="dark">
  <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 32 }}>
    <SectionNav
      label="Settings sections"
      offset={64}
      style={{ position: "sticky", top: 88, alignSelf: "start" }}
      items={[
        { id: "profile", label: "Profile" },
        { id: "team", label: "Team" },
        { id: "schedule", label: "Schedule rules", children: [
          { id: "hours", label: "Working hours" },
          { id: "time-off", label: "Time off" },
        ] },
        { id: "billing", label: "Billing" },
        { id: "danger", label: "Danger zone" },
      ]}
      onValueChange={(id, reason) => track("section", id, reason)}
    />
    <main>
      <section id="profile">…</section>
      <section id="team">…</section>
      …
    </main>
  </div>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` |  | "vertical": a rail beside the content, the marker a bar on its inline-start edge. "horizontal": a row above the content, the marker an underline; the row scrolls itself sideways to keep the current item in view and never scrolls the page. |
| `offset` | `number` | `0` | 0 to 160px, step 1 | Height of a sticky header, in px. A section's destination is its top at the scroller's top plus offset plus its own scroll-margin-top. |
| `spring` | `"snappy" \| "settle" \| "soft" \| "entrance" \| "playful"` | `"settle"` |  | The kit's named spring the marker travels on after a press (tokens.json motion.springs). While the page is scrolled by hand the marker is tied to the scroll position and needs no spring. |
| `hash` | `boolean` | `true` |  | A press writes #id into the address with history.replaceState, so the address can be copied and the history does not fill. Scrolling never writes it. |
| `focusTarget` | `boolean` | `true` |  | A press moves focus to the section's heading (the section itself if it holds none). A heading that cannot take focus gets tabindex="-1" while it has focus and loses it on blur. Mouse users see no ring; the browser shows one after a key press. |
| `from` | `string` | `"h2[id], h3[id]"` |  | Selector for the headings to read when no items are given. The shallowest heading level found is the top level; deeper ones nest under the heading before them. Headings without an id are skipped. |
| `label` | `string` | `"On this page"` |  | Accessible name of the navigation landmark. |
| `as` | `"nav" \| "div" \| "aside"` | `"nav"` |  | The root element. Anything but nav gets role="navigation", so the landmark stays. |
| `disabled` | `boolean` | `false` |  | Presses do nothing; the links lose their href and are marked aria-disabled. The marker still shows where the reader is. |
| `demo` | `boolean` | `false` |  | With no items: a workspace settings page whose column scrolls inside its own box (a row above the column at phone width). For the gallery and the docs: the sample page is a file of its own beside the component, which an install does not include, and without that file `demo` changes nothing (the nav draws from its props). |
| `items` | `Array<{ id: string; label: ReactNode; children?: Array<{ id: string; label: ReactNode }> }>` |  |  | The sections, in reading order; each id is the id of the section (or its heading) on the page. children are one nested level. An item's own data-* and aria-* keys go onto its link. Left out, the headings matched by `from` are read instead. |
| `root` | `RefObject<HTMLElement \| null> \| HTMLElement` |  |  | Where `from` looks. Default: the scroller when it is an element, else the document body. |
| `scroller` | `RefObject<HTMLElement \| null> \| HTMLElement` |  |  | The element that scrolls. Default: the window. |
| `value` | `string \| null` |  |  | Controlled current section id. The item marked current (aria-current, bold) is exactly this; the marker keeps following the page. |
| `defaultValue` | `string` |  |  | The section marked current before the page has been measured (and on a server render). Left out, the first. |
| `onValueChange` | `(id: string, reason: "scroll" \| "press") => void` |  |  | Called when the current section changes: "press" in the frame of a press (with the destination's id), "scroll" as the reader scrolls into another section. Sections passed during a press's scroll are not reported. |
| `className` | `string` |  |  | Class on the root. |
| `style` | `React.CSSProperties` |  |  | Style on the root (make it sticky here). The variables that tune the look are listed under styling. |
| `ref` | `Ref<HTMLElement>` |  |  | The root element (the nav). |
| `...rest` | `attributes` |  |  | Any other attribute (id, data-*, aria-*) goes to the root <nav>. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<nav>`; the element `as` names (div or aside, with role="navigation"). Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-section-nav-rail` | 2px | The rail's thickness |
| `--ts-section-nav-rail-fill` | `--ts-line` | The rail's colour |
| `--ts-section-nav-read-fill` | `--ts-ink` at 26% | The colour of the rail already read, from the start to the marker |
| `--ts-section-nav-marker` | 2px | The marker's thickness |
| `--ts-section-nav-marker-fill` | `--ts-accent` | The marker's colour |
| `--ts-section-nav-marker-radius` | 99px | The marker's and the rail's ends |
| `--ts-section-nav-marker-inset` | 7px; 12px horizontal | How far the marker stops short of each end of its item |
| `--ts-section-nav-row` | 34px; 40px horizontal; 44px on phones and touch screens | A top-level item's least height |
| `--ts-section-nav-sub-row` | 30px; 40px horizontal; 44px on phones and touch screens | A nested item's least height |
| `--ts-section-nav-indent` | 16px | A top-level item's space before its words. Only with `vertical`. |
| `--ts-section-nav-sub-indent` | 28px | A nested item's space before its words. Only with `vertical`. |
| `--ts-section-nav-gap` | 2px | Item to item |

## States

`default`, `active`, `focus`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab / Shift+Tab | Moves through the section links in reading order, the nested ones included. |  |
| Enter | Goes to the focused section: it is marked at once, the page scrolls there, and focus moves to its heading when focusTarget is on. |  |

## Screen readers

A navigation landmark named by `label`, holding a list of links (a nested list for a section's subsections). The current section's link carries aria-current="location". Nothing is announced while the page scrolls. After a press, focus lands on the section's heading (with focusTarget), so its text is read. Disabled: the links lose their href and are marked aria-disabled.

## Changelog

- 0.1.0 (2026-12-01), fixed: In Safari the switch rows of the gallery's sample were up to three times too tall, with their text centred in the empty space: Safari keeps a grid's rows at the height they had when the box was first laid out narrow. The sample stacks them in a column now, which looks the same in other browsers. The component itself did not change.
- 0.1.0 (2026-11-30), changed: The workspace settings page the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Button, Switch, Text Field, Segmented Control or Avatar, so installing Section Nav brings none of them along. With `demo` and no sample file the nav draws from its props. The nav itself and the gallery's sample are unchanged.
- 0.1.0 (2026-11-30), changed: The record types a ref given as `root` or `scroller` as `RefObject<HTMLElement | null>`, which is what `useRef<HTMLDivElement>(null)` gives under React 19's types; a plain ref was refused before. Nothing in the component changed.
- 0.1.0 (2026-11-30), fixed: Its --ts-section-nav-* variables now take effect from a class of yours or from an element around the nav, as well as from style, and a value you set wins in both orientations and on phones; the look is unchanged.
- 0.1.0 (2026-11-28), changed: The look's variables are named for the component in full: --ts-snav-* became --ts-section-nav-*, and the three colours end in fill (rail-fill, read-fill, marker-fill). They are listed in the record's styling field. An item's own data-* and aria-* keys reach its link.
- 0.1.0 (2026-11-28), fixed: Right to left: the vertical marker and the read part of the rail sit on the rail's side by the element's own direction, not only under a dir attribute.
- 0.1.0 (2026-11-25), added: First version of Section Nav: a list of a page's sections whose marker follows the reader continuously and travels with the page on a press.

## Related

- [Pagination](/docs/components/pagination): Page numbers with gaps that stay readable.
- [Tabs](/docs/components/tabs): Everyday tabs for sections of one page or panel that share a place: Overview / Activity / Files / Settings, Details / Reviews.
- [Breadcrumbs](/docs/components/breadcrumbs): A location trail that truncates by meaning.
