const e="stepper",t="Stepper",n="forms",a="Forms",s="pickers",o="Pickers",r="primitive",i="web",l="free",d="Increment/decrement with odometer digits.",p="Press-and-hold repeats and accelerates; bounds disable the button. The value is a spinbutton (arrows, PageUp/PageDown, Home/End) with a hidden input that carries it in a form.",u="Click, or press and hold + to accelerate.",m='Use for small bounded quantities (guests, seats, items in cart). Give it `label` (or `aria-label`, or `hideLabel` to keep the name but not show it), `min`/`max`/`step`, then `value` + `onChange` (controlled) or `defaultValue`. Set `name` to submit it in a <form>; `error` shows a message you already have. For large ranges or exact numbers people type, use a text field with inputMode="numeric".',c=["quantity selector","number of guests","increase or decrease a count","plus minus counter"],h=["default","hover","focus","disabled"],b=[{keys:"Tab",does:"Moves to the value; the − and + buttons are skipped, because the arrow keys do their job."},{keys:"ArrowUp / ArrowRight",does:"Adds one step. In right to left ArrowLeft adds it."},{keys:"ArrowDown / ArrowLeft",does:"Takes away one step. In right to left ArrowRight takes it away."},{keys:"PageUp / PageDown",does:"Adds or takes away ten steps, stopping at max or min."},{keys:"Home / End",does:"Jumps to min or max."}],g='A spinbutton named by `label` (or `aria-label`; `hideLabel` keeps the name without showing it) that says its value, with `unit` after it, and the new value as it changes. The − and + buttons are named by `decrementLabel` and `incrementLabel` ("Decrease …" / "Increase …" by default); a press on one while focus is elsewhere is spoken through a polite status line. With `error` it is marked invalid and the message is read as its description.',y=[{group:"Value",key:"defaultValue",label:"Initial value",type:"range",min:0,max:100,step:1,default:0},{group:"Value",key:"min",label:"Min",type:"range",min:0,max:50,step:1,default:0},{group:"Value",key:"max",label:"Max",type:"range",min:1,max:999,step:1,default:12},{group:"Value",key:"step",label:"Step",type:"range",min:1,max:10,step:1,default:1},{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"hideLabel",label:"Hide label",type:"toggle",default:!1},{group:"Content",key:"unit",label:"Unit",type:"text",default:""},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"readOnly",label:"Read only",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],f={Seats:{label:"Seats",defaultValue:5,min:1,max:200,unit:"seats"},Large:{size:"lg"}},k=[{key:"defaultValue",control:{label:"Initial value",group:"Value",kind:"range"},range:{min:0,max:100,step:1},type:"number",default:0,description:"Starting value when uncontrolled (clamped to min–max); also what a form reset returns to."},{key:"min",control:{label:"Min",group:"Value",kind:"range"},range:{min:0,max:50,step:1},type:"number",default:0},{key:"max",control:{label:"Max",group:"Value",kind:"range"},range:{min:1,max:999,step:1},type:"number",default:12},{key:"step",control:{label:"Step",group:"Value",kind:"range"},range:{min:1,max:10,step:1},type:"number",default:1},{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:""},{key:"hideLabel",control:{label:"Hide label",group:"Content",kind:"toggle"},type:"boolean",default:!1,description:"Keep `label` as the accessible name but hide it visually."},{key:"unit",control:{label:"Unit",group:"Content",kind:"text"},type:"string",default:""},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"readOnly",control:{label:"Read only",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Shows the value, announced as read-only; buttons and keys do nothing."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"value",type:"number",description:"Controlled value. Pass it with onChange and the stepper shows exactly this (clamped to min–max). Leave undefined to let it keep its own."},{key:"onChange",type:"(value: number) => void",description:"(value: number) => void, on every step, key press, held repeat and form reset."},{key:"name",type:"string",description:"Form field name; a hidden input submits the current value."},{key:"id",type:"string",description:"Base id; the spinbutton gets `${id}v`, the label `${id}l`."},{key:"incrementLabel",type:"string",description:'Accessible name of the + button. Defaults to "Increase <label>".'},{key:"decrementLabel",type:"string",description:'Accessible name of the − button. Defaults to "Decrease <label>".'},{key:"error",type:"string",description:"An error you already have, shown under the control and announced."},{key:"labels",type:"{ increase?: string; decrease?: string; withUnit?: string }",description:'Replaces the component\'s own words one key at a time: `increase` and `decrease` (the buttons\' names, {name} filled with the label: "Increase {name}") and `withUnit` (the value read with its unit: "{value} {unit}"). The rest come from a Phrasebook on Theme, then English. `incrementLabel` and `decrementLabel` still win.'},{key:"ref",type:"Ref<HTMLDivElement>",description:"Goes to the spinbutton element, for focus()."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],w=[],v={variant:null,size:["sm","md","lg"]},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-readonly","`readOnly` is on"],["data-invalid","`error` is set"]]}]},S={demo:!0,defaultValue:2},L="npm i motion react react-dom   # React 18 or 19, motion >= 11",A="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",D=`import { Theme } from "./components/_shared/theme";
import { Stepper } from "./components/stepper";

<Theme preset="tweensmith" mode="dark">
  <Stepper
    label={\`Quantity, \${item.name}\`}
    hideLabel
    name="qty"
    min={1}
    max={6}
    size="sm"
    value={item.qty}
    onChange={(qty) => setQty(item.id, qty)}
  />
</Theme>`,R=[],T=[{path:"stepper/index.jsx",bytes:10552},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/rolling-number.jsx",bytes:7083}],C=!0,P=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface StepperProps extends Omit<React.ComponentPropsWithoutRef<"div">, "value" | "defaultValue" | "onChange" | "name" | "id" | "hideLabel" | "incrementLabel" | "decrementLabel" | "readOnly" | "error" | "labels" | "ref" | "min" | "max" | "step" | "label" | "unit" | "size" | "disabled" | "demo"> {
  /**
   * Controlled value. Pass it with onChange and the stepper shows exactly this (clamped to min–max). Leave undefined to let it keep its own.
   */
  value?: number;
  /**
   * Starting value when uncontrolled (clamped to min–max); also what a form reset returns to.
   * @default 0
   */
  defaultValue?: number;
  /** (value: number) => void, on every step, key press, held repeat and form reset. */
  onChange?: ((value: number) => void);
  /** Form field name; a hidden input submits the current value. */
  name?: string;
  /** Base id; the spinbutton gets \`\${id}v\`, the label \`\${id}l\`. */
  id?: string;
  /**
   * Keep \`label\` as the accessible name but hide it visually.
   * @default false
   */
  hideLabel?: boolean;
  /** Accessible name of the + button. Defaults to "Increase <label>". */
  incrementLabel?: string;
  /** Accessible name of the − button. Defaults to "Decrease <label>". */
  decrementLabel?: string;
  /**
   * Shows the value, announced as read-only; buttons and keys do nothing.
   * @default false
   */
  readOnly?: boolean;
  /** An error you already have, shown under the control and announced. */
  error?: string;
  /**
   * Replaces the component's own words one key at a time: \`increase\` and \`decrease\` (the buttons' names, {name} filled with the label: "Increase {name}") and \`withUnit\` (the value read with its unit: "{value} {unit}"). The rest come from a Phrasebook on Theme, then English. \`incrementLabel\` and \`decrementLabel\` still win.
   */
  labels?: { increase?: string; decrease?: string; withUnit?: string };
  /** Goes to the spinbutton element, for focus(). */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Min
   * @default 0
   */
  min?: number;
  /**
   * Max
   * @default 12
   */
  max?: number;
  /**
   * Step
   * @default 1
   */
  step?: number;
  /**
   * Label
   * @default ""
   */
  label?: string;
  /**
   * Unit
   * @default ""
   */
  unit?: string;
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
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
 * Stepper. Increment/decrement with odometer digits.
 * Docs: the \`usage\` field of components/stepper/meta.json.
 */
export declare function Stepper(props: StepperProps): React.ReactElement | null;`,V={slug:"stepper",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them."},{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:'The root carries data-disabled, data-readonly and data-invalid while each state is on; the record lists them in its styling field. New `labels` prop: the buttons\' names ("Increase {name}", "Decrease {name}") and the value with its unit come from one English table, which `labels` or a Phrasebook on Theme can change; `incrementLabel` and `decrementLabel` still win.'},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: ArrowLeft adds a step and ArrowRight takes one away (ArrowUp and ArrowDown are unchanged), and the unit keeps its gap on the reading side."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Stepper."}]},I=[],z=["slider","combobox","range-slider"],U={slug:e,name:t,export:"Stepper",category:n,categoryName:a,subcategory:s,subcategoryName:o,level:r,platform:i,tier:l,lead:d,description:p,hint:u,usage:m,intents:c,states:h,keyboard:b,screenReader:g,controls:y,presets:f,props:k,exports:w,matrix:v,styling:x,demoProps:S,install:L,theming:A,usageSnippet:D,dependencies:R,files:T,typed:C,types:P,history:V,recipes:I,related:z};export{n as category,a as categoryName,y as controls,U as default,S as demoProps,R as dependencies,p as description,w as exports,T as files,u as hint,V as history,L as install,c as intents,b as keyboard,d as lead,r as level,v as matrix,t as name,i as platform,f as presets,k as props,I as recipes,z as related,g as screenReader,e as slug,h as states,x as styling,s as subcategory,o as subcategoryName,A as theming,l as tier,C as typed,P as types,m as usage,D as usageSnippet};
