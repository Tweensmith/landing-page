const e="liquid-tabs",t="Liquid Tabs",n="navigation",a="Navigation",i="page-navigation",s="Page navigation",o="hero",r="web",d="free",l="Segmented tabs whose indicator behaves like liquid: the leading edge springs ahead, the trailing edge lags, a droplet follows behind, and a goo filter fuses them.",b="",c="Switch tabs. Watch the indicator stretch.",p='Use for 2–6 peer views: dashboard sections, settings panes, pricing period switches, filter modes. Keep labels to one word. Pass `tabs` (labels, or { id, label, icon, disabled, badge }) and own the selection with `value` + `onChange(index, label, id)`, or seed it with `defaultValue`. For real tabs, give each tab a `content` node or pass `renderPanel`, and the component renders the tabpanel; to render panels yourself, pass `panelId` (a function (index, tab) => id, or `panelId` on each tab), give each panel role="tabpanel", that id and aria-labelledby="<id>-tab", and set `showContent={false}`. Colours follow the theme; `accent` overrides the pill. `align="start"` stops it centring itself; `align="stretch"` fills the width with equal tabs.',h=["switch between dashboard sections","settings tabs","segmented control","filter mode switcher","pricing period selector","top navigation tabs"],u=["default","focus","disabled"],g=[{keys:"Tab",does:"Moves focus to the selected tab, skipping the others; Tab again moves to the panel."},{keys:"ArrowLeft / ArrowRight",does:"Moves to the previous or next enabled tab and selects it, wrapping at the ends; disabled tabs are skipped. In right to left the two swap: ArrowLeft moves to the next tab, ArrowRight to the previous one."},{keys:"Home / End",does:"Moves to the first or last enabled tab and selects it."}],m='A tablist named by `ariaLabel` ("Sections" by default); each tab says its label and whether it is selected, and disabled tabs are aria-disabled. The panel is a tabpanel named by its tab, and is itself a Tab stop.',f=[{group:"Liquid",key:"goo",label:"Goo",type:"range",min:0,max:16,step:.5,default:8},{group:"Liquid",key:"droplet",label:"Trailing droplet",type:"toggle",default:!0},{group:"Liquid",key:"lead",label:"Lead stiffness",type:"range",min:60,max:900,step:10,default:520},{group:"Liquid",key:"trail",label:"Trail stiffness",type:"range",min:30,max:600,step:10,default:130},{group:"Liquid",key:"damping",label:"Damping",type:"range",min:8,max:60,step:1,default:26},{group:"Shape",key:"pillRadius",label:"Pill radius",type:"range",min:4,max:30,step:1,unit:"px",default:30},{group:"Shape",key:"padding",label:"Padding",type:"range",min:2,max:14,step:1,unit:"px",default:6},{group:"Colour",key:"accent",label:"Accent",type:"select",options:[{value:"",label:"Theme accent"},{value:"var(--ts-ink)",label:"Ink"},{value:"#6b4dff",label:"Violet"}],default:""},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],y={Mercury:{goo:14,lead:800,trail:70,damping:18},Solid:{goo:0,droplet:!1,lead:400,trail:400},Squircle:{pillRadius:12,accent:"var(--ts-ink)"}},w=[{key:"goo",control:{label:"Goo",group:"Liquid",kind:"range"},range:{min:0,max:16,step:.5},type:"number",default:8},{key:"droplet",control:{label:"Trailing droplet",group:"Liquid",kind:"toggle"},type:"boolean",default:!0},{key:"lead",control:{label:"Lead stiffness",group:"Liquid",kind:"range"},range:{min:60,max:900,step:10},type:"number",default:520},{key:"trail",control:{label:"Trail stiffness",group:"Liquid",kind:"range"},range:{min:30,max:600,step:10},type:"number",default:130},{key:"damping",control:{label:"Damping",group:"Liquid",kind:"range"},range:{min:8,max:60,step:1},type:"number",default:26},{key:"pillRadius",control:{label:"Pill radius",group:"Shape",kind:"range"},range:{min:4,max:30,step:1,unit:"px"},type:"number",default:30},{key:"padding",control:{label:"Padding",group:"Shape",kind:"range"},range:{min:2,max:14,step:1,unit:"px"},type:"number",default:6},{key:"accent",control:{label:"Accent",group:"Colour",kind:"select"},options:["","var(--ts-ink)","#6b4dff"],type:'"" | "var(--ts-ink)" | "#6b4dff"',default:""},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"tabs",type:"Array<string | { id?: string | number; label?: node; icon?: string | node; disabled?: boolean; badge?: node; panelId?: string; content?: node }>",description:"The tabs: plain labels, or { id, label, icon?, disabled?, badge?, panelId?, content? }. icon is an icon name or a node; badge is a short count or node; content is that tab's panel. Empty renders nothing. A tab object's own data-* and aria-* keys go onto its tab button.",default:[]},{key:"value",type:"string | number",description:"Controlled selection: the selected tab's id (or its index). Pass with onChange."},{key:"defaultValue",type:"string | number",description:"Uncontrolled starting tab: an id or index. Defaults to the first enabled tab."},{key:"onChange",type:"(index: number, label: node, id: string | number) => void",description:"(index, label, id) => void when the user picks another tab (click, arrows, Home/End)."},{key:"showContent",type:"boolean",description:"Render the tabpanel under the tabs when there is panel content (renderPanel, a tab's content, or demo). false gives the tab bar alone.",default:!0},{key:"renderPanel",type:"(label: node, index: number, tab: { id?: string | number; label?: node; icon?: string | node; disabled?: boolean; badge?: node; panelId?: string; content?: node }) => node",description:'(label, index, tab) => node: the panel for the selected tab. The component wraps it in role="tabpanel".'},{key:"panelId",type:"string | ((index: number, tab: { id?: string | number; label?: node; icon?: string | node; disabled?: boolean; badge?: node; panelId?: string; content?: node }) => string)",description:`Panels you render yourself: (index, tab) => id of that tab's panel (the tab's own id is that + "-tab"), or one id string for a single panel you swap. A tab's own panelId wins.`},{key:"disabled",type:"boolean | Array<number | string>",description:"true disables every tab; an array of indexes, ids or labels disables those. Disabled tabs are aria-disabled and skipped by the arrow keys.",default:[]},{key:"ariaLabel",type:"string",description:"Accessible name of the tab list.",default:"Sections"},{key:"accentInk",type:"string",description:"Colour of the selected label. Defaults to --ts-accent-ink with the theme accent, and white with a custom accent."},{key:"align",type:"string",description:`"center" | "start" | "end" | "stretch": where the bar and panel sit in the component's box. "stretch" fills the width and gives every tab the same width.`,default:"center"},{key:"ref",type:"Ref<HTMLDivElement>",description:"The root element."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],v=[],k={variant:null,size:null},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is true (every tab disabled)"]]}]},R={demo:!0},T={bg:"var(--ts-bg)",accent:"#6b4dff",theme:"light"},L="npm i motion react react-dom   # React 18 or 19, motion >= 11",q="Hero component: art-directed, carries its own stage colours.",A=`import { LiquidTabs } from "./components/liquid-tabs";

const [tab, setTab] = useState("activity");

<LiquidTabs
  tabs={[
    { id: "overview", label: "Overview", content: <Overview /> },
    { id: "activity", label: "Activity", badge: 3, content: <Activity /> },
    { id: "billing", label: "Billing", disabled: !isOwner, content: <Billing /> },
  ]}
  value={tab}
  onChange={(index, label, id) => setTab(String(id))}
  ariaLabel="Workspace sections"
  align="start"
/>`,N=[],P=[{path:"liquid-tabs/index.jsx",bytes:20060},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/media.js",bytes:1103},{path:"_shared/icons.jsx",bytes:6624}],S=!0,I=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface LiquidTabsProps extends Omit<React.ComponentPropsWithoutRef<"div">, "tabs" | "value" | "defaultValue" | "onChange" | "showContent" | "renderPanel" | "panelId" | "disabled" | "ariaLabel" | "accentInk" | "align" | "ref" | "goo" | "droplet" | "lead" | "trail" | "damping" | "pillRadius" | "padding" | "accent" | "demo"> {
  /**
   * The tabs: plain labels, or { id, label, icon?, disabled?, badge?, panelId?, content? }. icon is an icon name or a node; badge is a short count or node; content is that tab's panel. Empty renders nothing. A tab object's own data-* and aria-* keys go onto its tab button.
   * @default []
   */
  tabs?: Array<string | { id?: string | number; label?: React.ReactNode; icon?: string | React.ReactNode; disabled?: boolean; badge?: React.ReactNode; panelId?: string; content?: React.ReactNode }>;
  /** Controlled selection: the selected tab's id (or its index). Pass with onChange. */
  value?: string | number;
  /** Uncontrolled starting tab: an id or index. Defaults to the first enabled tab. */
  defaultValue?: string | number;
  /** (index, label, id) => void when the user picks another tab (click, arrows, Home/End). */
  onChange?: ((index: number, label: React.ReactNode, id: string | number) => void);
  /**
   * Render the tabpanel under the tabs when there is panel content (renderPanel, a tab's content, or demo). false gives the tab bar alone.
   * @default true
   */
  showContent?: boolean;
  /**
   * (label, index, tab) => node: the panel for the selected tab. The component wraps it in role="tabpanel".
   */
  renderPanel?: ((label: React.ReactNode, index: number, tab: { id?: string | number; label?: React.ReactNode; icon?: string | React.ReactNode; disabled?: boolean; badge?: React.ReactNode; panelId?: string; content?: React.ReactNode }) => React.ReactNode);
  /**
   * Panels you render yourself: (index, tab) => id of that tab's panel (the tab's own id is that + "-tab"), or one id string for a single panel you swap. A tab's own panelId wins.
   */
  panelId?: string | (((index: number, tab: { id?: string | number; label?: React.ReactNode; icon?: string | React.ReactNode; disabled?: boolean; badge?: React.ReactNode; panelId?: string; content?: React.ReactNode }) => string));
  /**
   * true disables every tab; an array of indexes, ids or labels disables those. Disabled tabs are aria-disabled and skipped by the arrow keys.
   * @default []
   */
  disabled?: boolean | Array<number | string>;
  /**
   * Accessible name of the tab list.
   * @default "Sections"
   */
  ariaLabel?: string;
  /**
   * Colour of the selected label. Defaults to --ts-accent-ink with the theme accent, and white with a custom accent.
   */
  accentInk?: string;
  /**
   * "center" | "start" | "end" | "stretch": where the bar and panel sit in the component's box. "stretch" fills the width and gives every tab the same width.
   * @default "center"
   */
  align?: string;
  /** The root element. */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Goo
   * @default 8
   */
  goo?: number;
  /**
   * Trailing droplet
   * @default true
   */
  droplet?: boolean;
  /**
   * Lead stiffness
   * @default 520
   */
  lead?: number;
  /**
   * Trail stiffness
   * @default 130
   */
  trail?: number;
  /**
   * Damping
   * @default 26
   */
  damping?: number;
  /**
   * Pill radius
   * @default 30
   */
  pillRadius?: number;
  /**
   * Padding
   * @default 6
   */
  padding?: number;
  /**
   * Accent
   * @default ""
   */
  accent?: "" | "var(--ts-ink)" | "#6b4dff";
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Liquid Tabs. Segmented tabs whose indicator behaves like liquid: the leading edge springs ahead, the trailing edge lags, a droplet follows behind, and a goo filter fuses them.
 * Docs: the \`usage\` field of components/liquid-tabs/meta.json.
 */
export declare function LiquidTabs(props: LiquidTabsProps): React.ReactElement | null;`,C={slug:"liquid-tabs",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record's example compiles under strict TypeScript: it keeps the id as `setTab(String(id))`, since a tab id may be a number. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"On a server-rendered page opened on a phone, React no longer warns that a style it drew first differs from the server's. The first drawing over server HTML now agrees with the server and the phone layout follows at once; where the bar ends up is the same as before."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-disabled while every tab is disabled, a tab object's own data-* and aria-* keys reach its button, and the root's text colour is a stylesheet rule rather than an inline style, so a class of your own can set it. The record lists what you can restyle in a styling field."},{version:"0.1.0",date:"2026-11-28",kind:"accessibility",summary:"In right to left the arrow keys follow the direction they point (ArrowLeft moves to the next tab), the panel slides in from the side the selection moved toward, and an overflowing rail scrolls the selected tab into view and fades the right edges."},{version:"0.1.0",date:"2026-11-23",kind:"motion",summary:"The pill animates the position and width of its SVG shapes between tabs, because scaling them would distort the rounded caps; the panel moves by transform."},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Liquid Tabs."}]},D=[],j=["tabs","page-header","breadcrumbs"],E={slug:e,name:t,export:"LiquidTabs",category:n,categoryName:a,subcategory:i,subcategoryName:s,level:o,platform:r,tier:d,lead:l,description:b,hint:c,usage:p,intents:h,states:u,keyboard:g,screenReader:m,controls:f,presets:y,props:w,exports:v,matrix:k,styling:x,demoProps:R,stage:T,install:L,theming:q,usageSnippet:A,dependencies:N,files:P,typed:S,types:I,history:C,recipes:D,related:j};export{n as category,a as categoryName,f as controls,E as default,R as demoProps,N as dependencies,b as description,v as exports,P as files,c as hint,C as history,L as install,h as intents,g as keyboard,l as lead,o as level,k as matrix,t as name,r as platform,y as presets,w as props,D as recipes,j as related,m as screenReader,e as slug,T as stage,u as states,x as styling,i as subcategory,s as subcategoryName,q as theming,d as tier,S as typed,I as types,p as usage,A as usageSnippet};
