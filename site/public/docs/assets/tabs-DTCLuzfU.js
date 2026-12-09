const e="tabs",t="Tabs",a="navigation",n="Navigation",i="page-navigation",s="Page navigation",o="primitive",l="web",r="free",d="2026-11-22",c="Everyday tabs for sections of one page or panel that share a place: Overview / Activity / Files / Settings, Details / Reviews.",b="One section shows at a time and its tab says which. One measured indicator for the whole list travels to the selected tab on two edge springs, so it stretches in the direction of travel and settles; a faint surface follows the pointer under the hovered tab. The new panel comes in from the side you moved toward while the old one leaves the other way, and the panel area's height springs to the new panel. Three surfaces (an underline, a pill, a boxed tray), three sizes with Button's heights, icons and count badges, vertical lists, a scrolling list with edge fades when the tabs do not fit, and tabs as links for routes. The full WAI-ARIA tabs pattern on native buttons: roving focus, arrow keys, Home / End, automatic or manual activation.",h="Click a tab, or Tab into the list and use the arrow keys: the indicator stretches as it travels and the panel follows from that side.",p='Use for two to about eight sections of one page or panel that share a place (Overview / Activity / Settings, Details / Reviews), when only one section needs to be seen at a time. Pass `tabs` (strings, or { id, label, icon?, badge?, disabled?, title?, href?, content?, ariaLabel?, panelId? }) and either `value` + `onChange(id, tab, event)` or `defaultValue` (left out: the first enabled tab). Panels: give each tab a `content` node, or pass `renderPanel(tab)` (or `children` as a function of the tab); the component renders the tabpanels, keeps only the selected one in the DOM, and animates between them. Set `keepMounted` when a panel holds a form that must keep what was typed. To draw panels yourself, pass no content and a `panelId` function (tab, index) => id: each tab gets aria-controls=<id> and the id <id>-tab, so your panel takes role="tabpanel", that id and aria-labelledby="<id>-tab". Give every list an accessible name with `label` (or aria-label / aria-labelledby); it is required when a page has more than one tablist. Tabs with `href` render as links in a nav, the selected one with aria-current="page", and no panels: use that shape when each tab is its own route, and keep `value` in step with the route. `surface` is "line" (an underline on a hairline), "pill" (a filled accent pill) or "boxed" (a quiet tray with a raised thumb). `activation="manual"` makes the arrow keys move focus only, with Enter or Space selecting, for panels that are slow to render. `fullWidth` shares the width equally; otherwise the list hugs its tabs and scrolls sideways inside itself when they do not fit. `orientation="vertical"` puts the list beside the panel; in a container narrower than 520px it falls back to horizontal. Do not use it to choose a value in a form (use Segmented Control) or to move between pages of an app (use Navbar or Sidebar); Liquid Tabs is the showpiece version of this for a landing page, Tabs is the everyday one.',u=["tabs to switch between sections of a page","tab bar with overview activity and settings panels","tabbed panel for details and reviews","underline tabs with a sliding indicator","vertical tabs beside a settings panel","route tabs as links across the top of an app page"],g=["default","hover","focus","active","disabled"],f=[{keys:"Tab",does:"Moves focus to the selected tab, skipping the others; Tab again moves to the panel."},{keys:"ArrowLeft / ArrowRight",does:"Moves to the previous or next enabled tab and selects it, wrapping at the ends; disabled tabs are skipped.",when:"horizontal, activation auto"},{keys:"ArrowLeft / ArrowRight",does:"Moves focus to the previous or next enabled tab without selecting it.",when:"horizontal, activation manual"},{keys:"ArrowUp / ArrowDown",does:"Moves to the previous or next enabled tab, selecting it when activation is auto.",when:"vertical"},{keys:"Home / End",does:"Moves to the first or last enabled tab, selecting it when activation is auto."},{keys:"Enter / Space",does:"Selects the focused tab.",when:"activation manual"}],m='A tablist named by `label` (or aria-label / aria-labelledby) with aria-orientation; each tab says its label, whether it is selected, and aria-disabled when it is disabled. The panel is a tabpanel named by its tab. With `href` tabs it is a nav of links instead, the current one marked aria-current="page".',y=[{group:"Content",key:"label",label:"Accessible name",type:"text",default:""},{group:"Style",key:"surface",label:"Surface",type:"select",options:["line","pill","boxed"],default:"line"},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"orientation",label:"Orientation",type:"select",options:["horizontal","vertical"],default:"horizontal"},{group:"Style",key:"fullWidth",label:"Full width",type:"toggle",default:!1},{group:"Behaviour",key:"activation",label:"Activation",type:"select",options:["auto","manual"],default:"auto"},{group:"Behaviour",key:"keepMounted",label:"Keep visited panels mounted",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],v={Pill:{surface:"pill"},Boxed:{surface:"boxed",size:"sm"},Vertical:{orientation:"vertical"},"Full width":{fullWidth:!0}},w=[{key:"label",control:{label:"Accessible name",group:"Content",kind:"text"},type:"string",default:""},{key:"surface",control:{label:"Surface",group:"Style",kind:"select"},options:["line","pill","boxed"],type:'"line" | "pill" | "boxed"',default:"line"},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"orientation",control:{label:"Orientation",group:"Style",kind:"select"},options:["horizontal","vertical"],type:'"horizontal" | "vertical"',default:"horizontal"},{key:"fullWidth",control:{label:"Full width",group:"Style",kind:"toggle"},type:"boolean",default:!1},{key:"activation",control:{label:"Activation",group:"Behaviour",kind:"select"},options:["auto","manual"],type:'"auto" | "manual"',default:"auto"},{key:"keepMounted",control:{label:"Keep visited panels mounted",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"tabs",type:"Array<string | number | { id?: string | number; label?: node; icon?: string | node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }>",description:"Strings (id and label), or { id, label, icon?, badge?, disabled?, title?, href?, content?, ariaLabel?, panelId? }. icon is an icon name or a node; badge is a short count or word after the label, in tabular figures; title is a tooltip (say why a tab is disabled); href makes every tab a link; content is the tab's panel. No tabs renders nothing. A tab object's own data-* and aria-* keys go onto its tab (button or link).",default:[]},{key:"value",type:"string | number | null",description:"Controlled selected tab id. Pass it with onChange and the list shows exactly this; null selects nothing."},{key:"defaultValue",type:"string | number | null",description:"Starting tab id when uncontrolled. Left out, the first enabled tab."},{key:"onChange",type:"(id: string | number, tab: string | number | { id?: string | number; label?: node; icon?: string | node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }, event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLDivElement>) => void",description:"(id, tab, event) => void when a tab is selected by a click, a tap, an arrow key (activation auto), Home / End, or Enter / Space (activation manual). tab is the object or string you passed. Selecting the selected tab fires nothing. A tab with href is a link, and its click is then the link's."},{key:"renderPanel",type:"(tab: { id?: string | number; label?: node; icon?: string | node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }) => node",description:"(tab) => node: the panel for a tab that has no `content`. tab is the normalised object ({ id, label, ...yours })."},{key:"children",type:"(tab: { id?: string | number; label?: node; icon?: string | node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }) => node",description:"(tab) => node, the same as renderPanel. Other children are ignored."},{key:"panelId",type:"(tab: { id?: string | number; label?: node; icon?: string | node; badge?: node; disabled?: boolean; title?: string; href?: string; content?: node; ariaLabel?: string; panelId?: string }, index: number) => string",description:"(tab, index) => id, for panels you render yourself: the tab gets aria-controls=<id> and the id <id>-tab. A tab's own `panelId` field wins."},{key:"maxWidth",type:"number",description:"Caps the width in pixels; 0 fills the container.",default:0},{key:"linkAs",type:"component",description:"The component tabs with `href` render as (your router's link), in place of <a>. It receives href, className, aria-current, aria-disabled, onClick and the tab's content. Left out, the Theme's `link` setting, else <a>."},{key:"ref",type:"Ref<HTMLDivElement>",description:"The tablist element (the link list in link mode). ref.current.focus() focuses the selected tab, else the first enabled one."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],k=[],R={variant:null,size:["sm","md","lg"]},S={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `md` `lg`","never; md by default"],["data-surface","`line` `pill` `boxed`","never; line by default"]]}]},x={demo:!0},T="npm i motion react react-dom   # React 18 or 19, motion >= 11",A="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",N=`import { Tabs } from "./components/tabs";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [section, setSection] = useState("details");

<Tabs
  label="Product"
  value={section}
  onChange={(id) => setSection(String(id))}
  tabs={[
    { id: "details", label: "Details", content: <ProductDetails /> },
    { id: "reviews", label: "Reviews", badge: reviews.length, content: <ReviewList reviews={reviews} /> },
    { id: "shipping", label: "Shipping", content: <ShippingInfo /> },
  ]}
/>`,L=[],I=[{path:"tabs/index.jsx",bytes:41664},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624}],z=!0,E=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface TabsProps extends Omit<React.ComponentPropsWithoutRef<"div">, "tabs" | "value" | "defaultValue" | "onChange" | "renderPanel" | "children" | "panelId" | "maxWidth" | "linkAs" | "ref" | "label" | "surface" | "size" | "orientation" | "fullWidth" | "activation" | "keepMounted" | "disabled" | "demo"> {
  /**
   * Strings (id and label), or { id, label, icon?, badge?, disabled?, title?, href?, content?, ariaLabel?, panelId? }. icon is an icon name or a node; badge is a short count or word after the label, in tabular figures; title is a tooltip (say why a tab is disabled); href makes every tab a link; content is the tab's panel. No tabs renders nothing. A tab object's own data-* and aria-* keys go onto its tab (button or link).
   * @default []
   */
  tabs?: Array<string | number | { id?: string | number; label?: React.ReactNode; icon?: string | React.ReactNode; badge?: React.ReactNode; disabled?: boolean; title?: string; href?: string; content?: React.ReactNode; ariaLabel?: string; panelId?: string }>;
  /**
   * Controlled selected tab id. Pass it with onChange and the list shows exactly this; null selects nothing.
   */
  value?: string | number | null;
  /** Starting tab id when uncontrolled. Left out, the first enabled tab. */
  defaultValue?: string | number | null;
  /**
   * (id, tab, event) => void when a tab is selected by a click, a tap, an arrow key (activation auto), Home / End, or Enter / Space (activation manual). tab is the object or string you passed. Selecting the selected tab fires nothing. A tab with href is a link, and its click is then the link's.
   */
  onChange?: ((id: string | number, tab: string | number | { id?: string | number; label?: React.ReactNode; icon?: string | React.ReactNode; badge?: React.ReactNode; disabled?: boolean; title?: string; href?: string; content?: React.ReactNode; ariaLabel?: string; panelId?: string }, event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLDivElement>) => void);
  /**
   * (tab) => node: the panel for a tab that has no \`content\`. tab is the normalised object ({ id, label, ...yours }).
   */
  renderPanel?: ((tab: { id?: string | number; label?: React.ReactNode; icon?: string | React.ReactNode; badge?: React.ReactNode; disabled?: boolean; title?: string; href?: string; content?: React.ReactNode; ariaLabel?: string; panelId?: string }) => React.ReactNode);
  /** (tab) => node, the same as renderPanel. Other children are ignored. */
  children?: ((tab: { id?: string | number; label?: React.ReactNode; icon?: string | React.ReactNode; badge?: React.ReactNode; disabled?: boolean; title?: string; href?: string; content?: React.ReactNode; ariaLabel?: string; panelId?: string }) => React.ReactNode);
  /**
   * (tab, index) => id, for panels you render yourself: the tab gets aria-controls=<id> and the id <id>-tab. A tab's own \`panelId\` field wins.
   */
  panelId?: ((tab: { id?: string | number; label?: React.ReactNode; icon?: string | React.ReactNode; badge?: React.ReactNode; disabled?: boolean; title?: string; href?: string; content?: React.ReactNode; ariaLabel?: string; panelId?: string }, index: number) => string);
  /**
   * Caps the width in pixels; 0 fills the container.
   * @default 0
   */
  maxWidth?: number;
  /**
   * The component tabs with \`href\` render as (your router's link), in place of <a>. It receives href, className, aria-current, aria-disabled, onClick and the tab's content. Left out, the Theme's \`link\` setting, else <a>.
   */
  linkAs?: React.ElementType;
  /**
   * The tablist element (the link list in link mode). ref.current.focus() focuses the selected tab, else the first enabled one.
   */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Accessible name
   * @default ""
   */
  label?: string;
  /**
   * Surface
   * @default "line"
   */
  surface?: "line" | "pill" | "boxed";
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Orientation
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * Full width
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Activation
   * @default "auto"
   */
  activation?: "auto" | "manual";
  /**
   * Keep visited panels mounted
   * @default false
   */
  keepMounted?: boolean;
  /**
   * Disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Tabs. Everyday tabs for sections of one page or panel that share a place: Overview / Activity / Files / Settings, Details / Reviews.
 * Docs: the \`usage\` field of components/tabs/meta.json.
 */
export declare function Tabs(props: TabsProps): React.ReactElement | null;`,C={slug:"tabs",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record's example compiles under strict TypeScript: it keeps the id as `setSection(String(id))`, since a tab id may be a number. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onChange`'s event as React's own: the click on a tab or the key press on the tab list, and says that a tab with `href` is a link whose click it then is. It was typed with the browser's events. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"data-disabled on the root is written with no value while disabled (it was \"true\"), tabs with href are drawn with `linkAs` or the Theme's link component when one is set, a tab object's own data-* and aria-* keys reach its tab, and the record lists what you can restyle in a styling field."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-22",kind:"added",summary:"First version of Tabs."}]},M=[],P=["segmented-control","section-nav","liquid-tabs"],D={slug:e,name:t,export:"Tabs",category:a,categoryName:n,subcategory:i,subcategoryName:s,level:o,platform:l,tier:r,added:d,lead:c,description:b,hint:h,usage:p,intents:u,states:g,keyboard:f,screenReader:m,controls:y,presets:v,props:w,exports:k,matrix:R,styling:S,demoProps:x,install:T,theming:A,usageSnippet:N,dependencies:L,files:I,typed:z,types:E,history:C,recipes:M,related:P};export{d as added,a as category,n as categoryName,y as controls,D as default,x as demoProps,L as dependencies,b as description,k as exports,I as files,h as hint,C as history,T as install,u as intents,f as keyboard,c as lead,o as level,R as matrix,t as name,l as platform,v as presets,w as props,M as recipes,P as related,m as screenReader,e as slug,g as states,S as styling,i as subcategory,s as subcategoryName,A as theming,r as tier,z as typed,E as types,p as usage,N as usageSnippet};
