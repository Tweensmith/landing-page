const e="combobox",t="Combobox",n="forms",o="Forms",a="pickers",r="Pickers",l="primitive",s="web",i="free",d="2026-11-22",u="Searchable dropdown field: type to filter a long list and pick from it, or type free text with suggestions (autocomplete).",p="For an assignee among hundreds of people, a city, an airport, an email domain. At rest it matches Text Field and Select (label floating or above, hint and error line, focus ring); its popup is Select's. As you type the list re-forms: rows that stay slide to their new places on a spring, rows that leave fade where they were, the popup's height springs to fit, the highlight travels with the first match, and the typed part of each label is underlined as it is typed. Accent- and case-insensitive matching at the start of words, grouped options, descriptions and avatars, multiple choice as chips, create-from-text, server-side search with a loading state, and an empty state that names the query. Keyboard and screen-reader behaviour (combobox and listbox roles, arrows, Enter, Escape, active-descendant) come from the @base-ui/react package.",h="Type a few letters. The rows that stay slide up into place, the typed part is underlined, and the highlight rides with the first match.",c="Use when people choose from a list by typing: an assignee among hundreds, a city, an airport, a tag. Pick mode (default): pass `options` (strings, `{ value, label, description, icon, disabled, keywords }`, or groups `{ label, options }`, the same shape as Select, so you can switch by changing the tag), a `label`, `name` for forms, and `value` + `onChange(value, option, event)` or `defaultValue`. Typing filters; leaving without picking puts the last chosen label back; an emptied input clears the value when the field is left. Suggest mode (`allowCustom`): the value is the text (`value` / `defaultValue` / `onChange(text, option | null, event)`) and the list only suggests; nothing is highlighted until the arrow keys move, so Enter keeps what was typed. `multiple` (pick mode) keeps the popup open after each pick and shows chips; `onChange(values, { value, selected, option }, event)`. `creatable` adds a \"Create …\" row when nothing matches exactly and calls `onCreate(text, event)`; the value becomes the text. Matching is accent- and case-insensitive at the start of any word in the label or `keywords`; `filter(option, query)` replaces it and `filter={false}` turns client filtering off for server-side search: control `inputValue` / `onInputChange(text, event)`, set `loading` while you fetch (earlier results stay, dimmed), and pass the results as `options`. `minChars` keeps the list closed until enough is typed. `openOnFocus` (default) opens the list on a click or tap in the field; focus from the Tab key does not open it, the arrow keys or typing do. Keys: ArrowDown / ArrowUp move through the list, Enter picks, Escape closes, a second Escape clears only with `clearable`, Home / End and the left and right arrows move the caret in the text, Tab leaves without picking, Backspace in an empty input removes the last chip. Do not use it for a short list that needs no typing (use Select), two to five visible choices (Segmented Control or Radio Group), many free-form tags (Tag Input), or app commands (Command Palette). `error` shows a message you already have; `required` blocks an empty submit and focuses the input; bump `revealErrors` on every submit. The popup renders through the kit's layer: it keeps the theme, is never clipped, counts as inside a Modal or Popover, and does not lock page scroll. The ref and unknown props (aria-*, data-*) go to the <input>. Keyboard and screen-reader behaviour come from the @base-ui/react package (install it beside motion). A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the box's height, the text, the label and the message line follow (the popup's options and chips keep their size); on phones and touch screens the text stays 16px.",g=["searchable dropdown to type and filter a long list","autocomplete input with suggestions","pick an assignee or a person by typing a name","type ahead select with server side search","multi select with search and chips","create a new option from what was typed"],b=["default","hover","focus","open","empty","disabled","error","loading"],m=[{keys:"Tab",does:"Moves focus to the text input; the chevron button is skipped, and the list stays closed until you type or press an arrow."},{keys:"Character",does:"Types into the input, opens the list and filters it to the options that match; the first match is highlighted."},{keys:"ArrowDown / ArrowUp",does:"Opens the list, or moves the highlight to the next or previous option while focus stays in the input."},{keys:"Home / End",does:"Move the caret to the start or end of the text."},{keys:"Enter",does:"Chooses the highlighted option, puts its label in the input and closes the list; a disabled option is not chosen.",when:"the list is open"},{keys:"Enter",does:"Adds the highlighted option as a chip and keeps the list open for the next one.",when:"multiple"},{keys:"Escape",does:"Closes the list and puts back the chosen option's label; a second press on a closed field clears it only when it is clearable."},{keys:"ArrowLeft / ArrowRight",does:"Moves focus from an empty input into the chips and between them, and back to the input; in a right-to-left page the two keys swap, so each moves toward the side it points at.",when:"multiple"},{keys:"Backspace / Delete",does:"Removes the focused chip; Backspace in an empty input removes the last chip.",when:"multiple"},{keys:"Enter / Space",does:"Clears the field and returns focus to the input.",when:"on the Clear button (clearable)"}],y='The input is a combobox with aria-expanded and aria-autocomplete="list", named by `label` (pass `aria-label` when there is none) and described by `hint` or the error; an error sets aria-invalid. The highlighted option is announced through aria-activedescendant while focus stays in the input; a polite status says the number of results once typing settles, "No results for …" when nothing matches, and the `labels.loading` text while `loading` (the list is aria-busy). Chips are named by their label and each remove button by `labels.remove`; the clear and chevron buttons are named by `labels.clear` and `labels.toggle`.',f=[{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"hint",label:"Hint",type:"text",default:""},{group:"Content",key:"placeholder",label:"Placeholder",type:"text",default:""},{group:"Style",key:"labelPlacement",label:"Label placement",type:"select",options:["float","above"],default:"float"},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"placement",label:"Popup placement",type:"select",options:["bottom-start","bottom","bottom-end","top-start","top","top-end"],default:"bottom-start"},{group:"Style",key:"matchTriggerWidth",label:"Popup as wide as field",type:"toggle",default:!0},{group:"Style",key:"maxHeight",label:"Popup max height",type:"range",min:160,max:520,step:10,default:320},{group:"Style",key:"maxWidth",label:"Max width (0 = fill)",type:"range",min:0,max:640,step:10,default:380},{group:"Style",key:"fullWidth",label:"Full width",type:"toggle",default:!1},{group:"Behaviour",key:"allowCustom",label:"Free text (suggest)",type:"toggle",default:!1},{group:"Behaviour",key:"multiple",label:"Multiple",type:"toggle",default:!1},{group:"Behaviour",key:"creatable",label:"Create from text",type:"toggle",default:!1},{group:"Behaviour",key:"clearable",label:"Clear button",type:"toggle",default:!1},{group:"Behaviour",key:"openOnFocus",label:"Open on click",type:"toggle",default:!0},{group:"Behaviour",key:"autoHighlight",label:"Highlight first match",type:"toggle",default:!0},{group:"Behaviour",key:"minChars",label:"Characters before opening",type:"range",min:0,max:3,step:1,default:0},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"readOnly",label:"Read-only",type:"toggle",default:!1},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"State",key:"loading",label:"Loading results",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],v={"Label above":{labelPlacement:"above"},"Suggest (free text)":{allowCustom:!0,clearable:!0},"Multiple as chips":{multiple:!0,clearable:!0},"Create from text":{creatable:!0},Compact:{size:"sm",labelPlacement:"above"}},w=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:""},{key:"hint",control:{label:"Hint",group:"Content",kind:"text"},type:"string",default:""},{key:"placeholder",control:{label:"Placeholder",group:"Content",kind:"text"},type:"string",default:""},{key:"labelPlacement",control:{label:"Label placement",group:"Style",kind:"select"},options:["float","above"],type:'"float" | "above"',default:"float"},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"placement",control:{label:"Popup placement",group:"Style",kind:"select"},options:["bottom-start","bottom","bottom-end","top-start","top","top-end"],type:'"bottom-start" | "bottom" | "bottom-end" | "top-start" | "top" | "top-end"',default:"bottom-start"},{key:"matchTriggerWidth",control:{label:"Popup as wide as field",group:"Style",kind:"toggle"},type:"boolean",default:!0},{key:"maxHeight",control:{label:"Popup max height",group:"Style",kind:"range"},range:{min:160,max:520,step:10},type:"number",default:320},{key:"maxWidth",control:{label:"Max width (0 = fill)",group:"Style",kind:"range"},range:{min:0,max:640,step:10},type:"number",default:380},{key:"fullWidth",control:{label:"Full width",group:"Style",kind:"toggle"},type:"boolean",default:!1},{key:"allowCustom",control:{label:"Free text (suggest)",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"multiple",control:{label:"Multiple",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"creatable",control:{label:"Create from text",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"clearable",control:{label:"Clear button",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"openOnFocus",control:{label:"Open on click",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0},{key:"autoHighlight",control:{label:"Highlight first match",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0},{key:"minChars",control:{label:"Characters before opening",group:"Behaviour",kind:"range"},range:{min:0,max:3,step:1},type:"number",default:0},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"readOnly",control:{label:"Read-only",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"loading",control:{label:"Loading results",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"options",type:"Array<string | number | { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> } | { label: string; options: Array<string | number | { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }> }>",description:"Strings, { value, label, description?, icon?, disabled?, keywords? } objects, or groups { label, options: [...] }. A string s is short for { value: s, label: s }. keywords are extra words that match but are not shown. An option's own data-* and aria-* keys go onto its row."},{key:"value",type:"string | number | null | Array<string | number>",description:"Controlled value: an option's value (pick), an array of values (multiple), or the text (allowCustom). Pass it with onChange."},{key:"defaultValue",type:"string | number | null | Array<string | number>",description:"Starting value when uncontrolled; also what a form reset returns to.",default:null},{key:"onChange",type:"(value: string | number | null | Array<string | number>, detail: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> } | null | { value: string | number; selected: boolean; option: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> } | null }, event?: Event) => void",description:"(value, option, event) => void; with multiple (values, { value, selected, option }, event); with allowCustom (text, option | null, event) on every change of the text. Also fires on clear, create and a form reset that changes the value."},{key:"inputValue",type:"string",description:"Controlled text in the input (for server-side search). Pass it with onInputChange."},{key:"defaultInputValue",type:"string",description:"Starting text when the text is uncontrolled. Defaults to the chosen option's label (pick) or defaultValue (allowCustom)."},{key:"onInputChange",type:"(text: string, event?: Event) => void",description:"(text, event) => void, on every change of the text, including the label put back after a pick. Debounce in your own code."},{key:"open",type:"boolean",description:"Controlled open state. Pass it with onOpenChange."},{key:"defaultOpen",type:"boolean",description:"Open on first render when uncontrolled.",default:!1},{key:"onOpenChange",type:'(open: boolean, reason: "typing" | "input" | "trigger" | "keyboard" | "select" | "escape" | "outside" | "blur" | "clear" | "api" | "other", event?: Event) => void',description:"(open, reason, event) => void. reason: typing, input, trigger, keyboard, select, escape, outside, blur, clear, other."},{key:"onCreate",type:"(text: string, event?: Event) => void",description:'(text, event) => void, when the "Create …" row is picked (with creatable). Add the option to your list; the value becomes the text.'},{key:"filter",type:"((option: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }, query: string) => boolean) | false",description:"(option, query) => boolean to replace the matching, or false to show options as given (server-side search). The typed part is still marked when it can be found."},{key:"error",type:"string",description:"An error you already have; shown under the field, announced, and the field shakes once when it arrives."},{key:"revealErrors",type:"number",description:"Bump on every submit: the field marks itself touched, shows the required message if empty, and shakes.",default:0},{key:"name",type:"string",description:"Form field name. Pick mode submits the option's value (one entry per value with multiple); allowCustom submits the text."},{key:"id",type:"string",description:"Id for the <input>."},{key:"autoComplete",type:"string",description:`The input's autocomplete attribute. "off" keeps the browser's own autofill list from covering the popup.`,default:"off"},{key:"labels",type:"Partial<{ clear: string | (() => string); toggle: string | (() => string); empty: string | ((query: string) => string); none: string | (() => string); create: string | ((query: string) => string); loading: string | (() => string); remove: string | ((option: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }) => string); required: string; results: string | { zero?: string; one?: string; two?: string; few?: string; many?: string; other: string } | ((count: number, formatted: string, plural: string) => string) }>",description:'The words the field writes, for translation; pass only the ones you change and a Phrasebook on <Theme> fills the rest. Each is a string ({query}, {label}, {count} and {formatted} are filled in) or, as before, a function: { clear: "Clear", toggle: "Show options", empty: "No results for “{query}”", none: "No options", create: "Create “{query}”", loading: "Loading options", remove: "Remove {label}", required: "Choose an option", results: { one: "1 result", other: "{formatted} results" } }. results is a plural, picked by the number of results ({count} is the number, {formatted} the number written in the locale); a plain string given here fills {count} with the written number too, as before.'},{key:"renderOption",type:"(option: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }, state: { selected: boolean; highlighted: boolean; disabled: boolean; query: string }) => node",description:"(option, { selected, highlighted, disabled, query }) => node, the content of one row (the tick, keyboard and screen-reader behaviour stay)."},{key:"renderValue",type:"(option: { value: string | number; label?: node; description?: node; icon?: node; disabled?: boolean; keywords?: Array<string> }) => node",description:"(option) => node, a chip's content with multiple. In single pick mode the input shows the label as text."},{key:"ref",type:"Ref<HTMLInputElement>",description:"Goes to the <input>, for focus()."},{key:"...rest",type:"attributes",description:"Any other attribute (name, autoComplete, aria-*, data-*) goes to the text <input>. className and style go to the root <div> and are merged with the component's own."}],k=[],x={variant:null,size:["sm","md","lg"]},C={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","the list is open"],["data-empty","no option matches what was typed, or there are no options (not while loading)"],["data-loading","`loading` is on"],["data-disabled","`disabled` is on"],["data-readonly","`readOnly` is on"],["data-invalid","an error is shown under the field (`error`, or the required message)"]]}]},R={demo:!0},A="npm i motion react react-dom @base-ui/react   # React 18 or 19, motion >= 11",S="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",P=`import { Combobox } from "./components/combobox";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [tz, setTz] = useState<string | null>(null);

<Combobox
  label="Time zone"
  name="tz"
  placeholder="Search time zones"
  options={[
    { label: "Europe", options: [
      { value: "Europe/Lisbon", label: "Lisbon", description: "UTC+0" },
      { value: "Europe/Berlin", label: "Berlin", description: "UTC+1" },
    ] },
    { label: "Americas", options: [
      { value: "America/Bogota", label: "Bogotá", description: "UTC−5" },
      { value: "America/Sao_Paulo", label: "São Paulo", description: "UTC−3", keywords: ["Brasil"] },
    ] },
  ]}
  value={tz}
  onChange={(value) => setTz(value)}
  required
/>;

// server-side search
<Combobox
  label="Assign to"
  options={people}
  filter={false}
  inputValue={query}
  onInputChange={(text) => setQuery(text)}
  loading={isFetching}
  value={assignee}
  onChange={setAssignee}
/>;`,V=["@base-ui/react"],T=[{path:"combobox/index.jsx",bytes:59169},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6588},{path:"_shared/overlay.jsx",bytes:20148}],N=!0,E=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (name, autoComplete, aria-*, data-*) goes to the text <input>. className and style go to the root <div> and are merged with the component's own.
 */
export interface ComboboxCommonProps<V extends string | number = string | number> extends Omit<React.ComponentPropsWithoutRef<"input">, "options" | "value" | "defaultValue" | "onChange" | "inputValue" | "defaultInputValue" | "onInputChange" | "open" | "defaultOpen" | "onOpenChange" | "onCreate" | "filter" | "error" | "revealErrors" | "name" | "id" | "autoComplete" | "labels" | "renderOption" | "renderValue" | "ref" | "label" | "hint" | "placeholder" | "labelPlacement" | "size" | "placement" | "matchTriggerWidth" | "maxHeight" | "maxWidth" | "fullWidth" | "allowCustom" | "multiple" | "creatable" | "clearable" | "openOnFocus" | "autoHighlight" | "minChars" | "disabled" | "readOnly" | "required" | "loading" | "demo"> {
  /**
   * Strings, { value, label, description?, icon?, disabled?, keywords? } objects, or groups { label, options: [...] }. A string s is short for { value: s, label: s }. keywords are extra words that match but are not shown. An option's own data-* and aria-* keys go onto its row.
   */
  options?: Array<V | { value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> } | { label: string; options: Array<V | { value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> }> }>;
  /** Controlled text in the input (for server-side search). Pass it with onInputChange. */
  inputValue?: string;
  /**
   * Starting text when the text is uncontrolled. Defaults to the chosen option's label (pick) or defaultValue (allowCustom).
   */
  defaultInputValue?: string;
  /**
   * (text, event) => void, on every change of the text, including the label put back after a pick. Debounce in your own code.
   */
  onInputChange?: ((text: string, event?: Event) => void);
  /** Controlled open state. Pass it with onOpenChange. */
  open?: boolean;
  /**
   * Open on first render when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * (open, reason, event) => void. reason: typing, input, trigger, keyboard, select, escape, outside, blur, clear, other.
   */
  onOpenChange?: ((open: boolean, reason: "typing" | "input" | "trigger" | "keyboard" | "select" | "escape" | "outside" | "blur" | "clear" | "api" | "other", event?: Event) => void);
  /**
   * (text, event) => void, when the "Create …" row is picked (with creatable). Add the option to your list; the value becomes the text.
   */
  onCreate?: ((text: string, event?: Event) => void);
  /**
   * (option, query) => boolean to replace the matching, or false to show options as given (server-side search). The typed part is still marked when it can be found.
   */
  filter?: (((option: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> }, query: string) => boolean)) | false;
  /**
   * An error you already have; shown under the field, announced, and the field shakes once when it arrives.
   */
  error?: string;
  /**
   * Bump on every submit: the field marks itself touched, shows the required message if empty, and shakes.
   * @default 0
   */
  revealErrors?: number;
  /**
   * Form field name. Pick mode submits the option's value (one entry per value with multiple); allowCustom submits the text.
   */
  name?: string;
  /** Id for the <input>. */
  id?: string;
  /**
   * The input's autocomplete attribute. "off" keeps the browser's own autofill list from covering the popup.
   * @default "off"
   */
  autoComplete?: string;
  /**
   * The words the field writes, for translation; pass only the ones you change and a Phrasebook on <Theme> fills the rest. Each is a string ({query}, {label}, {count} and {formatted} are filled in) or, as before, a function: { clear: "Clear", toggle: "Show options", empty: "No results for “{query}”", none: "No options", create: "Create “{query}”", loading: "Loading options", remove: "Remove {label}", required: "Choose an option", results: { one: "1 result", other: "{formatted} results" } }. results is a plural, picked by the number of results ({count} is the number, {formatted} the number written in the locale); a plain string given here fills {count} with the written number too, as before.
   */
  labels?: Partial<{ clear: string | ((() => string)); toggle: string | ((() => string)); empty: string | (((query: string) => string)); none: string | ((() => string)); create: string | (((query: string) => string)); loading: string | ((() => string)); remove: string | (((option: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> }) => string)); required: string; results: string | { zero?: string; one?: string; two?: string; few?: string; many?: string; other: string } | (((count: number, formatted: string, plural: string) => string)) }>;
  /**
   * (option, { selected, highlighted, disabled, query }) => node, the content of one row (the tick, keyboard and screen-reader behaviour stay).
   */
  renderOption?: ((option: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> }, state: { selected: boolean; highlighted: boolean; disabled: boolean; query: string }) => React.ReactNode);
  /**
   * (option) => node, a chip's content with multiple. In single pick mode the input shows the label as text.
   */
  renderValue?: ((option: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> }) => React.ReactNode);
  /** Goes to the <input>, for focus(). */
  ref?: React.Ref<HTMLInputElement>;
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
   * Full width
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Free text (suggest)
   * @default false
   */
  allowCustom?: boolean;
  /**
   * Create from text
   * @default false
   */
  creatable?: boolean;
  /**
   * Clear button
   * @default false
   */
  clearable?: boolean;
  /**
   * Open on click
   * @default true
   */
  openOnFocus?: boolean;
  /**
   * Highlight first match
   * @default true
   */
  autoHighlight?: boolean;
  /**
   * Characters before opening
   * @default 0
   */
  minChars?: number;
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
   * Loading results
   * @default false
   */
  loading?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/** Combobox with \`multiple\` left out or false: one value. */
export interface ComboboxSingleProps<V extends string | number = string | number> extends ComboboxCommonProps<V> {
  /** Multiple. Left out or false: one value. */
  multiple?: false;
  /**
   * Controlled value: an option's value (pick), an array of values (multiple), or the text (allowCustom). Pass it with onChange.
   */
  value?: V | string | null;
  /**
   * Starting value when uncontrolled; also what a form reset returns to.
   * @default null
   */
  defaultValue?: V | string | null;
  /**
   * (value, option, event) => void; with multiple (values, { value, selected, option }, event); with allowCustom (text, option | null, event) on every change of the text. Also fires on clear, create and a form reset that changes the value.
   */
  onChange?: ((value: V | string | null, option: { value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> } | null, event?: Event) => void);
}

/** Combobox with \`multiple\`: a list of values. */
export interface ComboboxMultipleProps<V extends string | number = string | number> extends ComboboxCommonProps<V> {
  /** Multiple. */
  multiple: true;
  /**
   * Controlled value: an option's value (pick), an array of values (multiple), or the text (allowCustom). Pass it with onChange.
   */
  value?: Array<V | string>;
  /** Starting value when uncontrolled; also what a form reset returns to. */
  defaultValue?: Array<V | string>;
  /**
   * (value, option, event) => void; with multiple (values, { value, selected, option }, event); with allowCustom (text, option | null, event) on every change of the text. Also fires on clear, create and a form reset that changes the value.
   */
  onChange?: ((values: Array<V | string>, change: { value: V | string; selected: boolean; option: { value: V; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> } | null }, event?: Event) => void);
}

/**
 * Combobox with \`multiple\` decided at run time (a boolean, not true or false written out): the widest types.
 */
export interface ComboboxEitherProps<V extends string | number = string | number, M extends boolean = boolean> extends ComboboxCommonProps<V> {
  /** Multiple. */
  multiple: boolean extends M ? M : never;
  /**
   * Controlled value: an option's value (pick), an array of values (multiple), or the text (allowCustom). Pass it with onChange.
   */
  value?: string | number | null | Array<string | number>;
  /**
   * Starting value when uncontrolled; also what a form reset returns to.
   * @default null
   */
  defaultValue?: string | number | null | Array<string | number>;
  /**
   * (value, option, event) => void; with multiple (values, { value, selected, option }, event); with allowCustom (text, option | null, event) on every change of the text. Also fires on clear, create and a form reset that changes the value.
   */
  onChange?: ((value: string | number | null | Array<string | number>, detail: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> } | null | { value: string | number; selected: boolean; option: { value: string | number; label?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; keywords?: Array<string> } | null }, event?: Event) => void);
}

export type ComboboxProps<V extends string | number = string | number> = ComboboxSingleProps<V> | ComboboxMultipleProps<V> | ComboboxEitherProps<V>;

/**
 * Combobox. Searchable dropdown field: type to filter a long list and pick from it, or type free text with suggestions (autocomplete).
 * Docs: the \`usage\` field of components/combobox/meta.json.
 */
export declare function Combobox<V extends string | number = string | number>(props: ComboboxSingleProps<V>): React.ReactElement | null;
export declare function Combobox<V extends string | number = string | number>(props: ComboboxMultipleProps<V>): React.ReactElement | null;
export declare function Combobox<V extends string | number = string | number, M extends boolean = boolean>(props: ComboboxEitherProps<V, M>): React.ReactElement | null;`,q={slug:"combobox",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"accessibility",summary:"Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.",scope:"kit"},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"For TypeScript: a single Combobox's value, defaultValue and onChange take one value (V | string | null), and a multiple one takes a list of V | string. Code that passed an array to a single Combobox is now refused. The usage example declares its state as useState<string | null>(null)."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-open, data-empty, data-loading, data-disabled, data-readonly and data-invalid while each is true, listed with its promised names in a styling field. An option's own data-* and aria-* keys go onto its row. Its words are read through `labels`, then a Phrasebook on <Theme>, then English; `results` is a plural ({ one, other }), and a label given as a function still works. The description line under an option and the empty note read their size from the type scale."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In a right-to-left page the chevron and the clear button sit at the end of the field (the left) and the text keeps clear of them, a chip's padding and a leaving chip's collapse follow the direction, the typed part's underline wipes in from the right, and ArrowLeft / ArrowRight move between chips toward the side they point at."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the box's height, the text, the label and the message line follow (the popup's options and chips keep their size). On phones and touch screens the text stays 16px. Nothing changes where it is not set.",scope:"kit"},{version:"0.1.0",date:"2026-11-22",kind:"added",summary:"First version of Combobox."}]},O=[],B=["select","stepper","slider"],z={slug:e,name:t,export:"Combobox",category:n,categoryName:o,subcategory:a,subcategoryName:r,level:l,platform:s,tier:i,added:d,lead:u,description:p,hint:h,usage:c,intents:g,states:b,keyboard:m,screenReader:y,controls:f,presets:v,props:w,exports:k,matrix:x,styling:C,demoProps:R,install:A,theming:S,usageSnippet:P,dependencies:V,files:T,typed:N,types:E,history:q,recipes:O,related:B};export{d as added,n as category,o as categoryName,f as controls,z as default,R as demoProps,V as dependencies,p as description,k as exports,T as files,h as hint,q as history,A as install,g as intents,m as keyboard,u as lead,l as level,x as matrix,t as name,s as platform,v as presets,w as props,O as recipes,B as related,y as screenReader,e as slug,b as states,C as styling,a as subcategory,r as subcategoryName,S as theming,i as tier,N as typed,E as types,c as usage,P as usageSnippet};
