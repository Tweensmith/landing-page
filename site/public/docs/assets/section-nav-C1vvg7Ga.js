const e="section-nav",t="Section Nav",n="navigation",s="Navigation",o="page-navigation",a="Page navigation",i="composite",r="web",l="free",h="2026-11-25",d="The list of a long page's sections that shows where the reader is and takes them to any of them: a settings page, a docs page, a long form.",c="The marker follows the page the way the page moves: between two sections it sits between their two items in the same proportion, so it glides as you scroll and never snaps. A press marks the destination at once and the marker travels there on a named spring while the page scrolls under it; the sections passed on the way are not marked, and when the page arrives marker and page agree. At the very top the first item is current and at the very bottom the last one is, even when the last sections are too short to reach the reading line. Every item is a real link to #id. A rail beside the content, or a row above it that keeps the current item in view by scrolling itself.",p="Scroll the settings column: the marker glides between sections with the page. Press a section, or Tab to it and press Enter, and the marker travels there while the column scrolls. Invite people grows the Team section; the marker stays true.",g="Use beside or above one long page whose sections a reader moves between: a settings page, a docs article, a long form. Not for switching between views that replace each other (that is Tabs), not for moving between pages of an app (Sidebar, Navbar) or between pages of results (Pagination). Pass `items` ([{ id, label, children? }], one nested level; each id is the id of the section element on the page), or leave them out and the nav reads the headings matched by `from` (default \"h2[id], h3[id]\": the shallowest level found is the top, deeper ones nest under it) inside `root` (an element or ref; default the scroller, else the document) and keeps them current as the page changes. `scroller` is what scrolls (an element or ref; default the window). `offset` is the height of a sticky header in px; a section's own scroll-margin-top is honoured too (they add). The page's scroll is only ever changed by a press, and then by the browser's own smooth scrolling (instant under reduced motion) to the section's destination: its top at the scroller's top plus `offset` plus its scroll-margin-top. The current section is the last one whose destination has been reached; sections at the end too short to reach it share the last stretch of scrolling, so each is current for a while and the last one exactly at the bottom; a page shorter than its window marks the first. `value` / `defaultValue` / `onValueChange(id, reason)` (reason \"scroll\" or \"press\") is the current section's id; with `value` the marked item is exactly `value`, while the marker keeps following the page. With `hash` (default on) a press writes #id into the address with history.replaceState (no history entry); scrolling never writes the address. In an app that routes by the hash itself, set `hash` to false: a press would replace the route. With `focusTarget` (default on) a press moves focus to the section's heading, made focusable for that moment only. Place the nav yourself: make the vertical rail position: sticky in a side column, and the horizontal row sticky under your header. Touch: rows are 44px on phones and touch screens; the horizontal row scrolls sideways under a finger.",m=["table of contents that highlights the section you are reading","settings page section navigation","on this page links for a docs page","scroll spy navigation for a long page","jump to a section of a long form","sticky in-page nav that follows scrolling"],u=["default","active","focus","disabled"],f=[{keys:"Tab / Shift+Tab",does:"Moves through the section links in reading order, the nested ones included."},{keys:"Enter",does:"Goes to the focused section: it is marked at once, the page scrolls there, and focus moves to its heading when focusTarget is on."}],y="A navigation landmark named by `label`, holding a list of links (a nested list for a section's subsections). The current section's link carries aria-current=\"location\". Nothing is announced while the page scrolls. After a press, focus lands on the section's heading (with focusTarget), so its text is read. Disabled: the links lose their href and are marked aria-disabled.",v=[{group:"Layout",key:"orientation",label:"Orientation",type:"select",options:["vertical","horizontal"],default:"vertical"},{group:"Layout",key:"offset",label:"Sticky header offset",type:"range",min:0,max:160,step:1,unit:"px",default:0},{group:"Motion",key:"spring",label:"Spring",type:"select",options:["snappy","settle","soft","entrance","playful"],default:"settle"},{group:"Behaviour",key:"hash",label:"Write #id on a press",type:"toggle",default:!0},{group:"Behaviour",key:"focusTarget",label:"Focus the heading on a press",type:"toggle",default:!0},{group:"Behaviour",key:"from",label:"Headings to read",type:"text",default:"h2[id], h3[id]"},{group:"Content",key:"label",label:"Label",type:"text",default:"On this page"},{group:"Content",key:"as",label:"Root element",type:"select",options:["nav","div","aside"],default:"nav"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={},k=[{key:"orientation",control:{label:"Orientation",group:"Layout",kind:"select"},options:["vertical","horizontal"],type:'"vertical" | "horizontal"',default:"vertical",description:'"vertical": a rail beside the content, the marker a bar on its inline-start edge. "horizontal": a row above the content, the marker an underline; the row scrolls itself sideways to keep the current item in view and never scrolls the page.'},{key:"offset",control:{label:"Sticky header offset",group:"Layout",kind:"range"},range:{min:0,max:160,step:1,unit:"px"},type:"number",default:0,description:"Height of a sticky header, in px. A section's destination is its top at the scroller's top plus offset plus its own scroll-margin-top."},{key:"spring",control:{label:"Spring",group:"Motion",kind:"select"},options:["snappy","settle","soft","entrance","playful"],type:'"snappy" | "settle" | "soft" | "entrance" | "playful"',default:"settle",description:"The kit's named spring the marker travels on after a press (tokens.json motion.springs). While the page is scrolled by hand the marker is tied to the scroll position and needs no spring."},{key:"hash",control:{label:"Write #id on a press",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0,description:"A press writes #id into the address with history.replaceState, so the address can be copied and the history does not fill. Scrolling never writes it."},{key:"focusTarget",control:{label:"Focus the heading on a press",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0,description:`A press moves focus to the section's heading (the section itself if it holds none). A heading that cannot take focus gets tabindex="-1" while it has focus and loses it on blur. Mouse users see no ring; the browser shows one after a key press.`},{key:"from",control:{label:"Headings to read",group:"Behaviour",kind:"text"},type:"string",default:"h2[id], h3[id]",description:"Selector for the headings to read when no items are given. The shallowest heading level found is the top level; deeper ones nest under the heading before them. Headings without an id are skipped."},{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"On this page",description:"Accessible name of the navigation landmark."},{key:"as",control:{label:"Root element",group:"Content",kind:"select"},options:["nav","div","aside"],type:'"nav" | "div" | "aside"',default:"nav",description:'The root element. Anything but nav gets role="navigation", so the landmark stays.'},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Presses do nothing; the links lose their href and are marked aria-disabled. The marker still shows where the reader is."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"With no items: a workspace settings page whose column scrolls inside its own box (a row above the column at phone width). For the gallery and the docs: the sample page is a file of its own beside the component, which an install does not include, and without that file `demo` changes nothing (the nav draws from its props)."},{key:"items",type:"Array<{ id: string; label: ReactNode; children?: Array<{ id: string; label: ReactNode }> }>",description:"The sections, in reading order; each id is the id of the section (or its heading) on the page. children are one nested level. An item's own data-* and aria-* keys go onto its link. Left out, the headings matched by `from` are read instead."},{key:"root",type:"RefObject<HTMLElement | null> | HTMLElement",description:"Where `from` looks. Default: the scroller when it is an element, else the document body."},{key:"scroller",type:"RefObject<HTMLElement | null> | HTMLElement",description:"The element that scrolls. Default: the window."},{key:"value",type:"string | null",description:"Controlled current section id. The item marked current (aria-current, bold) is exactly this; the marker keeps following the page."},{key:"defaultValue",type:"string",description:"The section marked current before the page has been measured (and on a server render). Left out, the first."},{key:"onValueChange",type:'(id: string, reason: "scroll" | "press") => void',description:`Called when the current section changes: "press" in the frame of a press (with the destination's id), "scroll" as the reader scrolls into another section. Sections passed during a press's scroll are not reported.`},{key:"className",type:"string",description:"Class on the root."},{key:"style",type:"React.CSSProperties",description:"Style on the root (make it sticky here). The variables that tune the look are listed under styling."},{key:"ref",type:"Ref<HTMLElement>",description:"The root element (the nav)."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*, aria-*) goes to the root <nav>."}],w=[],T={variant:null,size:null},x={lead:'The attributes are on the root, where your `className` lands. The root is `<nav>`; the element `as` names (div or aside, with role="navigation"). Set a variable with `style` on the component. The names listed here are kept from one version to the next.',sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-section-nav-rail","2px","The rail's thickness"],["--ts-section-nav-rail-fill","`--ts-line`","The rail's colour"],["--ts-section-nav-read-fill","`--ts-ink` at 26%","The colour of the rail already read, from the start to the marker"],["--ts-section-nav-marker","2px","The marker's thickness"],["--ts-section-nav-marker-fill","`--ts-accent`","The marker's colour"],["--ts-section-nav-marker-radius","99px","The marker's and the rail's ends"],["--ts-section-nav-marker-inset","7px; 12px horizontal","How far the marker stops short of each end of its item"],["--ts-section-nav-row","34px; 40px horizontal; 44px on phones and touch screens","A top-level item's least height"],["--ts-section-nav-sub-row","30px; 40px horizontal; 44px on phones and touch screens","A nested item's least height"],["--ts-section-nav-indent","16px","A top-level item's space before its words. Only with `vertical`."],["--ts-section-nav-sub-indent","28px","A nested item's space before its words. Only with `vertical`."],["--ts-section-nav-gap","2px","Item to item"]]}]},S={demo:!0},A="npm i motion react react-dom   # React 18 or 19, motion >= 11",R="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",N=`import { Theme } from "./components/_shared/theme";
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
</Theme>`,L=[],C=[{path:"section-nav/index.jsx",bytes:30795},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268}],H=!0,M=`import type * as React from "react";

/** Other attributes: Any other attribute (id, data-*, aria-*) goes to the root <nav>. */
export interface SectionNavProps extends Omit<React.ComponentPropsWithoutRef<"nav">, "items" | "from" | "root" | "orientation" | "offset" | "scroller" | "hash" | "focusTarget" | "value" | "defaultValue" | "onValueChange" | "spring" | "label" | "disabled" | "demo" | "as" | "className" | "style" | "ref"> {
  /**
   * The sections, in reading order; each id is the id of the section (or its heading) on the page. children are one nested level. An item's own data-* and aria-* keys go onto its link. Left out, the headings matched by \`from\` are read instead.
   */
  items?: Array<{ id: string; label: React.ReactNode; children?: Array<{ id: string; label: React.ReactNode }> }>;
  /**
   * Selector for the headings to read when no items are given. The shallowest heading level found is the top level; deeper ones nest under the heading before them. Headings without an id are skipped.
   * @default "h2[id], h3[id]"
   */
  from?: string;
  /** Where \`from\` looks. Default: the scroller when it is an element, else the document body. */
  root?: React.RefObject<HTMLElement | null> | HTMLElement;
  /**
   * "vertical": a rail beside the content, the marker a bar on its inline-start edge. "horizontal": a row above the content, the marker an underline; the row scrolls itself sideways to keep the current item in view and never scrolls the page.
   * @default "vertical"
   */
  orientation?: "vertical" | "horizontal";
  /**
   * Height of a sticky header, in px. A section's destination is its top at the scroller's top plus offset plus its own scroll-margin-top.
   * @default 0
   */
  offset?: number;
  /** The element that scrolls. Default: the window. */
  scroller?: React.RefObject<HTMLElement | null> | HTMLElement;
  /**
   * A press writes #id into the address with history.replaceState, so the address can be copied and the history does not fill. Scrolling never writes it.
   * @default true
   */
  hash?: boolean;
  /**
   * A press moves focus to the section's heading (the section itself if it holds none). A heading that cannot take focus gets tabindex="-1" while it has focus and loses it on blur. Mouse users see no ring; the browser shows one after a key press.
   * @default true
   */
  focusTarget?: boolean;
  /**
   * Controlled current section id. The item marked current (aria-current, bold) is exactly this; the marker keeps following the page.
   */
  value?: string | null;
  /**
   * The section marked current before the page has been measured (and on a server render). Left out, the first.
   */
  defaultValue?: string;
  /**
   * Called when the current section changes: "press" in the frame of a press (with the destination's id), "scroll" as the reader scrolls into another section. Sections passed during a press's scroll are not reported.
   */
  onValueChange?: ((id: string, reason: "scroll" | "press") => void);
  /**
   * The kit's named spring the marker travels on after a press (tokens.json motion.springs). While the page is scrolled by hand the marker is tied to the scroll position and needs no spring.
   * @default "settle"
   */
  spring?: "snappy" | "settle" | "soft" | "entrance" | "playful";
  /**
   * Accessible name of the navigation landmark.
   * @default "On this page"
   */
  label?: string;
  /**
   * Presses do nothing; the links lose their href and are marked aria-disabled. The marker still shows where the reader is.
   * @default false
   */
  disabled?: boolean;
  /**
   * With no items: a workspace settings page whose column scrolls inside its own box (a row above the column at phone width). For the gallery and the docs: the sample page is a file of its own beside the component, which an install does not include, and without that file \`demo\` changes nothing (the nav draws from its props).
   * @default false
   */
  demo?: boolean;
  /**
   * The root element. Anything but nav gets role="navigation", so the landmark stays.
   * @default "nav"
   */
  as?: "nav" | "div" | "aside";
  /** Class on the root. */
  className?: string;
  /** Style on the root (make it sticky here). The variables that tune the look are listed under styling. */
  style?: React.CSSProperties;
  /** The root element (the nav). */
  ref?: React.Ref<HTMLElement>;
}

/**
 * Section Nav. The list of a long page's sections that shows where the reader is and takes them to any of them: a settings page, a docs page, a long form.
 * Docs: the \`usage\` field of components/section-nav/meta.json.
 */
export declare function SectionNav(props: SectionNavProps): React.ReactElement | null;`,E={slug:"section-nav",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"In Safari the switch rows of the gallery's sample were up to three times too tall, with their text centred in the empty space: Safari keeps a grid's rows at the height they had when the box was first laid out narrow. The sample stacks them in a column now, which looks the same in other browsers. The component itself did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The workspace settings page the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Button, Switch, Text Field, Segmented Control or Avatar, so installing Section Nav brings none of them along. With `demo` and no sample file the nav draws from its props. The nav itself and the gallery's sample are unchanged."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types a ref given as `root` or `scroller` as `RefObject<HTMLElement | null>`, which is what `useRef<HTMLDivElement>(null)` gives under React 19's types; a plain ref was refused before. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"Its --ts-section-nav-* variables now take effect from a class of yours or from an element around the nav, as well as from style, and a value you set wins in both orientations and on phones; the look is unchanged."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The look's variables are named for the component in full: --ts-snav-* became --ts-section-nav-*, and the three colours end in fill (rail-fill, read-fill, marker-fill). They are listed in the record's styling field. An item's own data-* and aria-* keys reach its link."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the vertical marker and the read part of the rail sit on the rail's side by the element's own direction, not only under a dir attribute."},{version:"0.1.0",date:"2026-11-25",kind:"added",summary:"First version of Section Nav: a list of a page's sections whose marker follows the reader continuously and travels with the page on a press."}]},W=[],P=["pagination","tabs","breadcrumbs"],O={slug:e,name:t,export:"SectionNav",category:n,categoryName:s,subcategory:o,subcategoryName:a,level:i,platform:r,tier:l,added:h,lead:d,description:c,hint:p,usage:g,intents:m,states:u,keyboard:f,screenReader:y,controls:v,presets:b,props:k,exports:w,matrix:T,styling:x,demoProps:S,install:A,theming:R,usageSnippet:N,dependencies:L,files:C,typed:H,types:M,history:E,recipes:W,related:P};export{h as added,n as category,s as categoryName,v as controls,O as default,S as demoProps,L as dependencies,c as description,w as exports,C as files,p as hint,E as history,A as install,m as intents,f as keyboard,d as lead,i as level,T as matrix,t as name,r as platform,b as presets,k as props,W as recipes,P as related,y as screenReader,e as slug,u as states,x as styling,o as subcategory,a as subcategoryName,R as theming,l as tier,H as typed,M as types,g as usage,N as usageSnippet};
