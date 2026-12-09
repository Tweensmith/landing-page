const e="password-field",t="Password Field",s="forms",n="Forms",o="text-entry",a="Text entry",r="primitive",i="web",l="free",h="Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.",d="",u="Type a password and watch the rules tick.",c='Use wherever someone types a password. To create or change one, keep the meter and rules (autocomplete is "new-password"). To sign in, set showRules and showStrength to false: the field becomes a plain password box with autocomplete="current-password". Give it `name`, and `value` + `onChange` if you own the state; show a wrong-password or server error with `error`. The ref is the <input>; unknown props (aria-*, data-*) go to it. A <form> reset clears it back to `defaultValue`. Replace the checklist with your own policy through `rules` ([{ label, test }]); all copy can be changed through `messages`. The label sits above the box by default; in a form with Text Field (which floats its label by default), Textarea or Tag Input, give every field the same `labelPlacement` so the form reads as one design, and `icon="none"` when the other fields have no icon. Bump `revealErrors` on every submit so a repeated error still shakes. A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the box\'s height, the text, the label and the message line follow; on phones and touch screens the text stays 16px.',p=["create a password","password strength meter","sign up password with rules","show hide password toggle"],g=["default","hover","focus","disabled","error","success"],m=[{keys:"Tab",does:"Moves from the input to the show/hide button."},{keys:"Character",does:"Types into the input; the strength line and the checklist update as you type."},{keys:"Enter / Space",does:"Shows the password, or hides it again.",when:"on the show/hide button"}],w='A password input named by `label`. The strength level, "Strong password" or `error` is linked with aria-describedby and read in a live region, and an error sets aria-invalid. The show/hide button keeps the name `messages.show` and says whether the password is shown with aria-pressed; the checklist is a list named `messages.rulesLabel` whose items each say met or not met, and the bar meter is hidden from screen readers.',b=[{group:"Content",key:"label",label:"Label",type:"text",default:"Create a password"},{group:"Style",key:"labelPlacement",label:"Label placement",type:"select",options:["above","float"],default:"above"},{group:"Rules",key:"minLength",label:"Minimum length",type:"range",min:6,max:20,step:1,default:8},{group:"Rules",key:"showRules",label:"Show rules",type:"toggle",default:!0},{group:"Meter",key:"showStrength",label:"Strength meter",type:"toggle",default:!0},{group:"Meter",key:"segments",label:"Segments",type:"range",min:2,max:8,step:1,default:4},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1}],f={"Sign in":{label:"Password",showRules:!1,showStrength:!1},Strict:{minLength:14,segments:6}},y=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"Create a password",description:'Visible label. "" for none (then pass aria-label).'},{key:"labelPlacement",control:{label:"Label placement",group:"Style",kind:"select"},options:["above","float"],type:'"above" | "float"',default:"above",description:'"above": a static label over a 48px box (52px on phones and touch). "float": the label sits inside a 56px box and floats up on focus or once there is a value, as Text Field draws it by default. Give every field in a form the same value so the labels read as one design.'},{key:"minLength",control:{label:"Minimum length",group:"Rules",kind:"range"},range:{min:6,max:20,step:1},type:"number",default:8,description:"Length the built-in length rule asks for."},{key:"showRules",control:{label:"Show rules",group:"Rules",kind:"toggle"},type:"boolean",default:!0,description:"Show the rule checklist under the meter. Turn off for sign-in."},{key:"showStrength",control:{label:"Strength meter",group:"Meter",kind:"toggle"},type:"boolean",default:!0,description:"Show the strength meter and the strength line. Turn off for sign-in."},{key:"segments",control:{label:"Segments",group:"Meter",kind:"range"},range:{min:2,max:8,step:1},type:"number",default:4,description:"Number of meter segments."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Not focusable (input and show/hide button), dimmed, left out of FormData."},{key:"icon",type:"string",description:`Leading icon (18px, --ts-ink2): any name from the kit's icon set, or "none" to match fields that have no icon.`,default:"lock"},{key:"value",type:"string",description:"Controlled value: pass it with onChange. Leave undefined to let the field keep its own (seeded by defaultValue)."},{key:"defaultValue",type:"string",description:"Initial value when uncontrolled. A <form> reset returns to it.",default:""},{key:"onChange",type:"(value: string) => void",description:"(value: string) => void, on every keystroke (and on form reset)."},{key:"onBlur",type:"(event: React.FocusEvent<HTMLInputElement>) => void",description:"(event) => void."},{key:"onFocus",type:"(event: React.FocusEvent<HTMLInputElement>) => void",description:"(event) => void."},{key:"onStrengthChange",type:"(strength: { score: number; max: number; level: string; strong: boolean }) => void",description:"({ score, max, level, strong }) => void when the number of rules met changes."},{key:"ref",type:"Ref<HTMLInputElement>",description:"Forwarded to the <input>: focus(), select()."},{key:"error",type:"string",description:"An error you already have (wrong password, breached password, server error). Shown under the field in the error style; the box shakes once when it appears. Bump revealErrors on each submit to shake again for the same message."},{key:"hint",type:"string",description:'Replaces the line under the field (normally the strength once something is typed; before that "At least N characters." when the checklist is hidden, and nothing when the checklist shows, since it already says the length). Pass "" for none.'},{key:"rules",type:"Array<{ label: string; test: (value: string) => boolean }>",description:"Your password policy as [{ label: string, test: (value) => boolean }]. Replaces the built-in four (length, number, upper & lower case, symbol). The meter fills by the share of rules met."},{key:"messages",type:"{ hint?: string | ((min: number) => string); strength?: string | ((level: string) => string); strong?: string; levels?: string[]; levelTooWeak?: string; levelWeak?: string; levelFair?: string; levelGood?: string; levelStrong?: string; show?: string; hide?: string; rulesLabel?: string; met?: string; notMet?: string; invalid?: string; ruleLength?: string; ruleNumber?: string; ruleCase?: string; ruleSymbol?: string }",description:'Copy, over a Phrasebook given to <Theme> and the English defaults: { hint: "At least {min} characters." (shown before typing when showRules is off; a hint you pass here shows even with the checklist), strength: "Strength: {level}", strong: "Strong password", levelTooWeak: "Too weak", levelWeak: "Weak", levelFair: "Fair", levelGood: "Good", levelStrong: "Strong" (the strength words; a `levels` list of your own still replaces all five), show: "Show password" (the show/hide button\'s name; aria-pressed says whether the password is shown), hide: "Hide password" (no longer read; kept so existing overrides still work), rulesLabel: "Password requirements", met: ", met", notMet: ", not met", invalid: "Check your password" (shown only in the gallery\'s forced error state), ruleLength: "{min}+ characters", ruleNumber: "A number", ruleCase: "Upper & lower case", ruleSymbol: "A symbol" (the built-in rules\' labels) }. {min} is minLength; `hint` and `strength` may also be functions, (min) and (level), as before.'},{key:"id",type:"string",description:"id of the <input>. Generated when omitted."},{key:"name",type:"string",description:"Form field name; the <input> carries the value in FormData."},{key:"autoComplete",type:"string",description:'autocomplete token. Defaults to "new-password" while the meter or rules show, otherwise "current-password".'},{key:"autoFocus",type:"boolean",description:"Focus the input on mount.",default:!1},{key:"placeholder",type:"string",description:"Placeholder inside the box."},{key:"required",type:"boolean",description:"Marks the input required (native constraint and aria) and adds * to the label.",default:!1},{key:"readOnly",type:"boolean",description:"Value can be selected but not edited.",default:!1},{key:"revealErrors",type:"number",description:'Bump on every submit (0 → 1 → 2…): shakes the box again while an `error` shows, even when the message is the same as last time ("Enter your password" twice). Same prop as on Text Field and Textarea.',default:0},{key:"maxWidth",type:"number",description:"Widest the field grows, in px. 0 lets it fill its container.",default:380},{key:"className",type:"string",description:"Added to the root (the element that holds label, box, meter, message and checklist)."},{key:"style",type:"React.CSSProperties",description:"Inline style on the root."}],v=[],k={variant:null,size:null},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-invalid","`error` is set"],["data-success","every rule is met while the meter or the checklist shows, and no error shows"],["data-readonly","`readOnly` is on"]]}]},S={},T="npm i motion react react-dom   # React 18 or 19, motion >= 11",F="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",R=`import { Theme } from "./components/_shared/theme";
import { PasswordField } from "./components/password-field";

<Theme preset="tweensmith" mode="dark">
  {/* sign-in */}
  <PasswordField
    ref={pwRef}
    label="Password"
    name="password"
    showRules={false}
    showStrength={false}
    value={password}
    onChange={setPassword}
    error={wrongPassword ? "That password doesn't match" : undefined}
    maxWidth={0}
  />
  
  {/* sign-up */}
  <PasswordField label="Create a password" name="new-password" minLength={10} onChange={setNext} />
</Theme>`,P=[],L=[{path:"password-field/index.jsx",bytes:14142},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624}],C=!0,E=`import type * as React from "react";

export interface PasswordFieldProps {
  /**
   * Visible label. "" for none (then pass aria-label).
   * @default "Create a password"
   */
  label?: string;
  /**
   * "above": a static label over a 48px box (52px on phones and touch). "float": the label sits inside a 56px box and floats up on focus or once there is a value, as Text Field draws it by default. Give every field in a form the same value so the labels read as one design.
   * @default "above"
   */
  labelPlacement?: "above" | "float";
  /**
   * Leading icon (18px, --ts-ink2): any name from the kit's icon set, or "none" to match fields that have no icon.
   * @default "lock"
   */
  icon?: string;
  /**
   * Controlled value: pass it with onChange. Leave undefined to let the field keep its own (seeded by defaultValue).
   */
  value?: string;
  /**
   * Initial value when uncontrolled. A <form> reset returns to it.
   * @default ""
   */
  defaultValue?: string;
  /** (value: string) => void, on every keystroke (and on form reset). */
  onChange?: ((value: string) => void);
  /** (event) => void. */
  onBlur?: ((event: React.FocusEvent<HTMLInputElement>) => void);
  /** (event) => void. */
  onFocus?: ((event: React.FocusEvent<HTMLInputElement>) => void);
  /** ({ score, max, level, strong }) => void when the number of rules met changes. */
  onStrengthChange?: ((strength: { score: number; max: number; level: string; strong: boolean }) => void);
  /** Forwarded to the <input>: focus(), select(). */
  ref?: React.Ref<HTMLInputElement>;
  /**
   * An error you already have (wrong password, breached password, server error). Shown under the field in the error style; the box shakes once when it appears. Bump revealErrors on each submit to shake again for the same message.
   */
  error?: string;
  /**
   * Replaces the line under the field (normally the strength once something is typed; before that "At least N characters." when the checklist is hidden, and nothing when the checklist shows, since it already says the length). Pass "" for none.
   */
  hint?: string;
  /**
   * Show the strength meter and the strength line. Turn off for sign-in.
   * @default true
   */
  showStrength?: boolean;
  /**
   * Show the rule checklist under the meter. Turn off for sign-in.
   * @default true
   */
  showRules?: boolean;
  /**
   * Length the built-in length rule asks for.
   * @default 8
   */
  minLength?: number;
  /**
   * Number of meter segments.
   * @default 4
   */
  segments?: number;
  /**
   * Your password policy as [{ label: string, test: (value) => boolean }]. Replaces the built-in four (length, number, upper & lower case, symbol). The meter fills by the share of rules met.
   */
  rules?: Array<{ label: string; test: ((value: string) => boolean) }>;
  /**
   * Copy, over a Phrasebook given to <Theme> and the English defaults: { hint: "At least {min} characters." (shown before typing when showRules is off; a hint you pass here shows even with the checklist), strength: "Strength: {level}", strong: "Strong password", levelTooWeak: "Too weak", levelWeak: "Weak", levelFair: "Fair", levelGood: "Good", levelStrong: "Strong" (the strength words; a \`levels\` list of your own still replaces all five), show: "Show password" (the show/hide button's name; aria-pressed says whether the password is shown), hide: "Hide password" (no longer read; kept so existing overrides still work), rulesLabel: "Password requirements", met: ", met", notMet: ", not met", invalid: "Check your password" (shown only in the gallery's forced error state), ruleLength: "{min}+ characters", ruleNumber: "A number", ruleCase: "Upper & lower case", ruleSymbol: "A symbol" (the built-in rules' labels) }. {min} is minLength; \`hint\` and \`strength\` may also be functions, (min) and (level), as before.
   */
  messages?: { hint?: string | (((min: number) => string)); strength?: string | (((level: string) => string)); strong?: string; levels?: string[]; levelTooWeak?: string; levelWeak?: string; levelFair?: string; levelGood?: string; levelStrong?: string; show?: string; hide?: string; rulesLabel?: string; met?: string; notMet?: string; invalid?: string; ruleLength?: string; ruleNumber?: string; ruleCase?: string; ruleSymbol?: string };
  /** id of the <input>. Generated when omitted. */
  id?: string;
  /** Form field name; the <input> carries the value in FormData. */
  name?: string;
  /**
   * autocomplete token. Defaults to "new-password" while the meter or rules show, otherwise "current-password".
   */
  autoComplete?: string;
  /**
   * Focus the input on mount.
   * @default false
   */
  autoFocus?: boolean;
  /** Placeholder inside the box. */
  placeholder?: string;
  /**
   * Marks the input required (native constraint and aria) and adds * to the label.
   * @default false
   */
  required?: boolean;
  /**
   * Value can be selected but not edited.
   * @default false
   */
  readOnly?: boolean;
  /**
   * Not focusable (input and show/hide button), dimmed, left out of FormData.
   * @default false
   */
  disabled?: boolean;
  /**
   * Bump on every submit (0 → 1 → 2…): shakes the box again while an \`error\` shows, even when the message is the same as last time ("Enter your password" twice). Same prop as on Text Field and Textarea.
   * @default 0
   */
  revealErrors?: number;
  /**
   * Widest the field grows, in px. 0 lets it fill its container.
   * @default 380
   */
  maxWidth?: number;
  /** Added to the root (the element that holds label, box, meter, message and checklist). */
  className?: string;
  /** Inline style on the root. */
  style?: React.CSSProperties;
}

/**
 * Password Field. Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.
 * Docs: the \`usage\` field of components/password-field/meta.json.
 */
export declare function PasswordField(props: PasswordFieldProps): React.ReactElement | null;`,A={slug:"password-field",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-03",kind:"fixed",summary:"A rule already met by the value at first render has its tick written visible in a server's HTML and still while the page hydrates; a rule met later, as the person types, still ticks in."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the event of `onFocus` and `onBlur` as React's own, `React.FocusEvent<HTMLInputElement>`, which is what they always received. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"accessibility",summary:"Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.",scope:"kit"},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"`data-readonly` on the root while `readOnly` is on, as on the other fields."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-disabled, data-invalid and data-success while each state is on, so a stylesheet can hook every state; the record lists them in its styling field. Every word, the built-in rules' labels and the five strength words included, comes from one English table read through `messages`, then a Phrasebook on Theme; `hint` and `strength` also take a string with {min} and {level}, and functions and a `levels` list still work. `defaultRules` takes the field's words as an optional second argument."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In right-to-left pages the strength meter fills from the start side, and on phones the show button keeps its room at the end of the box (both were set by the left and right sides)."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the box's height, the text, the label and the message line follow. On phones and touch screens the text stays 16px. Nothing changes where it is not set.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Password Field."}]},M=[{slug:"sign-in",name:"Sign in, whole flow on one screen"}],N=["text-field","textarea","tag-input"],W={slug:e,name:t,export:"PasswordField",category:s,categoryName:n,subcategory:o,subcategoryName:a,level:r,platform:i,tier:l,lead:h,description:d,hint:u,usage:c,intents:p,states:g,keyboard:m,screenReader:w,controls:b,presets:f,props:y,exports:v,matrix:k,styling:x,demoProps:S,install:T,theming:F,usageSnippet:R,dependencies:P,files:L,typed:C,types:E,history:A,recipes:M,related:N};export{s as category,n as categoryName,b as controls,W as default,S as demoProps,P as dependencies,d as description,v as exports,L as files,u as hint,A as history,T as install,p as intents,m as keyboard,h as lead,r as level,k as matrix,t as name,i as platform,f as presets,y as props,M as recipes,N as related,w as screenReader,e as slug,g as states,x as styling,o as subcategory,a as subcategoryName,F as theming,l as tier,C as typed,E as types,c as usage,R as usageSnippet};
