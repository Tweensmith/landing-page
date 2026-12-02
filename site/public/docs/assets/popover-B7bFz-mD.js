const e="popover",t="Popover",o="overlays",n="Overlays",a="popovers",r="Popovers",s="composite",i="web",l="free",p="Small non-modal panel anchored to your own trigger.",d="It takes any content, flips to the other side or slides along its edge before it would leave the viewport, and its arrow keeps pointing at the anchor.",c="Drag the avatar toward an edge: the card flips and the arrow follows.",h="Use for light, dismissable content tied to one element (a profile card, quick settings, a short explanation). Pass `trigger` (your element, or `(props) => <Button {...props} />`) and the content as `children`; give it a `title` or `aria-label`. Control it with `open` / `onOpenChange`, or anchor it to an element you already have with `anchorRef` and open it by state. `placement` and `offset` set where it sits. Escape and outside press close it (`closeOnEscape` / `closeOnOutside`). Don't put forms that need saving in a popover; use a Modal.",g=["popover with a profile card","tooltip card on click","anchored popup panel","hover card for a user"],u=["default","open"],m=[{keys:"Enter / Space",does:"Opens the panel and moves focus to its first control (or the panel), or closes it.",when:"on the trigger"},{keys:"Tab / Shift+Tab",does:"Moves through the panel's controls; Tab from the last continues after the trigger and Shift+Tab from the first returns to it, and the panel stays open (it does not trap focus)."},{keys:"Escape",does:"Closes the panel and returns focus to the trigger.",when:"closeOnEscape"},{keys:"ArrowLeft / ArrowRight / ArrowUp / ArrowDown",does:"Moves the avatar 12px (36px with Shift) so the panel flips and its arrow follows.",when:"the demo stage"}],f='The trigger carries aria-haspopup="dialog", aria-expanded and, while open, aria-controls. The panel is a non-modal dialog named by `title` (its visible heading), else `aria-label`, else the trigger\'s text; the arrow is hidden from assistive technology.',y=[{group:"Placement",key:"placement",label:"Preferred side",type:"select",options:["top","bottom","left","right","top-start","bottom-end"],default:"top"},{group:"Placement",key:"offset",label:"Offset",type:"range",min:4,max:24,step:1,default:12},{group:"Demo",key:"contain",label:"Stay inside the box (demo stage)",type:"toggle",default:!0},{group:"Look",key:"width",label:"Width",type:"range",min:220,max:360,step:10,default:280},{group:"Look",key:"showArrow",label:"Arrow",type:"toggle",default:!0},{group:"Demo",key:"areaHeight",label:"Box height",type:"range",min:300,max:560,step:10,default:400},{group:"Behaviour",key:"defaultOpen",label:"Open on mount",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={"Right side":{placement:"right"},"No arrow":{showArrow:!1}},v=[{key:"placement",control:{label:"Preferred side",group:"Placement",kind:"select"},options:["top","bottom","left","right","top-start","bottom-end"],type:"string",default:"top",description:"Preferred side: top, bottom, left, right, with -start or -end. Flips when there is no room."},{key:"offset",control:{label:"Offset",group:"Placement",kind:"range"},range:{min:4,max:24,step:1},type:"number",default:12,description:"Gap between anchor and panel in px."},{key:"contain",control:{label:"Stay inside the box (demo stage)",group:"Demo",kind:"toggle"},type:"boolean",default:!0},{key:"width",control:{label:"Width",group:"Look",kind:"range"},range:{min:220,max:360,step:10},type:"number | string",default:280,description:"Panel width (px, or any CSS width). Never wider than the viewport less 16px."},{key:"showArrow",control:{label:"Arrow",group:"Look",kind:"toggle"},type:"boolean",default:!0,description:"Arrow pointing at the anchor."},{key:"areaHeight",control:{label:"Box height",group:"Demo",kind:"range"},range:{min:300,max:560,step:10},type:"number",default:400},{key:"defaultOpen",control:{label:"Open on mount",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1,description:"Open on mount when uncontrolled."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"trigger",type:'node | ((props: { ref: (el: HTMLElement | null) => void; id: string; onClick: () => void; disabled?: boolean; open: boolean; "aria-haspopup": "dialog"; "aria-expanded": boolean; "aria-controls"?: string; "data-open"?: string }) => node)',description:"Your trigger: an element (cloned with ref, onClick, id, aria attributes and data-open while open) or (props) => node spreading { ref, id, onClick, disabled, aria-haspopup, aria-expanded, aria-controls, data-open }."},{key:"anchorRef",type:"RefObject<HTMLElement | null>",description:"Anchor to an element you already have instead of a trigger; open it with `open`."},{key:"children",type:"node",description:"The panel's content."},{key:"content",type:"node",description:"Same as children (wins over them)."},{key:"title",type:"string",description:"Visible heading at the top of the panel; also its accessible name. Without it, `aria-label` or the trigger's text names the dialog."},{key:"open",type:"boolean",description:"Controlled open state."},{key:"onOpenChange",type:'(open: boolean, reason: "trigger" | "escape" | "outside") => void',description:'(open: boolean, reason) => void; reason is "trigger", "escape" or "outside".'},{key:"closeOnEscape",type:"boolean",description:"Escape closes it.",default:!0},{key:"closeOnOutside",type:"boolean",description:"A press outside the panel and trigger closes it.",default:!0},{key:"autoFocus",type:"boolean",description:"Move focus into the panel on open ([data-autofocus], else the first control, else the panel).",default:!0},{key:"disabled",type:"boolean",description:"The trigger can't open it.",default:!1},{key:"ref",type:"Ref<HTMLDivElement>",description:"The panel element (null while closed). className, style and other props go to it too."},{key:"portal",type:"boolean | Element | RefObject<Element | null>",description:"Where the panel renders. true: through a portal into document.body, carrying the theme tokens found at the anchor, so an ancestor with overflow:hidden, transform, filter or backdrop-filter can't clip or move it; Tab from the trigger still enters it and Tab from its last control continues after the trigger. false: in place, as before. An element or ref: portaled into that element instead.",default:!0},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-label, aria-labelledby, data-*) goes to the panel, a <div>, and so do className and style, merged with the panel's own."}],w=[],k={variant:null,size:null},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`; the panel, rendered only while open; your `trigger` gets `data-open` too. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","the popover is open"]]}]},O={demo:!0,defaultOpen:!0},R="npm i motion react react-dom   # React 18 or 19, motion >= 11",T="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",P=`import { Theme } from "./components/_shared/theme";
import { Popover } from "./components/popover";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <Popover
    trigger={<Button variant="secondary" label="Maya Chen" />}
    title="Maya Chen"
    placement="bottom"
  >
    <p>Design lead. Usually replies within a day.</p>
    <Button label="Message" onClick={openChat} />
  </Popover>
  
  {/* controlled, with a render-prop trigger */}
  <Popover open={open} onOpenChange={setOpen} aria-label="Filters"
    trigger={(props) => <button {...props}>Filters</button>}>
    <FilterList />
  </Popover>
</Theme>`,A=[],S=[{path:"popover/index.jsx",bytes:18768},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6588},{path:"_shared/overlay.jsx",bytes:20148}],C=!0,E=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-label, aria-labelledby, data-*) goes to the panel, a <div>, and so do className and style, merged with the panel's own.
 */
export interface PopoverProps extends Omit<React.ComponentPropsWithoutRef<"div">, "trigger" | "anchorRef" | "children" | "content" | "title" | "open" | "defaultOpen" | "onOpenChange" | "placement" | "offset" | "width" | "showArrow" | "closeOnEscape" | "closeOnOutside" | "autoFocus" | "disabled" | "ref" | "portal" | "contain" | "areaHeight" | "demo"> {
  /**
   * Your trigger: an element (cloned with ref, onClick, id, aria attributes and data-open while open) or (props) => node spreading { ref, id, onClick, disabled, aria-haspopup, aria-expanded, aria-controls, data-open }.
   */
  trigger?: React.ReactNode | (((props: { ref: ((el: HTMLElement | null) => void); id: string; onClick: (() => void); disabled?: boolean; open: boolean; "aria-haspopup": "dialog"; "aria-expanded": boolean; "aria-controls"?: string; "data-open"?: string }) => React.ReactNode));
  /** Anchor to an element you already have instead of a trigger; open it with \`open\`. */
  anchorRef?: React.RefObject<HTMLElement | null>;
  /** The panel's content. */
  children?: React.ReactNode;
  /** Same as children (wins over them). */
  content?: React.ReactNode;
  /**
   * Visible heading at the top of the panel; also its accessible name. Without it, \`aria-label\` or the trigger's text names the dialog.
   */
  title?: string;
  /** Controlled open state. */
  open?: boolean;
  /**
   * Open on mount when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /** (open: boolean, reason) => void; reason is "trigger", "escape" or "outside". */
  onOpenChange?: ((open: boolean, reason: "trigger" | "escape" | "outside") => void);
  /**
   * Preferred side: top, bottom, left, right, with -start or -end. Flips when there is no room.
   * @default "top"
   */
  placement?: string;
  /**
   * Gap between anchor and panel in px.
   * @default 12
   */
  offset?: number;
  /**
   * Panel width (px, or any CSS width). Never wider than the viewport less 16px.
   * @default 280
   */
  width?: number | string;
  /**
   * Arrow pointing at the anchor.
   * @default true
   */
  showArrow?: boolean;
  /**
   * Escape closes it.
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * A press outside the panel and trigger closes it.
   * @default true
   */
  closeOnOutside?: boolean;
  /**
   * Move focus into the panel on open ([data-autofocus], else the first control, else the panel).
   * @default true
   */
  autoFocus?: boolean;
  /**
   * The trigger can't open it.
   * @default false
   */
  disabled?: boolean;
  /** The panel element (null while closed). className, style and other props go to it too. */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Where the panel renders. true: through a portal into document.body, carrying the theme tokens found at the anchor, so an ancestor with overflow:hidden, transform, filter or backdrop-filter can't clip or move it; Tab from the trigger still enters it and Tab from its last control continues after the trigger. false: in place, as before. An element or ref: portaled into that element instead.
   * @default true
   */
  portal?: boolean | Element | React.RefObject<Element | null>;
  /**
   * Stay inside the box (demo stage)
   * @default true
   */
  contain?: boolean;
  /**
   * Box height
   * @default 400
   */
  areaHeight?: number;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Popover. Small non-modal panel anchored to your own trigger.
 * Docs: the \`usage\` field of components/popover/meta.json.
 */
export declare function Popover(props: PopoverProps): React.ReactElement | null;`,N={slug:"popover",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"changed",summary:"A render-prop `trigger` gets its `ref` as a function that takes any element (it was a ref object typed for a generic element), so `<button {...props}>`, a link and your own component that forwards its ref all compile under strict TypeScript. Spread the props as before; only code that read `props.ref.current` needs to change. An element passed as `trigger` is untouched, and the popover opens, closes and returns focus as before."},{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:`Opening a popover no longer logs React's "unique key" warning in a Next.js development server. The panel carried a second key that did nothing; it opens and closes as before.`},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"An element given as `trigger` from a server component is kept. Next.js's development server hands such an element over in a form the popover did not recognise, and the page failed to hydrate. A trigger given from a client component behaves as before."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The panel and your trigger carry data-open while the popover is open, listed in a styling field, and the body text reads its size and line height from the type scale."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Popover."}]},M=[],j=["tooltip","modal"],D={slug:e,name:t,export:"Popover",category:o,categoryName:n,subcategory:a,subcategoryName:r,level:s,platform:i,tier:l,lead:p,description:d,hint:c,usage:h,intents:g,states:u,keyboard:m,screenReader:f,controls:y,presets:b,props:v,exports:w,matrix:k,styling:x,demoProps:O,install:R,theming:T,usageSnippet:P,dependencies:A,files:S,typed:C,types:E,history:N,recipes:M,related:j};export{o as category,n as categoryName,y as controls,D as default,O as demoProps,A as dependencies,d as description,w as exports,S as files,c as hint,N as history,R as install,g as intents,m as keyboard,p as lead,s as level,k as matrix,t as name,i as platform,b as presets,v as props,M as recipes,j as related,f as screenReader,e as slug,u as states,x as styling,a as subcategory,r as subcategoryName,T as theming,l as tier,C as typed,E as types,h as usage,P as usageSnippet};
