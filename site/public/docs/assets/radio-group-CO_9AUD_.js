const e="radio-group",t="Radio Group",o="forms",n="Forms",a="choices",i="Choices",r="primitive",s="web",d="free",l="2026-11-21",c="Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).",p="There is one selection dot per group: when the choice changes it travels from the old ring to the new one on a spring, stretching along its direction of travel and settling round, and the new ring tightens around it as it lands. Also exports Radio for markup between options.",h="Pick another option, or use the arrow keys: the dot travels.",u='Use for one choice out of a few (two to six) where every option should stay visible and each is explained by a line of text: how often a digest is sent, a shipping speed, a seat type. Pass `options` ([{ value, label, description?, disabled? }]), `label` (rendered as the <legend>), then `value` + `onChange(value, option, event)` (controlled) or `defaultValue`. Inside a <form> set `name` (generated when absent, so the radios still form one group); `required` blocks the submit natively and a form reset returns to `defaultValue`. `bordered` draws the options as hairline rows in one card, like a settings list; `orientation="horizontal"` puts short options in wrapping rows. `readOnly` keeps the choice focusable and announced but fixed. When options need a card each with an icon, price or artwork, use Choice Cards; for two to five one-word options that switch a view, use Segmented Control; for a long list, use Select; for several choices at once, use CheckboxGroup (from Checkbox). Need markup between options? Use children: <RadioGroup label="..."><Radio value="a" label="..." /></RadioGroup>. The ref goes to the <fieldset>, and ref.current.focus() focuses the checked radio, or the first enabled one.',g=["choose one option from a short list","radio buttons with descriptions","pick one setting in a form","single choice question","radio group for delivery or frequency options"],y=["default","hover","focus","active","selected","disabled","error"],b=[{keys:"Tab",does:"Moves to the checked option, or the first enabled one when none is checked; the group is one stop."},{keys:"ArrowDown / ArrowRight",does:"Moves to the next enabled option and chooses it, wrapping from the last to the first."},{keys:"ArrowUp / ArrowLeft",does:"Moves to the previous enabled option and chooses it, wrapping from the first to the last."},{keys:"Space",does:"Chooses the focused option."},{keys:"ArrowDown / ArrowUp / ArrowRight / ArrowLeft",does:"Moves focus between options without changing the choice; in right to left ArrowRight moves to the previous option and ArrowLeft to the next.",when:"readOnly"}],f="A radiogroup named by `label` (its legend), with `description` and `error` read as the group's description; each radio says its label, its position, whether it is checked, and its own description. With `error` the group is marked invalid; disabled options are announced as unavailable.",m=[{group:"Content",key:"label",label:"Legend",type:"text",default:""},{group:"Content",key:"description",label:"Description",type:"text",default:""},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"orientation",label:"Orientation",type:"select",options:["vertical","horizontal"],default:"vertical"},{group:"Style",key:"bordered",label:"Bordered rows",type:"toggle",default:!1},{group:"Style",key:"controlPlacement",label:"Ring placement",type:"select",options:["start","end"],default:"start"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"readOnly",label:"Read-only",type:"toggle",default:!1},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={"Settings card":{bordered:!0},Horizontal:{orientation:"horizontal"}},k=[{key:"label",control:{label:"Legend",group:"Content",kind:"text"},type:"string | node",default:"",description:"The group's <legend>; it names the radiogroup."},{key:"description",control:{label:"Description",group:"Content",kind:"text"},type:"string | node",default:"",description:"A line under the legend, linked with aria-describedby."},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"orientation",control:{label:"Orientation",group:"Style",kind:"select"},options:["vertical","horizontal"],type:'"vertical" | "horizontal"',default:"vertical"},{key:"bordered",control:{label:"Bordered rows",group:"Style",kind:"toggle"},type:"boolean",default:!1},{key:"controlPlacement",control:{label:"Ring placement",group:"Style",kind:"select"},options:["start","end"],type:'"start" | "end"',default:"start"},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"readOnly",control:{label:"Read-only",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"options",type:"Array<{ value: string; label?: node; description?: node; disabled?: boolean }>",description:"The choices, in order. A disabled one is skipped by the arrow keys. An option's own data-… and aria-… keys go onto its row."},{key:"value",type:"string | null",description:"Controlled choice. Pass it with onChange; null shows nothing chosen. Leave undefined to let the group keep its own."},{key:"defaultValue",type:"string | null",description:"Starting choice when uncontrolled; also what a form reset returns to (null: nothing chosen)."},{key:"onChange",type:"(value: string | null, option: { value: string; label?: node; description?: node; disabled?: boolean } | null, event: React.ChangeEvent<HTMLInputElement> | null) => void",description:"(value, option, event) => void, on every change, and with option and event null on a form reset that changes the choice."},{key:"name",type:"string",description:"Form name shared by the radios; generated with useId when absent."},{key:"id",type:"string",description:"Id of the fieldset."},{key:"error",type:"string",description:"An error you already have, shown under the group and announced."},{key:"maxWidth",type:"number",description:"Widest the group grows, in px. 0 fills the container.",default:480},{key:"children",type:"node",description:"Radio elements (and any markup between them), used instead of options."},{key:"ref",type:"Ref<HTMLFieldSetElement>",description:"Goes to the <fieldset>; ref.current.focus() focuses the checked radio, else the first enabled one."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <fieldset>. className and style are merged with the component's own."}],v=[{export:"Radio",description:"One option inside a RadioGroup, for callers who need markup between options. It reads the group (name, selection, size, disabled) through context; outside a group it renders nothing and warns once in development.",props:[{key:"value",type:"string",description:"The value this option submits and reports."},{key:"label",type:"string | node",description:"Visible label; it names the radio."},{key:"description",type:"string | node",description:"Second line, linked with aria-describedby."},{key:"disabled",type:"boolean",description:"This option cannot be chosen and is skipped by the arrow keys.",default:!1}],example:""}],R={variant:null,size:["sm","md","lg"]},x={lead:"Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<fieldset>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","On","When"],rows:[["data-disabled","the root","`disabled` is on"],["data-readonly","the root","`readOnly` is on"],["data-invalid","the root","`error` is set"],["data-checked","each option (its `<label>`)","the option is chosen"],["data-disabled","each option (its `<label>`)","the option is disabled, or the whole group is"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `lg`","`md`"]]}]},S={demo:!0},A="npm i motion react react-dom   # React 18 or 19, motion >= 11",T="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",C=`import { Theme } from "./components/_shared/theme";
import { RadioGroup, Radio } from "./components/radio-group";

<Theme preset="tweensmith" mode="dark">
  <RadioGroup
    label="Delivery"
    name="delivery"
    options={[
      { value: "standard", label: "Standard", description: "3 to 5 working days." },
      { value: "express", label: "Express", description: "Next working day if ordered by 2pm." },
      { value: "pickup", label: "Collect in store", description: "Ready in two hours.", disabled: !storeOpen },
    ]}
    value={delivery}
    onChange={(value) => setDelivery(value)}
    required
  />
</Theme>`,z=[],N=[{path:"radio-group/index.jsx",bytes:22152},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6588}],G=!0,O=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <fieldset>. className and style are merged with the component's own.
 */
export interface RadioGroupProps extends Omit<React.ComponentPropsWithoutRef<"fieldset">, "options" | "value" | "defaultValue" | "onChange" | "label" | "description" | "name" | "id" | "error" | "maxWidth" | "children" | "ref" | "size" | "orientation" | "bordered" | "controlPlacement" | "disabled" | "readOnly" | "required" | "demo"> {
  /**
   * The choices, in order. A disabled one is skipped by the arrow keys. An option's own data-… and aria-… keys go onto its row.
   */
  options?: Array<{ value: string; label?: React.ReactNode; description?: React.ReactNode; disabled?: boolean }>;
  /**
   * Controlled choice. Pass it with onChange; null shows nothing chosen. Leave undefined to let the group keep its own.
   */
  value?: string | null;
  /** Starting choice when uncontrolled; also what a form reset returns to (null: nothing chosen). */
  defaultValue?: string | null;
  /**
   * (value, option, event) => void, on every change, and with option and event null on a form reset that changes the choice.
   */
  onChange?: ((value: string | null, option: { value: string; label?: React.ReactNode; description?: React.ReactNode; disabled?: boolean } | null, event: React.ChangeEvent<HTMLInputElement> | null) => void);
  /**
   * The group's <legend>; it names the radiogroup.
   * @default ""
   */
  label?: string | React.ReactNode;
  /**
   * A line under the legend, linked with aria-describedby.
   * @default ""
   */
  description?: string | React.ReactNode;
  /** Form name shared by the radios; generated with useId when absent. */
  name?: string;
  /** Id of the fieldset. */
  id?: string;
  /** An error you already have, shown under the group and announced. */
  error?: string;
  /**
   * Widest the group grows, in px. 0 fills the container.
   * @default 480
   */
  maxWidth?: number;
  /** Radio elements (and any markup between them), used instead of options. */
  children?: React.ReactNode;
  /** Goes to the <fieldset>; ref.current.focus() focuses the checked radio, else the first enabled one. */
  ref?: React.Ref<HTMLFieldSetElement>;
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Orientation
   * @default "vertical"
   */
  orientation?: "vertical" | "horizontal";
  /**
   * Bordered rows
   * @default false
   */
  bordered?: boolean;
  /**
   * Ring placement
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
 * Radio Group. Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).
 * Docs: the \`usage\` field of components/radio-group/meta.json.
 */
export declare function RadioGroup(props: RadioGroupProps): React.ReactElement | null;

export interface RadioProps {
  /** The value this option submits and reports. */
  value?: string;
  /** Visible label; it names the radio. */
  label?: string | React.ReactNode;
  /** Second line, linked with aria-describedby. */
  description?: string | React.ReactNode;
  /**
   * This option cannot be chosen and is skipped by the arrow keys.
   * @default false
   */
  disabled?: boolean;
}

/**
 * One option inside a RadioGroup, for callers who need markup between options. It reads the group (name, selection, size, disabled) through context; outside a group it renders nothing and warns once in development.
 */
export declare function Radio(props: RadioProps): React.ReactElement | null;`,P={slug:"radio-group",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onChange`'s event as React's own, `React.ChangeEvent<HTMLInputElement>` (still null on a form reset). It was typed as the browser's plain Event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The fieldset carries data-disabled, data-readonly and data-invalid, and each option row data-checked when chosen and data-disabled when it cannot be chosen; data-size is written only for sm and lg. The record lists these in its styling field. An option's data- and aria- keys go onto its row. Descriptions read their size from the type scale's small step."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the required star keeps its gap on the reading side, and read-only arrow keys follow a direction set on Theme before the page's own."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-21",kind:"added",summary:"First version of Radio Group."}]},q=[],D=["segmented-control","select","choice-cards"],E={slug:e,name:t,export:"RadioGroup",category:o,categoryName:n,subcategory:a,subcategoryName:i,level:r,platform:s,tier:d,added:l,lead:c,description:p,hint:h,usage:u,intents:g,states:y,keyboard:b,screenReader:f,controls:m,presets:w,props:k,exports:v,matrix:R,styling:x,demoProps:S,install:A,theming:T,usageSnippet:C,dependencies:z,files:N,typed:G,types:O,history:P,recipes:q,related:D};export{l as added,o as category,n as categoryName,m as controls,E as default,S as demoProps,z as dependencies,p as description,v as exports,N as files,h as hint,P as history,A as install,g as intents,b as keyboard,c as lead,r as level,R as matrix,t as name,s as platform,w as presets,k as props,q as recipes,D as related,f as screenReader,e as slug,y as states,x as styling,a as subcategory,i as subcategoryName,T as theming,d as tier,G as typed,O as types,u as usage,C as usageSnippet};
