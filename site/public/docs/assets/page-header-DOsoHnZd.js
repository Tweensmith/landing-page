const e="page-header",t="Page Header",a="navigation",n="Navigation",o="page-navigation",s="Page navigation",i="composite",r="web",d="free",l="2026-11-25",h="The top of a page inside an app: breadcrumbs or a back link, the page's title with a badge or two, one line of context, the page's actions and tabs under it.",c=`With sticky="condense" the page's own scrolling folds this one header into a slim bar: the title in the bar is the same heading as the large title and the actions are the same buttons, so nothing is rendered twice and focus, hover and an open menu stay put. It folds continuously, tied to the scroll: over the header's own height the title travels and shrinks to its place in the bar, the breadcrumbs and description fade and give up their room, and the bar's background and hairline come in only when content really passes under it. The header's box never changes height, so the content under it never moves. Also an ordinary header (sticky="none") or one that stays whole ("pin").`,p="Scroll the depot page slowly: the one header folds into a slim bar as you go, and opens exactly as it closed on the way back. Stop half-way and it rests half-way.",g="Use at the top of a page inside an app (a record, a list, a settings page) under the app's own bar. Not for a marketing page's hero, not for the app's global navigation (that is the bar above it) and not for a section heading inside a page (use a plain heading). Slots, each optional and each any node: `before` (Breadcrumbs or a back link), `title`, `meta` (a Badge or two beside the title), `actions` (a Button Group is best: it folds its own actions when the row is narrow), `description` and `children` (context that leaves when the header folds), `after` (Tabs or filters, kept in the bar with `keepAfter`). Without actions the title takes the row; a missing slot leaves no gap. Narrow rooms: the title wraps to two lines at most and keeps at least --ts-page-header-title-min (9rem) while the actions keep --ts-page-header-reserve (13rem, room for a primary action and the More button) and fold inside it; when the header's content box is narrower than 460px the actions go under the title, on a row of their own (in the bar too). It responds to its own width (a container query), not the screen's. `level` picks h1–h6 without changing the size; `size` (sm, md, lg) is the title's scale. Sticky: \"condense\" needs the header to be a direct child of the scrolling content (sticky only works inside its parent); pass `offset` for a bar above it and `scroller` (an element or a ref) when the page scrolls inside a box rather than the window. In the bar a two-line title shows its first line ending in an ellipsis; the whole title stays in the page for screen readers and find-in-page, and scrolling back a header's height shows it whole. Focus that lands on a part the bar has faded (a breadcrumb, a link in the description) opens the header. `onCondenseChange(condensed)` is called once at each end (true at the bar, false fully open), never per frame. There is no `disabled`: the header has nothing to disable of its own, its buttons take their own. Touch: the header itself takes no gesture, a finger scroll folds it like a wheel, and its buttons and tabs are 44px on touch screens; the bar's row grows to 60px there. Reduced motion: the header scrolls whole with the page and, near the end of its height, its open parts fade where they are and the bar's title and actions fade in where they will rest; nothing slides or scales by itself. Print shows it whole and not sticky. `demo` shows a Northwind depot page that scrolls in its own box (gallery only).",b=["page title with actions at the top of an app page","header that collapses into a compact sticky bar on scroll","page header with breadcrumbs title badge and buttons","sticky page title bar with tabs under it","large page title that folds into a compact bar","top of a record page with actions and tabs","page heading row with primary action"],f=["default","active","focus"],m=[{keys:"Tab / Shift+Tab",does:"Moves through the header's parts in reading order (before, actions, after); each is met once whatever the header's state, and focus stays on the same button as the header folds or opens."},{keys:"Tab",does:"Landing on a part the bar has faded (a breadcrumb, a link in the description) scrolls the page back so the header is open.",when:"the header is folded"},{keys:"PageDown / PageUp / Space / ArrowDown / ArrowUp / Home / End",does:"Scroll the page; the header folds and opens with it. The header takes no keys of its own."}],u="The root is a <header> (or `as`) with no landmark role or name of its own unless `label` is set: the page's heading (h1 by default, `level` picks it) is how a screen reader finds it, and the app's own bar above is already the banner. The title is one heading in the document and the accessibility tree at every point of the fold, and each action is one button: nothing is duplicated, hidden or announced as the page scrolls. Parts that fade stay in the page (they are read in order), and a two-line title cut to one line in the bar is still read whole.",y=[{group:"Content",key:"title",label:"Title",type:"text",default:""},{group:"Content",key:"description",label:"Description",type:"text",default:""},{group:"Content",key:"level",label:"Heading level",type:"select",options:[1,2,3,4,5,6],default:1},{group:"Look",key:"size",label:"Title size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Look",key:"divider",label:"Divider",type:"toggle",default:!1},{group:"Scroll",key:"sticky",label:"Sticky",type:"select",options:["none","condense","pin"],default:"none"},{group:"Scroll",key:"offset",label:"Offset",type:"range",min:0,max:120,step:4,unit:"px",default:0},{group:"Scroll",key:"keepAfter",label:"Keep tabs in the bar",type:"toggle",default:!0},{group:"Accessibility",key:"label",label:"Landmark name",type:"text",default:""},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={Pinned:{sticky:"pin"},Static:{sticky:"none",divider:!0}},k=[{key:"title",control:{label:"Title",group:"Content",kind:"text"},type:"ReactNode",default:"",description:"The page's title, rendered as one heading (h1 by default). Wraps to two lines at most when open; one line ending in an ellipsis in the bar."},{key:"description",control:{label:"Description",group:"Content",kind:"text"},type:"ReactNode",default:"",description:"One line of context under the title. Fades and gives up its room as the header folds."},{key:"level",control:{label:"Heading level",group:"Content",kind:"select"},options:[1,2,3,4,5,6],type:"number",default:1,description:"The heading element (h1–h6) for the title. Does not change its size."},{key:"size",control:{label:"Title size",group:"Look",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md",description:"The open title's scale: 22, 28 or 36px. In the bar it is 16, 17 or 18px."},{key:"divider",control:{label:"Divider",group:"Look",kind:"toggle"},type:"boolean",default:!1,description:"A hairline under the header while it is not stuck."},{key:"sticky",control:{label:"Sticky",group:"Scroll",kind:"select"},options:["none","condense","pin"],type:'"none" | "condense" | "pin"',default:"none",description:"none: an ordinary header that scrolls away. condense: the page's scrolling folds it into a slim bar that stays. pin: it stays whole."},{key:"offset",control:{label:"Offset",group:"Scroll",kind:"range"},range:{min:0,max:120,step:4,unit:"px"},type:"number",default:0,description:"Pixels to leave above it when it sticks (the height of an app bar above)."},{key:"keepAfter",control:{label:"Keep tabs in the bar",group:"Scroll",kind:"toggle"},type:"boolean",default:!0,description:"Keep `after` (tabs) in the bar. false: it fades as the header folds."},{key:"label",control:{label:"Landmark name",group:"Accessibility",kind:"text"},type:"string",default:"",description:'A name for the root, only when you make it a landmark (as="section" becomes a region when named). Empty by default: the heading is how the header is found.'},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"A Northwind depot page in a box that scrolls by itself, under a 56px app bar (offset 56). `title` and `description`, when set, replace its own. For the gallery and the docs: the sample page is a file of its own beside the component, which an install does not include, and without that file `demo` changes nothing (the header draws from its props)."},{key:"before",type:"ReactNode",description:"Above the title: Breadcrumbs or a back link. Fades as the header folds."},{key:"meta",type:"ReactNode",description:"Beside the title: a Badge or two. Follows the title's end into the bar, unscaled."},{key:"actions",type:"ReactNode",description:"At the end of the title's row: Buttons or, best, a Button Group (it folds itself when the row is narrow). The same buttons go into the bar."},{key:"after",type:"ReactNode",description:"Under everything: Tabs or filters. Stays with the bar when `keepAfter`."},{key:"children",type:"ReactNode",description:"Extra content under the description that leaves with it when the header folds."},{key:"scroller",type:"HTMLElement | RefObject<HTMLElement | null>",description:"What scrolls, when the page scrolls inside a box. Default: the window."},{key:"onCondenseChange",type:"(condensed: boolean) => void",description:"Called once at each end: true when the header has folded into the bar (pin: when content starts to pass under it), false when it is fully open again. Never per frame."},{key:"as",type:"string",description:"The root element's tag.",default:"header"},{key:"className",type:"string",description:"Class on the root element."},{key:"style",type:"React.CSSProperties",description:"Style on the root element, where the variables listed under Styling are set."},{key:"ref",type:"Ref<HTMLElement>",description:"The root element."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*, aria-*, event handlers) goes to the root <header> (or the `as` tag)."}],v=[],T={variant:null,size:["sm","md","lg"]},x={lead:"The attributes are on the root, where your `className` lands. The root is `<header>`; the `as` tag when given. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `lg`","`md`"],["data-divider","present when on","off"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-page-header-pad-x","0px","Space at the header's sides"],["--ts-page-header-bleed","0px","How far the sticky bar's background reaches past the header's sides"],["--ts-page-header-bar-fill","`--ts-bg`","The sticky bar's background"],["--ts-page-header-bar-line","`--ts-line`","The sticky bar's hairline"],["--ts-page-header-divider-line","`--ts-line`","The hairline under the header. Only with `divider`."],["--ts-page-header-gap","10px","Room between `before` and the title's row"],["--ts-page-header-lead-gap","6px","Room between the title's row and the description"],["--ts-page-header-after-gap","14px","Room above `after`"],["--ts-page-header-meta-gap","10px","Room between the title and `meta`"],["--ts-page-header-actions-gap","12px","Room between the title and the actions"],["--ts-page-header-title-size","the type scale's h3, h2 size or 36px by size","The open title's font size"],["--ts-page-header-title-leading","1.15","The open title's line height"],["--ts-page-header-title-weight","680","The title's weight"],["--ts-page-header-title-tracking","-0.025em","The title's letter spacing"],["--ts-page-header-description-size","14.5px","The description's font size"],["--ts-page-header-bar-size","16px, 17px or 18px by size","The title's font size in the condensed bar, in px"],["--ts-page-header-title-min","9rem","The least width the title keeps beside the actions"],["--ts-page-header-reserve","13rem","The width kept for the actions beside the title"]]}]},R={demo:!0,sticky:"condense",level:2},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",B="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",N=`import { Theme } from "./components/_shared/theme";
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
</Theme>`,C=[],P=[{path:"page-header/index.jsx",bytes:25139},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268}],z=!0,A=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, data-*, aria-*, event handlers) goes to the root <header> (or the \`as\` tag).
 */
export interface PageHeaderProps extends Omit<React.ComponentPropsWithoutRef<"header">, "title" | "description" | "before" | "meta" | "actions" | "after" | "children" | "level" | "sticky" | "offset" | "scroller" | "keepAfter" | "divider" | "size" | "onCondenseChange" | "label" | "demo" | "as" | "className" | "style" | "ref"> {
  /**
   * The page's title, rendered as one heading (h1 by default). Wraps to two lines at most when open; one line ending in an ellipsis in the bar.
   * @default ""
   */
  title?: React.ReactNode;
  /**
   * One line of context under the title. Fades and gives up its room as the header folds.
   * @default ""
   */
  description?: React.ReactNode;
  /** Above the title: Breadcrumbs or a back link. Fades as the header folds. */
  before?: React.ReactNode;
  /** Beside the title: a Badge or two. Follows the title's end into the bar, unscaled. */
  meta?: React.ReactNode;
  /**
   * At the end of the title's row: Buttons or, best, a Button Group (it folds itself when the row is narrow). The same buttons go into the bar.
   */
  actions?: React.ReactNode;
  /** Under everything: Tabs or filters. Stays with the bar when \`keepAfter\`. */
  after?: React.ReactNode;
  /** Extra content under the description that leaves with it when the header folds. */
  children?: React.ReactNode;
  /**
   * The heading element (h1–h6) for the title. Does not change its size.
   * @default 1
   */
  level?: number;
  /**
   * none: an ordinary header that scrolls away. condense: the page's scrolling folds it into a slim bar that stays. pin: it stays whole.
   * @default "none"
   */
  sticky?: "none" | "condense" | "pin";
  /**
   * Pixels to leave above it when it sticks (the height of an app bar above).
   * @default 0
   */
  offset?: number;
  /** What scrolls, when the page scrolls inside a box. Default: the window. */
  scroller?: HTMLElement | React.RefObject<HTMLElement | null>;
  /**
   * Keep \`after\` (tabs) in the bar. false: it fades as the header folds.
   * @default true
   */
  keepAfter?: boolean;
  /**
   * A hairline under the header while it is not stuck.
   * @default false
   */
  divider?: boolean;
  /**
   * The open title's scale: 22, 28 or 36px. In the bar it is 16, 17 or 18px.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Called once at each end: true when the header has folded into the bar (pin: when content starts to pass under it), false when it is fully open again. Never per frame.
   */
  onCondenseChange?: ((condensed: boolean) => void);
  /**
   * A name for the root, only when you make it a landmark (as="section" becomes a region when named). Empty by default: the heading is how the header is found.
   * @default ""
   */
  label?: string;
  /**
   * A Northwind depot page in a box that scrolls by itself, under a 56px app bar (offset 56). \`title\` and \`description\`, when set, replace its own. For the gallery and the docs: the sample page is a file of its own beside the component, which an install does not include, and without that file \`demo\` changes nothing (the header draws from its props).
   * @default false
   */
  demo?: boolean;
  /**
   * The root element's tag.
   * @default "header"
   */
  as?: string;
  /** Class on the root element. */
  className?: string;
  /** Style on the root element, where the variables listed under Styling are set. */
  style?: React.CSSProperties;
  /** The root element. */
  ref?: React.Ref<HTMLElement>;
}

/**
 * Page Header. The top of a page inside an app: breadcrumbs or a back link, the page's title with a badge or two, one line of context, the page's actions and tabs under it.
 * Docs: the \`usage\` field of components/page-header/meta.json.
 */
export declare function PageHeader(props: PageHeaderProps): React.ReactElement | null;`,H={slug:"page-header",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record's example compiles under strict TypeScript: the Tabs in it hand their id on as `setTab(String(id))`, since a tab id may be a number. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types a ref given as `scroller` as `RefObject<HTMLElement | null>`, which is what `useRef<HTMLDivElement>(null)` gives under React 19's types; a plain ref was refused before. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The sample page the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Button, Button Group, Breadcrumbs, Badge, Tabs, Card, Avatar, Progress, Switch or the icons, so installing Page Header brings none of them along; what you put in its slots is still yours to import. With `demo` and no sample file the header draws from its props. The header itself and the gallery's sample are unchanged."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"Its --ts-page-header-* variables now take effect from a class of yours or from an element around the header, as well as from style, and a value you set wins at every size; the look is unchanged."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Its variables are renamed to --ts-page-header-…: the side padding is --ts-page-header-pad-x, the bar's background --ts-page-header-bar-fill, the title's size, leading, weight and tracking --ts-page-header-title-size, -title-leading, -title-weight and -title-tracking; the ones it writes for itself lost the prefix. The promised names are listed in a styling field, data-size is no longer written at the default size, and the title's sm and md sizes read the type scale."},{version:"0.1.0",date:"2026-11-25",kind:"added",summary:"First version of Page Header: breadcrumbs, title, badges, context, actions and tabs in one header that the page's own scrolling folds into a slim bar, the same heading and buttons throughout, with the content under it never moving."}]},D=[],L=["tabs","breadcrumbs","pagination"],E={slug:e,name:t,export:"PageHeader",category:a,categoryName:n,subcategory:o,subcategoryName:s,level:i,platform:r,tier:d,added:l,lead:h,description:c,hint:p,usage:g,intents:b,states:f,keyboard:m,screenReader:u,controls:y,presets:w,props:k,exports:v,matrix:T,styling:x,demoProps:R,install:S,theming:B,usageSnippet:N,dependencies:C,files:P,typed:z,types:A,history:H,recipes:D,related:L};export{l as added,a as category,n as categoryName,y as controls,E as default,R as demoProps,C as dependencies,c as description,v as exports,P as files,p as hint,H as history,S as install,b as intents,m as keyboard,h as lead,i as level,T as matrix,t as name,r as platform,w as presets,k as props,D as recipes,L as related,u as screenReader,e as slug,f as states,x as styling,o as subcategory,s as subcategoryName,B as theming,d as tier,z as typed,A as types,g as usage,N as usageSnippet};
