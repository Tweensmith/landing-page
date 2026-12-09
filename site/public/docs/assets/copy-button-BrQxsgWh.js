const e="copy-button",t="Copy Button",o="actions",n="Actions",a="buttons",s="Buttons",l="primitive",i="web",r="free",d="A value (install command, API key, link) with a copy action.",p="The icon morphs to a check and the label to Copied; if the clipboard is blocked it falls back to the older copy command, and if that fails too it selects the text, says Press ⌘C and calls onError.",c="Copy the command.",h='Use next to anything people paste elsewhere: commands, keys, invite links, coupon codes. Pass `value` (what is shown and copied); add `text` when the copied string differs from what is shown (a masked key). `onCopy(text)` fires after a successful copy, `onError(error, text)` when the clipboard refused. Keep the value visible so people can check what they copied; with `showValue={false}` and `showLabel={false}` it becomes an icon button whose accessible name is "Copy <value>". With no value it renders a disabled Copy button.',u=["copy install command","copy to clipboard","copy api key","share link with a copy button"],y=["default","hover","focus","success","error","disabled"],b=[{keys:"Enter / Space",does:"Copies the text; the label turns to Copied, or to Press ⌘C with the value selected when the clipboard is blocked, and goes back after `resetAfter`."}],f='A native button named by its text (`label`, "Copy" by default), or by `label` plus the value when `showLabel` is off. A polite live region says "Copied to clipboard" after a copy, or that the copy failed and the text is selected for a manual copy, and empties when the button goes back.',m=[{group:"Content",key:"value",label:"Value",type:"text",default:""},{group:"Content",key:"prompt",label:"Prompt",type:"text",default:""},{group:"Content",key:"label",label:"Button label",type:"text",default:"Copy"},{group:"Display",key:"showValue",label:"Show value",type:"toggle",default:!0},{group:"Display",key:"showLabel",label:"Show label",type:"toggle",default:!0},{group:"Timing",key:"resetAfter",label:"Reset after",type:"range",min:600,max:4e3,step:100,unit:"ms",default:1600},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],g={"API key":{value:"sk_live_8f2c…a91d",prompt:"key"},"Icon only":{showValue:!1,showLabel:!1}},k=[{key:"value",control:{label:"Value",group:"Content",kind:"text"},type:"string",default:"",description:"What is shown, and copied unless `text` is set."},{key:"prompt",control:{label:"Prompt",group:"Content",kind:"text"},type:"string",default:"",description:'A dim prefix before the value, such as "$" for a shell command. Not copied.'},{key:"label",control:{label:"Button label",group:"Content",kind:"text"},type:"string",default:"Copy",description:"Button label before copying; also the start of the icon-only accessible name."},{key:"showValue",control:{label:"Show value",group:"Display",kind:"toggle"},type:"boolean",default:!0},{key:"showLabel",control:{label:"Show label",group:"Display",kind:"toggle"},type:"boolean",default:!0},{key:"resetAfter",control:{label:"Reset after",group:"Timing",kind:"range"},range:{min:600,max:4e3,step:100,unit:"ms"},type:"number",default:1600},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Native disabled on the button. It is also disabled when there is nothing to copy."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"text",type:"string",description:'What is copied when it should differ from `value` (show "sk_live_…a91d", copy the full key).'},{key:"copiedLabel",type:"string",description:"Button label after a successful copy.",default:"Copied"},{key:"errorLabel",type:"string",description:'Button label when copying failed. Defaults to "Press ⌘C" ("Press Ctrl+C" off Apple devices) when the value is visible and selected for a manual copy, otherwise "Copy failed".'},{key:"labels",type:"{ copied?: string; pressKey?: string; failed?: string; copiedSaid?: string; failedSelectedSaid?: string; failedSaid?: string; iconName?: string }",description:'Change any of the component\'s words: `copied` ("Copied", what `copiedLabel` overrides), `pressKey` ("Press {key}", {key} is ⌘C or Ctrl+C) and `failed` ("Copy failed") on the button; `copiedSaid` ("Copied to clipboard"), `failedSelectedSaid` ("Copy failed. Text selected, press {key} C.", {key} is Command or Control) and `failedSaid` ("Copy failed.") in the live region; `iconName` ("{label} {value}") names the icon-only button. A Phrasebook on <Theme> sets them for every copy button.'},{key:"onCopy",type:"(text: string) => void",description:"(text) => void. Called after the text is on the clipboard."},{key:"onError",type:"(error: unknown, text: string) => void",description:"(error, text) => void. Called when neither the Clipboard API nor the fallback could copy."},{key:"...rest",type:"attributes",description:"Other attributes (aria-label, aria-describedby, data-*, title) go to the copy <button>; className and style go to the root."},{key:"ref",type:"Ref<HTMLButtonElement>",description:"Forwarded to the copy <button>."}],C=[],w={variant:null,size:null},v={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-success","for `resetAfter` after a copy"],["data-error","after a copy that failed, for twice `resetAfter`"],["data-disabled","`disabled` is on, or there is nothing to copy"]]}]},x={demo:!0},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",A="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",P=`import { Theme } from "./components/_shared/theme";
import { CopyButton } from "./components/copy-button";

<Theme preset="tweensmith" mode="dark">
  <CopyButton
    value={inviteUrl}
    onCopy={() => track("invite_copied")}
    onError={() => toast.error("Couldn't copy. Select the link and copy it by hand.")}
  />
  
  <CopyButton value="sk_live_…a91d" text={apiKey} prompt="key" />
</Theme>`,B=[],T=[{path:"copy-button/index.jsx",bytes:7950},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624}],L=!0,N=`import type * as React from "react";

/**
 * Other attributes: Other attributes (aria-label, aria-describedby, data-*, title) go to the copy <button>; className and style go to the root.
 */
export interface CopyButtonProps extends Omit<React.ComponentPropsWithoutRef<"button">, "value" | "text" | "prompt" | "label" | "copiedLabel" | "errorLabel" | "labels" | "onCopy" | "onError" | "disabled" | "ref" | "showValue" | "showLabel" | "resetAfter" | "demo"> {
  /**
   * What is shown, and copied unless \`text\` is set.
   * @default ""
   */
  value?: string;
  /** What is copied when it should differ from \`value\` (show "sk_live_…a91d", copy the full key). */
  text?: string;
  /**
   * A dim prefix before the value, such as "$" for a shell command. Not copied.
   * @default ""
   */
  prompt?: string;
  /**
   * Button label before copying; also the start of the icon-only accessible name.
   * @default "Copy"
   */
  label?: string;
  /**
   * Button label after a successful copy.
   * @default "Copied"
   */
  copiedLabel?: string;
  /**
   * Button label when copying failed. Defaults to "Press ⌘C" ("Press Ctrl+C" off Apple devices) when the value is visible and selected for a manual copy, otherwise "Copy failed".
   */
  errorLabel?: string;
  /**
   * Change any of the component's words: \`copied\` ("Copied", what \`copiedLabel\` overrides), \`pressKey\` ("Press {key}", {key} is ⌘C or Ctrl+C) and \`failed\` ("Copy failed") on the button; \`copiedSaid\` ("Copied to clipboard"), \`failedSelectedSaid\` ("Copy failed. Text selected, press {key} C.", {key} is Command or Control) and \`failedSaid\` ("Copy failed.") in the live region; \`iconName\` ("{label} {value}") names the icon-only button. A Phrasebook on <Theme> sets them for every copy button.
   */
  labels?: { copied?: string; pressKey?: string; failed?: string; copiedSaid?: string; failedSelectedSaid?: string; failedSaid?: string; iconName?: string };
  /** (text) => void. Called after the text is on the clipboard. */
  onCopy?: ((text: string) => void);
  /** (error, text) => void. Called when neither the Clipboard API nor the fallback could copy. */
  onError?: ((error: unknown, text: string) => void);
  /**
   * Native disabled on the button. It is also disabled when there is nothing to copy.
   * @default false
   */
  disabled?: boolean;
  /** Forwarded to the copy <button>. */
  ref?: React.Ref<HTMLButtonElement>;
  /**
   * Show value
   * @default true
   */
  showValue?: boolean;
  /**
   * Show label
   * @default true
   */
  showLabel?: boolean;
  /**
   * Reset after
   * @default 1600
   */
  resetAfter?: number;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Copy Button. A value (install command, API key, link) with a copy action.
 * Docs: the \`usage\` field of components/copy-button/meta.json.
 */
export declare function CopyButton(props: CopyButtonProps): React.ReactElement | null;`,R={slug:"copy-button",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"New `labels` to change any of its words, which a Phrasebook on <Theme> can also set. The root carries `data-success`, `data-error` and `data-disabled` while those states are on, listed in a new `styling` field, and the value reads the Theme's code size."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the wider padding, the space after the value and the space after the prompt sit on the correct side."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Copy Button."}]},_=[],D=["icon-toolbar","button-group","button"],E={slug:e,name:t,export:"CopyButton",category:o,categoryName:n,subcategory:a,subcategoryName:s,level:l,platform:i,tier:r,lead:d,description:p,hint:c,usage:h,intents:u,states:y,keyboard:b,screenReader:f,controls:m,presets:g,props:k,exports:C,matrix:w,styling:v,demoProps:x,install:S,theming:A,usageSnippet:P,dependencies:B,files:T,typed:L,types:N,history:R,recipes:_,related:D};export{o as category,n as categoryName,m as controls,E as default,x as demoProps,B as dependencies,p as description,C as exports,T as files,c as hint,R as history,S as install,u as intents,b as keyboard,d as lead,l as level,w as matrix,t as name,i as platform,g as presets,k as props,_ as recipes,D as related,f as screenReader,e as slug,y as states,v as styling,a as subcategory,s as subcategoryName,A as theming,r as tier,L as typed,N as types,h as usage,P as usageSnippet};
