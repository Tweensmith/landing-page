const e="segmented-control",t="Segmented Control",n="forms",o="Forms",a="choices",s="Choices",r="primitive",l="web",i="free",d="2026-11-21",h="Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.",c="One thumb sits under the selected segment and travels on two edge springs, stretching in the direction of travel while each label's weight and colour follow it. The thumb can be grabbed and dragged; it previews the segment under it and snaps to the nearest enabled one on release, carrying the release velocity, so a flick selects the neighbour. Built on native radios under one name, so arrow keys, Tab, form submit and reset work. A toggle button group with exactly one choice.",u="Click a segment, use the arrow keys, or grab the thumb and drag it; flick it toward a neighbour.",g="Use for two to five short options that change a view or a setting in place (Monthly / Yearly, List / Board / Calendar). Pass `options` (strings, or { value, label, icon, count, disabled, ariaLabel }), a `label` (the group's accessible name; `showLabel` shows it above; or `aria-label`, and `aria-describedby` for extra help text), and either `value` + `onChange(value, option, event)` or `defaultValue`. With no `defaultValue` it starts on the first enabled option; pass `null` to start with nothing selected (then `required` blocks a form submit). In a <form> set `name` and the value submits like a radio group; reset returns to the starting value. `fill` stretches it to its container with equal segments (long labels truncate and keep their full text as the accessible name and a title); without `fill` it hugs its content and scrolls sideways inside itself when the options do not fit. `iconOnly` hides the labels visually and keeps them as accessible names (tooltips are yours to add). `onPreview(value | null)` reports the segment under a drag before release. `tone=\"accent\"` puts the thumb in the accent colour; the default neutral thumb matches the chart cards' small toggle. Do not use it to move between sections of a page: that is Tabs (Liquid Tabs is the showpiece version for a landing page). When each option needs a sentence of explanation, use Choice Cards (or a radio group); for an on/off setting use Switch.",m=["switch between monthly and yearly","toggle between list board and calendar view","day week month switcher","segmented toggle button group with one choice","pick one of a few short options inline in a form","view switcher above a list"],p=["default","hover","focus","active","disabled","error"],b=[{keys:"Tab",does:"Moves to the selected segment; the control is one stop."},{keys:"ArrowRight / ArrowDown",does:"Selects the next enabled segment, wrapping from the last to the first. Right to left, ArrowRight selects the previous one."},{keys:"ArrowLeft / ArrowUp",does:"Selects the previous enabled segment, wrapping from the first to the last. Right to left, ArrowLeft selects the next one."},{keys:"Home / End",does:"Selects the first or last enabled segment."}],y="A radiogroup named by `label` (or `aria-label`); each segment is a radio named by its label and count (by `ariaLabel`, or the label text, when `iconOnly`) that says whether it is checked. With `error` the group is marked invalid and the message is read as its description.",f=[{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"showLabel",label:"Show label above",type:"toggle",default:!1},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"fill",label:"Fill the width",type:"toggle",default:!1},{group:"Style",key:"iconOnly",label:"Icons only",type:"toggle",default:!1},{group:"Style",key:"shape",label:"Shape",type:"select",options:["rounded","pill"],default:"rounded"},{group:"Style",key:"tone",label:"Thumb",type:"select",options:["neutral","accent"],default:"neutral"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"readOnly",label:"Read only",type:"toggle",default:!1},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={"Full width":{fill:!0},"Accent thumb":{tone:"accent"},Pill:{shape:"pill",size:"sm"}},v=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:""},{key:"showLabel",control:{label:"Show label above",group:"Content",kind:"toggle"},type:"boolean",default:!1},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"fill",control:{label:"Fill the width",group:"Style",kind:"toggle"},type:"boolean",default:!1},{key:"iconOnly",control:{label:"Icons only",group:"Style",kind:"toggle"},type:"boolean",default:!1},{key:"shape",control:{label:"Shape",group:"Style",kind:"select"},options:["rounded","pill"],type:'"rounded" | "pill"',default:"rounded"},{key:"tone",control:{label:"Thumb",group:"Style",kind:"select"},options:["neutral","accent"],type:'"neutral" | "accent"',default:"neutral"},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"readOnly",control:{label:"Read only",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"options",type:"Array<string | number | { value: string | number; label?: node; icon?: string | element; count?: number; disabled?: boolean; ariaLabel?: string }>",description:"Strings (value and label), or { value, label, icon?, count?, disabled?, ariaLabel? }. icon is an icon name or a node; count is a small number after the label in tabular figures. An option's own data-* and aria-* keys go onto its radio. No options renders nothing.",default:[]},{key:"value",type:"string | number | null",description:"Controlled value. Pass it with onChange and the control shows exactly this; null shows no selection."},{key:"defaultValue",type:"string | number | null",description:"Starting value when uncontrolled, and what a form reset returns to. Left out, the first enabled option; null starts with nothing selected."},{key:"onChange",type:"(value: string | number, option: string | number | { value: string | number; label?: node; icon?: string | element; count?: number; disabled?: boolean; ariaLabel?: string }, event: PointerEvent | React.KeyboardEvent<HTMLDivElement> | React.ChangeEvent<HTMLInputElement> | null) => void",description:"(value, option, event) => void, once per change: on a click, an arrow key, the release of a drag, or a form reset. The event is the browser's own pointer event for a click or a drag, React's for an arrow key or a choice made through a screen reader, and null on a form reset. A click on the selected segment and a drag that returns to it fire nothing."},{key:"onPreview",type:"(value: string | number | null) => void",description:"(value | null) => void while a drag is held: the segment under the thumb, then null when the drag ends or is cancelled."},{key:"name",type:"string",description:"Form field name for the radios. Left out, each control gets its own generated name, so two controls never share one."},{key:"id",type:"string",description:"Id of the radiogroup element."},{key:"error",type:"string",description:"An error you already have, shown under the control and announced; the track gets the danger ring."},{key:"ref",type:"Ref<HTMLDivElement>",description:"The root element. ref.current.focus() focuses the selected segment (else the first enabled one)."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],k=[],S={variant:null,size:["sm","md","lg"]},x={lead:"Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","On","When"],rows:[["data-disabled","the root","`disabled` is on"],["data-invalid","the root","`error` holds a message"],["data-readonly","the root","`readOnly` is on"],["data-checked","each segment","the segment is the chosen one"],["data-disabled","each segment","the segment cannot be chosen (its option's `disabled`, or the whole control's)"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `md` `lg`","never; md by default"],["data-shape","`rounded` `pill`","never; rounded by default"],["data-tone","`neutral` `accent`","never; neutral by default"],["data-fill","present when on","off"]]}]},R={demo:!0},C="npm i motion react react-dom   # React 18 or 19, motion >= 11",T="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",L=`import { SegmentedControl } from "./components/segmented-control";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [view, setView] = useState("board");

<SegmentedControl
  label="View"
  name="view"
  options={[
    { value: "list", label: "List", icon: "menu" },
    { value: "board", label: "Board", icon: "grid", count: 18 },
    { value: "calendar", label: "Calendar", icon: "calendar" },
  ]}
  value={view}
  onChange={(v) => setView(String(v))}
/>`,A=[],E=[{path:"segmented-control/index.jsx",bytes:32059},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624}],O=!0,P=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface SegmentedControlProps extends Omit<React.ComponentPropsWithoutRef<"div">, "options" | "value" | "defaultValue" | "onChange" | "onPreview" | "name" | "id" | "error" | "ref" | "label" | "showLabel" | "size" | "fill" | "iconOnly" | "shape" | "tone" | "disabled" | "readOnly" | "required" | "demo"> {
  /**
   * Strings (value and label), or { value, label, icon?, count?, disabled?, ariaLabel? }. icon is an icon name or a node; count is a small number after the label in tabular figures. An option's own data-* and aria-* keys go onto its radio. No options renders nothing.
   * @default []
   */
  options?: Array<string | number | { value: string | number; label?: React.ReactNode; icon?: string | React.ReactElement; count?: number; disabled?: boolean; ariaLabel?: string }>;
  /**
   * Controlled value. Pass it with onChange and the control shows exactly this; null shows no selection.
   */
  value?: string | number | null;
  /**
   * Starting value when uncontrolled, and what a form reset returns to. Left out, the first enabled option; null starts with nothing selected.
   */
  defaultValue?: string | number | null;
  /**
   * (value, option, event) => void, once per change: on a click, an arrow key, the release of a drag, or a form reset. The event is the browser's own pointer event for a click or a drag, React's for an arrow key or a choice made through a screen reader, and null on a form reset. A click on the selected segment and a drag that returns to it fire nothing.
   */
  onChange?: ((value: string | number, option: string | number | { value: string | number; label?: React.ReactNode; icon?: string | React.ReactElement; count?: number; disabled?: boolean; ariaLabel?: string }, event: PointerEvent | React.KeyboardEvent<HTMLDivElement> | React.ChangeEvent<HTMLInputElement> | null) => void);
  /**
   * (value | null) => void while a drag is held: the segment under the thumb, then null when the drag ends or is cancelled.
   */
  onPreview?: ((value: string | number | null) => void);
  /**
   * Form field name for the radios. Left out, each control gets its own generated name, so two controls never share one.
   */
  name?: string;
  /** Id of the radiogroup element. */
  id?: string;
  /** An error you already have, shown under the control and announced; the track gets the danger ring. */
  error?: string;
  /** The root element. ref.current.focus() focuses the selected segment (else the first enabled one). */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Label
   * @default ""
   */
  label?: string;
  /**
   * Show label above
   * @default false
   */
  showLabel?: boolean;
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Fill the width
   * @default false
   */
  fill?: boolean;
  /**
   * Icons only
   * @default false
   */
  iconOnly?: boolean;
  /**
   * Shape
   * @default "rounded"
   */
  shape?: "rounded" | "pill";
  /**
   * Thumb
   * @default "neutral"
   */
  tone?: "neutral" | "accent";
  /**
   * Disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Read only
   * @default false
   */
  readOnly?: boolean;
  /**
   * Required
   * @default false
   */
  required?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Segmented Control. Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
 * Docs: the \`usage\` field of components/segmented-control/meta.json.
 */
export declare function SegmentedControl(props: SegmentedControlProps): React.ReactElement | null;`,D={slug:"segmented-control",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-04",kind:"motion",summary:"The thumb asks the browser for a layer of its own (`will-change: transform`) only while it moves, and gives it back 300ms after its last frame; it held one for as long as the control was on the page. The thumb's movement is unchanged."},{version:"0.1.0",date:"2026-12-04",kind:"accessibility",summary:"Every segment takes a 44px press on a touch screen or a narrow window. The 3px ring between the track's edge and the segments now counts as part of the segment it lines up with (it took no press before, so the segments' 38px was all there was), and outside `fill` a segment is at least 44px wide there, which mostly changes icon-only segments, 38px before. Nothing you see changed otherwise."},{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record's example compiles under strict TypeScript: it keeps the value as `setView(String(v))`, since an option's value may be a number. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onChange`'s event as what it is: the browser's own pointer event for a click or a drag, React's for an arrow key or a choice made through a screen reader, and null on a form reset. It was typed as the browser's plain Event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The sample (`demo`) draws its controls through the exported component, as Swatch's sample now does. Swatch's sample failed on React 18 for calling the component the other way; no fault was seen here, and nothing on screen changes."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"`data-readonly` on the root while `readOnly` is on (it was the private `data-ro=true`), and `data-checked` and `data-disabled` on each segment, as on the kit's other radio sets."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-disabled with no value while disabled and data-invalid while it shows an error; the record lists them in its styling field. An option's own data-* and aria-* keys reach its radio."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-21",kind:"added",summary:"First version of Segmented Control."}]},N=[],z=["switch","choice-cards","tabs"],M={slug:e,name:t,export:"SegmentedControl",category:n,categoryName:o,subcategory:a,subcategoryName:s,level:r,platform:l,tier:i,added:d,lead:h,description:c,hint:u,usage:g,intents:m,states:p,keyboard:b,screenReader:y,controls:f,presets:w,props:v,exports:k,matrix:S,styling:x,demoProps:R,install:C,theming:T,usageSnippet:L,dependencies:A,files:E,typed:O,types:P,history:D,recipes:N,related:z};export{d as added,n as category,o as categoryName,f as controls,M as default,R as demoProps,A as dependencies,c as description,k as exports,E as files,u as hint,D as history,C as install,m as intents,b as keyboard,h as lead,r as level,S as matrix,t as name,l as platform,w as presets,v as props,N as recipes,z as related,y as screenReader,e as slug,p as states,x as styling,a as subcategory,s as subcategoryName,T as theming,i as tier,O as typed,P as types,g as usage,L as usageSnippet};
