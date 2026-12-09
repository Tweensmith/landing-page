const e="empty-state",t="Empty State",n="feedback",o="Feedback",a="messages",s="Messages",i="composite",r="web",l="free",c="Generated illustration, one sentence of why, and one clear next action.",d="The illustration is drawn from theme tokens and a seed, so it matches every theme and each seed scatters its own shapes.",p="Change the seed for a new scene; switch the theme and it follows.",u="Say why it's empty and give exactly one primary action. Pass `title`, `description`, `actionLabel` with `onAction` (and optionally `secondaryLabel` with `onSecondary`); a label left empty draws no button. Pick the drawn scene with `kind`, or pass your own `illustration` or a small `icon`. For no search results, put the user's query in the title.",y=["no projects yet first run screen","no search results","no results found for a search","nothing here empty screen","all caught up inbox"],h=["default"],m=[{keys:"Enter / Space",does:"Runs the focused action: the main button or the secondary link.",when:"actionLabel or secondaryLabel is set"}],f="A section named by its title, a heading at `headingLevel` (h3 by default), followed by the description and the action buttons in reading order. The drawn scene, the `icon` tile and a custom `illustration` are hidden from assistive technology, so any words they carry belong in the title or description.",b=[{group:"Scene",key:"kind",label:"Kind",type:"select",options:["projects","search","inbox","offline"],default:"projects"},{group:"Scene",key:"seed",label:"Seed",type:"range",min:1,max:40,step:1,default:3},{group:"Scene",key:"animate",label:"Float",type:"toggle",default:!1},{group:"Scene",key:"showIllustration",label:"Illustration",type:"toggle",default:!0},{group:"Content",key:"title",label:"Title",type:"text",default:""},{group:"Content",key:"description",label:"Description",type:"text",default:""},{group:"Content",key:"actionLabel",label:"Action",type:"text",default:""},{group:"Content",key:"secondaryLabel",label:"Secondary",type:"text",default:""},{group:"Layout",key:"framed",label:"Framed",type:"toggle",default:!0},{group:"State",key:"loading",label:"Action busy",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],g={"No results":{kind:"search"},"Inbox zero":{kind:"inbox",seed:11},Offline:{kind:"offline",seed:21}},k=[{key:"kind",control:{label:"Kind",group:"Scene",kind:"select"},options:["projects","search","inbox","offline"],type:'"projects" | "search" | "inbox" | "offline"',default:"projects"},{key:"seed",control:{label:"Seed",group:"Scene",kind:"range"},range:{min:1,max:40,step:1},type:"number",default:3},{key:"animate",control:{label:"Float",group:"Scene",kind:"toggle"},type:"boolean",default:!1},{key:"showIllustration",control:{label:"Illustration",group:"Scene",kind:"toggle"},type:"boolean",default:!0},{key:"title",control:{label:"Title",group:"Content",kind:"text"},type:"ReactNode",default:"",description:"Heading: what is empty. Blank draws no heading."},{key:"description",control:{label:"Description",group:"Content",kind:"text"},type:"ReactNode",default:"",description:"One or two sentences of why, and what happens next. Blank draws none."},{key:"actionLabel",control:{label:"Action",group:"Content",kind:"text"},type:"string",default:"",description:"Primary button text. Empty draws no button."},{key:"secondaryLabel",control:{label:"Secondary",group:"Content",kind:"text"},type:"string",default:"",description:"Secondary link-style button text. Empty draws none."},{key:"framed",control:{label:"Framed",group:"Layout",kind:"toggle"},type:"boolean",default:!0},{key:"loading",control:{label:"Action busy",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"The primary action is running: the button shows a spinner and will not fire again until you clear it."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Disables both actions."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Fill blank title, description and labels with sample copy for the kind, plus the kind's action icon. Gallery only; leave off in real UI."},{key:"onAction",type:"(event: React.MouseEvent<HTMLButtonElement>) => void",description:"(event) => void, primary button. It runs in the click, so it can open a file picker (inputRef.current.click())."},{key:"onSecondary",type:"(event: React.MouseEvent<HTMLButtonElement>) => void",description:"(event) => void, secondary button."},{key:"actionIcon",type:"ReactNode",description:"Icon inside the primary button. None by default."},{key:"illustration",type:"ReactNode",description:"Your own art in place of the drawn scene (an <img>, an <svg>, a product mock). Hidden from assistive technology like the drawn scene."},{key:"icon",type:"ReactNode",description:"A small icon in a rounded tile in place of the drawn scene, for compact panels."},{key:"children",type:"ReactNode",description:"Extra content under the actions (a hidden file input with a label, a help link, a shortcut hint)."},{key:"headingLevel",type:"number",description:"Heading element level for the title (1 to 6).",default:3},{key:"ref",type:"Ref<HTMLElement>",description:"The root <section>."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <section>. className and style are merged with the component's own."}],w=[],v={variant:null,size:null},x={lead:"The attributes are on the root, where your `className` lands. The root is `<section>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on: the actions are turned off"],["data-loading","`loading` is on: the main action shows it is busy"]]}]},S={demo:!0,animate:!0},R="npm i motion react react-dom   # React 18 or 19, motion >= 11",E="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",L=`import { Theme } from "./components/_shared/theme";
import { EmptyState } from "./components/empty-state";

<Theme preset="tweensmith" mode="dark">
  <EmptyState
    kind="search"
    title={\`No invoices match “\${query}”\`}
    description="Search looks at the customer, the number and the amount."
    actionLabel="Clear search"
    onAction={() => setQuery("")}
    secondaryLabel="Show all invoices"
    onSecondary={showAll}
  />
</Theme>`,T=[],N=[{path:"empty-state/index.jsx",bytes:10649},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624},{path:"button/index.jsx",bytes:16753}],I=!0,A=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <section>. className and style are merged with the component's own.
 */
export interface EmptyStateProps extends Omit<React.ComponentPropsWithoutRef<"section">, "title" | "description" | "actionLabel" | "secondaryLabel" | "onAction" | "onSecondary" | "actionIcon" | "illustration" | "icon" | "children" | "headingLevel" | "loading" | "disabled" | "demo" | "ref" | "kind" | "seed" | "animate" | "showIllustration" | "framed"> {
  /**
   * Heading: what is empty. Blank draws no heading.
   * @default ""
   */
  title?: React.ReactNode;
  /**
   * One or two sentences of why, and what happens next. Blank draws none.
   * @default ""
   */
  description?: React.ReactNode;
  /**
   * Primary button text. Empty draws no button.
   * @default ""
   */
  actionLabel?: string;
  /**
   * Secondary link-style button text. Empty draws none.
   * @default ""
   */
  secondaryLabel?: string;
  /**
   * (event) => void, primary button. It runs in the click, so it can open a file picker (inputRef.current.click()).
   */
  onAction?: ((event: React.MouseEvent<HTMLButtonElement>) => void);
  /** (event) => void, secondary button. */
  onSecondary?: ((event: React.MouseEvent<HTMLButtonElement>) => void);
  /** Icon inside the primary button. None by default. */
  actionIcon?: React.ReactNode;
  /**
   * Your own art in place of the drawn scene (an <img>, an <svg>, a product mock). Hidden from assistive technology like the drawn scene.
   */
  illustration?: React.ReactNode;
  /** A small icon in a rounded tile in place of the drawn scene, for compact panels. */
  icon?: React.ReactNode;
  /** Extra content under the actions (a hidden file input with a label, a help link, a shortcut hint). */
  children?: React.ReactNode;
  /**
   * Heading element level for the title (1 to 6).
   * @default 3
   */
  headingLevel?: number;
  /**
   * The primary action is running: the button shows a spinner and will not fire again until you clear it.
   * @default false
   */
  loading?: boolean;
  /**
   * Disables both actions.
   * @default false
   */
  disabled?: boolean;
  /**
   * Fill blank title, description and labels with sample copy for the kind, plus the kind's action icon. Gallery only; leave off in real UI.
   * @default false
   */
  demo?: boolean;
  /** The root <section>. */
  ref?: React.Ref<HTMLElement>;
  /**
   * Kind
   * @default "projects"
   */
  kind?: "projects" | "search" | "inbox" | "offline";
  /**
   * Seed
   * @default 3
   */
  seed?: number;
  /**
   * Float
   * @default false
   */
  animate?: boolean;
  /**
   * Illustration
   * @default true
   */
  showIllustration?: boolean;
  /**
   * Framed
   * @default true
   */
  framed?: boolean;
}

/**
 * Empty State. Generated illustration, one sentence of why, and one clear next action.
 * Docs: the \`usage\` field of components/empty-state/meta.json.
 */
export declare function EmptyState(props: EmptyStateProps): React.ReactElement | null;`,j={slug:"empty-state",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the click event of `onAction` and `onSecondary` as React's own, `React.MouseEvent<HTMLButtonElement>`, which is what they always received. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-disabled and data-loading while those props are on, for your own CSS to hook. The framed look (background, corners, edge) is one class strong, so a single class of your own overrides it. The title and the description read their sizes from the theme's type scale (h4 and body), so a retuned scale moves them; with no scale set they look the same."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Empty State."}]},C=[],H=["toast-stack"],M={slug:e,name:t,export:"EmptyState",category:n,categoryName:o,subcategory:a,subcategoryName:s,level:i,platform:r,tier:l,lead:c,description:d,hint:p,usage:u,intents:y,states:h,keyboard:m,screenReader:f,controls:b,presets:g,props:k,exports:w,matrix:v,styling:x,demoProps:S,install:R,theming:E,usageSnippet:L,dependencies:T,files:N,typed:I,types:A,history:j,recipes:C,related:H};export{n as category,o as categoryName,b as controls,M as default,S as demoProps,T as dependencies,d as description,w as exports,N as files,p as hint,j as history,R as install,y as intents,m as keyboard,c as lead,i as level,v as matrix,t as name,r as platform,g as presets,k as props,C as recipes,H as related,f as screenReader,e as slug,h as states,x as styling,a as subcategory,s as subcategoryName,E as theming,l as tier,I as typed,A as types,u as usage,L as usageSnippet};
