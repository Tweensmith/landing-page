# Accordion / FAQ

Free · Display, Containers · React (web) · since 0.1.0

A searchable FAQ accordion that takes your own questions (the sample content, behind `demo`, is the help centre of Northwind, a travel eSIM app: 13 questions in four topics, with numbered steps, a data-use table and a heads-up note).

Each answer measures its content and springs its height open, the content rising in just after the height starts, while the questions below glide down; the plus retracts its arm into a minus (a path morph). In single mode the clicked question stays under the pointer while the one above closes, by compensating scroll every frame. Live search filters with FLIP, highlights matched words in questions and answers, opens answers that matched only in their body, and notes matches on hidden synonyms; the empty state suggests popular searches, points to matches in other topics and offers a support chat. Topic chips with rolling counts and a sliding indicator filter with motion (a scroll-snap rail on phones, a vertical list in the two-column layout). Every answer has a deep link (#faq-id), a copy-link button and a Was this helpful? control whose picked pill morphs into a thank-you. WAI-ARIA accordion: buttons in headings, aria-expanded, aria-controls, labelled regions, Up/Down/Home/End between questions, Down from search, / to search, Esc to clear. Plain, cards and two-column layouts; Expand all / Collapse all cascades in multiple mode.

## When to use it

Pass your questions in `items` ({ id?, q or title, a or content, disabled? }, with the answer as plain text, blocks or a React node). With no props it renders an empty list: no header, chips or help card unless you pass them (or set `demo`). Own which answers are open with `value` (an array of ids) + `onChange(ids)`, or seed them with `defaultValue`; `mode` is single or multiple. Set `headingLevel` to fit your page's outline (questions are h4 by default). For a plain accordion turn off `showSearch` and `showCount`. If you want topic chips, pass `categories` plus a `cat` on each item. Set `eyebrow`, `title`, `subtitle` and `status`, and `help` + `onContact` for the "Still stuck?" card. Use for a help centre, pricing-page FAQ or any long list of questions where readers scan headings and open one or two answers. Keep single mode when answers are long, so only one is open at a time; use multiple with Expand all for checklists or policies people read in full. Turn search on beyond about eight questions and categories beyond about ten. Use the cards layout on a tinted page, plain inside an existing card, and columns on wide help-centre pages. Mark a question that can't be opened yet with disabled: true (or a short reason string, shown under it) on its item: it stays listed but is aria-disabled, skipped by Tab and the arrow keys, and never opens by click, keyboard, deep link or search; `disabled` on the component does this for every question. A `[label](href)` link in an answer and the help card's `href` are links only for an ordinary address: a page, an anchor or a query on your site, or an http, https, mailto or tel address. An address of any other kind (javascript:, data: and the rest) is shown as plain words and is never followed.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/accordion/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/rolling-number.jsx`, `components/_shared/media.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "accordion" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/accordion.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Accordion } from "./components/accordion";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [open, setOpen] = useState(["seats"]);

<Accordion
  showSearch={false}
  showCount={false}
  headingLevel={3}
  value={open}
  onChange={setOpen}
  items={[
    { id: "plans", title: "Can I change plans later?", content: "Yes. Switching is prorated to the day." },
    { id: "seats", title: "What counts as a seat?", content: <p>Anyone who can <b>reply</b> to a conversation.</p> },
    { id: "sso", title: "Do you support SSO?", content: "On the Business plan.", disabled: "Coming in March" },
  ]}
/>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `mode` | `"single" \| "multiple"` | `"single"` |  | Open |
| `defaultOpen` | `string` | `"none"` |  | "none", a 1-based position, or an item id. defaultValue wins when both are set. |
| `layout` | `"plain" \| "cards" \| "columns"` | `"plain"` |  | How the questions are arranged: "plain" is one list inside a bordered card, "cards" gives every question its own card on the page background, and "columns" puts the topics in a side column next to the list on containers 820px and wider. |
| `showSearch` | `boolean` | `true` |  | Search |
| `showCategories` | `boolean` | `true` |  | Topic chips |
| `demo` | `boolean` | `false` |  | Sample content |
| `items` | `Array<{ q?: string \| node; question?: string \| node; title?: string \| node; a?: string \| node \| Array<{ p: string } \| { ul: Array<string> } \| { ol: Array<string> } \| { note: string; label?: string } \| { table: { head?: Array<string>; rows: Array<Array<string \| number \| { v: string \| number; s?: string \| number }>>; num?: Array<number> } } \| { node: node } \| node>; answer?: string \| node \| Array<{ p: string } \| { ul: Array<string> } \| { ol: Array<string> } \| { note: string; label?: string } \| { table: { head?: Array<string>; rows: Array<Array<string \| number \| { v: string \| number; s?: string \| number }>>; num?: Array<number> } } \| { node: node } \| node>; content?: string \| node \| Array<{ p: string } \| { ul: Array<string> } \| { ol: Array<string> } \| { note: string; label?: string } \| { table: { head?: Array<string>; rows: Array<Array<string \| number \| { v: string \| number; s?: string \| number }>>; num?: Array<number> } } \| { node: node } \| node>; id?: string \| number; cat?: string; kw?: string; disabled?: boolean \| string }>` | `[]` |  | Your questions: [{ q, a, id?, cat?, kw?, disabled? }] (title / content work as aliases for q / a). `a` is a string, a React node, or blocks: { p: text }, { ul: [text] }, { ol: [text] }, { note: text, label? }, { table: { head: [..], rows: [[..]], num?: [column indexes to right-align] } } where a cell is text, a number or { v, s } (value with a small line). Text takes `**bold**` and `[label](href)`. A node answer or title is shown as is and is not searched (put search words in `kw`). `kw` holds hidden search words; `disabled` is true or a reason string. Empty by default. |
| `value` | `string \| Array<string>` |  |  | Controlled: ids of the open answers (a single id string works too). Pass with onChange. Answers that search opens on its own are not part of it. |
| `defaultValue` | `string \| Array<string>` |  |  | Uncontrolled: ids open on first render. |
| `onChange` | `(openIds: Array<string>) => void` |  |  | (openIds: string[]) => void whenever the user opens or closes answers (click, keyboard, Expand all, deep link). |
| `categories` | `Array<{ id: string; name: string }>` | `[]` |  | Topics for the chips and group headings: [{ id, name }], matched by each item's `cat`. [] gives one flat list with no chips. |
| `eyebrow` | `string` | `""` |  | Small line above the title. Empty by default. |
| `title` | `string` | `""` |  | Heading. Empty by default. |
| `subtitle` | `string` | `""` |  | Paragraph under the heading. Empty by default. |
| `status` | `{ label: node; detail?: node } \| string \| null` | `null` |  | The pill beside the heading: { label, detail? } or a string. None by default. |
| `suggestions` | `Array<string>` | `[]` |  | Search terms offered when nothing matches (the first also seeds the placeholder). None by default. |
| `emptyHint` | `string` | `"Try fewer or simpler words, or one of these:"` |  | Line above the suggestions in the empty state. |
| `help` | `{ title: node; text?: node; cta?: node; href?: string } \| null` | `null` |  | The "Still stuck?" card: { title, text, cta, href? }. With an href the button is a link; otherwise it calls onContact. None by default. |
| `onContact` | `(event?: React.MouseEvent<HTMLAnchorElement>) => void` |  |  | (event?) => void when someone asks for a person (help button, or "Ask a person" after a No). The click is passed only when the help card is a link (help.href); the buttons call it with nothing. |
| `showFeedback` | `boolean` | `true` |  | "Was this helpful?" under each answer. |
| `onFeedback` | `(itemId: string, value: "yes" \| "no") => void` |  |  | (itemId, "yes" \| "no") => void. |
| `labels` | `Record<string, string \| { one: string; other: string }>` |  |  | Your own words for any the accordion writes, by key; the rest come from a Phrasebook given to <Theme>, else English. {name} is filled in; a count takes plural forms ({ one, other }), and in the count line {number} is the rolling number and {query} the search in quote marks. Keys: sectionLabel, searchLabel, searchPlaceholder, searchPlaceholderHint, clearSearch, topics, allTopics, questions, count, countFor, countIn, countAcross, expandAll, collapseAll, resultsFor, noResultsFor, noAnswersFor, noAnswersForIn, nothingIn, noQuestions, elsewhere, searchAllTopics, emptyHint, matches, quoted, helpfulQuestion, yes, no, thanksYes, thanksNo, saidThanksYes, saidThanksNo, askPerson, copyLink, copyLinkLabel, copied, linkCopied, linkReady. |
| `showCopyLink` | `boolean` | `true` |  | Copy-link button under each answer (deep link #faq-<id>). |
| `ariaLabel` | `string` |  |  | Accessible name of the section. Defaults to the eyebrow or title. |
| `headingLevel` | `number` | `4` |  | Heading level (1–6) wrapping each question's button. |
| `titleLevel` | `number` | `2` |  | Heading level of `title`; topic group headings are one below it. |
| `showCount` | `boolean` | `true` |  | The "12 answers" line above the list. In multiple mode the Expand all button stays. |
| `disabled` | `boolean` | `false` |  | Every question listed but aria-disabled, skipped by the keyboard and never opened. |
| `ref` | `Ref<HTMLElement>` |  |  | The root <section>. |
| `...rest` | `attributes` |  |  | Any other attribute (id, aria-*, data-*) goes to the root <section>. className and style are merged with the component's own. |

## Styling

Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<section>`. The names listed here are kept from one version to the next.

### States

| Attribute | On | When |
|---|---|---|
| `data-open` | each question (the item) | the question's answer is open |
| `data-disabled` | each question (the item) | the question can't be opened (its own `disabled`, or `disabled` on the component) |
| `data-disabled` | the root | `disabled` is on: no question opens |
| `data-empty` | the root | no question shows: none were given, or none match the search or the topic |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-layout` | `plain` `cards` `columns` | never; plain by default |

## Presets

| Preset | Values |
|---|---|
| Help centre | `layout="columns" mode="multiple"` |
| Cards | `layout="cards" defaultOpen="4"` |
| Pricing page FAQ | `showSearch=false showCategories=false defaultOpen="1"` |

## States

`default`, `open`, `empty`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves through the search field, the selected topic chip, then each question and the links and buttons of any open answer; a closed answer is skipped. |  |
| Enter / Space | Opens or closes the focused question; in single mode opening one closes the others. |  |
| ArrowDown / ArrowUp | Moves to the next or previous question, skipping disabled ones; ArrowUp on the first question goes back to the search field. |  |
| Home / End | Moves to the first or last question. |  |
| ArrowDown | Moves from the search field to the first question. | in the search field |
| Escape | Clears the search. | in the search field with text |
| / | Moves focus to the search field. | focus is in the accordion, outside a text field |
| ArrowLeft / ArrowRight | Moves to the previous or next topic chip and filters by it, wrapping at the ends; right to left, ArrowLeft moves to the next and ArrowRight to the previous. | on a topic chip |
| Home / End | Selects the first or last topic chip. | on a topic chip |
| Enter / Space | Opens every question, or closes them all once all are open. | on Expand all, in multiple mode |

## Screen readers

A section named by `ariaLabel` (else the eyebrow or title); each question is a button inside a heading at `headingLevel` that says whether it is expanded, and its answer is a region named by the question. Topics are a tablist named Topics, a disabled question is announced as unavailable, with its reason in its name, and a polite live region reads the result count after typing pauses, feedback thanks, copy-link and chat updates.

## Changelog

- 0.1.0 (2026-12-03), changed: The sample help centre behind `demo` is Northwind's, the kit's one sample company, in place of a made-up travel eSIM brand, and its support chat names Linda; the questions and answers are otherwise the same.
- 0.1.0 (2026-12-03), fixed: The header, search, topics, questions and help card are written visible in a server's HTML, so the questions read before any script runs, and stay still while the page hydrates; they rise in only when Accordion is drawn by the client after the page is up.
- 0.1.0 (2026-12-03), fixed: A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them.
- 0.1.0 (2026-12-03), fixed: A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it.
- 0.1.0 (2026-11-30), fixed: On a server-rendered page opened on a phone, the accordion hydrates without an error. Its first drawing in the browser left out the search field's `/` key hint, which the server had sent, so React reported a mismatch and built the accordion again. The first drawing over server HTML now agrees with the server and the phone layout follows at once. A page built in the browser alone draws as before.
- 0.1.0 (2026-11-30), fixed: With `mode="multiple"` and a parent that controls `value`, a change the parent refuses no longer sticks: the next press on that question asks again, and later requests no longer carry the refused question. Before, a refusal left that question dead to presses and keys until something else changed. Single mode and an accordion that keeps its own state behave as before.
- 0.1.0 (2026-11-30), changed: The record types `onContact`'s event as React's own, `React.MouseEvent<HTMLAnchorElement>`, and says when it comes: only from the help card's link; the buttons call it with nothing. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-28), changed: Each open question carries data-open with no value (it was data-open="true" or "false"), and each question that can't be opened carries data-disabled; the root carries data-disabled when `disabled` is on and data-empty when no question shows. An item's or a topic's own data- and aria- keys reach its element. The plain, cards and columns layouts set the root's look one class strong, so a single class of your own overrides its background, corners and shadow. Headings and running text read their sizes from the theme's type scale; with no scale set nothing looks different.
- 0.1.0 (2026-11-28), changed: Every word the accordion writes is kept in one table, read through a new `labels` prop and a Phrasebook given to <Theme>; the counts use plural forms. The English is unchanged.
- 0.1.0 (2026-11-28), fixed: Right to left: answer lists with their numbers and bullets, tables, the search field, the chips and the help card sit on the reading side; the topic chips' arrow keys follow the arrows (ArrowLeft is the next topic); the chip rail fades on the right sides and scrolls the picked chip into view. With an input method, Escape and the arrows in the search field go to it while it is still composing.
- 0.1.0 (2026-11-26), fixed: A link written as `[label](href)` in an answer goes where it points when clicked; a click did nothing before. Only ordinary addresses become links (pages, anchors, web, email and phone): any other kind, in an answer or in the help card's `href`, shows as plain words and is never followed.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-23), motion: An opening or closing answer animates its height so the questions below move with it, and the topic indicator animates its width between chips (its height in the vertical layout); everything else moves by transform.
- 0.1.0 (2026-11-20), added: First version of Accordion / FAQ.

## Related

- [Carousel](/docs/components/carousel): Flat slides in a row that you drag, flick, swipe sideways on a trackpad or step through with arrows, dots and keys.
- [Separator](/docs/components/separator): A hairline rule between two groups of content, the same weight as the kit's card edges.
- [Card](/docs/components/card): The general surface: a titled card or panel for a block of anything (a settings section, an order summary, a sign-in panel, a feed).
