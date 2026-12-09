const e="tag-input",t="Tag Input",a="forms",n="Forms",s="text-entry",o="Text entry",i="primitive",r="web",l="free",d="Chips input with suggestions, paste-to-split, a max count, and two-step Backspace removal.",g="Adding a tag that already exists nudges the existing chip instead of duplicating it.",h="Type and press Enter or comma. Backspace twice removes the last tag.",u="Use for free-form lists (skills, topics, recipients, keywords). Pass `value` + `onChange(tags)` if you own the list (or `defaultValue`), `suggestions` for the menu, and `name` to send the tags with a <form> (one hidden input per tag, so FormData.getAll(name) returns them). Set `allowCustom` false to restrict to `suggestions`; check each new tag with `validate(tag, tags)`; show a server error with `error`. `maxTags` 0 means no limit, otherwise the counter shows it. Text left in the box is added on blur; if it is refused, the reason shows and the text stays. Enter on an empty box submits the form. The ref is the text input. In a form with Text Field, Password Field or Textarea, give every field the same `labelPlacement` so the labels read as one design. A look can make every field larger or smaller with one number: set `--ts-size` on any element around them (1 when unset, the same number Button and Switch take) and the box's height, the typing text, the label and the message line follow (chips keep their size); on phones and touch screens the text stays 16px.",p=["add tags or keywords","multi select chips","enter skills or topics","tokens input with suggestions"],m=["default","hover","focus","open","error","disabled"],c=[{keys:"Character",does:"Types into the box and filters the suggestions."},{keys:"Enter",does:"Adds the typed text as a tag, or the suggestion highlighted with the arrows; a tag that already exists is nudged instead of added twice. While an input method is composing, Enter (and every other key) belongs to it: it confirms the word and adds nothing.",when:"there is text or a highlight"},{keys:"Character",does:"A comma adds the typed text as a tag, as Enter does.",when:"the character is a comma"},{keys:"ArrowDown / ArrowUp",does:"Moves the highlight through the suggestions; after Escape, ArrowDown opens them again."},{keys:"Escape",does:"Closes the suggestions and keeps focus in the box; a second Escape leaves the box."},{keys:"Backspace",does:"Marks the last tag; a second Backspace removes it.",when:"the box is empty"},{keys:"Tab",does:"Stops on each tag's remove button, then on the text box."},{keys:"Enter / Space",does:"Removes that tag and puts focus back in the box.",when:"on a remove button"}],f='The text box is a combobox named by `label`, with aria-expanded and aria-activedescendant for the suggestion listbox (named `messages.suggestions`). A polite live region reads the tag list after every add or remove (`messages.summary`) and says when a typed tag already exists (`messages.exists`); the hint line says when Backspace has marked a tag, and each remove button is named "Remove <tag>" (`messages.remove`). An error is linked with aria-describedby, read assertively and sets aria-invalid.',y=[{group:"Content",key:"label",label:"Label",type:"text",default:"Tags"},{group:"Style",key:"labelPlacement",label:"Label placement",type:"select",options:["above","float"],default:"above"},{group:"Content",key:"placeholder",label:"Placeholder",type:"text",default:"Add a tag…"},{group:"Content",key:"hint",label:"Hint",type:"text",default:"Press Enter or comma to add. Backspace removes."},{group:"Behaviour",key:"maxTags",label:"Max tags",type:"range",min:0,max:12,step:1,default:0},{group:"Behaviour",key:"allowCustom",label:"Allow custom tags",type:"toggle",default:!0},{group:"Behaviour",key:"showSuggestions",label:"Suggestions",type:"toggle",default:!0},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={"From list only":{allowCustom:!1},Unlimited:{maxTags:0}},v=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"Tags"},{key:"labelPlacement",control:{label:"Label placement",group:"Style",kind:"select"},options:["above","float"],type:'"above" | "float"',default:"above",description:'"above": a static label over the box (as Password Field and Textarea draw it by default). "float": the label sits inside the box on the first line and floats up on focus or once there is a tag or text, as Text Field draws it by default. Give every field in a form the same value so the labels read as one design.'},{key:"placeholder",control:{label:"Placeholder",group:"Content",kind:"text"},type:"string",default:"Add a tag…"},{key:"hint",control:{label:"Hint",group:"Content",kind:"text"},type:"string",default:"Press Enter or comma to add. Backspace removes."},{key:"maxTags",control:{label:"Max tags",group:"Behaviour",kind:"range"},range:{min:0,max:12,step:1},type:"number",default:0},{key:"allowCustom",control:{label:"Allow custom tags",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0},{key:"showSuggestions",control:{label:"Suggestions",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Sample content for the gallery: tags Motion and Typography, a list of design-skill suggestions. Off by default."},{key:"value",type:"string[]",description:"Controlled tags. Pass with onChange."},{key:"defaultValue",type:"string[]",description:"Initial tags when uncontrolled. A <form> reset returns to them."},{key:"defaultTags",type:"string[]",description:"Older name for defaultValue; still works."},{key:"onChange",type:"(tags: string[]) => void",description:"(tags: string[]) => void after any add, remove, paste or reset."},{key:"onAdd",type:"(tag: string) => void",description:"(tag: string) => void for each tag added."},{key:"onRemove",type:"(tag: string) => void",description:"(tag: string) => void for each tag removed."},{key:"suggestions",type:"string[]",description:"Options for the menu, filtered as you type. Empty by default."},{key:"validate",type:"(tag: string, tags: string[]) => string | null | undefined",description:"(tag, tags) => string | null. Return a message to refuse the tag (shown as the error, text kept), or null to accept."},{key:"error",type:"string",description:"An error you already have (for example from the server), shown under the field."},{key:"messages",type:"{ max?: string | ((n: number) => string); notInList?: string; armed?: string; remove?: string | ((tag: string) => string); suggestions?: string | ((label: string) => string); suggestionsUnnamed?: string; summary?: string | ((tags: string[]) => string); exists?: string | ((tag: string) => string) }",description:`Copy, over a Phrasebook given to <Theme> and the English defaults: { max: "You can add up to {count}", notInList: "Pick one from the list", armed: "Press Backspace again to remove", remove: "Remove {tag}", suggestions: "{label} suggestions", suggestionsUnnamed: "Suggestions" (the list's name when there is no label), summary: "{count} tags: {list}", exists: "{tag} is already added" (read out when a typed tag is already in the list) }. The keys that took functions before, (n), (tag), (label) and (tags), still take them.`},{key:"ref",type:"Ref<HTMLInputElement>",description:"Forwarded to the text input: focus()."},{key:"id",type:"string",description:"id of the text input. Generated when omitted."},{key:"name",type:"string",description:"Form field name. Each tag is a hidden input with this name."},{key:"autoComplete",type:"string",description:"autocomplete of the text input.",default:"off"},{key:"autoFocus",type:"boolean",description:"Focus the text input on mount.",default:!1},{key:"required",type:"boolean",description:"At least one tag: the text input is required (native constraint) while the list is empty, and the label gets *.",default:!1},{key:"readOnly",type:"boolean",description:"Show the tags without remove buttons; nothing can be added.",default:!1},{key:"maxWidth",type:"number | string",description:"Widest the field grows, in px or a CSS length. 0 removes the cap so it fills its container.",default:440},{key:"portal",type:"boolean | Element | RefObject<Element | null>",description:"Where the suggestion list renders. true: through a portal into document.body, carrying the theme tokens found at the field, so an ancestor with overflow:hidden, transform or filter can't clip or move it; it keeps the field's width, follows it and flips above it when there is no room below. false: in the field's own DOM (still placed against the viewport). An element or ref: portaled into that element instead.",default:!0},{key:"...rest",type:"attributes",description:"Any other attribute (name, autoComplete, aria-*, data-*) goes to the text <input>. className and style go to the root <div> and are merged with the component's own."}],w=[],k={variant:null,size:null},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","the suggestion list is open"],["data-invalid","an error shows: a tag was refused (over `maxTags`, not in the list, or by `validate`), or `error` is set"],["data-disabled","`disabled` is on"],["data-readonly","`readOnly` is on"]]}]},T={demo:!0,label:"Skills",placeholder:"Add a skill…",maxTags:6},C="npm i motion react react-dom   # React 18 or 19, motion >= 11",S="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",A=`import { Theme } from "./components/_shared/theme";
import { TagInput } from "./components/tag-input";

<Theme preset="tweensmith" mode="dark">
  <form onSubmit={save}>
    <TagInput
      ref={tagsRef}
      label="Topics"
      name="topics"
      placeholder="Add a topic…"
      value={topics}
      onChange={setTopics}
      suggestions={allTopics}
      maxTags={5}
      validate={(t) => (t.length > 24 ? "Keep each topic under 24 characters" : null)}
      error={serverError}
    />
  </form>
</Theme>`,E=[],P=[{path:"tag-input/index.jsx",bytes:19983},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/overlay.jsx",bytes:20171}],R=!0,F=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (name, autoComplete, aria-*, data-*) goes to the text <input>. className and style go to the root <div> and are merged with the component's own.
 */
export interface TagInputProps extends Omit<React.ComponentPropsWithoutRef<"input">, "labelPlacement" | "value" | "defaultValue" | "defaultTags" | "onChange" | "onAdd" | "onRemove" | "suggestions" | "validate" | "error" | "messages" | "ref" | "id" | "name" | "autoComplete" | "autoFocus" | "required" | "readOnly" | "demo" | "maxWidth" | "portal" | "label" | "placeholder" | "hint" | "maxTags" | "allowCustom" | "showSuggestions" | "disabled"> {
  /**
   * "above": a static label over the box (as Password Field and Textarea draw it by default). "float": the label sits inside the box on the first line and floats up on focus or once there is a tag or text, as Text Field draws it by default. Give every field in a form the same value so the labels read as one design.
   * @default "above"
   */
  labelPlacement?: "above" | "float";
  /** Controlled tags. Pass with onChange. */
  value?: string[];
  /** Initial tags when uncontrolled. A <form> reset returns to them. */
  defaultValue?: string[];
  /** Older name for defaultValue; still works. */
  defaultTags?: string[];
  /** (tags: string[]) => void after any add, remove, paste or reset. */
  onChange?: ((tags: string[]) => void);
  /** (tag: string) => void for each tag added. */
  onAdd?: ((tag: string) => void);
  /** (tag: string) => void for each tag removed. */
  onRemove?: ((tag: string) => void);
  /** Options for the menu, filtered as you type. Empty by default. */
  suggestions?: string[];
  /**
   * (tag, tags) => string | null. Return a message to refuse the tag (shown as the error, text kept), or null to accept.
   */
  validate?: ((tag: string, tags: string[]) => string | null | undefined);
  /** An error you already have (for example from the server), shown under the field. */
  error?: string;
  /**
   * Copy, over a Phrasebook given to <Theme> and the English defaults: { max: "You can add up to {count}", notInList: "Pick one from the list", armed: "Press Backspace again to remove", remove: "Remove {tag}", suggestions: "{label} suggestions", suggestionsUnnamed: "Suggestions" (the list's name when there is no label), summary: "{count} tags: {list}", exists: "{tag} is already added" (read out when a typed tag is already in the list) }. The keys that took functions before, (n), (tag), (label) and (tags), still take them.
   */
  messages?: { max?: string | (((n: number) => string)); notInList?: string; armed?: string; remove?: string | (((tag: string) => string)); suggestions?: string | (((label: string) => string)); suggestionsUnnamed?: string; summary?: string | (((tags: string[]) => string)); exists?: string | (((tag: string) => string)) };
  /** Forwarded to the text input: focus(). */
  ref?: React.Ref<HTMLInputElement>;
  /** id of the text input. Generated when omitted. */
  id?: string;
  /** Form field name. Each tag is a hidden input with this name. */
  name?: string;
  /**
   * autocomplete of the text input.
   * @default "off"
   */
  autoComplete?: string;
  /**
   * Focus the text input on mount.
   * @default false
   */
  autoFocus?: boolean;
  /**
   * At least one tag: the text input is required (native constraint) while the list is empty, and the label gets *.
   * @default false
   */
  required?: boolean;
  /**
   * Show the tags without remove buttons; nothing can be added.
   * @default false
   */
  readOnly?: boolean;
  /**
   * Sample content for the gallery: tags Motion and Typography, a list of design-skill suggestions. Off by default.
   * @default false
   */
  demo?: boolean;
  /**
   * Widest the field grows, in px or a CSS length. 0 removes the cap so it fills its container.
   * @default 440
   */
  maxWidth?: number | string;
  /**
   * Where the suggestion list renders. true: through a portal into document.body, carrying the theme tokens found at the field, so an ancestor with overflow:hidden, transform or filter can't clip or move it; it keeps the field's width, follows it and flips above it when there is no room below. false: in the field's own DOM (still placed against the viewport). An element or ref: portaled into that element instead.
   * @default true
   */
  portal?: boolean | Element | React.RefObject<Element | null>;
  /**
   * Label
   * @default "Tags"
   */
  label?: string;
  /**
   * Placeholder
   * @default "Add a tag…"
   */
  placeholder?: string;
  /**
   * Hint
   * @default "Press Enter or comma to add. Backspace removes."
   */
  hint?: string;
  /**
   * Max tags
   * @default 0
   */
  maxTags?: number;
  /**
   * Allow custom tags
   * @default true
   */
  allowCustom?: boolean;
  /**
   * Suggestions
   * @default true
   */
  showSuggestions?: boolean;
  /**
   * Disabled
   * @default false
   */
  disabled?: boolean;
}

/**
 * Tag Input. Chips input with suggestions, paste-to-split, a max count, and two-step Backspace removal.
 * Docs: the \`usage\` field of components/tag-input/meta.json.
 */
export declare function TagInput(props: TagInputProps): React.ReactElement | null;`,I={slug:"tag-input",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types a ref given as `portal` as `RefObject<Element | null>`, which is what `useRef<HTMLDivElement>(null)` gives under React 19's types; a plain ref was refused before. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"accessibility",summary:"Placeholder text is drawn in the second ink at full strength (it was 75% of it), so it stands at least 4.5 to 1 against the field in every preset and both modes.",scope:"kit"},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"`data-readonly` on the root while `readOnly` is on, as on the other fields."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root carries data-open while the suggestion list is open, and data-invalid and data-disabled while each state is on, so a stylesheet can hook every state; the record lists them in its styling field. The words come from one English table read through `messages`, then a Phrasebook on Theme; each key also takes a string with {count}, {tag}, {label} or {list}, and functions still work."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Typing with an input method (Japanese, Chinese, Korean): the Enter that confirms a conversion no longer adds the half-typed text as a tag, and the arrows and Escape no longer act mid-conversion. In right-to-left pages the tags' padding, their remove buttons' margins and the n/max count follow the reading direction (they were set by the left and right sides)."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"A look can scale every field with one number, `--ts-size` (1 when unset), the one Button and Switch take: the box's height, the typing text, the label and the message line follow (chips keep their size). On phones and touch screens the text stays 16px. Nothing changes where it is not set.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Tag Input."}]},B=[],O=["password-field","textarea","text-field"],D={slug:e,name:t,export:"TagInput",category:a,categoryName:n,subcategory:s,subcategoryName:o,level:i,platform:r,tier:l,lead:d,description:g,hint:h,usage:u,intents:p,states:m,keyboard:c,screenReader:f,controls:y,presets:b,props:v,exports:w,matrix:k,styling:x,demoProps:T,install:C,theming:S,usageSnippet:A,dependencies:E,files:P,typed:R,types:F,history:I,recipes:B,related:O};export{a as category,n as categoryName,y as controls,D as default,T as demoProps,E as dependencies,g as description,w as exports,P as files,h as hint,I as history,C as install,p as intents,c as keyboard,d as lead,i as level,k as matrix,t as name,r as platform,b as presets,v as props,B as recipes,O as related,f as screenReader,e as slug,m as states,x as styling,s as subcategory,o as subcategoryName,S as theming,l as tier,R as typed,F as types,u as usage,A as usageSnippet};
