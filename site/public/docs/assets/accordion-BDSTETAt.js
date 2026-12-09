const e="accordion",t="Accordion / FAQ",n="display",s="Display",a="containers",o="Containers",r="composite",i="web",l="free",d="A searchable FAQ accordion that takes your own questions (the sample content, behind `demo`, is the help centre of Northwind, a travel eSIM app: 13 questions in four topics, with numbered steps, a data-use table and a heads-up note).",h="Each answer measures its content and springs its height open, the content rising in just after the height starts, while the questions below glide down; the plus retracts its arm into a minus (a path morph). In single mode the clicked question stays under the pointer while the one above closes, by compensating scroll every frame. Live search filters with FLIP, highlights matched words in questions and answers, opens answers that matched only in their body, and notes matches on hidden synonyms; the empty state suggests popular searches, points to matches in other topics and offers a support chat. Topic chips with rolling counts and a sliding indicator filter with motion (a scroll-snap rail on phones, a vertical list in the two-column layout). Every answer has a deep link (#faq-id), a copy-link button and a Was this helpful? control whose picked pill morphs into a thank-you. WAI-ARIA accordion: buttons in headings, aria-expanded, aria-controls, labelled regions, Up/Down/Home/End between questions, Down from search, / to search, Esc to clear. Plain, cards and two-column layouts; Expand all / Collapse all cascades in multiple mode.",c='Open a question, then type "hotspot" or "refund" in the search: answers filter, highlight and open themselves.',p="Pass your questions in `items` ({ id?, q or title, a or content, disabled? }, with the answer as plain text, blocks or a React node). With no props it renders an empty list: no header, chips or help card unless you pass them (or set `demo`). Own which answers are open with `value` (an array of ids) + `onChange(ids)`, or seed them with `defaultValue`; `mode` is single or multiple. Set `headingLevel` to fit your page's outline (questions are h4 by default). For a plain accordion turn off `showSearch` and `showCount`. If you want topic chips, pass `categories` plus a `cat` on each item. Set `eyebrow`, `title`, `subtitle` and `status`, and `help` + `onContact` for the \"Still stuck?\" card. Use for a help centre, pricing-page FAQ or any long list of questions where readers scan headings and open one or two answers. Keep single mode when answers are long, so only one is open at a time; use multiple with Expand all for checklists or policies people read in full. Turn search on beyond about eight questions and categories beyond about ten. Use the cards layout on a tinted page, plain inside an existing card, and columns on wide help-centre pages. Mark a question that can't be opened yet with disabled: true (or a short reason string, shown under it) on its item: it stays listed but is aria-disabled, skipped by Tab and the arrow keys, and never opens by click, keyboard, deep link or search; `disabled` on the component does this for every question. A `[label](href)` link in an answer and the help card's `href` are links only for an ordinary address: a page, an anchor or a query on your site, or an http, https, mailto or tel address. An address of any other kind (javascript:, data: and the rest) is shown as plain words and is never followed.",u=["faq accordion with search","help centre questions and answers","expandable sections that open one at a time","collapsible faq with categories","support page frequently asked questions"],g=["default","open","empty","disabled"],y=[{keys:"Tab",does:"Moves through the search field, the selected topic chip, then each question and the links and buttons of any open answer; a closed answer is skipped."},{keys:"Enter / Space",does:"Opens or closes the focused question; in single mode opening one closes the others."},{keys:"ArrowDown / ArrowUp",does:"Moves to the next or previous question, skipping disabled ones; ArrowUp on the first question goes back to the search field."},{keys:"Home / End",does:"Moves to the first or last question."},{keys:"ArrowDown",does:"Moves from the search field to the first question.",when:"in the search field"},{keys:"Escape",does:"Clears the search.",when:"in the search field with text"},{keys:"/",does:"Moves focus to the search field.",when:"focus is in the accordion, outside a text field"},{keys:"ArrowLeft / ArrowRight",does:"Moves to the previous or next topic chip and filters by it, wrapping at the ends; right to left, ArrowLeft moves to the next and ArrowRight to the previous.",when:"on a topic chip"},{keys:"Home / End",does:"Selects the first or last topic chip.",when:"on a topic chip"},{keys:"Enter / Space",does:"Opens every question, or closes them all once all are open.",when:"on Expand all, in multiple mode"}],m="A section named by `ariaLabel` (else the eyebrow or title); each question is a button inside a heading at `headingLevel` that says whether it is expanded, and its answer is a region named by the question. Topics are a tablist named Topics, a disabled question is announced as unavailable, with its reason in its name, and a polite live region reads the result count after typing pauses, feedback thanks, copy-link and chat updates.",b=[{group:"Behaviour",key:"mode",label:"Open",type:"select",options:["single","multiple"],default:"single"},{group:"Behaviour",key:"defaultOpen",label:"Open on load",type:"select",options:["none","1","2","4","7","11"],default:"none"},{group:"Layout",key:"layout",label:"Layout",type:"select",options:["plain","cards","columns"],default:"plain"},{group:"Layout",key:"showSearch",label:"Search",type:"toggle",default:!0},{group:"Layout",key:"showCategories",label:"Topic chips",type:"toggle",default:!0},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={"Help centre":{layout:"columns",mode:"multiple"},Cards:{layout:"cards",defaultOpen:"4"},"Pricing page FAQ":{showSearch:!1,showCategories:!1,defaultOpen:"1"}},f=[{key:"mode",control:{label:"Open",group:"Behaviour",kind:"select"},options:["single","multiple"],type:'"single" | "multiple"',default:"single"},{key:"defaultOpen",control:{label:"Open on load",group:"Behaviour",kind:"select"},options:["none","1","2","4","7","11"],type:"string",default:"none",description:'"none", a 1-based position, or an item id. defaultValue wins when both are set.'},{key:"layout",control:{label:"Layout",group:"Layout",kind:"select"},options:["plain","cards","columns"],type:'"plain" | "cards" | "columns"',default:"plain",description:'How the questions are arranged: "plain" is one list inside a bordered card, "cards" gives every question its own card on the page background, and "columns" puts the topics in a side column next to the list on containers 820px and wider.'},{key:"showSearch",control:{label:"Search",group:"Layout",kind:"toggle"},type:"boolean",default:!0},{key:"showCategories",control:{label:"Topic chips",group:"Layout",kind:"toggle"},type:"boolean",default:!0},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"items",type:"Array<{ q?: string | node; question?: string | node; title?: string | node; a?: string | node | Array<{ p: string } | { ul: Array<string> } | { ol: Array<string> } | { note: string; label?: string } | { table: { head?: Array<string>; rows: Array<Array<string | number | { v: string | number; s?: string | number }>>; num?: Array<number> } } | { node: node } | node>; answer?: string | node | Array<{ p: string } | { ul: Array<string> } | { ol: Array<string> } | { note: string; label?: string } | { table: { head?: Array<string>; rows: Array<Array<string | number | { v: string | number; s?: string | number }>>; num?: Array<number> } } | { node: node } | node>; content?: string | node | Array<{ p: string } | { ul: Array<string> } | { ol: Array<string> } | { note: string; label?: string } | { table: { head?: Array<string>; rows: Array<Array<string | number | { v: string | number; s?: string | number }>>; num?: Array<number> } } | { node: node } | node>; id?: string | number; cat?: string; kw?: string; disabled?: boolean | string }>",description:"Your questions: [{ q, a, id?, cat?, kw?, disabled? }] (title / content work as aliases for q / a). `a` is a string, a React node, or blocks: { p: text }, { ul: [text] }, { ol: [text] }, { note: text, label? }, { table: { head: [..], rows: [[..]], num?: [column indexes to right-align] } } where a cell is text, a number or { v, s } (value with a small line). Text takes `**bold**` and `[label](href)`. A node answer or title is shown as is and is not searched (put search words in `kw`). `kw` holds hidden search words; `disabled` is true or a reason string. Empty by default.",default:[]},{key:"value",type:"string | Array<string>",description:"Controlled: ids of the open answers (a single id string works too). Pass with onChange. Answers that search opens on its own are not part of it."},{key:"defaultValue",type:"string | Array<string>",description:"Uncontrolled: ids open on first render."},{key:"onChange",type:"(openIds: Array<string>) => void",description:"(openIds: string[]) => void whenever the user opens or closes answers (click, keyboard, Expand all, deep link)."},{key:"categories",type:"Array<{ id: string; name: string }>",description:"Topics for the chips and group headings: [{ id, name }], matched by each item's `cat`. [] gives one flat list with no chips.",default:[]},{key:"eyebrow",type:"string",description:"Small line above the title. Empty by default.",default:""},{key:"title",type:"string",description:"Heading. Empty by default.",default:""},{key:"subtitle",type:"string",description:"Paragraph under the heading. Empty by default.",default:""},{key:"status",type:"{ label: node; detail?: node } | string | null",description:"The pill beside the heading: { label, detail? } or a string. None by default.",default:null},{key:"suggestions",type:"Array<string>",description:"Search terms offered when nothing matches (the first also seeds the placeholder). None by default.",default:[]},{key:"emptyHint",type:"string",description:"Line above the suggestions in the empty state.",default:"Try fewer or simpler words, or one of these:"},{key:"help",type:"{ title: node; text?: node; cta?: node; href?: string } | null",description:'The "Still stuck?" card: { title, text, cta, href? }. With an href the button is a link; otherwise it calls onContact. None by default.',default:null},{key:"onContact",type:"(event?: React.MouseEvent<HTMLAnchorElement>) => void",description:'(event?) => void when someone asks for a person (help button, or "Ask a person" after a No). The click is passed only when the help card is a link (help.href); the buttons call it with nothing.'},{key:"showFeedback",type:"boolean",description:'"Was this helpful?" under each answer.',default:!0},{key:"onFeedback",type:'(itemId: string, value: "yes" | "no") => void',description:'(itemId, "yes" | "no") => void.'},{key:"labels",type:"Record<string, string | { one: string; other: string }>",description:"Your own words for any the accordion writes, by key; the rest come from a Phrasebook given to <Theme>, else English. {name} is filled in; a count takes plural forms ({ one, other }), and in the count line {number} is the rolling number and {query} the search in quote marks. Keys: sectionLabel, searchLabel, searchPlaceholder, searchPlaceholderHint, clearSearch, topics, allTopics, questions, count, countFor, countIn, countAcross, expandAll, collapseAll, resultsFor, noResultsFor, noAnswersFor, noAnswersForIn, nothingIn, noQuestions, elsewhere, searchAllTopics, emptyHint, matches, quoted, helpfulQuestion, yes, no, thanksYes, thanksNo, saidThanksYes, saidThanksNo, askPerson, copyLink, copyLinkLabel, copied, linkCopied, linkReady."},{key:"showCopyLink",type:"boolean",description:"Copy-link button under each answer (deep link #faq-<id>).",default:!0},{key:"ariaLabel",type:"string",description:"Accessible name of the section. Defaults to the eyebrow or title."},{key:"headingLevel",type:"number",description:"Heading level (1–6) wrapping each question's button.",default:4},{key:"titleLevel",type:"number",description:"Heading level of `title`; topic group headings are one below it.",default:2},{key:"showCount",type:"boolean",description:'The "12 answers" line above the list. In multiple mode the Expand all button stays.',default:!0},{key:"disabled",type:"boolean",description:"Every question listed but aria-disabled, skipped by the keyboard and never opened.",default:!1},{key:"ref",type:"Ref<HTMLElement>",description:"The root <section>."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <section>. className and style are merged with the component's own."}],k=[],v={variant:null,size:null},A={lead:"Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<section>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","On","When"],rows:[["data-open","each question (the item)","the question's answer is open"],["data-disabled","each question (the item)","the question can't be opened (its own `disabled`, or `disabled` on the component)"],["data-disabled","the root","`disabled` is on: no question opens"],["data-empty","the root","no question shows: none were given, or none match the search or the topic"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-layout","`plain` `cards` `columns`","never; plain by default"]]}]},q={demo:!0},x="npm i motion react react-dom   # React 18 or 19, motion >= 11",R="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",T=`import { Accordion } from "./components/accordion";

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
/>`,L=[],C=[{path:"accordion/index.jsx",bytes:82155},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/rolling-number.jsx",bytes:7083},{path:"_shared/media.js",bytes:1103}],E=!0,N=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <section>. className and style are merged with the component's own.
 */
export interface AccordionProps extends Omit<React.ComponentPropsWithoutRef<"section">, "items" | "value" | "defaultValue" | "onChange" | "categories" | "eyebrow" | "title" | "subtitle" | "status" | "suggestions" | "emptyHint" | "help" | "onContact" | "showFeedback" | "onFeedback" | "labels" | "showCopyLink" | "defaultOpen" | "ariaLabel" | "headingLevel" | "titleLevel" | "showCount" | "disabled" | "layout" | "ref" | "mode" | "showSearch" | "showCategories" | "demo"> {
  /**
   * Your questions: [{ q, a, id?, cat?, kw?, disabled? }] (title / content work as aliases for q / a). \`a\` is a string, a React node, or blocks: { p: text }, { ul: [text] }, { ol: [text] }, { note: text, label? }, { table: { head: [..], rows: [[..]], num?: [column indexes to right-align] } } where a cell is text, a number or { v, s } (value with a small line). Text takes \`**bold**\` and \`[label](href)\`. A node answer or title is shown as is and is not searched (put search words in \`kw\`). \`kw\` holds hidden search words; \`disabled\` is true or a reason string. Empty by default.
   * @default []
   */
  items?: Array<{ q?: string | React.ReactNode; question?: string | React.ReactNode; title?: string | React.ReactNode; a?: string | React.ReactNode | Array<{ p: string } | { ul: Array<string> } | { ol: Array<string> } | { note: string; label?: string } | { table: { head?: Array<string>; rows: Array<Array<string | number | { v: string | number; s?: string | number }>>; num?: Array<number> } } | { node: React.ReactNode } | React.ReactNode>; answer?: string | React.ReactNode | Array<{ p: string } | { ul: Array<string> } | { ol: Array<string> } | { note: string; label?: string } | { table: { head?: Array<string>; rows: Array<Array<string | number | { v: string | number; s?: string | number }>>; num?: Array<number> } } | { node: React.ReactNode } | React.ReactNode>; content?: string | React.ReactNode | Array<{ p: string } | { ul: Array<string> } | { ol: Array<string> } | { note: string; label?: string } | { table: { head?: Array<string>; rows: Array<Array<string | number | { v: string | number; s?: string | number }>>; num?: Array<number> } } | { node: React.ReactNode } | React.ReactNode>; id?: string | number; cat?: string; kw?: string; disabled?: boolean | string }>;
  /**
   * Controlled: ids of the open answers (a single id string works too). Pass with onChange. Answers that search opens on its own are not part of it.
   */
  value?: string | Array<string>;
  /** Uncontrolled: ids open on first render. */
  defaultValue?: string | Array<string>;
  /**
   * (openIds: string[]) => void whenever the user opens or closes answers (click, keyboard, Expand all, deep link).
   */
  onChange?: ((openIds: Array<string>) => void);
  /**
   * Topics for the chips and group headings: [{ id, name }], matched by each item's \`cat\`. [] gives one flat list with no chips.
   * @default []
   */
  categories?: Array<{ id: string; name: string }>;
  /**
   * Small line above the title. Empty by default.
   * @default ""
   */
  eyebrow?: string;
  /**
   * Heading. Empty by default.
   * @default ""
   */
  title?: string;
  /**
   * Paragraph under the heading. Empty by default.
   * @default ""
   */
  subtitle?: string;
  /**
   * The pill beside the heading: { label, detail? } or a string. None by default.
   * @default null
   */
  status?: { label: React.ReactNode; detail?: React.ReactNode } | string | null;
  /**
   * Search terms offered when nothing matches (the first also seeds the placeholder). None by default.
   * @default []
   */
  suggestions?: Array<string>;
  /**
   * Line above the suggestions in the empty state.
   * @default "Try fewer or simpler words, or one of these:"
   */
  emptyHint?: string;
  /**
   * The "Still stuck?" card: { title, text, cta, href? }. With an href the button is a link; otherwise it calls onContact. None by default.
   * @default null
   */
  help?: { title: React.ReactNode; text?: React.ReactNode; cta?: React.ReactNode; href?: string } | null;
  /**
   * (event?) => void when someone asks for a person (help button, or "Ask a person" after a No). The click is passed only when the help card is a link (help.href); the buttons call it with nothing.
   */
  onContact?: ((event?: React.MouseEvent<HTMLAnchorElement>) => void);
  /**
   * "Was this helpful?" under each answer.
   * @default true
   */
  showFeedback?: boolean;
  /** (itemId, "yes" | "no") => void. */
  onFeedback?: ((itemId: string, value: "yes" | "no") => void);
  /**
   * Your own words for any the accordion writes, by key; the rest come from a Phrasebook given to <Theme>, else English. {name} is filled in; a count takes plural forms ({ one, other }), and in the count line {number} is the rolling number and {query} the search in quote marks. Keys: sectionLabel, searchLabel, searchPlaceholder, searchPlaceholderHint, clearSearch, topics, allTopics, questions, count, countFor, countIn, countAcross, expandAll, collapseAll, resultsFor, noResultsFor, noAnswersFor, noAnswersForIn, nothingIn, noQuestions, elsewhere, searchAllTopics, emptyHint, matches, quoted, helpfulQuestion, yes, no, thanksYes, thanksNo, saidThanksYes, saidThanksNo, askPerson, copyLink, copyLinkLabel, copied, linkCopied, linkReady.
   */
  labels?: Record<string, string | { one: string; other: string }>;
  /**
   * Copy-link button under each answer (deep link #faq-<id>).
   * @default true
   */
  showCopyLink?: boolean;
  /**
   * "none", a 1-based position, or an item id. defaultValue wins when both are set.
   * @default "none"
   */
  defaultOpen?: string;
  /** Accessible name of the section. Defaults to the eyebrow or title. */
  ariaLabel?: string;
  /**
   * Heading level (1–6) wrapping each question's button.
   * @default 4
   */
  headingLevel?: number;
  /**
   * Heading level of \`title\`; topic group headings are one below it.
   * @default 2
   */
  titleLevel?: number;
  /**
   * The "12 answers" line above the list. In multiple mode the Expand all button stays.
   * @default true
   */
  showCount?: boolean;
  /**
   * Every question listed but aria-disabled, skipped by the keyboard and never opened.
   * @default false
   */
  disabled?: boolean;
  /**
   * How the questions are arranged: "plain" is one list inside a bordered card, "cards" gives every question its own card on the page background, and "columns" puts the topics in a side column next to the list on containers 820px and wider.
   * @default "plain"
   */
  layout?: "plain" | "cards" | "columns";
  /** The root <section>. */
  ref?: React.Ref<HTMLElement>;
  /**
   * Open
   * @default "single"
   */
  mode?: "single" | "multiple";
  /**
   * Search
   * @default true
   */
  showSearch?: boolean;
  /**
   * Topic chips
   * @default true
   */
  showCategories?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Accordion / FAQ. A searchable FAQ accordion that takes your own questions (the sample content, behind \`demo\`, is the help centre of Northwind, a travel eSIM app: 13 questions in four topics, with numbered steps, a data-use table and a heads-up note).
 * Docs: the \`usage\` field of components/accordion/meta.json.
 */
export declare function Accordion(props: AccordionProps): React.ReactElement | null;`,S={slug:"accordion",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-03",kind:"changed",summary:"The sample help centre behind `demo` is Northwind's, the kit's one sample company, in place of a made-up travel eSIM brand, and its support chat names Linda; the questions and answers are otherwise the same."},{version:"0.1.0",date:"2026-12-03",kind:"fixed",summary:"The header, search, topics, questions and help card are written visible in a server's HTML, so the questions read before any script runs, and stay still while the page hydrates; they rise in only when Accordion is drawn by the client after the page is up."},{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them."},{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"On a server-rendered page opened on a phone, the accordion hydrates without an error. Its first drawing in the browser left out the search field's `/` key hint, which the server had sent, so React reported a mismatch and built the accordion again. The first drawing over server HTML now agrees with the server and the phone layout follows at once. A page built in the browser alone draws as before."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:'With `mode="multiple"` and a parent that controls `value`, a change the parent refuses no longer sticks: the next press on that question asks again, and later requests no longer carry the refused question. Before, a refusal left that question dead to presses and keys until something else changed. Single mode and an accordion that keeps its own state behave as before.'},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onContact`'s event as React's own, `React.MouseEvent<HTMLAnchorElement>`, and says when it comes: only from the help card's link; the buttons call it with nothing. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:`Each open question carries data-open with no value (it was data-open="true" or "false"), and each question that can't be opened carries data-disabled; the root carries data-disabled when \`disabled\` is on and data-empty when no question shows. An item's or a topic's own data- and aria- keys reach its element. The plain, cards and columns layouts set the root's look one class strong, so a single class of your own overrides its background, corners and shadow. Headings and running text read their sizes from the theme's type scale; with no scale set nothing looks different.`},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Every word the accordion writes is kept in one table, read through a new `labels` prop and a Phrasebook given to <Theme>; the counts use plural forms. The English is unchanged."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: answer lists with their numbers and bullets, tables, the search field, the chips and the help card sit on the reading side; the topic chips' arrow keys follow the arrows (ArrowLeft is the next topic); the chip rail fades on the right sides and scrolls the picked chip into view. With an input method, Escape and the arrows in the search field go to it while it is still composing."},{version:"0.1.0",date:"2026-11-26",kind:"fixed",summary:"A link written as `[label](href)` in an answer goes where it points when clicked; a click did nothing before. Only ordinary addresses become links (pages, anchors, web, email and phone): any other kind, in an answer or in the help card's `href`, shows as plain words and is never followed."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-23",kind:"motion",summary:"An opening or closing answer animates its height so the questions below move with it, and the topic indicator animates its width between chips (its height in the vertical layout); everything else moves by transform."},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Accordion / FAQ."}]},I=[],F=["carousel","separator","card"],H={slug:e,name:t,export:"Accordion",category:n,categoryName:s,subcategory:a,subcategoryName:o,level:r,platform:i,tier:l,lead:d,description:h,hint:c,usage:p,intents:u,states:g,keyboard:y,screenReader:m,controls:b,presets:w,props:f,exports:k,matrix:v,styling:A,demoProps:q,install:x,theming:R,usageSnippet:T,dependencies:L,files:C,typed:E,types:N,history:S,recipes:I,related:F};export{n as category,s as categoryName,b as controls,H as default,q as demoProps,L as dependencies,h as description,k as exports,C as files,c as hint,S as history,x as install,u as intents,y as keyboard,d as lead,r as level,v as matrix,t as name,i as platform,w as presets,f as props,I as recipes,F as related,m as screenReader,e as slug,g as states,A as styling,a as subcategory,o as subcategoryName,R as theming,l as tier,E as typed,N as types,p as usage,T as usageSnippet};
