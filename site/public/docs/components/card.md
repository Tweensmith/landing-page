# Card

Free · Display, Containers · React (web) · since 0.1.0

The general surface: a titled card or panel for a block of anything (a settings section, an order summary, a sign-in panel, a feed).

Title, description, eyebrow, icon tile, header actions, media (above or beside), a body and a footer bar, all as props; CardHeader, CardBody, CardFooter and CardSection (a body slice divided by a rule) as named exports for richer layouts. Four surfaces (card, outline, plain, sunken), an accent tone for the one thing to do, comfortable or compact padding that follows the card's own width. With href or onClick the whole card is one link or button: it lifts on hover, gives under the press and nudges its arrow, while buttons inside stay clickable. collapsible folds the body on a height spring. Parts settle in once on first view.

## When to use it

Use for any titled block on a screen: a settings section, an order summary, a sign-in panel, a dashboard or feed panel, a profile block. Pass `title` (it labels the region; set its level with `titleAs`, h3 by default), then `description`, `eyebrow`, `icon` (a kit icon name or a node), `actions` (buttons or a menu at the header's end), `children` for the body and `footer` for a bar under a hairline (`footerAlign` end, start or between). `media` puts an image above the header, or beside it with `layout="side"` (it stacks again on a narrow card); `mediaRatio` such as "16/9" fixes its shape. Put several body slices in `CardSection` (its own `title`, `description`, `actions` and a rule above every section after the first): settings rows are `<CardSection title description actions={<Switch showRow={false} aria-label=… />} />`. `flush` lets a table or list run edge to edge under the header. `surface`: card (default), outline, plain (structure only, no padding: for a card inside a card) or sunken (a well); `tone="accent"` outlines the one card that says begin here. `density="compact"` for tighter panels. Make the whole card one target with `href` (a link: middle-click and modifier-click open a new tab) or `onClick` (a button; with `selected` it is a toggle and says so); buttons and links inside stay clickable on their own. `collapsible` turns the header into a button that folds the body and footer (`open` / `defaultOpen` / `onOpenChange(open, event)`); a card is pressable or collapsible, not both (collapsible wins). A card with no visible title takes `aria-label`, which also names its link, button or toggle. Set `loading` while you fetch (bars in the body, the header stays) and `disabled` to dim it and make its link, button or fold inert. For anything richer, pass `CardHeader`, `CardBody` (`flush`) and `CardFooter` (`align`) as children instead of the props; the card still folds, links and arrives the same way. Not for: a figure with a trend (Stat Card), a set of options to choose from (Choice Cards), a file or generated output (Artifact Card), a message about the page's state (Alert Banner).

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/card/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "card" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/card.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Card, CardHeader, CardBody, CardFooter, CardSection } from "./components/card";
import { Button } from "./components/button";
import { Switch } from "./components/switch";
import { Pagination } from "./components/pagination";

<Theme preset="tweensmith" mode="dark">
  {/* a settings block: two rows divided by a rule, Save in the footer */}
  <Card title="Notifications" description="Where we reach you about orders." titleAs="h2"
    footer={<Button size="sm" label="Save" loading={saving} onClick={save} />}>
    <CardSection title="Order emails" description="A receipt and shipping updates."
      actions={<Switch showRow={false} aria-label="Order emails" checked={emails} onChange={setEmails} />} />
    <CardSection title="Text messages" description="Only when a courier is on the way."
      actions={<Switch showRow={false} aria-label="Text messages" checked={sms} onChange={setSms} />} />
  </Card>
  
  {/* the whole card is one link; the Pause button inside still works on its own */}
  <Card icon="calendar" eyebrow="Subscription" title="Coffee, every 2 weeks" description={`Next box ${nextDate}`}
    href="/subscriptions/42" actions={<Button size="sm" variant="ghost" label="Pause" onClick={pause} />} />
  
  {/* folds; the parent owns the state */}
  <Card title="Delivery notes" collapsible open={notesOpen} onOpenChange={setNotesOpen}>{notes}</Card>
  
  {/* parts form, for a custom header and a table that runs edge to edge */}
  <Card>
    <CardHeader title="Invoices" actions={<Button size="sm" variant="secondary" label="Export" />} />
    <CardBody flush><table>…</table></CardBody>
    <CardFooter align="between"><span>{count} invoices</span><Pagination total={count} page={page} onPageChange={setPage} /></CardFooter>
  </Card>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `title` | `node` | `""` |  | The heading. Labels the card's region, and is the text of the card's link or button when it is pressable or collapsible. |
| `description` | `node` | `""` |  | A muted line under the title. Also describes the card's link, button or fold toggle. |
| `eyebrow` | `node` | `""` |  | A small mono uppercase label above the title ("Billing"). |
| `surface` | `"card" \| "outline" \| "plain" \| "sunken"` | `"card"` |  | card: the surface colour with a hairline. outline: hairline only. plain: no surface and no padding, the structure only (a card inside a card). sunken: the second surface colour, no line (a well). |
| `tone` | `"neutral" \| "accent"` | `"neutral"` |  | accent outlines the card in the accent at reduced strength: the one thing to do on a screen. |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` |  | Padding: 24px (16px when the card is under 440px wide), or 16px (12px). |
| `layout` | `"stack" \| "side"` | `"stack"` |  | Media above the header, or beside header and body. Side stacks again when the card is under 480px wide. |
| `footerAlign` | `"end" \| "start" \| "between"` | `"end"` |  | How the footer's items sit in the bar. |
| `flush` | `boolean` | `false` |  | The body drops its side and bottom padding so a table or a list runs edge to edge; header and footer keep theirs. |
| `maxWidth` | `number \| string` | `0` | 0 to 960, step 10 | Caps the width (px or a CSS length). 0: none; the card fills its container. |
| `fullWidth` | `boolean` | `false` |  | Ignore maxWidth and fill the container. |
| `collapsible` | `boolean` | `false` |  | The header becomes a button with a turning chevron that folds the body and footer. Takes precedence over href / onClick. |
| `defaultOpen` | `boolean` | `true` |  | Starting open state when uncontrolled. |
| `appear` | `boolean` | `true` |  | Parts settle in once on first view (under 400ms). Never on re-render, after server rendering, when the card mounts scrolled past, or under reduced motion. |
| `loading` | `boolean` | `false` |  | Keeps the header and footer and shows skeleton bars in the body (aria-busy). |
| `disabled` | `boolean` | `false` |  | Dims the card and makes its link, button or fold toggle inert. Controls you put inside are yours to disable. |
| `demo` | `boolean` | `false` |  | Sample content |
| `icon` | `string \| node` |  |  | A kit icon name or a node, drawn in a tile before the title. |
| `actions` | `node` |  |  | Buttons, a menu trigger or a badge at the header's end. They wrap under the title on a narrow card and stay clickable on a pressable card. |
| `media` | `node` |  |  | An image, video or drawing, full bleed above the header (or beside it with layout="side"). An <img> inside is cropped to cover. |
| `mediaRatio` | `string \| number` |  |  | Aspect ratio of the media box ("16/9", 1.5). Without it the media keeps its own height. |
| `children` | `node` |  |  | The body. Or CardHeader / CardBody / CardFooter parts, which replace the header, body and footer props. |
| `footer` | `node` |  |  | Content of the footer bar under a hairline: actions, a total, a note. |
| `href` | `string` |  |  | Makes the whole card one link. Middle-click and modifier-click open a new tab as any link does. |
| `target` | `string` |  |  | Link target with href. _blank shows an external mark and adds rel="noopener noreferrer". |
| `rel` | `string` |  |  | Link rel with href. |
| `linkAs` | `component` |  |  | The component the card's link is drawn with when it has `href`: a router's link, which takes href, target, rel, className, aria-* and event handlers. Defaults to the Theme's `link` setting, else <a>. |
| `onClick` | `(event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (event) => void. With href it runs on the link's click (preventDefault for client routing) and the event is the link's; alone it makes the whole card one button. |
| `selected` | `boolean` |  |  | Draws the chosen state (an accent ring and a check). Pass true or false on an onClick card and it is a toggle button (aria-pressed); leave it out and the card is a plain button. On a link, true sets aria-current. |
| `open` | `boolean` |  |  | Controlled open state of a collapsible card. |
| `onOpenChange` | `(open: boolean, event: React.MouseEvent<HTMLButtonElement>) => void` |  |  | (open, event) => void when the header is pressed. |
| `loadingLabel` | `string` | `"Loading"` |  | What a screen reader hears while loading. A Phrasebook on <Theme> sets it for every card (key `loading`). |
| `as` | `string` | `"section \| div"` |  | The root element. Default "section" when there is a title (a region named by it), else "div". Use "article" or "li" where that fits. |
| `titleAs` | `"h2" \| "h3" \| "h4"` | `"h3"` |  | Heading level of the title; the caller sets it to fit the page outline. |
| `ref` | `Ref<HTMLElement>` |  |  | The root element. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root: a <div>, a <section> when the card has a title, or the tag given in `as`. className and style are merged with the component's own. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<section>`; a div when the card has no title, or the tag given in `as`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-selected` | `selected` is on |
| `data-loading` | `loading` is on: skeleton bars in the body |
| `data-open` | a collapsible card is open |
| `data-disabled` | `disabled` is on |

## Presets

| Preset | Values |
|---|---|
| Compact outline | `surface="outline" density="compact"` |
| Begin here | `tone="accent"` |
| Well | `surface="sunken"` |

## States

`default`, `hover`, `focus`, `selected`, `loading`, `open`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Stops on the card's link or button (its title), then on each control inside the card in turn; a folded body is skipped. |  |
| Enter | Follows the card's link, or presses the card's button. | the card has href or onClick |
| Space | Presses the card's button; a selectable card toggles selected. | the card has onClick and no href |
| Enter / Space | Opens or folds the body. | collapsible, on the header |

## Screen readers

A titled card is a region named by its title (`title`, or `aria-label`). A pressable card is one link or button named by the title and described by `description`; a selected link card is marked current and a selectable button card says pressed or not pressed. A collapsible header is a button that says expanded or collapsed, and a loading card is busy with a status that reads `loadingLabel`.

## CardHeader

The header row on its own: icon tile, eyebrow, title, description and actions, plus the card's arrow or chevron. Inside a pressable or collapsible Card its title becomes the link, button or fold toggle.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` | `node` |  | The heading; names the card's region. |
| `description` | `node` |  | A muted line under the title. |
| `eyebrow` | `node` |  | Small label above the title. |
| `icon` | `string \| node` |  | Kit icon name or node in a tile. |
| `actions` | `node` |  | Controls at the header's end. |
| `titleAs` | `string` | `"h3"` | Heading element. |
| `children` | `node` |  | Extra content at the end of the row. |
| `ref` | `Ref<HTMLDivElement>` |  | The header <div>. |

```tsx
<CardHeader icon="users" title="Members" description="12 of 15 seats used" actions={<Button size="sm" variant="secondary" label="Invite" />} />
```

## CardBody

The body. Shows the card's skeleton while the Card is loading.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `flush` | `boolean` | `false` | No side or bottom padding: a table or list runs edge to edge. |
| `children` | `node` |  | The content. |
| `ref` | `Ref<HTMLDivElement>` |  | The body <div>. |

```tsx
<CardBody flush><table>…</table></CardBody>
```

## CardFooter

The footer bar under a hairline.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `align` | `"end" \| "start" \| "between"` | `"end"` | How the items sit. |
| `children` | `node` |  | Actions, a total, a note. |
| `ref` | `Ref<HTMLDivElement>` |  | The footer <div>. |

```tsx
<CardFooter align="between"><span>Total</span><strong>{total}</strong></CardFooter>
```

## CardSection

A slice of the body with an optional title, description and actions, and a full-width rule above every section after the first. A settings row is a section whose actions hold the control.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` | `node` |  | Section heading; names it as a group. |
| `description` | `node` |  | A muted line under the title. |
| `actions` | `node` |  | A control at the row's end (a Switch, a Button). |
| `titleAs` | `string` | `"h4"` | Heading element. |
| `children` | `node` |  | Content under the head. |
| `ref` | `Ref<HTMLDivElement>` |  | The section <div>. |

```tsx
<CardSection title="Email digest" description="Mondays at 9:00" actions={<Switch showRow={false} aria-label="Email digest" checked={digest} onChange={setDigest} />} />
```

## Changelog

- 0.1.0 (2026-11-30), changed: The workspace settings column the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Button or Switch, so installing Card brings neither along; what you put in its slots is still yours to import. With `demo` and no sample file the card draws from its props. The card itself and the gallery's sample are unchanged.
- 0.1.0 (2026-11-30), changed: The record types the click event of `onClick` and `onOpenChange` as React's own, `React.MouseEvent<HTMLButtonElement>`, and says that with `href` it is the link's. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: New `linkAs`: a card with `href` can draw its link with your router's link (or the Theme's `link` setting). The root carries `data-selected`, `data-loading`, `data-open` and `data-disabled` while those states are on, listed in a new `styling` field. Titles and running text read the Theme's type scale, and the loading word can come from a Phrasebook. Nothing looks different with no settings.
- 0.1.0 (2026-11-28), fixed: Right to left: the link card's arrow points and nudges toward the start of the line, header and section actions sit at the line's end, and side media keeps its rounded corners on the outer side.
- 0.1.0 (2026-11-22), added: First version of Card.

## Related

- [Choice Cards](/docs/components/choice-cards): Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.
- [Alert Banner](/docs/components/alert-banner): Inline message with a tone, an action pair and dismiss.
- [Separator](/docs/components/separator): A hairline rule between two groups of content, the same weight as the kit's card edges.
