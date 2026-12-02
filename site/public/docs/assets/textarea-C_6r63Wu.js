const e="textarea",t="Textarea",n="forms",a="Forms",o="text-entry",s="Text entry",r="primitive",i="web",l="free",d="2026-11-21",h="Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.",u="",c="Type a few lines and watch the box grow.",m='Use for text that can run past one line: a bio, a message, a comment, a long answer. Give it `label` (or `aria-label` when there is no visible label), `name`, and `value` + `onChange` if you own the state. It starts at `rows` lines (3) and grows with a spring as lines are added, up to `maxRows` (8; 0 = no limit), then scrolls; `autoGrow={false}` keeps it at `rows`, and `resize="vertical"` gives a manual drag handle instead. `maxLength` shows an n/max counter and a "Keep it under N characters" error once the text runs over (it never cuts the text); `showCount={false}` hides the counter. Show a server error with `error`; bump `revealErrors` on every submit so the field shakes even when the message is the same as last time. In a form with Text Field, Password Field and Tag Input, give every field the same `labelPlacement` ("above" or "float") so the labels read as one design. Enter adds a new line (it does not submit). The ref is the <textarea>; unknown props (aria-*, data-*, onKeyDown, spellCheck) go to it. A <form> reset puts it back to `defaultValue`. A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the text, its line height, the label and the message line follow, and the box grows by the same lines; on phones and touch screens the text stays 16px.',p=["multi-line text input","bio or about me box on a profile form","message or comment box that grows as you type","feedback form with a long answer field","auto-growing textarea with character count"],f=["default","hover","focus","disabled","error","success"],g=[{keys:"Tab",does:"Moves focus into the text box; leaving it checks the value and shows any error."},{keys:"Enter",does:"Starts a new line; the box grows with the text up to `maxRows`, then scrolls."},{keys:"Character",does:"Types into the box; once an error shows, it clears or changes as you type."}],b='A multi-line text box named by `label`. The hint, error or success line is linked with aria-describedby and read in a live region (assertive for an error), and an error sets aria-invalid. With `maxLength` the count is part of the description, read as "n of max characters" (`messages.count`) when the box takes focus.',y=[{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"hint",label:"Hint",type:"text",default:""},{group:"Style",key:"labelPlacement",label:"Label placement",type:"select",options:["above","float"],default:"above"},{group:"Behaviour",key:"rows",label:"Rows",type:"range",min:1,max:10,step:1,default:3},{group:"Behaviour",key:"maxRows",label:"Max rows (0 = no limit)",type:"range",min:0,max:20,step:1,default:8},{group:"Behaviour",key:"maxLength",label:"Max length (0 = off)",type:"range",min:0,max:1e3,step:10,default:0},{group:"Behaviour",key:"validate",label:"Validate",type:"select",options:["none","required"],default:"none"},{group:"Behaviour",key:"resize",label:"Resize handle",type:"select",options:["none","vertical"],default:"none"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],x={Bio:{label:"Bio",hint:"Shown on your profile.",maxLength:200,rows:3},"Floating label":{label:"Message",labelPlacement:"float",rows:4},Feedback:{label:"What could we do better?",validate:"required",rows:4,maxRows:12}},w=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"",description:"Visible label. Empty by default: then pass aria-label so the box still has a name."},{key:"hint",control:{label:"Hint",group:"Content",kind:"text"},type:"string",default:"",description:"Help line under the box. An error or success message replaces it while it shows."},{key:"labelPlacement",control:{label:"Label placement",group:"Style",kind:"select"},options:["above","float"],type:'"above" | "float"',default:"above",description:'"above": a static label over the box (as Password Field and Tag Input draw it). "float": the label sits inside the box on the first line and floats up on focus or once there is text (as Text Field draws it). Use the same value on every field of a form.'},{key:"rows",control:{label:"Rows",group:"Behaviour",kind:"range"},range:{min:1,max:10,step:1},type:"number",default:3,description:"Lines the box shows when empty; it never gets shorter than this."},{key:"maxRows",control:{label:"Max rows (0 = no limit)",group:"Behaviour",kind:"range"},range:{min:0,max:20,step:1},type:"number",default:8,description:"Lines the box grows to before it scrolls. 0 lets it grow with the text."},{key:"maxLength",control:{label:"Max length (0 = off)",group:"Behaviour",kind:"range"},range:{min:0,max:1e3,step:10},type:"number",default:0,description:"Character limit. Shows the n/max counter, turns it red when over and shows the tooLong error after blur. Never cuts the text. 0 = no limit."},{key:"validate",control:{label:"Validate",group:"Behaviour",kind:"select"},options:["none","required"],type:'"none" | "required" | ((value: string, messages: { required?: string; tooLong?: string | ((max: number) => string); invalid?: string; count?: (n: number, max: number) => string }) => string | null)',default:"none",description:'"none" | "required", or a function (value, messages) => string | null: return the error message, or null when the value is fine. Runs on blur, then live once an error shows.'},{key:"resize",control:{label:"Resize handle",group:"Behaviour",kind:"select"},options:["none","vertical"],type:'"none" | "vertical"',default:"none",description:`"vertical" shows the browser's drag handle so the person sets the height; auto-grow is off then.`},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Not focusable, dimmed, left out of FormData."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:'Sample content for the gallery: label "Message", a hint and a placeholder. Your own label, hint and placeholder win. Off by default.'},{key:"placeholder",type:"string",description:'Shown inside the empty box (with labelPlacement="float", once the label has floated).'},{key:"value",type:"string",description:"Controlled value: pass it with onChange and the box shows exactly this. Leave undefined to let it keep its own (seeded by defaultValue)."},{key:"defaultValue",type:"string",description:"Initial value when uncontrolled. A <form> reset returns to it.",default:""},{key:"onChange",type:"(value: string) => void",description:"(value: string) => void, on every keystroke (and on form reset)."},{key:"onBlur",type:"(event: React.FocusEvent<HTMLTextAreaElement>) => void",description:"(event) => void, after the field marks itself touched and validates."},{key:"onFocus",type:"(event: React.FocusEvent<HTMLTextAreaElement>) => void",description:"(event) => void."},{key:"minRows",type:"number",description:"Same as rows (the shortest the box gets); wins over rows when both are set."},{key:"autoGrow",type:"boolean",description:"Grow with the text (a spring per added line; instant under reduced motion). false keeps the box at rows and scrolls.",default:!0},{key:"showCount",type:"boolean",description:"With maxLength set, show the n/max counter (11px mono, --ts-ink2). false keeps the length rule without the counter.",default:!0},{key:"messages",type:"{ required?: string; tooLong?: string | ((max: number) => string); invalid?: string; count?: string | ((n: number, max: number) => string) }",description:'Copy, over a Phrasebook given to <Theme> and the English defaults: { required: "This field is required", tooLong: "Keep it under {max} characters", invalid: "Check this field", count: "{count} of {max} characters" (the counter as screen readers hear it) }. {max} is the limit and {count} the length; `tooLong` and `count` may also be functions, (max) and (n, max), as before.'},{key:"error",type:"string",description:"An error you already have (for example from the server). Shown as the field's error until you clear it; the box shakes once when it appears."},{key:"successText",type:"string",description:"Message under the box once it validates (only with a validate rule). Empty by default: only the check shows.",default:""},{key:"showSuccess",type:"boolean",description:"Show the check and successText when the value passes a validate rule. false keeps a valid field neutral.",default:!0},{key:"revealErrors",type:"number",description:"Bump on every submit (0 → 1 → 2…): marks the field touched and shakes it while anything is wrong, including an `error` you pass, even if the message is the same as last time.",default:0},{key:"required",type:"boolean",description:'Marks the textarea required (native constraint and aria) and adds * to the label. With validate="none" it also applies the required rule.',default:!1},{key:"readOnly",type:"boolean",description:"Text can be read and selected but not edited.",default:!1},{key:"id",type:"string",description:"id of the <textarea>. Generated when omitted."},{key:"name",type:"string",description:"Form field name; the <textarea> carries the value in FormData."},{key:"autoComplete",type:"string",description:"autocomplete token, passed to the <textarea>. Unset by default."},{key:"autoFocus",type:"boolean",description:"Focus the textarea on mount.",default:!1},{key:"maxWidth",type:"number",description:"Widest the field grows, in px. 0 lets it fill its container.",default:380},{key:"ref",type:"Ref<HTMLTextAreaElement>",description:"Forwarded to the <textarea>: focus(), select(), setSelectionRange(), measure."},{key:"className",type:"string",description:"Added to the root (the element that holds label, box and message line)."},{key:"style",type:"React.CSSProperties",description:"Inline style on the root."}],v=[],k={variant:null,size:null},T={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-invalid","an error shows: a rule failed after the field was left, the text is over `maxLength`, or `error` is set"],["data-success","the value passed its rule after the field was left, while `showSuccess` is on (the check shows)"],["data-readonly","`readOnly` is on"]]}]},L={demo:!0,maxLength:500},R="npm i motion react react-dom   # React 18 or 19, motion >= 11",S="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",F=`import { Theme } from "./components/_shared/theme";
import { Textarea } from "./components/textarea";
import { TextField } from "./components/text-field";

<Theme preset="tweensmith" mode="dark">
  <form onSubmit={save}>
    <TextField label="Display name" labelPlacement="above" type="text" icon="none" validate="none" name="name" maxWidth={0} />
    <Textarea
      ref={bioRef}
      label="Bio"
      labelPlacement="above"
      name="bio"
      placeholder="What you make and how, in a sentence or two."
      rows={3}
      maxRows={8}
      maxLength={200}
      value={bio}
      onChange={setBio}
      error={serverError}
      revealErrors={submits}
      maxWidth={0}
    />
  </form>
</Theme>`,C=[],E=[{path:"textarea/index.jsx",bytes:13455},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6588}],P=!0,q=`import type * as React from "react";

export interface TextareaProps {
  /**
   * Visible label. Empty by default: then pass aria-label so the box still has a name.
   * @default ""
   */
  label?: string;
  /**
   * "above": a static label over the box (as Password Field and Tag Input draw it). "float": the label sits inside the box on the first line and floats up on focus or once there is text (as Text Field draws it). Use the same value on every field of a form.
   * @default "above"
   */
  labelPlacement?: "above" | "float";
  /**
   * Help line under the box. An error or success message replaces it while it shows.
   * @default ""
   */
  hint?: string;
  /** Shown inside the empty box (with labelPlacement="float", once the label has floated). */
  placeholder?: string;
  /**
   * Controlled value: pass it with onChange and the box shows exactly this. Leave undefined to let it keep its own (seeded by defaultValue).
   */
  value?: string;
  /**
   * Initial value when uncontrolled. A <form> reset returns to it.
   * @default ""
   */
  defaultValue?: string;
  /** (value: string) => void, on every keystroke (and on form reset). */
  onChange?: ((value: string) => void);
  /** (event) => void, after the field marks itself touched and validates. */
  onBlur?: ((event: React.FocusEvent<HTMLTextAreaElement>) => void);
  /** (event) => void. */
  onFocus?: ((event: React.FocusEvent<HTMLTextAreaElement>) => void);
  /**
   * Lines the box shows when empty; it never gets shorter than this.
   * @default 3
   */
  rows?: number;
  /** Same as rows (the shortest the box gets); wins over rows when both are set. */
  minRows?: number;
  /**
   * Lines the box grows to before it scrolls. 0 lets it grow with the text.
   * @default 8
   */
  maxRows?: number;
  /**
   * Grow with the text (a spring per added line; instant under reduced motion). false keeps the box at rows and scrolls.
   * @default true
   */
  autoGrow?: boolean;
  /**
   * "vertical" shows the browser's drag handle so the person sets the height; auto-grow is off then.
   * @default "none"
   */
  resize?: "none" | "vertical";
  /**
   * Character limit. Shows the n/max counter, turns it red when over and shows the tooLong error after blur. Never cuts the text. 0 = no limit.
   * @default 0
   */
  maxLength?: number;
  /**
   * With maxLength set, show the n/max counter (11px mono, --ts-ink2). false keeps the length rule without the counter.
   * @default true
   */
  showCount?: boolean;
  /**
   * "none" | "required", or a function (value, messages) => string | null: return the error message, or null when the value is fine. Runs on blur, then live once an error shows.
   * @default "none"
   */
  validate?: "none" | "required" | (((value: string, messages: { required?: string; tooLong?: string | (((max: number) => string)); invalid?: string; count?: ((n: number, max: number) => string) }) => string | null));
  /**
   * Copy, over a Phrasebook given to <Theme> and the English defaults: { required: "This field is required", tooLong: "Keep it under {max} characters", invalid: "Check this field", count: "{count} of {max} characters" (the counter as screen readers hear it) }. {max} is the limit and {count} the length; \`tooLong\` and \`count\` may also be functions, (max) and (n, max), as before.
   */
  messages?: { required?: string; tooLong?: string | (((max: number) => string)); invalid?: string; count?: string | (((n: number, max: number) => string)) };
  /**
   * An error you already have (for example from the server). Shown as the field's error until you clear it; the box shakes once when it appears.
   */
  error?: string;
  /**
   * Message under the box once it validates (only with a validate rule). Empty by default: only the check shows.
   * @default ""
   */
  successText?: string;
  /**
   * Show the check and successText when the value passes a validate rule. false keeps a valid field neutral.
   * @default true
   */
  showSuccess?: boolean;
  /**
   * Bump on every submit (0 → 1 → 2…): marks the field touched and shakes it while anything is wrong, including an \`error\` you pass, even if the message is the same as last time.
   * @default 0
   */
  revealErrors?: number;
  /**
   * Marks the textarea required (native constraint and aria) and adds * to the label. With validate="none" it also applies the required rule.
   * @default false
   */
  required?: boolean;
  /**
   * Not focusable, dimmed, left out of FormData.
   * @default false
   */
  disabled?: boolean;
  /**
   * Text can be read and selected but not edited.
   * @default false
   */
  readOnly?: boolean;
  /** id of the <textarea>. Generated when omitted. */
  id?: string;
  /** Form field name; the <textarea> carries the value in FormData. */
  name?: string;
  /** autocomplete token, passed to the <textarea>. Unset by default. */
  autoComplete?: string;
  /**
   * Focus the textarea on mount.
   * @default false
   */
  autoFocus?: boolean;
  /**
   * Widest the field grows, in px. 0 lets it fill its container.
   * @default 380
   */
  maxWidth?: number;
  /** Forwarded to the <textarea>: focus(), select(), setSelectionRange(), measure. */
  ref?: React.Ref<HTMLTextAreaElement>;
  /** Added to the root (the element that holds label, box and message line). */
  className?: string;
  /** Inline style on the root. */
  style?: React.CSSProperties;
  /**
   * Sample content for the gallery: label "Message", a hint and a placeholder. Your own label, hint and placeholder win. Off by default.
   * @default false
   */
  demo?: boolean;
}

/**
 * Textarea. Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.
 * Docs: the \`usage\` field of components/textarea/meta.json.
 */
export declare function Textarea(props: TextareaProps): React.ReactElement | null;`,B={slug:"textarea",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the event of `onFocus` and `onBlur` as React's own, `React.FocusEvent<HTMLTextAreaElement>`, which is what they always received. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"accessibility",summary:"Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.",scope:"kit"},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"`data-readonly` on the root while `readOnly` is on, as on the other fields."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-disabled, data-invalid and data-success while each state is on, so a stylesheet can hook every state; the record lists them in its styling field. The words come from one English table read through `messages`, then a Phrasebook on Theme; `tooLong` and `count` also take a string with {max} and {count}, and functions still work."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In right-to-left pages the check mark sits at the end of the box with room kept for it there, and the character counter sits at the end of the message line (both were pinned to the right)."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the text, its line height, the label and the message line follow, and the box grows by the same lines. On phones and touch screens the text stays 16px. Nothing changes where it is not set.",scope:"kit"},{version:"0.1.0",date:"2026-11-21",kind:"added",summary:"First version of Textarea."}]},M=[],A=["text-field","password-field","tag-input"],W={slug:e,name:t,export:"Textarea",category:n,categoryName:a,subcategory:o,subcategoryName:s,level:r,platform:i,tier:l,added:d,lead:h,description:u,hint:c,usage:m,intents:p,states:f,keyboard:g,screenReader:b,controls:y,presets:x,props:w,exports:v,matrix:k,styling:T,demoProps:L,install:R,theming:S,usageSnippet:F,dependencies:C,files:E,typed:P,types:q,history:B,recipes:M,related:A};export{d as added,n as category,a as categoryName,y as controls,W as default,L as demoProps,C as dependencies,u as description,v as exports,E as files,c as hint,B as history,R as install,p as intents,g as keyboard,h as lead,r as level,k as matrix,t as name,i as platform,x as presets,w as props,M as recipes,A as related,b as screenReader,e as slug,f as states,T as styling,o as subcategory,s as subcategoryName,S as theming,l as tier,P as typed,q as types,m as usage,F as usageSnippet};
