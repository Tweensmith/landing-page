const e="checkbox",t="Checkbox",n="forms",a="Forms",o="choices",s="Choices",i="primitive",l="web",r="free",d="2026-11-21",c="Checkbox and CheckboxGroup on a real native checkbox: tick boxes for forms, terms agreement, multi-select filters and table row selection, with an indeterminate (mixed) state and a select-all parent.",h="One mark, three shapes: the box fills from its centre on a spring, a single stroked path draws the tick a beat later with a small overshoot, and the same three points travel to the dash for the indeterminate state. Unchecking retracts the tick faster than it drew. The box squashes under the pointer.",u="Tick the parent box, then untick one option: the tick turns into a dash.",p="Use a Checkbox for a choice that applies when the form is saved: accept the terms, opt in to email, pick several filters, select rows in a table. For a setting that takes effect the moment it flips (dark mode, notifications on), use Switch instead; Switch's own usage points back here for form choices. For one choice out of a few, use Radio Group; for options that each need a card with an icon or price, use Choice Cards. Give a Checkbox `label` (and `description` if it needs one), then `checked` + `onChange(checked, event)` (controlled) or `defaultChecked` (it keeps its own state). Set `name` (and `value`, default \"on\") inside a <form>; `required` blocks the submit with the browser's own message and a form reset returns to `defaultChecked`. `indeterminate` shows the mixed dash and is announced as mixed; a click on it checks the box, and clearing `indeterminate` is the caller's job. `showRow={false}` with `aria-label` gives a bare box for a table's row selector. `readOnly` stays focusable and announced but does not change. `controlPlacement=\"end\"` puts the box on the trailing edge so it lines up under a Switch in a settings list; `bordered` draws the row as a card as Switch does. For a labelled set use the second export, CheckboxGroup: `options`, `value` / `defaultValue` (arrays), `onChange(values, { value, checked, option }, event)`, `label` (the legend), and `selectAll` for a parent box that is checked, cleared or indeterminate from its children. `min` / `max` limit how many may be chosen. The ref goes to the native input.",b=["agree to the terms checkbox","tick several boxes in a list","select all checkbox with indeterminate state","checkbox group in a form","select rows in a table with checkboxes","multi select filter checkboxes"],m=["default","hover","focus","active","selected","disabled","error"],f=[{keys:"Tab",does:"Moves to the next box; in a CheckboxGroup every enabled box is its own stop."},{keys:"Space",does:"Checks or unchecks the focused box; a mixed box becomes checked."},{keys:"Space",does:"Checks every enabled option, or clears them all when all are already checked.",when:"on the select-all box"}],g="A native checkbox named by `label` (or `aria-label` with showRow={false}), with `description` read after it; it says checked, not checked or mixed (`indeterminate`) as it changes. With `error` it is marked invalid and the message is read as its description. CheckboxGroup is a group named by its `label` legend; the boxes under `selectAll` sit in a nested group named by that label.",y=[{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"description",label:"Description",type:"text",default:""},{group:"State",key:"defaultChecked",label:"Checked initially",type:"toggle",default:!1},{group:"State",key:"indeterminate",label:"Indeterminate",type:"toggle",default:!1},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"showRow",label:"Show label row",type:"toggle",default:!0},{group:"Style",key:"bordered",label:"Bordered row",type:"toggle",default:!1},{group:"Style",key:"controlPlacement",label:"Box placement",type:"select",options:["start","end"],default:"start"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"readOnly",label:"Read-only",type:"toggle",default:!1},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],k={Terms:{label:"I agree to the terms of service",required:!0},"Bordered row":{label:"Keep me signed in",description:"On this device for 30 days.",bordered:!0},Mixed:{label:"Select all",indeterminate:!0}},x=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string | node",default:"",description:"Visible label beside the box; it names the input. Empty gives a bare box (pass aria-label then)."},{key:"description",control:{label:"Description",group:"Content",kind:"text"},type:"string | node",default:"",description:"Second line under the label, linked with aria-describedby."},{key:"defaultChecked",control:{label:"Checked initially",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Starting state when uncontrolled; also what a form reset returns to."},{key:"indeterminate",control:{label:"Indeterminate",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Shows the mixed dash and sets input.indeterminate (announced as mixed). A click on it checks the box; clear it yourself."},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"showRow",control:{label:"Show label row",group:"Style",kind:"toggle"},type:"boolean",default:!0},{key:"bordered",control:{label:"Bordered row",group:"Style",kind:"toggle"},type:"boolean",default:!1},{key:"controlPlacement",control:{label:"Box placement",group:"Style",kind:"select"},options:["start","end"],type:'"start" | "end"',default:"start"},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"readOnly",control:{label:"Read-only",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"checked",type:"boolean",description:"Controlled state. Pass it with onChange and the box shows exactly this. Leave undefined to let it keep its own state."},{key:"onChange",type:"(checked: boolean, event: React.ChangeEvent<HTMLInputElement> | null) => void",description:"(checked: boolean, event) => void, on every toggle, and with event null on a form reset that changes the state."},{key:"name",type:"string",description:"Form field name. The input submits `value` under this name when checked, nothing when not."},{key:"value",type:"string",description:"Value submitted when checked.",default:"on"},{key:"id",type:"string",description:"Id of the native input (for an outside <label htmlFor>)."},{key:"error",type:"string",description:"An error you already have, shown under the label in the danger colour and announced."},{key:"maxWidth",type:"number",description:"Widest the labelled row grows, in px. 0 lets it fill its container.",default:400},{key:"ref",type:"Ref<HTMLInputElement>",description:'Goes to the native <input type="checkbox">: ref.current.focus(), ref.current.checked.'},{key:"...rest",type:"attributes",description:"Any other attribute (name, value, form, aria-*, data-*) goes to the native <input>. className and style go to the root <label> and are merged with the component's own."}],w=[{export:"CheckboxGroup",description:"A labelled set of checkboxes in a <fieldset>, the label rendered as its <legend>. Each box submits name=value. With `selectAll`, a parent box above the options is checked when every enabled option is, unchecked when none is and indeterminate otherwise; clicking it checks all, or clears all when everything is already checked (this is where the tick turns into the dash). `required` or `min` asks for at least that many with the browser's own validation message; at `max` the unchecked boxes go inert and a hint, linked by aria-describedby, says why. A form reset returns to defaultValue. The ref goes to the <fieldset>; its focus() moves to the first enabled box.",props:[{key:"options",type:"Array<{ value: string; label: node; description?: node; disabled?: boolean }>",description:"The boxes, in order. A disabled option keeps its state and is left out of select-all."},{key:"value",type:"string[]",description:"Controlled list of checked values. Leave undefined to let the group keep its own."},{key:"defaultValue",type:"string[]",description:"Starting values when uncontrolled; also what a form reset returns to.",default:[]},{key:"onChange",type:"(values: string[], change: { value: string | null; checked: boolean; option: { value: string; label: node; description?: node; disabled?: boolean } | null; all?: boolean } | { reset: true }, event: React.ChangeEvent<HTMLInputElement> | null) => void",description:"(values, { value, checked, option, all? }, event) => void. From the parent box value and option are null and all is true."},{key:"label",type:"string | node",description:"The group's <legend>.",default:""},{key:"description",type:"string | node",description:"A line under the legend, linked to the fieldset.",default:""},{key:"selectAll",type:"string | node",description:"Label of a parent box above the options. Empty: no parent box.",default:""},{key:"orientation",type:'"vertical" | "horizontal"',description:"Options in a column, or in wrapping rows.",default:"vertical"},{key:"size",type:'"sm" | "md" | "lg"',description:"Box size and row height, the same steps as Switch.",default:"md"},{key:"bordered",type:"boolean",description:"All rows in one hairline card with dividers, like a settings list.",default:!1},{key:"controlPlacement",type:'"start" | "end"',description:"Box on the leading or trailing edge of each row.",default:"start"},{key:"disabled",type:"boolean",description:"Disables the whole fieldset.",default:!1},{key:"readOnly",type:"boolean",description:"Every box stays focusable and announced but does not change.",default:!1},{key:"required",type:"boolean",description:"At least one box must be checked before the form submits.",default:!1},{key:"min",type:"number",description:"At least this many must be checked to submit (native validation). 0: no minimum.",default:0},{key:"max",type:"number",description:"At most this many. At the limit unchecked boxes go inert and say why. 0: no limit.",default:0},{key:"name",type:"string",description:"Form name for every box; generated when absent."},{key:"id",type:"string",description:"Id of the fieldset."},{key:"error",type:"string",description:"An error you already have, shown under the group and announced."},{key:"messages",type:"{ required?: string; min?: string | ((n: number) => string); max?: string | ((n: number) => string); error?: string }",description:'Replaces the neutral validation and limit copy, one key at a time; the rest come from a Phrasebook on Theme, then English. In `min` and `max` a string fills {count} ("Choose at least {count}."); a function is called with the number.'},{key:"maxWidth",type:"number",description:"Widest the group grows, in px. 0 fills the container.",default:400},{key:"demo",type:"boolean",description:"Sample options with a select-all parent, for the gallery.",default:!1},{key:"ref",type:"Ref<HTMLFieldSetElement>",description:"Goes to the <fieldset>; focus() moves to the first enabled box."}],example:""}],v={variant:null,size:["sm","md","lg"]},C={lead:"The attributes are on the root, where your `className` lands. The root is `<label>`; a span when the box is bare (`showRow={false}`, or no label or description). The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-checked","the box is ticked (not while it shows the indeterminate dash)"],["data-indeterminate","`indeterminate` is on: the box shows the dash"],["data-disabled","`disabled` is on"],["data-readonly","`readOnly` is on"],["data-invalid","`error` is set"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `lg`","`md`"]]}]},R={demo:!0},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",A="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",T=`import { Theme } from "./components/_shared/theme";
import { Checkbox, CheckboxGroup } from "./components/checkbox";

<Theme preset="tweensmith" mode="dark">
  <Checkbox
    label="Send me the release notes"
    description="One email when a new version ships."
    name="releaseNotes"
    checked={notes}
    onChange={setNotes}
  />
  
  <CheckboxGroup
    label="Export"
    selectAll="All columns"
    name="columns"
    options={[
      { value: "date", label: "Date" },
      { value: "amount", label: "Amount" },
      { value: "payee", label: "Payee", description: "As written on the statement." },
    ]}
    value={columns}
    onChange={(values) => setColumns(values)}
  />
</Theme>`,E=[],P=[{path:"checkbox/index.jsx",bytes:29736},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6588}],z=!0,G=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (name, value, form, aria-*, data-*) goes to the native <input>. className and style go to the root <label> and are merged with the component's own.
 */
export interface CheckboxProps extends Omit<React.ComponentPropsWithoutRef<"input">, "label" | "description" | "checked" | "defaultChecked" | "indeterminate" | "onChange" | "name" | "value" | "id" | "error" | "maxWidth" | "ref" | "size" | "showRow" | "bordered" | "controlPlacement" | "disabled" | "readOnly" | "required" | "demo"> {
  /**
   * Visible label beside the box; it names the input. Empty gives a bare box (pass aria-label then).
   * @default ""
   */
  label?: string | React.ReactNode;
  /**
   * Second line under the label, linked with aria-describedby.
   * @default ""
   */
  description?: string | React.ReactNode;
  /**
   * Controlled state. Pass it with onChange and the box shows exactly this. Leave undefined to let it keep its own state.
   */
  checked?: boolean;
  /**
   * Starting state when uncontrolled; also what a form reset returns to.
   * @default false
   */
  defaultChecked?: boolean;
  /**
   * Shows the mixed dash and sets input.indeterminate (announced as mixed). A click on it checks the box; clear it yourself.
   * @default false
   */
  indeterminate?: boolean;
  /**
   * (checked: boolean, event) => void, on every toggle, and with event null on a form reset that changes the state.
   */
  onChange?: ((checked: boolean, event: React.ChangeEvent<HTMLInputElement> | null) => void);
  /** Form field name. The input submits \`value\` under this name when checked, nothing when not. */
  name?: string;
  /**
   * Value submitted when checked.
   * @default "on"
   */
  value?: string;
  /** Id of the native input (for an outside <label htmlFor>). */
  id?: string;
  /** An error you already have, shown under the label in the danger colour and announced. */
  error?: string;
  /**
   * Widest the labelled row grows, in px. 0 lets it fill its container.
   * @default 400
   */
  maxWidth?: number;
  /** Goes to the native <input type="checkbox">: ref.current.focus(), ref.current.checked. */
  ref?: React.Ref<HTMLInputElement>;
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Show label row
   * @default true
   */
  showRow?: boolean;
  /**
   * Bordered row
   * @default false
   */
  bordered?: boolean;
  /**
   * Box placement
   * @default "start"
   */
  controlPlacement?: "start" | "end";
  /**
   * Disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Read-only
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
 * Checkbox. Checkbox and CheckboxGroup on a real native checkbox: tick boxes for forms, terms agreement, multi-select filters and table row selection, with an indeterminate (mixed) state and a select-all parent.
 * Docs: the \`usage\` field of components/checkbox/meta.json.
 */
export declare function Checkbox(props: CheckboxProps): React.ReactElement | null;

export interface CheckboxGroupProps {
  /** The boxes, in order. A disabled option keeps its state and is left out of select-all. */
  options?: Array<{ value: string; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean }>;
  /** Controlled list of checked values. Leave undefined to let the group keep its own. */
  value?: string[];
  /**
   * Starting values when uncontrolled; also what a form reset returns to.
   * @default []
   */
  defaultValue?: string[];
  /**
   * (values, { value, checked, option, all? }, event) => void. From the parent box value and option are null and all is true.
   */
  onChange?: ((values: string[], change: { value: string | null; checked: boolean; option: { value: string; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean } | null; all?: boolean } | { reset: true }, event: React.ChangeEvent<HTMLInputElement> | null) => void);
  /**
   * The group's <legend>.
   * @default ""
   */
  label?: string | React.ReactNode;
  /**
   * A line under the legend, linked to the fieldset.
   * @default ""
   */
  description?: string | React.ReactNode;
  /**
   * Label of a parent box above the options. Empty: no parent box.
   * @default ""
   */
  selectAll?: string | React.ReactNode;
  /**
   * Options in a column, or in wrapping rows.
   * @default "vertical"
   */
  orientation?: "vertical" | "horizontal";
  /**
   * Box size and row height, the same steps as Switch.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * All rows in one hairline card with dividers, like a settings list.
   * @default false
   */
  bordered?: boolean;
  /**
   * Box on the leading or trailing edge of each row.
   * @default "start"
   */
  controlPlacement?: "start" | "end";
  /**
   * Disables the whole fieldset.
   * @default false
   */
  disabled?: boolean;
  /**
   * Every box stays focusable and announced but does not change.
   * @default false
   */
  readOnly?: boolean;
  /**
   * At least one box must be checked before the form submits.
   * @default false
   */
  required?: boolean;
  /**
   * At least this many must be checked to submit (native validation). 0: no minimum.
   * @default 0
   */
  min?: number;
  /**
   * At most this many. At the limit unchecked boxes go inert and say why. 0: no limit.
   * @default 0
   */
  max?: number;
  /** Form name for every box; generated when absent. */
  name?: string;
  /** Id of the fieldset. */
  id?: string;
  /** An error you already have, shown under the group and announced. */
  error?: string;
  /**
   * Replaces the neutral validation and limit copy, one key at a time; the rest come from a Phrasebook on Theme, then English. In \`min\` and \`max\` a string fills {count} ("Choose at least {count}."); a function is called with the number.
   */
  messages?: { required?: string; min?: string | (((n: number) => string)); max?: string | (((n: number) => string)); error?: string };
  /**
   * Widest the group grows, in px. 0 fills the container.
   * @default 400
   */
  maxWidth?: number;
  /**
   * Sample options with a select-all parent, for the gallery.
   * @default false
   */
  demo?: boolean;
  /** Goes to the <fieldset>; focus() moves to the first enabled box. */
  ref?: React.Ref<HTMLFieldSetElement>;
}

/**
 * A labelled set of checkboxes in a <fieldset>, the label rendered as its <legend>. Each box submits name=value. With \`selectAll\`, a parent box above the options is checked when every enabled option is, unchecked when none is and indeterminate otherwise; clicking it checks all, or clears all when everything is already checked (this is where the tick turns into the dash). \`required\` or \`min\` asks for at least that many with the browser's own validation message; at \`max\` the unchecked boxes go inert and a hint, linked by aria-describedby, says why. A form reset returns to defaultValue. The ref goes to the <fieldset>; its focus() moves to the first enabled box.
 */
export declare function CheckboxGroup(props: CheckboxGroupProps): React.ReactElement | null;`,N={slug:"checkbox",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the event of `onChange`, on Checkbox and on CheckboxGroup, as React's own, `React.ChangeEvent<HTMLInputElement>` (still null on a form reset). It was typed as the browser's plain Event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-checked, data-indeterminate, data-disabled, data-readonly and data-invalid while each state is on, and CheckboxGroup's fieldset data-disabled and data-invalid, so a stylesheet can hook every state. data-size is written only for sm and lg. The record lists these in its styling field. The group's words come from one English table read through `messages`, then a Phrasebook on Theme; `min` and `max` also take a string with {count}. Descriptions read their size from the type scale's small step."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"The required star in a group's legend keeps its gap on the reading side in right to left."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-21",kind:"added",summary:"First version of Checkbox."}]},q=[],I=["switch","radio-group","choice-cards"],L={slug:e,name:t,export:"Checkbox",category:n,categoryName:a,subcategory:o,subcategoryName:s,level:i,platform:l,tier:r,added:d,lead:c,description:h,hint:u,usage:p,intents:b,states:m,keyboard:f,screenReader:g,controls:y,presets:k,props:x,exports:w,matrix:v,styling:C,demoProps:R,install:S,theming:A,usageSnippet:T,dependencies:E,files:P,typed:z,types:G,history:N,recipes:q,related:I};export{d as added,n as category,a as categoryName,y as controls,L as default,R as demoProps,E as dependencies,h as description,w as exports,P as files,u as hint,N as history,S as install,b as intents,f as keyboard,c as lead,i as level,v as matrix,t as name,l as platform,k as presets,x as props,q as recipes,I as related,g as screenReader,e as slug,m as states,C as styling,o as subcategory,s as subcategoryName,A as theming,r as tier,z as typed,G as types,p as usage,T as usageSnippet};
