# List

Free · Display, Lists · React (web) · since 0.1.0

The plain list an app is made of: rows with a leading mark, a title, a line under it and something at the end, and its sibling, the description list of term and value pairs (an account's details, an order summary).

The row is the unit. A row with href or onPress is one target the size of the whole row, a real link or button, and a control in its trailing slot is a separate target beside it, never inside it. One highlight for the whole list glides on a named spring to the row under the pointer and to the row with keyboard focus; it appears in place, fades where it is when the pointer leaves, dips under a press, and the dividers it touches step back. The parts line up across rows without a table: every title starts on one line whether or not its row has a leading mark, and every meta ends on one line whether or not its row has a trailing control. Text in a row can still be selected by dragging.

## When to use it

Use for the everyday lists an app is made of: people, settings, files, recent items, search results, menus of destinations; and DescriptionList for details shown as term and value (an account, an order, a shipment) or a summary with a total. Not for rows that arrive live and keep their place as data changes (Arrivals), who-did-what feeds (Activity Feed), nested data (Tree View), records you sort by column (Data Table), or choosing one option from a set (Radio Group, Select). A list is not a listbox: there is no selection model and no arrow-key handling; every target is a Tab stop in order, so it works inside any page. Rows: pass ListRow children or `items` (row props with an `id`; the same markup). A row with `href` is a link and with `onPress` a button, and that link or button IS the row (leading, title, description, meta and `children` are inside it), so the browser's own behaviour holds: open in a new tab, copy link, Enter, and Space on a button. Anything in `trailing` (a Switch, a Button, a menu) sits beside the target over the row's end, so a press on it never presses the row and the row's highlight steps off while the pointer is on it. Never put an interactive element in a target row's `children`; put it in `trailing`. Parts line up because the list is one grid whose columns every row shares: the leading column is as wide as the widest leading mark and empty when no row has one, so titles start on one line; meta (a time, an amount, in tabular figures) ends on one line whether or not a row has a trailing control. `lines` truncates the title to 1 or 2 lines or lets it wrap. `dividers`: "inset" starts where the text starts, "full" runs edge to edge, "none"; there is one hairline between two rows and none at the ends, and the ones the highlight touches step back. `current` marks a row (aria-current) with a bar at its start; `disabled` on a row or the list. `ordered` makes an <ol> and numbers rows that have no leading mark. The highlight follows the latest of pointer and keyboard focus; `highlight={false}` turns it off (focus rings stay). Dragging across a row selects its text (the click that ends the drag does not press the row); a plain press presses it. The price of that: a link row cannot be dragged out as a link. Touch: rows are at least 44px on phones and touch screens; a finger that rests on a row lights it and lifting presses it; a finger that scrolls lights nothing. DescriptionList: `items` ({ term, value, hint?, total? }) or your own <dt>/<dd> children (put data-total on the last pair for a total line). The term column is as wide as the longest term up to 40% (--ts-description-list-term-share); values line up and wrap under their own start. When the list itself is narrower than `stackBelow` px (default 360; 0 never), each term stacks over its value; it measures its own width, not the window's. `align="between"` puts values at the end in tabular figures for a summary. It has no motion of its own.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/list/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "list" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/list.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { List, ListRow, DescriptionList } from "./components/list";
import { Avatar } from "./components/avatar";
import { Switch } from "./components/switch";

<Theme preset="tweensmith" mode="dark">
  <List label="On shift today" dividers="inset">
    <ListRow
      leading={<Avatar name="Ines Duarte" aria-hidden="true" />}
      title="Ines Duarte"
      description="Shift lead"
      meta="8 h"
      onPress={() => setOpen("ines")}
      trailing={<Switch size="sm" aria-label="On call: Ines Duarte" checked={onCall} onChange={setOnCall} />}
    />
    <ListRow title="Rota for next week" description="Published Friday" href="/rota/next" />
    <ListRow title="Depot address" description="Rua do Porto 14, Lisbon" />
  </List>
  
  <DescriptionList
    label="Hours this week"
    align="between"
    items={[
      { term: "Hours worked", value: "42.5 h" },
      { term: "Overtime", value: "2.5 h" },
      { term: "Paid hours", value: "43.8 h", total: true },
    ]}
  />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `dividers` | `"inset" \| "full" \| "none"` | `"inset"` |  | Hairlines between rows: "inset" starts where the text starts (not under the leading mark), "full" runs edge to edge. Never before the first row or after the last; the ones beside the highlight step back. |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` |  | Row height and padding. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |  | Type size, padding and row height. |
| `ordered` | `boolean` | `false` |  | Render an <ol>; rows with no leading mark are numbered in the leading column. |
| `highlight` | `boolean` | `true` |  | The one highlight that travels to the row under the pointer and the row with keyboard focus. Off: no highlight; focus rings stay. |
| `spring` | `"snappy" \| "settle" \| "soft" \| "entrance" \| "playful"` | `"snappy"` |  | The kit's named spring the highlight travels and dips on (tokens.json motion.springs). |
| `label` | `string` | `""` |  | Accessible name of the list (and of the landmark when `as` is nav, section or aside). |
| `as` | `"div" \| "nav" \| "section" \| "aside"` | `"div"` |  | The wrapper element that holds the list and its highlight. nav, section or aside make it a landmark named by `label`. |
| `disabled` | `boolean` | `false` |  | Every row is disabled: no presses, no highlight. Trailing controls are yours to disable. |
| `demo` | `boolean` | `false` |  | With no rows: a depot's crew on shift with details and hours beside them. For the gallery and the docs: the sample page is a file of its own beside the component, which an install does not include, and without that file `demo` changes nothing (with no rows the list draws an empty list, as without `demo`). |
| `children` | `ReactNode` |  |  | ListRow elements. Leave out and pass `items` instead. |
| `items` | `Array<{ id: string \| number; leading?: ReactNode; title?: ReactNode; description?: ReactNode; meta?: ReactNode; trailing?: ReactNode; href?: string; target?: string; onPress?: (event: React.MouseEvent<HTMLButtonElement>) => void; current?: boolean; disabled?: boolean; lines?: number \| "wrap" }>` |  |  | The rows as data: each item is a ListRow's props plus an `id` (its key). Renders the same markup as ListRow children; an item's data-* and aria-* keys go onto its <li>. |
| `linkAs` | `component` |  |  | The component rows with `href` render as (your router's link), in place of <a>, for every row that does not set its own. It receives href, target, rel, className, aria-* attributes, onClick, draggable and the row's content. Left out, the Theme's `link` setting, else <a>. |
| `className` | `string` |  |  | Class on the wrapper. |
| `style` | `React.CSSProperties` |  |  | Style on the wrapper; set the variables in its styling list here to tune the look. |
| `ref` | `Ref<HTMLElement>` |  |  | The wrapper element (it holds the highlight and the <ul> or <ol>). |
| `...rest` | `attributes` |  |  | Any other attribute (id, data-*, aria-*, event handlers) goes to the wrapper <div>. |

## Styling

Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<div>`; the element `as` names (nav, section or aside); DescriptionList's root is its `<dl>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | On | When |
|---|---|---|
| `data-disabled` | the root | `disabled` is on (every row disabled) |
| `data-disabled` | each row (its `<li>`) | the row's `disabled` is on, or the List's |
| `data-current` | each row (its `<li>`) | the row's `current` is on |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-size` | `sm` `md` `lg` | never; md by default (also on DescriptionList's `<dl>`) |
| `data-density` | `comfortable` `compact` | never; comfortable by default (also on DescriptionList's `<dl>`) |
| `data-dividers` | `inset` `full` `none` | never; inset by default (DescriptionList: full or none, full by default) |
| `data-align` | `start` `between` | never on DescriptionList's `<dl>`; start by default |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-list-pad-x` | 12px (sm 10px, lg 16px) | Space at the start and end of every row |
| `--ts-list-pad-y` | 11px (sm 8px, lg 14px; less when compact) | Space above and below a row's content |
| `--ts-list-gap` | 12px (sm 10px, lg 14px) | Space between the leading mark, the text, the meta and the trailing control |
| `--ts-list-row-height` | 56px (sm 44px, lg 68px; less when compact) | A row's least height (44px at least on phones and touch screens) |
| `--ts-list-title-size` | 14.5px (sm 13.5px, lg the type scale's h5, 16px) | The title's font size |
| `--ts-list-description-size` | the type scale's small, 13px (sm 12.5px, lg the scale's body, 14px) | The description's font size |
| `--ts-list-meta-size` | 13px (sm 12.5px, lg 14px) | The meta's font size, and an ordered list's numbers |
| `--ts-list-divider` | 1px | The thickness of the hairline between rows |
| `--ts-list-divider-line` | `--ts-line` | The colour of the hairline between rows |
| `--ts-list-marker-fill` | `--ts-accent` | The bar that marks the current row. Only with `current`. |
| `--ts-list-highlight-fill` | `--ts-ink`, drawn at 6.5% (7.5% in dark mode) | The travelling highlight's colour |
| `--ts-list-highlight-radius` | `--ts-radius-md` | The travelling highlight's corners (and the focus ring's) |
| `--ts-list-dip` | 2px | How far the highlight draws in on each side under a press |
| `--ts-description-list-term-share` | 40% | DescriptionList: the widest the term column grows, as a share of the width |
| `--ts-description-list-gap` | 20px (sm 16px, lg 24px) | DescriptionList: space between a term and its value |
| `--ts-description-list-pad-y` | 10px (sm 8px, lg 13px, compact 5px) | DescriptionList: space above and below each pair |
| `--ts-description-list-term-size` | 13.5px (sm 12.5px, lg 15px) | DescriptionList: the term's font size |
| `--ts-description-list-value-size` | the type scale's body, 14px (sm the scale's small, 13px; lg its lead, 16px) | DescriptionList: the value's font size |
| `--ts-description-list-hint-size` | the type scale's caption, 12px (sm 11.5px, lg the scale's small, 13px) | DescriptionList: the hint's font size |
| `--ts-description-list-total-size` | 16px (sm 14.5px, lg 19px) | DescriptionList: the total value's font size |
| `--ts-description-list-divider` | 1px | DescriptionList: the thickness of the hairline between pairs and of the total's rule |
| `--ts-description-list-divider-line` | `--ts-line` | DescriptionList: the colour of the hairline between pairs |

## Presets

| Preset | Values |
|---|---|
| Settings | `dividers="full" density="compact" size="md"` |
| Quiet | `dividers="none" spring="settle"` |

## States

`default`, `hover`, `active`, `focus`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab / Shift+Tab | Moves through the rows that are targets and the controls in their trailing slots, in reading order. The highlight follows focus onto a row and steps off onto a trailing control. |  |
| Enter | Follows a link row or presses a button row. |  |
| Space | Presses a button row (on a link row it scrolls the page, as on any link). |  |

## Screen readers

A list (an ordered list with `ordered`) named by `label`, announced with its number of items; each row is a list item. A target row is a link or a button named by its title and described by its description and meta; aria-current="page" on a current link row, "true" on a current button row or plain row. Disabled rows are disabled buttons, or links with no href and aria-disabled. A trailing control is announced as itself, after its row. The highlight is hidden from assistive technology. DescriptionList is a <dl> named by `label`: terms and their definitions in order.

## ListRow

One row of a List, an <li>. With `href` a link and with `onPress` a button, and that target is the whole row; `trailing` sits beside it, never inside it. Without either, plain content. Use it only inside a List.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `leading` | `ReactNode` |  | The mark at the start: an Avatar, an icon, a number. Its column is shared by every row, so titles line up whether or not a row has one. |
| `title` | `ReactNode` |  | The row's title; it names a target row. |
| `description` | `ReactNode` |  | The line under the title (up to two lines unless `lines` is "wrap"); it describes a target row. |
| `meta` | `ReactNode` |  | Short text at the end: a time, an amount. Right-aligned (start-aligned in right to left) in tabular figures; it describes a target row. |
| `trailing` | `ReactNode` |  | A control at the end (Switch, Button, menu): a separate target beside the row, never inside it. |
| `children` | `ReactNode` |  | Anything under the text (tags, a progress bar). Inside a target row it is part of the target, so nothing interactive. |
| `href` | `string` |  | Makes the row a link. |
| `target` | `string` |  | The link's target; "_blank" gets rel="noopener noreferrer" unless you pass `rel`. |
| `rel` | `string` |  | The link's rel. |
| `onPress` | `(event: React.MouseEvent<HTMLButtonElement>) => void` |  | Makes the row a button (or runs before a link row's navigation, with the link's click). Not called by a press on the trailing control, nor by the click that ends a drag that selected text. |
| `current` | `boolean` | `false` | Marks the row as the current one: aria-current and a bar at its start. |
| `disabled` | `boolean` | `false` | The row cannot be pressed or focused and gets no highlight. |
| `lines` | `number \| "wrap"` | `1` | How a long title shows: 1 (one line with an ellipsis), 2 (two lines), or "wrap" (wrapped in full). |
| `linkAs` | `component` |  | The component this row's link renders as (your router's link), in place of <a>. Left out, the List's `linkAs`, then the Theme's `link` setting, else <a>. |
| `className` | `string` |  | Class on the <li>. |
| `style` | `React.CSSProperties` |  | Style on the <li>. |
| `ref` | `Ref<HTMLLIElement>` |  | The <li>. |
| `...rest` | `attributes` |  | Any other attribute (id, data-*) goes to the <li>. |

```tsx
<ListRow
  leading={<Avatar name="Ines Duarte" aria-hidden="true" />}
  title="Ines Duarte"
  description="Shift lead"
  meta="8 h"
  onPress={() => openPerson("ines")}
  trailing={<Switch size="sm" aria-label="On call: Ines Duarte" checked={onCall} onChange={setOnCall} />}
/>
```

## DescriptionList

Term and value pairs in a real <dl>: an account's details, an order summary. The term column is as wide as the longest term up to 40% of the width, values line up and a long value wraps under its own start; narrower than `stackBelow` (its own width, not the window's) it stacks each term over its value. `align="between"` puts values at the end in tabular figures; a `total` item is the last line of a summary. No motion of its own.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` | `Array<{ id?: string \| number; term: ReactNode; value: ReactNode; hint?: ReactNode; total?: boolean }>` |  | The pairs. `hint` is a small note under the term; `total` styles the pair as a summary's total line. An item's data-* and aria-* keys go onto its <dt>. |
| `children` | `ReactNode` |  | Your own <dt>/<dd> pairs (optionally each pair in a <div>) instead of `items`; data-total on a dt and its dd makes a total line. |
| `align` | `"start" \| "between"` | `"start"` | "start": values start after the term column. "between": values sit at the end in tabular figures. |
| `stackBelow` | `number` | `360` | Width in px of the list itself below which each term stacks over its value. 0 never stacks. |
| `dividers` | `"full" \| "none"` | `"full"` | A hairline between pairs, none before the first or after the last. A total line has its own rule either way. |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` | Padding of each pair. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Type size and spacing. |
| `label` | `string` | `""` | Accessible name of the <dl>. |
| `className` | `string` |  | Class on the <dl>. |
| `style` | `React.CSSProperties` |  | Style on the <dl>; the --ts-description-list-* variables in the styling list tune the look. |
| `ref` | `Ref<HTMLDListElement>` |  | The <dl>. |
| `...rest` | `attributes` |  | Any other attribute (id, data-*, aria-*) goes to the <dl>. |

```tsx
<DescriptionList
  label="Order summary"
  align="between"
  items={[
    { term: "Subtotal", value: "€184.00" },
    { term: "Delivery", hint: "Lisbon, next day", value: "€6.50" },
    { term: "Total", value: "€190.50", total: true },
  ]}
/>
```

## Changelog

- 0.1.0 (2026-11-30), changed: The depot crew page the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Avatar, Switch or Badge, so installing List brings none of them along; what you put in a row is still yours to import. With `demo` and no sample file the list draws from its props. One rule is written with its element: the one that gives back the pointer to what sits in a row's trailing slot tied with Switch's own rule on its input, and won only because List used to load Switch first; it now wins in either order, and a disabled control in the slot stays off as before. The list itself and the gallery's sample are unchanged.
- 0.1.0 (2026-11-30), changed: The record types `onPress`'s event, on ListRow and in `items`, as React's own, `React.MouseEvent<HTMLButtonElement>`, and says that on a link row it is the link's click. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-30), fixed: The --ts-list-* and --ts-description-list-* variables now take effect from a class of yours or from an element around the list, as well as from style, and a value you set wins at every size and density; the look is unchanged.
- 0.1.0 (2026-11-28), changed: The side padding of a row is `--ts-list-pad-x` (it was `--ts-list-pad`), as the variable names agreed for the kit read.
- 0.1.0 (2026-11-28), changed: Variables renamed to the kit's scheme, each listed in the record's new styling field: --ts-list-py, -row, -title, -desc, -meta, -divider-ink, -current-ink, -hl-ink and -hl-radius are --ts-list-pad-y, -row-height, -title-size, -description-size, -meta-size, -divider-line, -marker-fill, -highlight-fill and -highlight-radius; --ts-dlist-* is --ts-description-list-* (py is pad-y, term, value, hint and total end in -size, divider-ink is divider-line); the highlight's opacities and inset and the total's rule colour are private. The description and value sizes that sit on the type scale follow it.
- 0.1.0 (2026-11-28), changed: Rows with href are drawn with `linkAs` (on the row or the List) or the Theme's link component when one is set; a row's data-current and data-disabled can no longer be replaced by an attribute of the same name passed to it; a DescriptionList item's data-* and aria-* keys reach its term.
- 0.1.0 (2026-11-25), added: First version of List, ListRow and DescriptionList: rows that are one honest target each, parts that line up across rows, one highlight that travels between rows, and a real description list.

## Related

- [Select](/docs/components/select): Dropdown select field for picking one value, or several, from a list of options: a country, a role, a time zone, a status.
- [Radio Group](/docs/components/radio-group): Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).
- [Switch](/docs/components/switch): On/off setting with label and description.
