const e="icon-toolbar",t="Icon Toolbar",o="actions",n="Actions",s="buttons",a="Buttons",i="primitive",r="web",l="free",d="A row of icon buttons with tooltips and toggle states.",c="The first tooltip waits; moving to a neighbour shows its tooltip instantly. role=toolbar with roving focus (arrow keys and Home/End inside, Tab leaves; disabled buttons are skipped). Also exports IconButton.",p="Hover one icon, then slide to its neighbours.",h='Use for groups of compact actions: text editors, canvas tools, card action rows, media controls. Pass `items` (each needs an `id` and a `label`: the label is the tooltip and the accessible name) and `onSelect(id, item, event)`. Mark toggles with `toggle: true` and read their pressed set from `onChange(ids)`; control it with `value`, or seed it with `defaultValue`. Give the toolbar a `label` ("Text formatting") when the page has more than one. With no items it renders nothing.',b=["editor toolbar","toolbar of icon buttons with tooltips","formatting controls bold italic","icon button with tooltip"],u=["default","hover","focus","active","disabled"],g=[{keys:"Tab",does:"Moves focus into the toolbar, onto the last focused button (the first enabled one at first); the toolbar is a single Tab stop."},{keys:"ArrowLeft / ArrowRight",does:"Moves to the previous or next enabled button, wrapping at the ends, and shows its tooltip. In right to left the two swap: ArrowLeft moves to the next button, ArrowRight to the previous one."},{keys:"Home / End",does:"Moves to the first or last enabled button."},{keys:"Enter / Space",does:"Activates the focused button; a toggle flips its pressed state."},{keys:"Escape",does:"Hides the tooltip without moving focus.",when:"a tooltip shows"}],m="A toolbar named by `label` (or aria-label). Each button is named by its item's `label`, and the tooltip is hidden from screen readers so the name is not read twice; toggle items report aria-pressed and shortcuts are exposed as aria-keyshortcuts.",y=[{group:"Buttons",key:"size",label:"Button size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Buttons",key:"shape",label:"Shape",type:"select",options:["square","circle"],default:"square"},{group:"Tooltip",key:"tooltipDelay",label:"First tooltip delay",type:"range",min:0,max:1200,step:10,unit:"ms",default:450},{group:"Tooltip",key:"showShortcuts",label:"Show shortcuts",type:"toggle",default:!0},{group:"Accessibility",key:"label",label:"Toolbar label",type:"text",default:""},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],f={Round:{shape:"circle",size:42},Dense:{size:"sm",tooltipDelay:250}},v=[{key:"size",control:{label:"Button size",group:"Buttons",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg" | number',default:"md",description:"Width and height of each button: sm 30px (a dense panel), md 38px, lg 46px (touch-first and media controls); the bar adds 4px around them. On a phone or a touch screen every button is at least 44px. A number sets it in px exactly."},{key:"shape",control:{label:"Shape",group:"Buttons",kind:"select"},options:["square","circle"],type:'"square" | "circle"',default:"square"},{key:"tooltipDelay",control:{label:"First tooltip delay",group:"Tooltip",kind:"range"},range:{min:0,max:1200,step:10,unit:"ms"},type:"number",default:450},{key:"showShortcuts",control:{label:"Show shortcuts",group:"Tooltip",kind:"toggle"},type:"boolean",default:!0},{key:"label",control:{label:"Toolbar label",group:"Accessibility",kind:"text"},type:"string",default:"",description:"Accessible name of the toolbar (role=toolbar). Not shown."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Disables every button (each item can also set `disabled`)."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"items",type:'Array<{ id: string; label: string; icon: node | string; shortcut?: string; disabled?: boolean; toggle?: boolean; pressed?: boolean; variant?: "ghost" | "solid" } | { sep: true }>',description:'[{ id, label, icon, shortcut?, disabled?, toggle?, pressed?, variant? } | { sep: true }]. `icon` is a React node or a built-in icon name ("bold", "link"…). `pressed` (boolean) controls that one toggle directly. An item\'s own `data-*` and `aria-*` keys go onto its button (or its separator).',default:[]},{key:"onSelect",type:'(id: string, item: { id: string; label: string; icon: node | string; shortcut?: string; disabled?: boolean; toggle?: boolean; pressed?: boolean; variant?: "ghost" | "solid" }, event: React.MouseEvent<HTMLButtonElement>) => void',description:"(id, item, event) => void. Called when a button is activated by click, Enter or Space. Not called for disabled buttons."},{key:"value",type:"string[]",description:"Controlled: ids of the toggle items that are pressed. Pair with onChange."},{key:"defaultValue",type:"string[]",description:"Pressed toggle ids on first render when uncontrolled.",default:[]},{key:"onChange",type:'(ids: Array<string>, change: { id: string; pressed: boolean; item: { id: string; label: string; icon: node | string; shortcut?: string; disabled?: boolean; toggle?: boolean; pressed?: boolean; variant?: "ghost" | "solid" } }) => void',description:"(ids, { id, pressed, item }) => void. Called when a toggle item flips."},{key:"onAction",type:"(id: string) => void",description:"Old handler, (id) => void. Still called; prefer onSelect."},{key:"...rest",type:"attributes",description:"Other attributes (id, aria-*, data-*) go to the toolbar root <div>; className and style too."},{key:"ref",type:"Ref<HTMLDivElement>",description:"Forwarded to the toolbar root <div>."}],w=[],k={variant:null,size:["sm","md","lg"]},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"]]}]},T={demo:!0},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",A="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",R=`import { IconToolbar } from "./components/icon-toolbar";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [marks, setMarks] = useState<string[]>([]);

<IconToolbar
  label="Text formatting"
  items={[
    { id: "bold", label: "Bold", icon: "bold", shortcut: "⌘B", toggle: true },
    { id: "italic", label: "Italic", icon: "italic", toggle: true },
    { sep: true },
    { id: "link", label: "Add link", icon: <LinkIcon />, disabled: !selection },
  ]}
  value={marks}
  onChange={setMarks}
  onSelect={(id) => id === "link" && openLinkDialog()}
/>`,E=[],D=[{path:"icon-toolbar/index.jsx",bytes:10813},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624}],C=!0,I=`import type * as React from "react";

/**
 * Other attributes: Other attributes (id, aria-*, data-*) go to the toolbar root <div>; className and style too.
 */
export interface IconToolbarProps extends Omit<React.ComponentPropsWithoutRef<"div">, "items" | "onSelect" | "value" | "defaultValue" | "onChange" | "onAction" | "label" | "disabled" | "size" | "ref" | "shape" | "tooltipDelay" | "showShortcuts" | "demo"> {
  /**
   * [{ id, label, icon, shortcut?, disabled?, toggle?, pressed?, variant? } | { sep: true }]. \`icon\` is a React node or a built-in icon name ("bold", "link"…). \`pressed\` (boolean) controls that one toggle directly. An item's own \`data-*\` and \`aria-*\` keys go onto its button (or its separator).
   * @default []
   */
  items?: Array<{ id: string; label: string; icon: React.ReactNode | string; shortcut?: string; disabled?: boolean; toggle?: boolean; pressed?: boolean; variant?: "ghost" | "solid" } | { sep: true }>;
  /**
   * (id, item, event) => void. Called when a button is activated by click, Enter or Space. Not called for disabled buttons.
   */
  onSelect?: ((id: string, item: { id: string; label: string; icon: React.ReactNode | string; shortcut?: string; disabled?: boolean; toggle?: boolean; pressed?: boolean; variant?: "ghost" | "solid" }, event: React.MouseEvent<HTMLButtonElement>) => void);
  /** Controlled: ids of the toggle items that are pressed. Pair with onChange. */
  value?: string[];
  /**
   * Pressed toggle ids on first render when uncontrolled.
   * @default []
   */
  defaultValue?: string[];
  /** (ids, { id, pressed, item }) => void. Called when a toggle item flips. */
  onChange?: ((ids: Array<string>, change: { id: string; pressed: boolean; item: { id: string; label: string; icon: React.ReactNode | string; shortcut?: string; disabled?: boolean; toggle?: boolean; pressed?: boolean; variant?: "ghost" | "solid" } }) => void);
  /** Old handler, (id) => void. Still called; prefer onSelect. */
  onAction?: ((id: string) => void);
  /**
   * Accessible name of the toolbar (role=toolbar). Not shown.
   * @default ""
   */
  label?: string;
  /**
   * Disables every button (each item can also set \`disabled\`).
   * @default false
   */
  disabled?: boolean;
  /**
   * Width and height of each button: sm 30px (a dense panel), md 38px, lg 46px (touch-first and media controls); the bar adds 4px around them. On a phone or a touch screen every button is at least 44px. A number sets it in px exactly.
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | number;
  /** Forwarded to the toolbar root <div>. */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Shape
   * @default "square"
   */
  shape?: "square" | "circle";
  /**
   * First tooltip delay
   * @default 450
   */
  tooltipDelay?: number;
  /**
   * Show shortcuts
   * @default true
   */
  showShortcuts?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Icon Toolbar. A row of icon buttons with tooltips and toggle states.
 * Docs: the \`usage\` field of components/icon-toolbar/meta.json.
 */
export declare function IconToolbar(props: IconToolbarProps): React.ReactElement | null;`,N={slug:"icon-toolbar",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record's example compiles under strict TypeScript: its state is `useState<string[]>([])`. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onSelect`'s event as React's own, `React.MouseEvent<HTMLButtonElement>`, which is what it always received. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The toolbar root carries data-disabled while disabled, an item's own data-* and aria-* keys reach its button, and the record lists what you can restyle in a styling field."},{version:"0.1.0",date:"2026-11-28",kind:"accessibility",summary:"In right to left the arrow keys follow the direction they point: ArrowLeft moves to the next button and ArrowRight to the previous one."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-24",kind:"fixed",summary:"Enter activates a button while its tooltip is showing. The key press was taken for a finger peeking at the tooltip and did nothing once the tooltip had appeared, about half a second after focus; Space already worked. A long press on a touch screen still only shows the tooltip."},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Icon Toolbar."}]},M=[],B=["button-group","copy-button","button"],z={slug:e,name:t,export:"IconToolbar",category:o,categoryName:n,subcategory:s,subcategoryName:a,level:i,platform:r,tier:l,lead:d,description:c,hint:p,usage:h,intents:b,states:u,keyboard:g,screenReader:m,controls:y,presets:f,props:v,exports:w,matrix:k,styling:x,demoProps:T,install:S,theming:A,usageSnippet:R,dependencies:E,files:D,typed:C,types:I,history:N,recipes:M,related:B};export{o as category,n as categoryName,y as controls,z as default,T as demoProps,E as dependencies,c as description,w as exports,D as files,p as hint,N as history,S as install,b as intents,g as keyboard,d as lead,i as level,k as matrix,t as name,r as platform,f as presets,v as props,M as recipes,B as related,m as screenReader,e as slug,u as states,x as styling,s as subcategory,a as subcategoryName,A as theming,l as tier,C as typed,I as types,h as usage,R as usageSnippet};
