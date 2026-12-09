const e="pagination",t="Pagination",a="navigation",n="Navigation",o="page-navigation",s="Page navigation",r="primitive",i="web",p="free",l="Page numbers with gaps that stay readable.",g="The current page sits on a pill that slides to the new page while the numbers glide into their new slots, and the control keeps a constant width so nothing moves under the pointer. Hovering a gap turns it into a multi-page jump. A compact layout rolls the page number.",d="Page with ← →: the pill slides and the numbers glide; hover … to jump several pages.",u="Use when people need to reach a specific page or share a page link. Pass the number of pages as `count` (or `total` items with `pageSize`), own the page with `page` + `onPageChange(page)`, and set `busy` while the next page loads. Pass `getHref(page)` when pages have URLs, so every page is a real link. For feeds people only scroll forward through, use infinite loading with a Load more button instead.",h=["pagination for a table","page numbers for search results","next and previous page controls","paginate a long list"],c=["default","disabled","loading"],m=[{keys:"Tab",does:"Moves through previous, each page, the … jumps and next; a disabled arrow is skipped."},{keys:"Enter / Space",does:"Goes to the focused page, to the page before or after, or jumps several pages; when the pressed control goes away or turns disabled, focus moves to the new current page (in the compact layout, to the arrow still enabled)."},{keys:"ArrowLeft / ArrowRight",does:"Goes to the previous or next page and focuses it; in a right-to-left page ArrowRight goes to the previous page and ArrowLeft to the next."},{keys:"Home / End",does:"Goes to the first or last page and focuses it."}],b='A nav landmark named by `ariaLabel` ("Pagination" by default). Each page button is named "Page N" (`labels.page`) and the current one carries aria-current="page"; the arrows are "Previous page" and "Next page", natively disabled at the ends, and each … is named "Jump forward 5 pages" or "Jump back 5 pages". While `busy` the nav is aria-busy; the caption line and the compact "Page N of M" are polite live regions.',f=[{group:"Pages",key:"total",label:"Total pages",type:"range",min:1,max:60,step:1,default:1},{group:"Pages",key:"defaultPage",label:"Start page",type:"range",min:1,max:60,step:1,default:1},{group:"Pages",key:"siblings",label:"Neighbours each side",type:"range",min:0,max:3,step:1,default:1},{group:"Pages",key:"boundaries",label:"Pages kept at each end",type:"range",min:1,max:2,step:1,default:1},{group:"Look",key:"layout",label:"Layout",type:"select",options:["numbers","compact"],default:"numbers"},{group:"Look",key:"showEdges",label:"First / last buttons",type:"toggle",default:!1},{group:"Look",key:"size",label:"Button size",type:"select",options:["sm","md","lg"],default:"md"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"busy",label:"Busy",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],y={Compact:{layout:"compact"},Wide:{siblings:2,showEdges:!0}},k=[{key:"total",control:{label:"Total pages",group:"Pages",kind:"range"},range:{min:1,max:60,step:1},type:"number",default:1,description:"With pageSize: the number of items (pages = ceil(total / pageSize)). Without pageSize: the number of pages."},{key:"defaultPage",control:{label:"Start page",group:"Pages",kind:"range"},range:{min:1,max:60,step:1},type:"number",default:1,description:"Uncontrolled starting page."},{key:"siblings",control:{label:"Neighbours each side",group:"Pages",kind:"range"},range:{min:0,max:3,step:1},type:"number",default:1},{key:"boundaries",control:{label:"Pages kept at each end",group:"Pages",kind:"range"},range:{min:1,max:2,step:1},type:"number",default:1},{key:"layout",control:{label:"Layout",group:"Look",kind:"select"},options:["numbers","compact"],type:'"numbers" | "compact"',default:"numbers",description:'How the pages are shown between previous and next: "numbers" is the row of page buttons with a sliding pill and … jumps, "compact" is one line ("Page 7 of 24") whose number rolls.'},{key:"showEdges",control:{label:"First / last buttons",group:"Look",kind:"toggle"},type:"boolean",default:!1},{key:"size",control:{label:"Button size",group:"Look",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg" | number',default:"md",description:"Height of each page button: sm 30px (under a dense table), md 36px, lg 44px (beside 52px buttons); the bar adds 4px around them. On a touch screen every size is at least 44px, and on a narrow row buttons shrink before neighbours drop. A number sets it in px exactly."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Every control inert and out of the tab order."},{key:"busy",control:{label:"Busy",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"You are loading a page: the nav is aria-busy and nothing fires until you clear it."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"page",type:"number",description:"Controlled current page (1-based). Pass with onPageChange."},{key:"onPageChange",type:"(page: number, event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLUListElement>) => void",description:"(page, event) => void when the user picks a page (number, previous / next, a … jump, arrow keys, Home / End). With getHref the event is the link click, so a router can preventDefault."},{key:"count",type:"number",description:"Number of pages. Wins over total."},{key:"pageSize",type:"number",description:"Items per page; turns total into an item count and gives caption its from / to."},{key:"getHref",type:"(page: number) => string",description:"(page) => URL. Every page, previous / next and jump becomes a link (an <a href>, or `linkAs`); unavailable ends are aria-disabled links with no href."},{key:"linkAs",type:"component",description:"The component the links are drawn with when `getHref` is given (a router's link, which takes `href`). Default: the Theme's `link` setting, else <a>."},{key:"caption",type:"node | ((info: { page: number; count: number; from?: number; to?: number; total?: number }) => node)",description:"Line under the control: a node, or ({ page, count, from, to, total }) => node (from / to / total need pageSize)."},{key:"labels",type:"Partial<{ previous: string; next: string; first: string; last: string; page: string | ((page: number) => string); jumpBack: string | { one: string; other: string } | ((pages: number) => string); jumpForward: string | { one: string; other: string } | ((pages: number) => string); back: string; forward: string; pageOf: string | ((page: number, pages: number) => string); compact: node; of: node }>",description:'Words, for translation; pass only the ones you change (a Phrasebook on <Theme> fills the rest). Defaults: previous "Previous page", next "Next page", first "First page", last "Last page", page "Page {page}", jumpBack and jumpForward "Jump back {count} pages" / "Jump forward {count} pages" (plural forms { one, other }), back and forward "Back {count}" / "Forward {count}" (the … tooltips), pageOf "Page {page} of {pages}" (the compact line; the rolling number goes where {page} is). The older forms still work: functions for page, jumpBack and jumpForward, and `compact` + `of` building the compact line when pageOf is not given.'},{key:"ariaLabel",type:"string",description:"Accessible name of the nav landmark.",default:"Pagination"},{key:"ref",type:"Ref<HTMLDivElement>",description:"The root element (wraps the nav)."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],w=[],v={variant:null,size:["sm","md","lg"]},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-loading","`busy` is on"]]}]},P={demo:!0,total:24,defaultPage:7},R="npm i motion react react-dom   # React 18 or 19, motion >= 11",T="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",j=`import { Pagination } from "./components/pagination";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [page, setPage] = useState(1);

<Pagination
  total={results.total}
  pageSize={25}
  page={page}
  onPageChange={setPage}
  busy={isFetching}
  caption={({ from, to, total }) => \`Showing \${from}–\${to} of \${total}\`}
/>`,L=[],S=[{path:"pagination/index.jsx",bytes:16144},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/rolling-number.jsx",bytes:7083},{path:"_shared/page.jsx",bytes:6754},{path:"_shared/art.jsx",bytes:7926},{path:"_shared/media.js",bytes:1103}],z=!0,E=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface PaginationProps extends Omit<React.ComponentPropsWithoutRef<"div">, "page" | "defaultPage" | "onPageChange" | "count" | "total" | "pageSize" | "getHref" | "linkAs" | "disabled" | "busy" | "caption" | "labels" | "ariaLabel" | "layout" | "size" | "ref" | "siblings" | "boundaries" | "showEdges" | "demo"> {
  /** Controlled current page (1-based). Pass with onPageChange. */
  page?: number;
  /**
   * Uncontrolled starting page.
   * @default 1
   */
  defaultPage?: number;
  /**
   * (page, event) => void when the user picks a page (number, previous / next, a … jump, arrow keys, Home / End). With getHref the event is the link click, so a router can preventDefault.
   */
  onPageChange?: ((page: number, event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLUListElement>) => void);
  /** Number of pages. Wins over total. */
  count?: number;
  /**
   * With pageSize: the number of items (pages = ceil(total / pageSize)). Without pageSize: the number of pages.
   * @default 1
   */
  total?: number;
  /** Items per page; turns total into an item count and gives caption its from / to. */
  pageSize?: number;
  /**
   * (page) => URL. Every page, previous / next and jump becomes a link (an <a href>, or \`linkAs\`); unavailable ends are aria-disabled links with no href.
   */
  getHref?: ((page: number) => string);
  /**
   * The component the links are drawn with when \`getHref\` is given (a router's link, which takes \`href\`). Default: the Theme's \`link\` setting, else <a>.
   */
  linkAs?: React.ElementType;
  /**
   * Every control inert and out of the tab order.
   * @default false
   */
  disabled?: boolean;
  /**
   * You are loading a page: the nav is aria-busy and nothing fires until you clear it.
   * @default false
   */
  busy?: boolean;
  /**
   * Line under the control: a node, or ({ page, count, from, to, total }) => node (from / to / total need pageSize).
   */
  caption?: React.ReactNode | (((info: { page: number; count: number; from?: number; to?: number; total?: number }) => React.ReactNode));
  /**
   * Words, for translation; pass only the ones you change (a Phrasebook on <Theme> fills the rest). Defaults: previous "Previous page", next "Next page", first "First page", last "Last page", page "Page {page}", jumpBack and jumpForward "Jump back {count} pages" / "Jump forward {count} pages" (plural forms { one, other }), back and forward "Back {count}" / "Forward {count}" (the … tooltips), pageOf "Page {page} of {pages}" (the compact line; the rolling number goes where {page} is). The older forms still work: functions for page, jumpBack and jumpForward, and \`compact\` + \`of\` building the compact line when pageOf is not given.
   */
  labels?: Partial<{ previous: string; next: string; first: string; last: string; page: string | (((page: number) => string)); jumpBack: string | { one: string; other: string } | (((pages: number) => string)); jumpForward: string | { one: string; other: string } | (((pages: number) => string)); back: string; forward: string; pageOf: string | (((page: number, pages: number) => string)); compact: React.ReactNode; of: React.ReactNode }>;
  /**
   * Accessible name of the nav landmark.
   * @default "Pagination"
   */
  ariaLabel?: string;
  /**
   * How the pages are shown between previous and next: "numbers" is the row of page buttons with a sliding pill and … jumps, "compact" is one line ("Page 7 of 24") whose number rolls.
   * @default "numbers"
   */
  layout?: "numbers" | "compact";
  /**
   * Height of each page button: sm 30px (under a dense table), md 36px, lg 44px (beside 52px buttons); the bar adds 4px around them. On a touch screen every size is at least 44px, and on a narrow row buttons shrink before neighbours drop. A number sets it in px exactly.
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | number;
  /** The root element (wraps the nav). */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Neighbours each side
   * @default 1
   */
  siblings?: number;
  /**
   * Pages kept at each end
   * @default 1
   */
  boundaries?: number;
  /**
   * First / last buttons
   * @default false
   */
  showEdges?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Pagination. Page numbers with gaps that stay readable.
 * Docs: the \`usage\` field of components/pagination/meta.json.
 */
export declare function Pagination(props: PaginationProps): React.ReactElement | null;`,H={slug:"pagination",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them."},{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"On a server-rendered page opened on a phone, React no longer warns that the control size it drew first differs from the server's. The first drawing over server HTML now agrees with the server and the touch size follows at once; the sizes it ends at are the same as before."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onPageChange`'s event as React's own: the click on a control or the key press on the list. It was typed with the browser's events. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:'The root carries data-disabled and data-loading, its promised names are listed in a styling field, its words go through the Phrasebook (with one "Page {page} of {pages}" entry for the compact line, so word order can change), and a new `linkAs` prop draws the `getHref` links with a router\'s link.'},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In a right-to-left page the arrows and the … jumps point the way they go, and ArrowRight goes to the previous page."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Pagination."}]},A=[],N=["section-nav","breadcrumbs","page-header"],F={slug:e,name:t,export:"Pagination",category:a,categoryName:n,subcategory:o,subcategoryName:s,level:r,platform:i,tier:p,lead:l,description:g,hint:d,usage:u,intents:h,states:c,keyboard:m,screenReader:b,controls:f,presets:y,props:k,exports:w,matrix:v,styling:x,demoProps:P,install:R,theming:T,usageSnippet:j,dependencies:L,files:S,typed:z,types:E,history:H,recipes:A,related:N};export{a as category,n as categoryName,f as controls,F as default,P as demoProps,L as dependencies,g as description,w as exports,S as files,d as hint,H as history,R as install,h as intents,m as keyboard,l as lead,r as level,v as matrix,t as name,i as platform,y as presets,k as props,A as recipes,N as related,b as screenReader,e as slug,c as states,x as styling,o as subcategory,s as subcategoryName,T as theming,p as tier,z as typed,E as types,u as usage,j as usageSnippet};
