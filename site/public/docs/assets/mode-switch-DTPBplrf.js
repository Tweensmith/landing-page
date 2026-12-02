const e="mode-switch",t="Mode Switch",o="forms",s="Forms",n="choices",a="Choices",i="primitive",r="web",h="free",c="2026-11-27",d="The reader's choice of light, dark or their system's setting, drawn as a sun, a moon and a screen and never as words.",l="The thumb travels to the chosen icon on a spring and the sun turns in to meet it. It works out what the choice comes to, light or dark, and tells you, including when the system changes while the choice is System, so you hand one value to your Theme. Give it a storage key and it remembers the choice in the browser and keeps every switch with that key in step, on the page and in other tabs. It can drop the system choice, or become a single button that steps to the next choice.",m="Press an icon or use the arrow keys: the thumb travels and the page drawing follows. Try One button in the panel.",g='Use where the reader chooses how the whole interface looks: a navbar, a footer, a settings page. Keep the mode in your own state and hand it to the Theme: `const [mode, setMode] = useState("dark")`, `<Theme mode={mode}>`, and inside it `<ModeSwitch storageKey="mode" onModeChange={setMode} />`. In a framework with server components that state and the Theme live in a client component. `value`, `defaultValue` and `onChange` are the choice, one of "light", "dark" and "system"; `onModeChange` is what that comes to, "light" or "dark". It is called once when the page is live, before the browser paints, and again on every change, including when the system changes while the choice is System. With `storageKey` the choice is kept in the browser\'s local storage under that name and read when the page is live; every switch with the same key stays in step, on the same page (a desktop and a mobile navbar) and in other tabs. It is written when the choice has changed, so a controlling parent that turns a choice down stores nothing. The switch does the remembering, so it has to be on the page for a stored choice to apply: put it in a layout every page shares. A page built in the browser is in the right mode from its first paint. A page built on a server is drawn in whatever mode your state starts with, and changes once it is live if the stored choice or the system says otherwise. To avoid that change, keep two cookies yourself, the choice (`onChange`) and the mode it came to (`onModeChange`); on the server start your `mode` state from the second and pass the first as `value`. A first visit with the choice on System is still a guess, since a server cannot see the reader\'s system. `system={false}` offers the two modes only (a stored or given "system" is then shown as the mode it comes to, and is still what `onChange` is handed from storage). `cycle` makes it one square button showing the current choice that steps to the next on each press, in the order light, dark, system, for a crowded navbar; the three-icon form shows every choice and is the default. The icons are the kit\'s sun, moon and desktop. There is no text and no option for one: `label` names the control and `labels` names each choice for a screen reader and the tooltip, so translate those. Sizes are Button\'s heights: 34, 42 and 52px; on a phone or a touch screen it is 44 tall at least and each choice is 44 wide. Its corners follow Button\'s (`buttonShape` on the Theme). Do not use it for an on/off setting (use Switch) or for a choice among your own options (use Segmented Control). The attributes and variables you can restyle with are listed under styling.',u=["light and dark mode switch","dark mode toggle with a system option","theme toggle with sun and moon icons","let the user choose light, dark or system","remember the chosen colour mode","one button that toggles dark mode in a navbar","follow the operating system's colour scheme"],y=["default","hover","focus","disabled"],p=[{keys:"Tab",does:"Moves to the chosen icon; the control is one stop."},{keys:"ArrowRight / ArrowDown",does:"Chooses the next mode, wrapping from the last to the first. Left and right swap in a right-to-left page."},{keys:"ArrowLeft / ArrowUp",does:"Chooses the previous mode, wrapping from the first to the last."},{keys:"Home / End",does:"Chooses the first or the last mode."},{keys:"Enter / Space",does:"With `cycle`: steps to the next mode."}],w='A radio group named by `label` ("Colour mode") with one radio per choice, each named by `labels` ("Light", "Dark", "System") and marked checked or not; the icons are hidden from it. Each choice\'s name is also its tooltip. With `cycle` it is one button whose name is the label and the current choice ("Colour mode: Dark"), with the choice alone as its tooltip; after a press the new name is also said through a polite status message, since not every screen reader re-reads a focused button whose name changed. Disabled is announced and skipped by Tab. In forced colours the track keeps an edge and the chosen icon takes the system\'s highlight.',b=[{group:"State",key:"defaultValue",label:"Starts on",type:"select",options:["light","dark","system"],default:"system"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Style",key:"system",label:"System choice",type:"toggle",default:!0},{group:"Style",key:"cycle",label:"One button",type:"toggle",default:!1},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Demo",key:"demo",label:"Page drawing",type:"toggle",default:!1}],f={"Two modes":{system:!1,defaultValue:"dark"},"One button":{cycle:!0,defaultValue:"dark"},Small:{size:"sm"}},k=[{key:"defaultValue",control:{label:"Starts on",group:"State",kind:"select"},options:["light","dark","system"],type:'"light" | "dark" | "system"',default:"system",description:"The choice to start with when you do not control it. A stored choice replaces it once the page is live."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Shown but not usable."},{key:"system",control:{label:"System choice",group:"Style",kind:"toggle"},type:"boolean",default:!0,description:"Offer the system choice. Off leaves light and dark."},{key:"cycle",control:{label:"One button",group:"Style",kind:"toggle"},type:"boolean",default:!1,description:"One button showing the current choice; each press steps to the next."},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md",description:"Height: 34, 42 or 52px. On a phone or touch screen 44 at least, with each choice 44 wide."},{key:"demo",control:{label:"Page drawing",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Adds a drawing of a page that follows the choice. Gallery only."},{key:"value",type:'"light" | "dark" | "system"',description:"The choice, when you control it. Update it in `onChange`."},{key:"onChange",type:'(value: "light" | "dark" | "system", event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLDivElement> | null) => void',description:"Called with the new choice. The event is the click on a choice or the key press on the group, and null when the choice came from storage."},{key:"onModeChange",type:'(mode: "light" | "dark") => void',description:"Called with what the choice comes to: once when the page is live, before the browser paints, then on every change, including a change of the system's setting while the choice is System. Hand it to your Theme's `mode`."},{key:"storageKey",type:"string",description:"Remember the choice in the browser's local storage under this name. Every switch with the same key stays in step, on this page and in other tabs. Left out, nothing is stored."},{key:"label",type:"string",description:"The control's name for a screen reader: \"Colour mode\" when left out, or the Phrasebook's `name`. An `aria-label` of your own replaces it."},{key:"labels",type:"{ name?: string, light?: string, dark?: string, system?: string, buttonName?: string }",description:"Each choice's name, for a screen reader and the tooltip. Defaults: Light, Dark, System; name is the control's own when `label` is not given (Colour mode). buttonName is the one button's name with `cycle`, default \"{name}: {mode}\" ({name} is the label, {mode} the current choice's name). A Theme's Phrasebook can give them too; these win."},{key:"className",type:"string",description:"Class on the root, beside the component's own."},{key:"style",type:"React.CSSProperties",description:"Style on the root. The variables under styling can be set here or on any element above."},{key:"ref",type:"Ref<HTMLElement>",description:"The radio group, or the button with `cycle`."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root."}],v=[],S={variant:null,size:["sm","md","lg"]},T={lead:"Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<div>`; a button with `cycle`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","On","When"],rows:[["data-disabled","the root","`disabled` is on"],["data-checked","each option (not with `cycle`)","the option is the chosen one"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `lg`","`md`"],["data-cycle","present when on","off"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-mode-switch-fill","`--ts-surface2`","The track"],["--ts-mode-switch-line","`--ts-line`","The track's edge"],["--ts-mode-switch-thumb-fill","`--ts-surface` (a lifted grey in dark mode)","The thumb under the chosen icon. Only with three icons, not `cycle`."],["--ts-mode-switch-ink","`--ts-ink2`","Icons at rest"],["--ts-mode-switch-checked-ink","`--ts-ink`","The chosen icon, an icon under the pointer, and the one button's icon"],["--ts-mode-switch-radius","Button's corners (`--ts-radius-button`, else `--ts-radius-md`)","The track's corners; the thumb and options follow, less the inner space"]]}]},C={demo:!0},M="npm i motion react react-dom   # React 18 or 19, motion >= 11",x="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",R=`import { Theme } from "./components/_shared/theme";
import { ModeSwitch } from "./components/mode-switch";
import { useState, type ReactNode } from "react";

// Theme is the kit's own (components/_shared/theme)
export function App({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<"light" | "dark">("dark");
  return (
    <Theme mode={mode} page>
      <header>
        {/* remembers the choice and follows the system while the choice is System */}
        <ModeSwitch storageKey="mode" onModeChange={setMode} />
      </header>
      {children}
    </Theme>
  );
}

{/* a single button for a crowded navbar, light and dark only */}
<ModeSwitch cycle system={false} storageKey="mode" onModeChange={setMode} />

{/* controlled, with your own names for a translated page */}
<ModeSwitch value={choice} onChange={setChoice} onModeChange={setMode}
  label="Farbmodus" labels={{ light: "Hell", dark: "Dunkel", system: "System" }} />`,A=[],E=[{path:"mode-switch/index.jsx",bytes:17070},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6588}],D=!0,N=`import type * as React from "react";

/** Other attributes: Any other attribute (id, aria-*, data-*) goes to the root. */
export interface ModeSwitchProps extends Omit<React.HTMLAttributes<HTMLElement>, "value" | "defaultValue" | "onChange" | "onModeChange" | "storageKey" | "system" | "cycle" | "size" | "disabled" | "label" | "labels" | "demo" | "className" | "style" | "ref"> {
  /** The choice, when you control it. Update it in \`onChange\`. */
  value?: "light" | "dark" | "system";
  /**
   * The choice to start with when you do not control it. A stored choice replaces it once the page is live.
   * @default "system"
   */
  defaultValue?: "light" | "dark" | "system";
  /**
   * Called with the new choice. The event is the click on a choice or the key press on the group, and null when the choice came from storage.
   */
  onChange?: ((value: "light" | "dark" | "system", event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLDivElement> | null) => void);
  /**
   * Called with what the choice comes to: once when the page is live, before the browser paints, then on every change, including a change of the system's setting while the choice is System. Hand it to your Theme's \`mode\`.
   */
  onModeChange?: ((mode: "light" | "dark") => void);
  /**
   * Remember the choice in the browser's local storage under this name. Every switch with the same key stays in step, on this page and in other tabs. Left out, nothing is stored.
   */
  storageKey?: string;
  /**
   * Offer the system choice. Off leaves light and dark.
   * @default true
   */
  system?: boolean;
  /**
   * One button showing the current choice; each press steps to the next.
   * @default false
   */
  cycle?: boolean;
  /**
   * Height: 34, 42 or 52px. On a phone or touch screen 44 at least, with each choice 44 wide.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Shown but not usable.
   * @default false
   */
  disabled?: boolean;
  /**
   * The control's name for a screen reader: "Colour mode" when left out, or the Phrasebook's \`name\`. An \`aria-label\` of your own replaces it.
   */
  label?: string;
  /**
   * Each choice's name, for a screen reader and the tooltip. Defaults: Light, Dark, System; name is the control's own when \`label\` is not given (Colour mode). buttonName is the one button's name with \`cycle\`, default "{name}: {mode}" ({name} is the label, {mode} the current choice's name). A Theme's Phrasebook can give them too; these win.
   */
  labels?: { name?: string; light?: string; dark?: string; system?: string; buttonName?: string };
  /**
   * Adds a drawing of a page that follows the choice. Gallery only.
   * @default false
   */
  demo?: boolean;
  /** Class on the root, beside the component's own. */
  className?: string;
  /** Style on the root. The variables under styling can be set here or on any element above. */
  style?: React.CSSProperties;
  /** The radio group, or the button with \`cycle\`. */
  ref?: React.Ref<HTMLElement>;
}

/**
 * Mode Switch. The reader's choice of light, dark or their system's setting, drawn as a sun, a moon and a screen and never as words.
 * Docs: the \`usage\` field of components/mode-switch/meta.json.
 */
export declare function ModeSwitch(props: ModeSwitchProps): React.ReactElement | null;`,O={slug:"mode-switch",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record's example compiles under strict TypeScript: `children` and the mode's state are typed. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onChange`'s event as what it is: React's click on a choice or React's key press on the group, and null when the choice came from storage. It was typed as the browser's plain Event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The chosen option carries `data-checked` (it was `data-selected`), as every radio set in the kit does, and its colour variable is `--ts-mode-switch-checked-ink` (it was `--ts-mode-switch-selected-ink`). Nothing is released, so the old names are not kept."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Its words are read through the Phrasebook: `labels` still wins, then a Theme's Phrasebook, then the English. The one button's name with `cycle` is one entry, buttonName (\"{name}: {mode}\"). Its restyling attributes and variables moved from the usage text to the record's styling field."},{version:"0.1.0",date:"2026-11-27",kind:"added",summary:"First version of Mode Switch."}]},L=[],P=["segmented-control","switch","radio-group"],H={slug:e,name:t,export:"ModeSwitch",category:o,categoryName:s,subcategory:n,subcategoryName:a,level:i,platform:r,tier:h,added:c,lead:d,description:l,hint:m,usage:g,intents:u,states:y,keyboard:p,screenReader:w,controls:b,presets:f,props:k,exports:v,matrix:S,styling:T,demoProps:C,install:M,theming:x,usageSnippet:R,dependencies:A,files:E,typed:D,types:N,history:O,recipes:L,related:P};export{c as added,o as category,s as categoryName,b as controls,H as default,C as demoProps,A as dependencies,l as description,v as exports,E as files,m as hint,O as history,M as install,u as intents,p as keyboard,d as lead,i as level,S as matrix,t as name,r as platform,f as presets,k as props,L as recipes,P as related,w as screenReader,e as slug,y as states,T as styling,n as subcategory,a as subcategoryName,x as theming,h as tier,D as typed,N as types,g as usage,R as usageSnippet};
