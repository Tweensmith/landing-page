const e="hex-field",t="Hex Field",n="forms",a="Forms",o="text-entry",s="Text entry",i="primitive",r="web",l="free",h="2026-11-27",d="A text field for one colour.",c="It takes hex digits with or without the #, a pasted rgb(), hsl() or oklch(), or a colour's name, and holds the colour as lowercase hex. A chip in the field shows the colour the text means as it is typed. The value changes when the field is left, on Enter or on a paste, and only when the text is a colour, so half-typed text never reaches your `onChange`. Text that is not a colour stays, with a message, and holds a form back.",u="Type a colour: hex digits, rgb() or a name. The chip follows as you type, and the text becomes hex when you leave the field.",p="Use where someone types or pastes one exact colour: a brand colour in settings, a theme's accent. To choose from a few preset colours use Swatch Group; to show a colour use Swatch. The field holds a colour as lowercase hex, `#rrggbb` (`#rrggbbaa` with `alpha` when the colour is not solid), or an empty string for no colour. Controlled: pass `value` and set it in `onChange`. Uncontrolled: seed it with `defaultValue`. Either may be given in any form the field reads. It reads three, four, six or eight hex digits with or without the # (four and eight carry an alpha, so with `alpha` off they pass only when it is full), `rgb()` written as CSS writes it, and, once the page is live, anything else a browser calls a colour: `hsl()`, `oklch()`, a colour's name. Full-width letters and digits are read as plain ones. A colour outside sRGB becomes the nearest sRGB hex. A variable (`var(--brand)`), `currentColor` and `light-dark()` are refused: they have no one colour until they are somewhere on a page. While someone types, the chip shows the colour the text means so far, and `onPreview` is given what the text means each time that changes: the hex, an empty string when the box is emptied, or `null` when the text is not a colour. It also hears the colour come back on Escape, on a form's reset and when a controlling parent keeps its own value, and it is not called for the first value; use it for a live preview elsewhere on the page. The value itself is taken when the field is left, on Enter, or when a colour is pasted as the whole of the text (a paste into text already there waits, like typing): then `onChange` is given the hex (or an empty string when the field was emptied) and the text is rewritten as that hex. `onChange` is never given text that is not a colour, nor a colour that was only passed through on the way to a longer one, so an app that saves on change never saves a colour nobody meant. Text that is not a colour stays in the box when the field is left, with `messages.invalid`; the box shakes once, the held colour and the chip stay the last good colour, and a form around the field is not sent. Escape puts the held colour's text back; inside a dialog that Escape is used up and the dialog stays open, and with nothing to put back it passes on. With `alpha` off a colour that is not solid is refused with `messages.solid`; if `alpha` is turned off while one is held, the text stays with that message, the field holds and sends nothing, and `onChange` is not called. `required` refuses an empty field with `messages.required`. A message appears when the field is left, or Enter is pressed, with something wrong; it stays until the text is a colour again, and is not shown again until the field is next left with something wrong. `error` shows a message of your own (for example from the server). `name` sends the held hex with a form through a hidden input (a `form` attribute you pass is carried to it), so a form never receives the text as typed; a form that skips validation is sent the last colour held while the box shows text that is not one. `hint` is the line under the field. `label` and `labelPlacement` (\"float\" or \"above\") work as on Text Field, and `revealErrors` (a number a form raises on each submit) shows the message without a blur. A controlling parent that keeps its own value sees the field return to it when the field is left; one that sets the value only later (after a request) sees the old colour until it does, so keep the new value in state at once. The chip is not a button and not a picker: it only shows the colour. The text is set in the monospace font, and the box reads left to right on any page, chip first. The box takes 64 characters at most; pass `maxLength` to change that. Unknown props go to the `<input>`. A value given as a colour's name on a server is shown as written until the page is live, then as hex, and a form sent before then carries no colour for it: give the first value as hex where that matters. The box, label and message are the shared field's.",f=["hex colour input field","type a colour as hex or rgb","text field for a brand colour with a preview chip","paste a colour and get its hex","colour field in a settings form","validate that a text is a colour"],m=["default","hover","focus","disabled","error","empty"],g=[{keys:"Tab",does:"Moves to the field; leaving it takes the colour and rewrites the text as hex, or shows the message when it is not a colour."},{keys:"Escape",does:"Puts the held colour's text back, undoing what was typed since the colour was last taken. A dialog around the field stays open; with nothing to put back, Escape passes on to it."},{keys:"Enter",does:"Takes the colour without leaving the field, and sends the form around it. When the text is not a colour it shows the message instead. While an input method is composing, Enter confirms the word and takes nothing."}],y="A text input named by `label`. The hint or the error line is linked with aria-describedby and read in a live region (assertive for an error), and an error sets aria-invalid. The chip is hidden from a screen reader: the value is the text itself. The message for text that is not a colour, and for an empty required field, is also the field's validation message to the browser, so a form says the same words. In forced colours the chip keeps its true colour and gains an edge.",b=[{group:"Content",key:"label",label:"Label",type:"text",default:"Colour"},{group:"Content",key:"hint",label:"Hint",type:"text",default:""},{group:"Style",key:"labelPlacement",label:"Label placement",type:"select",options:["float","above"],default:"float"},{group:"Behaviour",key:"alpha",label:"Allow transparency",type:"toggle",default:!1},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"State",key:"readOnly",label:"Read only",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={"Label above":{labelPlacement:"above"},"With transparency":{alpha:!0,label:"Overlay colour"}},v=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"Colour",description:"The field's label. An empty string for none (then give the input an aria-label)."},{key:"hint",control:{label:"Hint",group:"Content",kind:"text"},type:"string",default:"",description:"A line under the field."},{key:"labelPlacement",control:{label:"Label placement",group:"Style",kind:"select"},options:["float","above"],type:'"float" | "above"',default:"float",description:"float: the label sits in the box and rises on focus or with a value. above: a static label over the box."},{key:"alpha",control:{label:"Allow transparency",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1,description:"Also accept a colour that is not solid, held as eight hex digits."},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"An empty field is an error on leaving and holds a form back."},{key:"readOnly",control:{label:"Read only",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Shown and sent, not editable."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Shown but not editable or sent."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"With no value: a sample colour and a hint. Gallery only."},{key:"value",type:"string",description:"The colour (controlled), in any form the field reads; it is held and reported as lowercase hex. An empty string for none."},{key:"defaultValue",type:"string",description:"The first colour (uncontrolled), and the one a form's reset returns to.",default:""},{key:"onChange",type:"(value: string) => void",description:"Called with the hex when a different colour is taken (on leaving the field, Enter, or a colour pasted whole), and with an empty string when the field was emptied. Never with text that is not a colour."},{key:"onPreview",type:"(value: string | null) => void",description:"Called with what the text means each time that changes: the hex, an empty string when the box is emptied, null when the text is not a colour. Not called for the first value."},{key:"onBlur",type:"(event: React.FocusEvent<HTMLInputElement>) => void",description:"Called when the field loses focus."},{key:"onFocus",type:"(event: React.FocusEvent<HTMLInputElement>) => void",description:"Called when the field takes focus."},{key:"revealErrors",type:"number",description:"Raise it on every submit: the field shows its message at once and shakes if anything is wrong.",default:0},{key:"messages",type:"{ required?: string; invalid?: string; solid?: string }",description:'The error copy, over a Phrasebook given to <Theme> and the English defaults: required "Enter a colour", invalid "Enter a valid colour", solid "Enter a colour with no transparency".'},{key:"error",type:"string",description:"A message of your own; marks the field invalid."},{key:"maxWidth",type:"number",description:"The field's widest, in px. 0 for none.",default:240},{key:"id",type:"string",description:"The input's id."},{key:"name",type:"string",description:"The field's name in a form. The held hex is sent, never the text as typed."},{key:"autoFocus",type:"boolean",description:"Focus the field when it mounts.",default:!1},{key:"placeholder",type:"string",description:"Shown in an empty box (with a floating label, once the label has risen)."},{key:"className",type:"string",description:"Class on the root, beside the component's own."},{key:"style",type:"React.CSSProperties",description:"Style on the root. The --ts-hex-field-* variables can be set here or on any element above."},{key:"ref",type:"Ref<HTMLInputElement>",description:"The input."},{key:"...rest",type:"attributes",description:"Any other attribute (aria-*, data-*, onKeyDown, onPaste, maxLength) goes to the <input>; `form` goes to the hidden input too."}],x=[],k={variant:null,size:null},T={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-invalid","a message shows: the text is not a colour, a required field is empty, or `error` is set"],["data-empty","the chip shows no colour"],["data-readonly","`readOnly` is on"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-hex-field-chip-radius","`--ts-radius-sm`, at most 30%","The chip's corners"],["--ts-hex-field-chip-line","`--ts-ink` at 16%","The chip's edge"]]}]},E={demo:!0},C="npm i motion react react-dom   # React 18 or 19, motion >= 11",S="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",F=`import { HexField } from "./components/hex-field";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
// a brand colour in settings, saved whenever it becomes a different colour
const [brand, setBrand] = useState("#2f6fed");
<HexField label="Brand colour" value={brand} onChange={setBrand} hint="Hex, rgb() or a colour's name." />;

// in a form, uncontrolled: the hex is what the form receives
<HexField label="Accent" labelPlacement="above" name="accent" required defaultValue="#14a078" />;

// a colour that may be see-through
<HexField label="Overlay" alpha defaultValue="#00000080" />;`,A=[],R=[{path:"hex-field/index.jsx",bytes:15320},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624},{path:"swatch/index.jsx",bytes:21091},{path:"swatch/core.js",bytes:6112}],P=!0,H=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (aria-*, data-*, onKeyDown, onPaste, maxLength) goes to the <input>; \`form\` goes to the hidden input too.
 */
export interface HexFieldProps extends Omit<React.ComponentPropsWithoutRef<"input">, "label" | "labelPlacement" | "hint" | "value" | "defaultValue" | "onChange" | "onPreview" | "onBlur" | "onFocus" | "alpha" | "disabled" | "readOnly" | "required" | "revealErrors" | "messages" | "error" | "maxWidth" | "id" | "name" | "autoFocus" | "placeholder" | "demo" | "className" | "style" | "ref"> {
  /**
   * The field's label. An empty string for none (then give the input an aria-label).
   * @default "Colour"
   */
  label?: string;
  /**
   * float: the label sits in the box and rises on focus or with a value. above: a static label over the box.
   * @default "float"
   */
  labelPlacement?: "float" | "above";
  /**
   * A line under the field.
   * @default ""
   */
  hint?: string;
  /**
   * The colour (controlled), in any form the field reads; it is held and reported as lowercase hex. An empty string for none.
   */
  value?: string;
  /**
   * The first colour (uncontrolled), and the one a form's reset returns to.
   * @default ""
   */
  defaultValue?: string;
  /**
   * Called with the hex when a different colour is taken (on leaving the field, Enter, or a colour pasted whole), and with an empty string when the field was emptied. Never with text that is not a colour.
   */
  onChange?: ((value: string) => void);
  /**
   * Called with what the text means each time that changes: the hex, an empty string when the box is emptied, null when the text is not a colour. Not called for the first value.
   */
  onPreview?: ((value: string | null) => void);
  /** Called when the field loses focus. */
  onBlur?: ((event: React.FocusEvent<HTMLInputElement>) => void);
  /** Called when the field takes focus. */
  onFocus?: ((event: React.FocusEvent<HTMLInputElement>) => void);
  /**
   * Also accept a colour that is not solid, held as eight hex digits.
   * @default false
   */
  alpha?: boolean;
  /**
   * Shown but not editable or sent.
   * @default false
   */
  disabled?: boolean;
  /**
   * Shown and sent, not editable.
   * @default false
   */
  readOnly?: boolean;
  /**
   * An empty field is an error on leaving and holds a form back.
   * @default false
   */
  required?: boolean;
  /**
   * Raise it on every submit: the field shows its message at once and shakes if anything is wrong.
   * @default 0
   */
  revealErrors?: number;
  /**
   * The error copy, over a Phrasebook given to <Theme> and the English defaults: required "Enter a colour", invalid "Enter a valid colour", solid "Enter a colour with no transparency".
   */
  messages?: { required?: string; invalid?: string; solid?: string };
  /** A message of your own; marks the field invalid. */
  error?: string;
  /**
   * The field's widest, in px. 0 for none.
   * @default 240
   */
  maxWidth?: number;
  /** The input's id. */
  id?: string;
  /** The field's name in a form. The held hex is sent, never the text as typed. */
  name?: string;
  /**
   * Focus the field when it mounts.
   * @default false
   */
  autoFocus?: boolean;
  /** Shown in an empty box (with a floating label, once the label has risen). */
  placeholder?: string;
  /**
   * With no value: a sample colour and a hint. Gallery only.
   * @default false
   */
  demo?: boolean;
  /** Class on the root, beside the component's own. */
  className?: string;
  /** Style on the root. The --ts-hex-field-* variables can be set here or on any element above. */
  style?: React.CSSProperties;
  /** The input. */
  ref?: React.Ref<HTMLInputElement>;
}

/**
 * Hex Field. A text field for one colour.
 * Docs: the \`usage\` field of components/hex-field/meta.json.
 */
export declare function HexField(props: HexFieldProps): React.ReactElement | null;`,q={slug:"hex-field",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the event of `onFocus` and `onBlur` as React's own, `React.FocusEvent<HTMLInputElement>`, which is what they always received. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"accessibility",summary:"Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.",scope:"kit"},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"`data-readonly` on the root while `readOnly` is on, as on the other fields."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The record lists what a stylesheet can rely on in its styling field (data-disabled, data-invalid and data-empty on the root; --ts-hex-field-chip-radius and --ts-hex-field-chip-line), in place of the list in its usage text. The words are read through `messages`, then a Phrasebook on Theme, then the English table."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Typing with an input method (Japanese, Chinese, Korean): the Enter that confirms a conversion no longer takes the half-typed text."},{version:"0.1.0",date:"2026-11-27",kind:"changed",summary:"Its record names the element other attributes go to, the <input>, so its types say so. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-27",kind:"added",summary:"First version of Hex Field."}]},L=[],W=["swatch-group","swatch","text-field"],N={slug:e,name:t,export:"HexField",category:n,categoryName:a,subcategory:o,subcategoryName:s,level:i,platform:r,tier:l,added:h,lead:d,description:c,hint:u,usage:p,intents:f,states:m,keyboard:g,screenReader:y,controls:b,presets:w,props:v,exports:x,matrix:k,styling:T,demoProps:E,install:C,theming:S,usageSnippet:F,dependencies:A,files:R,typed:P,types:H,history:q,recipes:L,related:W};export{h as added,n as category,a as categoryName,b as controls,N as default,E as demoProps,A as dependencies,c as description,x as exports,R as files,u as hint,q as history,C as install,f as intents,g as keyboard,d as lead,i as level,k as matrix,t as name,r as platform,w as presets,v as props,L as recipes,W as related,y as screenReader,e as slug,m as states,T as styling,o as subcategory,s as subcategoryName,S as theming,l as tier,P as typed,H as types,p as usage,F as usageSnippet};
