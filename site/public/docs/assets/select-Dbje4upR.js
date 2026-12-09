const e="select",t="Select",o="forms",n="Forms",a="pickers",l="Pickers",s="primitive",r="web",i="free",d="2026-11-21",u="Dropdown select field for picking one value, or several, from a list of options: a country, a role, a time zone, a status.",p="At rest it matches Text Field (label floating or above, hint and error line, focus ring). The popup springs out of the field, one highlight pill slides between options and stretches on long jumps, the tick draws on the option you pick, and the value rolls into the field in the direction of the move. Grouped options, descriptions, icons, multiple choice, a clear button, loading and empty states. Keyboard and screen-reader behaviour (combobox and listbox roles, arrows, Home / End, typeahead) come from the @base-ui/react package.",c="Open it with a click or the arrow keys. Watch the highlight travel and the value roll.",h="Use for one value (or several, with `multiple`) out of a list too long to show at once: a country, a role, a time zone, a status. Pass `options` (strings, `{ value, label, description, icon, disabled }`, or groups `{ label, options }`), a `label`, `name` for forms, and either `value` + `onChange(value, option, event)` (controlled) or `defaultValue` (it keeps its own; a form reset returns to it). With `multiple`, `value` is an array and `onChange(values, { value, selected, option }, event)`. Do not use it for two to five short options that fit on screen (use Segmented Control or Radio Group), for actions rather than values (use Dropdown Menu), or for a list people need to type to filter (use Combobox; Command Palette is for commands). It sits in a form beside Text Field: give every field the same `labelPlacement`. `error` shows a message you already have; `required` blocks an empty submit and focuses the field; bump `revealErrors` on every submit to show the required message and shake. `loading` shows skeleton rows while you fetch options; an empty `options` shows `labels.empty`. `clearable` adds a clear button. `renderOption(option, { selected, highlighted, disabled })` and `renderValue(option | options)` swap in your own markup and keep the keyboard behaviour. The popup does not lock page scroll and stays anchored on phones, as Dropdown Menu does. The ref and unknown props (aria-*, data-*) go to the trigger button. Keyboard and screen-reader behaviour come from the @base-ui/react package (install it beside motion). A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the trigger's height, its text, the label and the message line follow (the popup's options keep their size); on phones and touch screens the text stays 16px.",b=["pick one option from a dropdown list","choose a country, role or time zone in a form","select field with a long list of options","multi select dropdown","status dropdown with descriptions","grouped options in a dropdown"],m=["default","hover","focus","open","disabled","error","loading"],g=[{keys:"Enter / Space / ArrowDown / ArrowUp",does:"Opens the list with the chosen option highlighted.",when:"on the closed field"},{keys:"Character",does:"Chooses the next option starting with that letter without opening the list; repeating a letter cycles through its options.",when:"on the closed field, not multiple"},{keys:"ArrowDown / ArrowUp",does:"Moves the highlight to the next or previous option; a disabled option can be highlighted but not chosen."},{keys:"Home / End",does:"Moves the highlight to the first or last option."},{keys:"Character",does:"Moves the highlight to the next option starting with the letters typed.",when:"the list is open"},{keys:"Enter / Space",does:"Chooses the highlighted option, closes the list and returns focus to the field.",when:"the list is open"},{keys:"Escape",does:"Closes the list without changing the value and returns focus to the field."},{keys:"Tab",does:"Closes the list and moves focus to the next control."},{keys:"Enter / Space",does:"Clears the value and returns focus to the field.",when:"on the Clear button (clearable)"}],y='The field is a button with role combobox, aria-haspopup="listbox" and aria-expanded, named by `label` (pass `aria-label` or `aria-labelledby` when there is none) and described by `hint` or the error; an error sets aria-invalid. The list is a listbox of options with aria-selected and aria-disabled, in groups named by their label. While `loading` the field and list are aria-busy and a status says `labels.loading`; an empty list\'s status says `labels.empty`.',f=[{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"hint",label:"Hint",type:"text",default:""},{group:"Content",key:"placeholder",label:"Placeholder",type:"text",default:""},{group:"Style",key:"labelPlacement",label:"Label placement",type:"select",options:["float","above"],default:"float"},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"placement",label:"Popup placement",type:"select",options:["bottom-start","bottom","bottom-end","top-start","top","top-end"],default:"bottom-start"},{group:"Style",key:"matchTriggerWidth",label:"Popup as wide as field",type:"toggle",default:!0},{group:"Style",key:"maxHeight",label:"Popup max height",type:"range",min:160,max:520,step:10,default:320},{group:"Style",key:"maxWidth",label:"Max width (0 = fill)",type:"range",min:0,max:640,step:10,default:380},{group:"Behaviour",key:"multiple",label:"Multiple",type:"toggle",default:!1},{group:"Behaviour",key:"clearable",label:"Clear button",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"readOnly",label:"Read-only",type:"toggle",default:!1},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"State",key:"loading",label:"Loading options",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],v={"Label above":{labelPlacement:"above"},"Multiple with clear":{multiple:!0,clearable:!0},Compact:{size:"sm",labelPlacement:"above"}},w=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:""},{key:"hint",control:{label:"Hint",group:"Content",kind:"text"},type:"string",default:""},{key:"placeholder",control:{label:"Placeholder",group:"Content",kind:"text"},type:"string",default:""},{key:"labelPlacement",control:{label:"Label placement",group:"Style",kind:"select"},options:["float","above"],type:'"float" | "above"',default:"float"},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"placement",control:{label:"Popup placement",group:"Style",kind:"select"},options:["bottom-start","bottom","bottom-end","top-start","top","top-end"],type:'"bottom-start" | "bottom" | "bottom-end" | "top-start" | "top" | "top-end"',default:"bottom-start"},{key:"matchTriggerWidth",control:{label:"Popup as wide as field",group:"Style",kind:"toggle"},type:"boolean",default:!0},{key:"maxHeight",control:{label:"Popup max height",group:"Style",kind:"range"},range:{min:160,max:520,step:10},type:"number",default:320},{key:"maxWidth",control:{label:"Max width (0 = fill)",group:"Style",kind:"range"},range:{min:0,max:640,step:10},type:"number",default:380},{key:"multiple",control:{label:"Multiple",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"clearable",control:{label:"Clear button",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"readOnly",control:{label:"Read-only",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"loading",control:{label:"Loading options",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"options",type:"Array<string | number | { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean } | { label: string; options: Array<string | number | { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean }> }>",description:"Strings, { value, label, description?, icon?, disabled? } objects, or groups { label, options: [...] }. A string s is short for { value: s, label: s }. Empty shows labels.empty. An option's own data-* and aria-* keys go onto its row."},{key:"value",type:"string | number | null | Array<string | number>",description:"Controlled value (an array with multiple; null for none). Pass it with onChange."},{key:"defaultValue",type:"string | number | null | Array<string | number>",description:"Starting value when uncontrolled; also what a form reset returns to.",default:null},{key:"onChange",type:"(value: string | number | null | Array<string | number>, detail: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean } | null | { value: string | number; selected: boolean; option: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean } | null }, event?: Event) => void",description:"(value, option, event) => void; with multiple (values, { value, selected, option }, event). Also fires on clear and on a form reset that changes the value."},{key:"open",type:"boolean",description:"Controlled open state. Pass it with onOpenChange."},{key:"defaultOpen",type:"boolean",description:"Open on first render when uncontrolled.",default:!1},{key:"onOpenChange",type:'(open: boolean, reason: "trigger" | "select" | "escape" | "outside" | "blur" | "keyboard" | "resize" | "api" | "other", event?: Event) => void',description:"(open, reason, event) => void. reason: trigger, select, escape, outside, blur, keyboard, resize, other."},{key:"error",type:"string",description:"An error you already have; shown under the field, announced, and the field shakes once when it arrives."},{key:"revealErrors",type:"number",description:"Bump on every submit: the field marks itself touched, shows the required message if empty, and shakes.",default:0},{key:"name",type:"string",description:"Form field name. A hidden input submits the value (one entry per value with multiple)."},{key:"id",type:"string",description:"Id for the trigger button."},{key:"autoComplete",type:"string",description:'Autofill hint for the hidden input, e.g. "country".'},{key:"labels",type:"Partial<{ clear: string; empty: node; loading: node; required: node }>",description:'The words the field writes, for translation; pass only the ones you change and a Phrasebook on <Theme> fills the rest: { clear: "Clear", empty: "No options", loading: "Loading options", required: "Choose an option" }.'},{key:"renderOption",type:"(option: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean }, state: { selected: boolean; highlighted: boolean; disabled: boolean }) => node",description:"(option, { selected, highlighted, disabled }) => node, the content of one row (the tick stays)."},{key:"renderValue",type:"(chosen: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean } | Array<{ value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean }>) => node",description:"(option | options) => node, what the field shows for the chosen value(s)."},{key:"ref",type:"Ref<HTMLButtonElement>",description:"Goes to the trigger <button>, for focus()."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the field's <button>. className and style go to the root <div> and are merged with the component's own."}],k=[],R={variant:null,size:["sm","md","lg"]},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","the list is open"],["data-empty","there are no options (not while loading)"],["data-loading","`loading` is on"],["data-disabled","`disabled` is on"],["data-readonly","`readOnly` is on"],["data-invalid","an error is shown under the field (`error`, or the required message)"]]}]},S={demo:!0},C="npm i motion react react-dom @base-ui/react   # React 18 or 19, motion >= 11",N="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",P=`import { Select } from "./components/select";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [tz, setTz] = useState<string | null>(null);

<Select
  label="Time zone"
  name="tz"
  autoComplete="off"
  placeholder="Choose a time zone"
  options={[
    { label: "Europe", options: ["Europe/Lisbon", "Europe/Berlin"] },
    { label: "Americas", options: [
      { value: "America/Bogota", label: "Bogotá", description: "UTC−5" },
      { value: "America/Toronto", label: "Toronto", description: "UTC−5, DST" },
    ] },
  ]}
  value={tz}
  onChange={(value) => setTz(value)}
  required
/>`,V=["@base-ui/react"],A=[{path:"select/index.jsx",bytes:32537},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/overlay.jsx",bytes:20171}],T=!0,z=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the field's <button>. className and style go to the root <div> and are merged with the component's own.
 */
export interface SelectCommonProps<V extends string | number = string | number> extends Omit<React.ComponentPropsWithoutRef<"button">, "options" | "value" | "defaultValue" | "onChange" | "open" | "defaultOpen" | "onOpenChange" | "error" | "revealErrors" | "name" | "id" | "autoComplete" | "labels" | "renderOption" | "renderValue" | "ref" | "label" | "hint" | "placeholder" | "labelPlacement" | "size" | "placement" | "matchTriggerWidth" | "maxHeight" | "maxWidth" | "multiple" | "clearable" | "disabled" | "readOnly" | "required" | "loading" | "demo"> {
  /**
   * Strings, { value, label, description?, icon?, disabled? } objects, or groups { label, options: [...] }. A string s is short for { value: s, label: s }. Empty shows labels.empty. An option's own data-* and aria-* keys go onto its row.
   */
  options?: Array<V | { value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean } | { label: string; options: Array<V | { value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean }> }>;
  /** Controlled open state. Pass it with onOpenChange. */
  open?: boolean;
  /**
   * Open on first render when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * (open, reason, event) => void. reason: trigger, select, escape, outside, blur, keyboard, resize, other.
   */
  onOpenChange?: ((open: boolean, reason: "trigger" | "select" | "escape" | "outside" | "blur" | "keyboard" | "resize" | "api" | "other", event?: Event) => void);
  /**
   * An error you already have; shown under the field, announced, and the field shakes once when it arrives.
   */
  error?: string;
  /**
   * Bump on every submit: the field marks itself touched, shows the required message if empty, and shakes.
   * @default 0
   */
  revealErrors?: number;
  /** Form field name. A hidden input submits the value (one entry per value with multiple). */
  name?: string;
  /** Id for the trigger button. */
  id?: string;
  /** Autofill hint for the hidden input, e.g. "country". */
  autoComplete?: string;
  /**
   * The words the field writes, for translation; pass only the ones you change and a Phrasebook on <Theme> fills the rest: { clear: "Clear", empty: "No options", loading: "Loading options", required: "Choose an option" }.
   */
  labels?: Partial<{ clear: string; empty: React.ReactNode; loading: React.ReactNode; required: React.ReactNode }>;
  /** (option, { selected, highlighted, disabled }) => node, the content of one row (the tick stays). */
  renderOption?: ((option: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean }, state: { selected: boolean; highlighted: boolean; disabled: boolean }) => React.ReactNode);
  /** Goes to the trigger <button>, for focus(). */
  ref?: React.Ref<HTMLButtonElement>;
  /**
   * Label
   * @default ""
   */
  label?: string;
  /**
   * Hint
   * @default ""
   */
  hint?: string;
  /**
   * Placeholder
   * @default ""
   */
  placeholder?: string;
  /**
   * Label placement
   * @default "float"
   */
  labelPlacement?: "float" | "above";
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Popup placement
   * @default "bottom-start"
   */
  placement?: "bottom-start" | "bottom" | "bottom-end" | "top-start" | "top" | "top-end";
  /**
   * Popup as wide as field
   * @default true
   */
  matchTriggerWidth?: boolean;
  /**
   * Popup max height
   * @default 320
   */
  maxHeight?: number;
  /**
   * Max width (0 = fill)
   * @default 380
   */
  maxWidth?: number;
  /**
   * Clear button
   * @default false
   */
  clearable?: boolean;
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
   * Loading options
   * @default false
   */
  loading?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/** Select with \`multiple\` left out or false: one value. */
export interface SelectSingleProps<V extends string | number = string | number> extends SelectCommonProps<V> {
  /** Multiple. Left out or false: one value. */
  multiple?: false;
  /** Controlled value (an array with multiple; null for none). Pass it with onChange. */
  value?: V | null;
  /**
   * Starting value when uncontrolled; also what a form reset returns to.
   * @default null
   */
  defaultValue?: V | null;
  /**
   * (value, option, event) => void; with multiple (values, { value, selected, option }, event). Also fires on clear and on a form reset that changes the value.
   */
  onChange?: ((value: V | null, option: { value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean } | null, event?: Event) => void);
  /** (option | options) => node, what the field shows for the chosen value(s). */
  renderValue?: ((chosen: { value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean }) => React.ReactNode);
}

/** Select with \`multiple\`: a list of values. */
export interface SelectMultipleProps<V extends string | number = string | number> extends SelectCommonProps<V> {
  /** Multiple. */
  multiple: true;
  /** Controlled value (an array with multiple; null for none). Pass it with onChange. */
  value?: Array<V>;
  /** Starting value when uncontrolled; also what a form reset returns to. */
  defaultValue?: Array<V>;
  /**
   * (value, option, event) => void; with multiple (values, { value, selected, option }, event). Also fires on clear and on a form reset that changes the value.
   */
  onChange?: ((values: Array<V>, change: { value: V; selected: boolean; option: { value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean } | null }, event?: Event) => void);
  /** (option | options) => node, what the field shows for the chosen value(s). */
  renderValue?: ((chosen: Array<{ value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean }>) => React.ReactNode);
}

/**
 * Select with \`multiple\` decided at run time (a boolean, not true or false written out): the widest types.
 */
export interface SelectEitherProps<V extends string | number = string | number, M extends boolean = boolean> extends SelectCommonProps<V> {
  /** Multiple. */
  multiple: boolean extends M ? M : never;
  /** Controlled value (an array with multiple; null for none). Pass it with onChange. */
  value?: string | number | null | Array<string | number>;
  /**
   * Starting value when uncontrolled; also what a form reset returns to.
   * @default null
   */
  defaultValue?: string | number | null | Array<string | number>;
  /**
   * (value, option, event) => void; with multiple (values, { value, selected, option }, event). Also fires on clear and on a form reset that changes the value.
   */
  onChange?: ((value: string | number | null | Array<string | number>, detail: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean } | null | { value: string | number; selected: boolean; option: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean } | null }, event?: Event) => void);
  /** (option | options) => node, what the field shows for the chosen value(s). */
  renderValue?: ((chosen: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean } | Array<{ value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean }>) => React.ReactNode);
}

export type SelectProps<V extends string | number = string | number> = SelectSingleProps<V> | SelectMultipleProps<V> | SelectEitherProps<V>;

/**
 * Select. Dropdown select field for picking one value, or several, from a list of options: a country, a role, a time zone, a status.
 * Docs: the \`usage\` field of components/select/meta.json.
 */
export declare function Select<V extends string | number = string | number>(props: SelectSingleProps<V>): React.ReactElement | null;
export declare function Select<V extends string | number = string | number>(props: SelectMultipleProps<V>): React.ReactElement | null;
export declare function Select<V extends string | number = string | number, M extends boolean = boolean>(props: SelectEitherProps<V, M>): React.ReactElement | null;`,E={slug:"select",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"For TypeScript: a single Select's value, defaultValue and onChange take one value (V | null), and a multiple one takes a list. Code that passed an array to a single Select is now refused. The usage example declares its state as useState<string | null>(null)."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-open, data-empty, data-loading, data-disabled, data-readonly and data-invalid while each is true, listed with its promised names in a styling field. An option's own data-* and aria-* keys go onto its row. Its words are read through `labels`, then a Phrasebook on <Theme>, then English. The description line under an option and the empty note read their size from the type scale."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In a right-to-left page the chevron and the clear button sit at the end of the field (the left) and the value keeps clear of them."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the trigger's height, its text, the label and the message line follow (the popup's options keep their size). On phones and touch screens the text stays 16px. Nothing changes where it is not set.",scope:"kit"},{version:"0.1.0",date:"2026-11-21",kind:"added",summary:"First version of Select."}]},M=[],O=["combobox","radio-group","segmented-control"],q={slug:e,name:t,export:"Select",category:o,categoryName:n,subcategory:a,subcategoryName:l,level:s,platform:r,tier:i,added:d,lead:u,description:p,hint:c,usage:h,intents:b,states:m,keyboard:g,screenReader:y,controls:f,presets:v,props:w,exports:k,matrix:R,styling:x,demoProps:S,install:C,theming:N,usageSnippet:P,dependencies:V,files:A,typed:T,types:z,history:E,recipes:M,related:O};export{d as added,o as category,n as categoryName,f as controls,q as default,S as demoProps,V as dependencies,p as description,k as exports,A as files,c as hint,E as history,C as install,b as intents,g as keyboard,u as lead,s as level,R as matrix,t as name,r as platform,v as presets,w as props,M as recipes,O as related,y as screenReader,e as slug,m as states,x as styling,a as subcategory,l as subcategoryName,N as theming,i as tier,T as typed,z as types,h as usage,P as usageSnippet};
