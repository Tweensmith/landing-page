# Badge Counter

Free · Feedback, Status · React (web) · since 0.1.0

A count bubble (or a dot) on your own element: wrap an icon, avatar or tab and it sits on its corner.

Digits roll like an odometer, the count rolls over into 99+ past the cap, only increases send out a ring, and changes are announced politely.

## When to use it

Wrap the element the count belongs to: <BadgeCounter count={unread} label="Notifications"><IconButton … /></BadgeCounter>. Also put the count in that element's own aria-label ("Notifications, 3 unread"); the badge adds a polite announcement when the count changes. It hides at 0 unless `showZero`; `max` caps the number ("99+"); use `kind="dot"` when the exact number doesn't matter, and `overlap="circle"` on round hosts such as avatars. With no children it renders the bubble inline (a count in a nav row). Also exported: Badge, the bubble alone for any position:relative element.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/badge-counter/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/rolling-number.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "badge-counter" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/badge-counter.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { BadgeCounter } from "./components/badge-counter";

<Theme preset="tweensmith" mode="dark">
  <BadgeCounter count={unread} max={99} label="Notifications">
    <button type="button" aria-label={`Notifications, ${unread} unread`} className="icon-btn">
      <BellIcon />
    </button>
  </BadgeCounter>
  
  <BadgeCounter kind="dot" count={hasNew ? 1 : 0} overlap="circle" placement="bottom-end">
    <img src={user.photo} alt={user.name} width={40} height={40} style={{ borderRadius: "50%" }} />
  </BadgeCounter>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `count` | `number` | `0` | 0 to 150, step 1 | The number to show. The badge follows it; hidden at 0 unless showZero. |
| `max` | `number` | `99` | 9 to 999, step 1 | Cap: above it the badge reads "max+" (99+). |
| `showZero` | `boolean` | `false` |  | Keep the badge visible at 0. |
| `simulate` | `boolean` | `false` |  | Simulate incoming |
| `kind` | `"count" \| "dot"` | `"count"` |  | A number, or a plain dot when only "something new" matters. |
| `overlap` | `"rect" \| "circle"` | `"rect"` |  | Shape of the child: "circle" pulls the badge in so it sits on a round avatar's edge. |
| `placement` | `"top-end" \| "top-start" \| "bottom-end" \| "bottom-start" \| "top-right" \| "top-left" \| "bottom-right" \| "bottom-left"` | `"top-end"` |  | Which corner of the child the badge sits on. The -end and -start corners follow the text direction (top-end is the top right in left to right, the top left in right to left); the -right and -left ones stay where they say. |
| `tone` | `"danger" \| "accent" \| "ink" \| "success"` | `"danger"` |  | Tone |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` |  | Height of the badge: sm 16px (on a small avatar or a tab), md 20px, lg 24px (on a large tile). The digits are 60% of it. A number sets the height in px exactly. |
| `hostSize` | `number` | `48` | 32 to 72, step 2 | Host size |
| `pulse` | `boolean` | `true` |  | Ring on increase |
| `showControls` | `boolean` | `true` |  | Demo buttons |
| `demo` | `boolean` | `false` |  | Show the gallery's three sample hosts (bell, messages, avatar) with buttons to change the count. Leave off in real UI. |
| `children` | `ReactNode` |  |  | The element the badge sits on (an icon button, avatar, tab). Omit to render the bubble inline. |
| `label` | `string` | `""` |  | What is being counted, used in the announcement ("Notifications: 3"). Without it only the number is announced. |
| `labels` | `{ moreThan?: string; dotNew?: string; dotNothing?: string; named?: string }` |  |  | Your own words for any of the screen-reader text, by key: "moreThan" ("more than {max}"), "dotNew" ("new") and "dotNothing" ("nothing new") for a dot, "named" ("{label}: {words}"). Unset keys come from the Theme's Phrasebook, then English. |
| `announce` | `boolean` | `true` |  | Announce count changes in a polite live region (never on mount). Turn off when the host's own label already updates and is announced. |
| `ref` | `Ref<HTMLSpanElement>` |  |  | The wrapper element around your child and the badge. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <span>. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<span>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-empty` | the count is 0 (also when `showZero` shows the 0) |

## Presets

| Preset | Values |
|---|---|
| Overflow | `count=120` |
| Dot | `kind="dot"` |
| Cap at 9 | `max=9 count=12` |
| Live | `simulate=true` |

## States

`default`, `empty`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Skips the bubble, which takes no focus; focus lands on the element it wraps, whose own name should include the count. |  |

## Screen readers

The bubble is hidden from assistive technology; the host element you wrap carries its own name, and a polite live region says each change after mount ("`label`: 3", "more than 99", or "new" for a dot). With no host, a hidden text says the current count; `announce={false}` turns the live region off.

## Changelog

- 0.1.0 (2026-12-03), fixed: A badge already showing when the page loads is written visible in a server's HTML and stays still while the page hydrates, so its count reads before any script runs; a badge that appears later still pops in, and a count that changes still rolls.
- 0.1.0 (2026-12-03), fixed: A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them.
- 0.1.0 (2026-12-03), fixed: A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it.
- 0.1.0 (2026-11-28), changed: Placement takes top-end, top-start, bottom-end and bottom-start, which follow the text direction; top-end is the new default and looks as top-right did in left to right, and the four physical corners still work. The root writes data-empty at 0, for selectors; the record lists what it promises for restyling. A `labels` prop and the Theme's Phrasebook give the screen-reader words.
- 0.1.0 (2026-11-28), fixed: Right to left: by default the bubble sits on the top left corner, and the "+" of "99+" keeps its small gap from the number.
- 0.1.0 (2026-11-20), added: First version of Badge Counter.

## Related

- [Badge](/docs/components/badge): A short status label or tag on a row, a card or a heading: Paid, Draft, Beta, 3 new.
- [Kbd](/docs/components/kbd): A keyboard shortcut shown in text, a menu, a tooltip or a button: one key, a combination or a sequence, written once and right for the reader.
- [Alert Banner](/docs/components/alert-banner): Inline message with a tone, an action pair and dismiss.
