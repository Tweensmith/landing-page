const e="otp-input",t="OTP Input",n="forms",o="Forms",s="text-entry",a="Text entry",r="primitive",i="web",l="free",d="One-time code entry: auto-advance, Backspace steps back, paste fills every cell, arrows move, SMS autofill supported.",c="You check the code in onComplete and show the result with error or success; with Sample content on, 424242 turns the cells green in sequence and a wrong code shakes and clears.",p="Turn on Sample content, then type or paste 424242. Try a wrong code too.",h='Use on verify-your-email/phone and 2FA screens. Check the code in `onComplete(code)`: set `busy` while you verify, then set `error` (a message) or `success`; clear the cells by setting `value` to "" (or with a form reset). Give it `name` to send the code with a <form> (a hidden input carries it) and keep autocomplete "one-time-code" so SMS codes autofill. The ref is the first cell. Keep a \'resend code\' link nearby. There is no built-in right code: `expected` is for tests, and the sample 424242 only applies with `demo` on. After a wrong code, set `value=""` (and `error`): if the person is still in the group, the caret moves to the first cell by itself, so the next code types from the start; a new `error` does the same when a cell is empty.',u=["verification code input","enter the code we sent you","two factor authentication code","pin code entry"],g=["default","focus","error","success","disabled"],m=[{keys:"Character",does:"A digit fills the cell and moves to the next one; letters and other characters are ignored."},{keys:"Backspace",does:"Clears the cell, or when it is already empty clears the one before and moves there."},{keys:"Delete",does:"Clears the cell and stays on it."},{keys:"ArrowLeft / ArrowRight",does:"Moves to the previous or next cell. The code reads left to right on every page, right-to-left ones included, so ArrowLeft always goes to the previous cell."},{keys:"Home / End",does:"Moves to the first or last cell."},{keys:"Tab",does:"Moves to the next cell; each cell is its own stop, like separate fields."}],f='A group named by `label`; each cell is named "Digit i of n" (`messages.digit`) and described by the message line. The hint, error or success text is read in a live region (assertive for an error), every cell gets aria-invalid on an error, and the group sets aria-busy while `busy`.',y=[{group:"Code",key:"length",label:"Length",type:"range",min:4,max:8,step:1,default:6},{group:"Code",key:"groupAfter",label:"Group after (0 = off)",type:"range",min:0,max:6,step:1,default:3},{group:"Code",key:"expected",label:"Expected code (tests)",type:"text",default:""},{group:"Code",key:"mask",label:"Mask digits",type:"toggle",default:!1},{group:"Style",key:"cellSize",label:"Cell size",type:"range",min:36,max:68,step:1,unit:"px",default:52},{group:"Content",key:"label",label:"Label",type:"text",default:"Verification code"},{group:"Content",key:"hint",label:"Hint",type:"text",default:""},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={"4-digit PIN":{length:4,groupAfter:0,mask:!0,expected:"4242",label:"Enter your PIN",hint:"Try 4242."},Compact:{cellSize:40}},k=[{key:"length",control:{label:"Length",group:"Code",kind:"range"},range:{min:4,max:8,step:1},type:"number",default:6},{key:"groupAfter",control:{label:"Group after (0 = off)",group:"Code",kind:"range"},range:{min:0,max:6,step:1},type:"number",default:3},{key:"expected",control:{label:"Expected code (tests)",group:"Code",kind:"text"},type:"string",default:"",description:"For tests and demos only: the right code. When set, the component checks it itself (green on a match, shake and clear on a miss). Leave empty in real use."},{key:"mask",control:{label:"Mask digits",group:"Code",kind:"toggle"},type:"boolean",default:!1},{key:"cellSize",control:{label:"Cell size",group:"Style",kind:"range"},range:{min:36,max:68,step:1,unit:"px"},type:"number",default:52},{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"Verification code"},{key:"hint",control:{label:"Hint",group:"Content",kind:"text"},type:"string",default:""},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:'Sample content for the gallery: hint "Sent to •••• 0193. Try 424242." and the built-in check against 424242. Off by default.'},{key:"value",type:"string",description:'Controlled code (digits). Pass it with onChange; "" clears the cells.'},{key:"defaultValue",type:"string",description:"Initial code when uncontrolled. A <form> reset returns to it.",default:""},{key:"onChange",type:"(code: string) => void",description:"(code: string) => void whenever a digit is typed, pasted, autofilled or removed."},{key:"onComplete",type:"(code: string) => void",description:"(code: string) => void once every cell is filled. Verify here, then set busy / error / success."},{key:"error",type:"string | boolean",description:"Show the code as wrong: red cells, a single shake, and this message (true uses messages.error). Clear it when the person edits the code."},{key:"success",type:"boolean | string",description:'Show the code as accepted: cells turn green in sequence, with this message (true uses messages.success, "Verified").',default:!1},{key:"busy",type:"boolean",description:"You are checking the code: the cells are read-only and marked aria-busy, so onComplete cannot fire again.",default:!1},{key:"messages",type:"{ error?: string; success?: string; digit?: string | ((i: number, n: number) => string) }",description:`Copy, over a Phrasebook given to <Theme> and the English defaults: { error: "That code didn't match. Try again.", success: "Verified", digit: "Digit {index} of {total}" }. {index} is the cell's place and {total} the code's length; \`digit\` may also be a function (i, n), as before.`},{key:"ref",type:"Ref<HTMLInputElement>",description:"Forwarded to the first cell: focus() puts the caret there."},{key:"id",type:"string",description:"id of the first cell (so an external <label htmlFor> can point at it)."},{key:"name",type:"string",description:"Form field name. A hidden input carries the joined code in FormData."},{key:"autoComplete",type:"string",description:'autocomplete of the first cell. Keep "one-time-code" for SMS autofill.',default:"one-time-code"},{key:"autoFocus",type:"boolean",description:"Focus the first cell on mount.",default:!1},{key:"required",type:"boolean",description:"Marks the cells aria-required.",default:!1},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],v=[],w={variant:null,size:null},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-invalid","`error` is set, or a wrong code was entered against `expected` (until the cells clear)"],["data-success","`success` is set, or the code matched `expected`"],["data-disabled","`disabled` is on"],["data-loading","`busy` is on, while the code is being checked"]]}]},C={demo:!0},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",T="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",A=`import { Theme } from "./components/_shared/theme";
import { OtpInput } from "./components/otp-input";

<Theme preset="tweensmith" mode="dark">
  <OtpInput
    ref={codeRef}
    name="code"
    label="Code from the email"
    hint="Paste it or type it."
    value={code}
    onChange={(c) => { setCode(c); setError(null); }}
    onComplete={async (c) => {
      setBusy(true);
      const ok = await api.verify(c);
      setBusy(false);
      if (ok) setVerified(true); else { setError("That code didn't match"); setCode(""); }
    }}
    busy={busy}
    error={error}
    success={verified}
  />
</Theme>`,F=[],I=[{path:"otp-input/index.jsx",bytes:12068},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6588}],P=!0,M=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface OtpInputProps extends Omit<React.ComponentPropsWithoutRef<"div">, "value" | "defaultValue" | "onChange" | "onComplete" | "error" | "success" | "busy" | "messages" | "ref" | "id" | "name" | "autoComplete" | "autoFocus" | "required" | "expected" | "demo" | "length" | "groupAfter" | "mask" | "cellSize" | "label" | "hint" | "disabled"> {
  /** Controlled code (digits). Pass it with onChange; "" clears the cells. */
  value?: string;
  /**
   * Initial code when uncontrolled. A <form> reset returns to it.
   * @default ""
   */
  defaultValue?: string;
  /** (code: string) => void whenever a digit is typed, pasted, autofilled or removed. */
  onChange?: ((code: string) => void);
  /** (code: string) => void once every cell is filled. Verify here, then set busy / error / success. */
  onComplete?: ((code: string) => void);
  /**
   * Show the code as wrong: red cells, a single shake, and this message (true uses messages.error). Clear it when the person edits the code.
   */
  error?: string | boolean;
  /**
   * Show the code as accepted: cells turn green in sequence, with this message (true uses messages.success, "Verified").
   * @default false
   */
  success?: boolean | string;
  /**
   * You are checking the code: the cells are read-only and marked aria-busy, so onComplete cannot fire again.
   * @default false
   */
  busy?: boolean;
  /**
   * Copy, over a Phrasebook given to <Theme> and the English defaults: { error: "That code didn't match. Try again.", success: "Verified", digit: "Digit {index} of {total}" }. {index} is the cell's place and {total} the code's length; \`digit\` may also be a function (i, n), as before.
   */
  messages?: { error?: string; success?: string; digit?: string | (((i: number, n: number) => string)) };
  /** Forwarded to the first cell: focus() puts the caret there. */
  ref?: React.Ref<HTMLInputElement>;
  /** id of the first cell (so an external <label htmlFor> can point at it). */
  id?: string;
  /** Form field name. A hidden input carries the joined code in FormData. */
  name?: string;
  /**
   * autocomplete of the first cell. Keep "one-time-code" for SMS autofill.
   * @default "one-time-code"
   */
  autoComplete?: string;
  /**
   * Focus the first cell on mount.
   * @default false
   */
  autoFocus?: boolean;
  /**
   * Marks the cells aria-required.
   * @default false
   */
  required?: boolean;
  /**
   * For tests and demos only: the right code. When set, the component checks it itself (green on a match, shake and clear on a miss). Leave empty in real use.
   * @default ""
   */
  expected?: string;
  /**
   * Sample content for the gallery: hint "Sent to •••• 0193. Try 424242." and the built-in check against 424242. Off by default.
   * @default false
   */
  demo?: boolean;
  /**
   * Length
   * @default 6
   */
  length?: number;
  /**
   * Group after (0 = off)
   * @default 3
   */
  groupAfter?: number;
  /**
   * Mask digits
   * @default false
   */
  mask?: boolean;
  /**
   * Cell size
   * @default 52
   */
  cellSize?: number;
  /**
   * Label
   * @default "Verification code"
   */
  label?: string;
  /**
   * Hint
   * @default ""
   */
  hint?: string;
  /**
   * Disabled
   * @default false
   */
  disabled?: boolean;
}

/**
 * OTP Input. One-time code entry: auto-advance, Backspace steps back, paste fills every cell, arrows move, SMS autofill supported.
 * Docs: the \`usage\` field of components/otp-input/meta.json.
 */
export declare function OtpInput(props: OtpInputProps): React.ReactElement | null;`,O={slug:"otp-input",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"`data-loading` on the root while `busy` is on."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-invalid, data-success and data-disabled while each state is on, so a stylesheet can hook every state; the record lists them in its styling field. The words come from one English table read through `messages`, then a Phrasebook on Theme; `digit` also takes a string with {index} and {total}, and a function still works."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"The row of cells reads left to right on right-to-left pages too, as a code does, so the first digit is on the left and ArrowLeft and ArrowRight keep their sides."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of OTP Input."}]},R=[{slug:"sign-in",name:"Sign in, whole flow on one screen"}],L=["text-field","textarea","password-field"],V={slug:e,name:t,export:"OtpInput",category:n,categoryName:o,subcategory:s,subcategoryName:a,level:r,platform:i,tier:l,lead:d,description:c,hint:p,usage:h,intents:u,states:g,keyboard:m,screenReader:f,controls:y,presets:b,props:k,exports:v,matrix:w,styling:x,demoProps:C,install:S,theming:T,usageSnippet:A,dependencies:F,files:I,typed:P,types:M,history:O,recipes:R,related:L};export{n as category,o as categoryName,y as controls,V as default,C as demoProps,F as dependencies,c as description,v as exports,I as files,p as hint,O as history,S as install,u as intents,m as keyboard,d as lead,r as level,w as matrix,t as name,i as platform,b as presets,k as props,R as recipes,L as related,f as screenReader,e as slug,g as states,x as styling,s as subcategory,a as subcategoryName,T as theming,l as tier,P as typed,M as types,h as usage,A as usageSnippet};
