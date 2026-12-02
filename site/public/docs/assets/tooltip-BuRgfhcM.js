const e="tooltip",t="Tooltip",o="overlays",n="Overlays",a="popovers",s="Popovers",r="primitive",i="web",l="free",d="2026-11-21",p="A short hover or focus hint for an icon button, a truncated label or a keyboard shortcut, drawn as a small ink bubble with an arrow and optional keycaps.",h="Inside a TooltipGroup every tooltip shares one bubble: after the first waits its delay, moving to a neighbour slides the same bubble there on a spring, morphs its width to the new label and swaps the text in the direction of travel. Opens at once on keyboard focus; Escape, a press of the trigger or scrolling the trigger away closes it. It flips and shifts to stay 8px inside the viewport with the arrow on the trigger, and renders through the kit's layer so it keeps its trigger's theme and no overflow clips it. The trigger gets the text as its accessible name or description. Built on the @base-ui/react tooltip.",c="Hover one icon, then slide along the row: one bubble glides.",b='Use for a short name or hint on a control that has no room for visible text: an icon button, a truncated file name, a keyboard shortcut. Wrap exactly one element that forwards its ref and spreads props (a native element or a kit component such as Button or Copy Button) and pass `label`; add `shortcut` ("⌘K" or ["⌘", "K"]) to draw keycaps and set aria-keyshortcuts. Wrap a toolbar or a row of icon buttons in `TooltipGroup` so one bubble glides between them. The tooltip is never the only place information lives, never holds a link or a button (use Popover for that), and it does not open on a tap: on touch a long press of about half a second shows it without firing the control, so `label` must still name the control (it becomes the trigger\'s aria-label when the trigger has no name of its own, otherwise its description; force either with `describes`). A disabled native button gets no pointer events, so the tooltip wraps it in an inline span for you; keyboard users cannot reach a disabled button, so put anything they must know in visible text. For a message after an action use Toast Stack; for rich or interactive content use Popover.',u=["tooltip on a single control","hover hint for a button","show the keyboard shortcut on hover","name a control that has no visible text","full text of a truncated label on hover"],f=["default","open"],g=[{keys:"Tab",does:"Focusing the trigger shows its tooltip at once; moving to the next trigger in a TooltipGroup slides the same bubble there."},{keys:"Escape",does:"Hides the tooltip; focus stays on the trigger."},{keys:"Enter / Space",does:"Presses the trigger as usual and hides the tooltip."}],y="When the trigger has no name of its own (an icon button), `label` becomes its aria-label; otherwise the label is tied to it with aria-describedby, as is `description`. A `shortcut` sets aria-keyshortcuts (or joins the description when it cannot be parsed), and the drawn keys are hidden. The bubble has role tooltip; on touch it opens on a long press, not on a tap.",m=[{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"shortcut",label:"Shortcut",type:"text",default:""},{group:"Content",key:"description",label:"Second line",type:"text",default:""},{group:"Placement",key:"placement",label:"Preferred side",type:"select",options:["top","bottom","left","right","top-start","top-end","bottom-start","bottom-end"],default:"top"},{group:"Placement",key:"offset",label:"Gap",type:"range",min:4,max:24,step:1,unit:"px",default:10},{group:"Style",key:"surface",label:"Surface",type:"select",options:["solid","soft"],default:"solid"},{group:"Style",key:"arrow",label:"Arrow",type:"toggle",default:!0},{group:"Style",key:"maxWidth",label:"Max width",type:"range",min:120,max:360,step:10,unit:"px",default:240},{group:"Accessibility",key:"describes",label:"Text becomes",type:"select",options:["auto","label","description"],default:"auto"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={"Soft bubble":{surface:"soft"},"Below, no arrow":{placement:"bottom",arrow:!1}},k=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string | node",default:"",description:"The tooltip text. Empty: the child renders alone and nothing else happens."},{key:"shortcut",control:{label:"Shortcut",group:"Content",kind:"text"},type:"string | string[]",default:"",description:'Keys drawn as keycaps after the label ("⌘⇧K", "Ctrl+S" or ["⌘", "K"]); also set as aria-keyshortcuts when it can be parsed, else read as part of the description. Hidden on touch screens.'},{key:"description",control:{label:"Second line",group:"Content",kind:"text"},type:"string | node",default:"",description:"An optional second line, for the rare tooltip that needs one. Keep the bubble narrow."},{key:"placement",control:{label:"Preferred side",group:"Placement",kind:"select"},options:["top","bottom","left","right","top-start","top-end","bottom-start","bottom-end"],type:'"top" | "bottom" | "left" | "right" | "top-start" | "top-end" | "bottom-start" | "bottom-end"',default:"top"},{key:"offset",control:{label:"Gap",group:"Placement",kind:"range"},range:{min:4,max:24,step:1,unit:"px"},type:"number",default:10},{key:"surface",control:{label:"Surface",group:"Style",kind:"select"},options:["solid","soft"],type:'"solid" | "soft"',default:"solid",description:'How the bubble is drawn: "solid" is an ink bubble with light text, and "soft" is the page surface with ink text, a hairline ring and a ringed arrow.'},{key:"arrow",control:{label:"Arrow",group:"Style",kind:"toggle"},type:"boolean",default:!0},{key:"maxWidth",control:{label:"Max width",group:"Style",kind:"range"},range:{min:120,max:360,step:10,unit:"px"},type:"number",default:240},{key:"describes",control:{label:"Text becomes",group:"Accessibility",kind:"select"},options:["auto","label","description"],type:'"auto" | "label" | "description"',default:"auto",description:"How the text reaches assistive technology. label: becomes the trigger's aria-label. description: linked with aria-describedby to a hidden copy that is always in the DOM. auto: label when the trigger has no name of its own (no text, aria-label or aria-labelledby), else description."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"children",type:"element",description:"Exactly one element that takes a ref and event handlers (a button, a link, a kit component that forwards its ref). Its own props, handlers, ref and aria attributes are kept."},{key:"delay",type:"number",description:"Milliseconds of hover before it opens. Inside a TooltipGroup the group's delay applies unless this is set.",default:500},{key:"closeDelay",type:"number",description:"Milliseconds before it closes after the pointer leaves the trigger and the bubble.",default:0},{key:"open",type:"boolean",description:"Controlled open state. Pass it with onOpenChange; leave undefined to let the tooltip keep its own."},{key:"defaultOpen",type:"boolean",description:"Open on first render when uncontrolled.",default:!1},{key:"onOpenChange",type:'(open: boolean, reason: "hover" | "focus" | "press" | "escape" | "outside" | "scroll" | "touch" | "move" | "disabled" | "imperative" | "none", event?: Event) => void',description:`(open: boolean, reason, event) => void. reason: "hover", "focus", "press", "escape", "outside", "scroll", "touch", or "move" when a TooltipGroup's bubble leaves this trigger for a neighbour.`},{key:"id",type:"string",description:"Id of the hidden description element (the bubble gets `${id}-bubble`). Generated when omitted."},{key:"labels",type:"{ shortcut?: string }",description:'Words the tooltip writes itself, for translation: shortcut ("Shortcut {keys}", said in the description for a shortcut that cannot be written as aria-keyshortcuts). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.'},{key:"ref",type:"Ref<HTMLElement>",description:"Goes to the trigger element (merged with the child's own ref), for focus() or measuring."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*) goes to the bubble, a <div>, and so do className and style, merged with the bubble's own."}],v=[{export:"TooltipGroup",description:"Wrap a toolbar or a row of icon buttons: every Tooltip inside shares one bubble. Once one is open, moving to a neighbour (pointer or Tab) slides the same bubble there with no second delay; leaving every trigger for longer than `grace` makes the next one wait `delay` again. Renders no element of its own.",props:[{key:"children",type:"node",description:"Anything containing Tooltip elements."},{key:"delay",type:"number",description:"Milliseconds of hover before the first tooltip opens.",default:500},{key:"closeDelay",type:"number",description:"Milliseconds before the bubble closes after the pointer leaves.",default:0},{key:"grace",type:"number",description:"Milliseconds the pointer may be outside every trigger before the delay applies again.",default:400},{key:"disabled",type:"boolean",description:"No tooltip in the group opens.",default:!1}],example:""}],x={variant:null,size:null},T={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`; the bubble, rendered only while shown; your child, the trigger, gets `data-open` too. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","the bubble is shown for this trigger (inside a TooltipGroup, the trigger it is at)"]]}]},S={demo:!0},P="npm i motion react react-dom @base-ui/react   # React 18 or 19, motion >= 11",R="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",G=`import { Theme } from "./components/_shared/theme";
import { Tooltip, TooltipGroup } from "./components/tooltip";

<Theme preset="tweensmith" mode="dark">
  <TooltipGroup>
    <div role="group" aria-label="Formatting">
      <Tooltip label="Bold" shortcut="⌘B">
        <button type="button" onClick={toggleBold}><BoldIcon /></button>
      </Tooltip>
      <Tooltip label="Add link" shortcut={["⌘", "K"]}>
        <button type="button" onClick={addLink}><LinkIcon /></button>
      </Tooltip>
    </div>
  </TooltipGroup>
  
  {/* a truncated name: the button keeps its own text, the tooltip becomes its description */}
  <Tooltip label={file.name} placement="bottom-start">
    <button type="button" className="file-name">{file.name}</button>
  </Tooltip>
</Theme>`,C=["@base-ui/react"],A=[{path:"tooltip/index.jsx",bytes:30073},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6588},{path:"_shared/overlay.jsx",bytes:20148}],O=!0,M=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, data-*) goes to the bubble, a <div>, and so do className and style, merged with the bubble's own.
 */
export interface TooltipProps extends Omit<React.ComponentPropsWithoutRef<"div">, "children" | "label" | "shortcut" | "description" | "delay" | "closeDelay" | "open" | "defaultOpen" | "onOpenChange" | "describes" | "id" | "surface" | "labels" | "ref" | "placement" | "offset" | "arrow" | "maxWidth" | "disabled" | "demo"> {
  /**
   * Exactly one element that takes a ref and event handlers (a button, a link, a kit component that forwards its ref). Its own props, handlers, ref and aria attributes are kept.
   */
  children?: React.ReactElement;
  /**
   * The tooltip text. Empty: the child renders alone and nothing else happens.
   * @default ""
   */
  label?: string | React.ReactNode;
  /**
   * Keys drawn as keycaps after the label ("⌘⇧K", "Ctrl+S" or ["⌘", "K"]); also set as aria-keyshortcuts when it can be parsed, else read as part of the description. Hidden on touch screens.
   * @default ""
   */
  shortcut?: string | string[];
  /**
   * An optional second line, for the rare tooltip that needs one. Keep the bubble narrow.
   * @default ""
   */
  description?: string | React.ReactNode;
  /**
   * Milliseconds of hover before it opens. Inside a TooltipGroup the group's delay applies unless this is set.
   * @default 500
   */
  delay?: number;
  /**
   * Milliseconds before it closes after the pointer leaves the trigger and the bubble.
   * @default 0
   */
  closeDelay?: number;
  /** Controlled open state. Pass it with onOpenChange; leave undefined to let the tooltip keep its own. */
  open?: boolean;
  /**
   * Open on first render when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * (open: boolean, reason, event) => void. reason: "hover", "focus", "press", "escape", "outside", "scroll", "touch", or "move" when a TooltipGroup's bubble leaves this trigger for a neighbour.
   */
  onOpenChange?: ((open: boolean, reason: "hover" | "focus" | "press" | "escape" | "outside" | "scroll" | "touch" | "move" | "disabled" | "imperative" | "none", event?: Event) => void);
  /**
   * How the text reaches assistive technology. label: becomes the trigger's aria-label. description: linked with aria-describedby to a hidden copy that is always in the DOM. auto: label when the trigger has no name of its own (no text, aria-label or aria-labelledby), else description.
   * @default "auto"
   */
  describes?: "auto" | "label" | "description";
  /** Id of the hidden description element (the bubble gets \`\${id}-bubble\`). Generated when omitted. */
  id?: string;
  /**
   * How the bubble is drawn: "solid" is an ink bubble with light text, and "soft" is the page surface with ink text, a hairline ring and a ringed arrow.
   * @default "solid"
   */
  surface?: "solid" | "soft";
  /**
   * Words the tooltip writes itself, for translation: shortcut ("Shortcut {keys}", said in the description for a shortcut that cannot be written as aria-keyshortcuts). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.
   */
  labels?: { shortcut?: string };
  /** Goes to the trigger element (merged with the child's own ref), for focus() or measuring. */
  ref?: React.Ref<HTMLElement>;
  /**
   * Preferred side
   * @default "top"
   */
  placement?: "top" | "bottom" | "left" | "right" | "top-start" | "top-end" | "bottom-start" | "bottom-end";
  /**
   * Gap
   * @default 10
   */
  offset?: number;
  /**
   * Arrow
   * @default true
   */
  arrow?: boolean;
  /**
   * Max width
   * @default 240
   */
  maxWidth?: number;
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
 * Tooltip. A short hover or focus hint for an icon button, a truncated label or a keyboard shortcut, drawn as a small ink bubble with an arrow and optional keycaps.
 * Docs: the \`usage\` field of components/tooltip/meta.json.
 */
export declare function Tooltip(props: TooltipProps): React.ReactElement | null;

export interface TooltipGroupProps {
  /** Anything containing Tooltip elements. */
  children?: React.ReactNode;
  /**
   * Milliseconds of hover before the first tooltip opens.
   * @default 500
   */
  delay?: number;
  /**
   * Milliseconds before the bubble closes after the pointer leaves.
   * @default 0
   */
  closeDelay?: number;
  /**
   * Milliseconds the pointer may be outside every trigger before the delay applies again.
   * @default 400
   */
  grace?: number;
  /**
   * No tooltip in the group opens.
   * @default false
   */
  disabled?: boolean;
}

/**
 * Wrap a toolbar or a row of icon buttons: every Tooltip inside shares one bubble. Once one is open, moving to a neighbour (pointer or Tab) slides the same bubble there with no second delay; leaving every trigger for longer than \`grace\` makes the next one wait \`delay\` again. Renders no element of its own.
 */
export declare function TooltipGroup(props: TooltipGroupProps): React.ReactElement | null;`,E={slug:"tooltip",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"An element given as the child from a server component is used as the trigger. Next.js's development server hands such an element over in a form the tooltip did not recognise, and the page failed to hydrate. A child given from a client component behaves as before."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The trigger carries data-open while its bubble is shown (inside a TooltipGroup, only the trigger the bubble is at), listed in a styling field. The words said for a shortcut that cannot be written as aria-keyshortcuts come from a new `labels` prop or a Phrasebook on <Theme>. The bubble's text and description read their sizes from the type scale."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In a right-to-left page the keycaps' small pull toward the bubble's edge is on their outer side, the left."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-21",kind:"added",summary:"First version of Tooltip."}]},N=[],W=["popover","toast-stack","copy-button"],D={slug:e,name:t,export:"Tooltip",category:o,categoryName:n,subcategory:a,subcategoryName:s,level:r,platform:i,tier:l,added:d,lead:p,description:h,hint:c,usage:b,intents:u,states:f,keyboard:g,screenReader:y,controls:m,presets:w,props:k,exports:v,matrix:x,styling:T,demoProps:S,install:P,theming:R,usageSnippet:G,dependencies:C,files:A,typed:O,types:M,history:E,recipes:N,related:W};export{d as added,o as category,n as categoryName,m as controls,D as default,S as demoProps,C as dependencies,h as description,v as exports,A as files,c as hint,E as history,P as install,u as intents,g as keyboard,p as lead,r as level,x as matrix,t as name,i as platform,w as presets,k as props,N as recipes,W as related,y as screenReader,e as slug,f as states,T as styling,a as subcategory,s as subcategoryName,R as theming,l as tier,O as typed,M as types,b as usage,G as usageSnippet};
