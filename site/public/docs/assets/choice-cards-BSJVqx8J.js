const e="choice-cards",t="Choice Cards",n="forms",o="Forms",a="choices",s="Choices",i="primitive",r="web",d="free",l="Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.",c="Each group is one Tab stop; arrow keys move between cards. The chosen card lifts and its check draws in.",h="Pick a card. Try arrow keys. Switch to multiple.",m='Use when options need a sentence of explanation (plans, roles, delivery methods). For short labels use a plain radio group or segmented control. 2–6 options. Pass `items`, a `legend` (or `aria-label`), and `value` + `onChange` (or `defaultValue`). In a <form> give it a `name` so the chosen value is submitted; `required` and `error` work like a text field\'s. Cards fill the width they are given (up to 640px; override with style={{ maxWidth }}), `columns` is the most per row and they wrap on narrow screens. With no items it renders nothing. To send focus back to the group (after a validation error), call `ref.current.focus()`: it lands on the checked card, else the first enabled one. `metaFont="text"` sets the meta line in the body font.',u=["pick one of several options shown as cards","radio buttons as cards","select multiple interests","plan picker in onboarding"],p=["default","hover","focus","selected","disabled"],g=[{keys:"Tab",does:"Moves to the checked card, or the first enabled one; the cards are one stop."},{keys:"ArrowRight / ArrowDown",does:"Moves to the next enabled card and chooses it, wrapping from the last to the first.",when:"single mode"},{keys:"ArrowLeft / ArrowUp",does:"Moves to the previous enabled card and chooses it, wrapping from the first to the last.",when:"single mode"},{keys:"Space",does:"Chooses the focused card.",when:"single mode"},{keys:"ArrowRight / ArrowDown / ArrowLeft / ArrowUp",does:"Moves focus to the next or previous enabled card without changing it, wrapping at the ends. In right to left ArrowRight moves to the previous card and ArrowLeft to the next.",when:"multiple mode"},{keys:"Home / End",does:"Moves focus to the first or last enabled card.",when:"multiple mode"},{keys:"Space",does:"Checks or unchecks the focused card.",when:"multiple mode"}],f="A group named by `legend`. Each card is a radio (single mode) or a checkbox (multiple mode) named by its `title`, with its `description` and `meta` read after it, and says whether it is checked as it changes. With `error` every card is marked invalid and the message is read as the group's description.",y=[{group:"Behaviour",key:"mode",label:"Mode",type:"select",options:["single","multiple"],default:"single"},{group:"Layout",key:"columns",label:"Columns",type:"range",min:1,max:4,step:1,default:3},{group:"Content",key:"legend",label:"Legend",type:"text",default:""},{group:"Display",key:"showIcons",label:"Icons",type:"toggle",default:!0},{group:"Display",key:"showMeta",label:"Meta line",type:"toggle",default:!0},{group:"Display",key:"metaFont",label:"Meta face",type:"select",options:["mono","text"],default:"mono"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={Interests:{mode:"multiple",legend:"What will you use it for?",showMeta:!1},Stacked:{columns:1}},k=[{key:"mode",control:{label:"Mode",group:"Behaviour",kind:"select"},options:["single","multiple"],type:'"single" | "multiple"',default:"single"},{key:"columns",control:{label:"Columns",group:"Layout",kind:"range"},range:{min:1,max:4,step:1},type:"number",default:3},{key:"legend",control:{label:"Legend",group:"Content",kind:"text"},type:"string",default:""},{key:"showIcons",control:{label:"Icons",group:"Display",kind:"toggle"},type:"boolean",default:!0,description:"Show each item's icon. Only items that have an `icon` draw one, so with no icons in `items` this has nothing to hide."},{key:"showMeta",control:{label:"Meta line",group:"Display",kind:"toggle"},type:"boolean",default:!0,description:"Show each item's `meta` line (a price, a duration)."},{key:"metaFont",control:{label:"Meta face",group:"Display",kind:"select"},options:["mono","text"],type:'"mono" | "text"',default:"mono",description:'Face of the meta line: "mono" (the default, for prices and figures) or "text" to set it in the body font.'},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"The form will not submit until one card is chosen (at least one in multiple mode)."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"items",type:"Array<{ value: string; title: node; description?: node; meta?: node; icon?: string | node; disabled?: boolean }>",description:"The cards: [{ value, title, description?, meta?, icon?, disabled? }]. `icon` is a React node or a built-in icon name. An item's own data-… and aria-… keys go onto its card.",default:[]},{key:"value",type:"string | string[]",description:"Controlled selection: a value, or an array of values in multiple mode. Leave undefined to let it keep its own."},{key:"defaultValue",type:"string | string[]",description:"Selected on first render when uncontrolled, and what a form reset returns to."},{key:"onChange",type:"(value: string | string[] | null, item: { value: string; title: node; description?: node; meta?: node; icon?: string | node; disabled?: boolean } | null) => void",description:"(value, item) => void; value is an array in multiple mode. On a form reset item is null."},{key:"name",type:"string",description:"Input name, so the selection is submitted with a <form> (one entry per ticked box in multiple mode)."},{key:"id",type:"string",description:"id of the <fieldset>."},{key:"error",type:"string",description:"An error you already have, shown under the cards and announced; the inputs get aria-invalid."},{key:"labels",type:"{ required?: string; pickAny?: string }",description:"Replaces the component's own words one key at a time: `required` (the browser message when multiple mode needs a tick) and `pickAny` (the hint after the legend in multiple mode). The rest come from a Phrasebook on Theme, then English."},{key:"legendHint",type:"string",description:'Dim text after the legend. Defaults to "pick any" in multiple mode and nothing in single mode; pass "" to hide it.'},{key:"...rest",type:"attributes",description:"Other attributes (aria-label when there is no legend, aria-describedby, data-*) go to the <fieldset>; className and style too."},{key:"ref",type:"Ref<HTMLFieldSetElement>",description:"Forwarded to the <fieldset> (measure it, scroll it into view). ref.current.focus() moves focus to the checked card (the first checked one in multiple mode), else the first enabled card; use it to send someone back to the group after a validation error. With every card disabled it does nothing."}],w=[],v={variant:null,size:null},x={lead:"Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<fieldset>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","On","When"],rows:[["data-disabled","the root","`disabled` is on"],["data-invalid","the root","`error` is set"],["data-checked","each card (its `<label>`)","the card is chosen"],["data-disabled","each card (its `<label>`)","the card's item is disabled, or the whole group is"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-meta-font","`text`","`mono`"]]}]},R={demo:!0},C="npm i motion react react-dom   # React 18 or 19, motion >= 11",A="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",S=`import { ChoiceCards } from "./components/choice-cards";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [delivery, setDelivery] = useState("ground");

<ChoiceCards
  legend="Delivery"
  name="delivery"
  items={[
    { value: "ground", title: "Ground", description: "3–5 business days", meta: "Free" },
    { value: "express", title: "Express", description: "Next business day", meta: "$12" },
    { value: "pickup", title: "Pick up", description: "From the studio", disabled: !studioOpen },
  ]}
  value={delivery}
  onChange={(value) => { if (typeof value === "string") setDelivery(value); }}
/>`,T=[],D=[{path:"choice-cards/index.jsx",bytes:13808},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6588},{path:"_shared/field.jsx",bytes:8094}],M=!0,F=`import type * as React from "react";

/**
 * Other attributes: Other attributes (aria-label when there is no legend, aria-describedby, data-*) go to the <fieldset>; className and style too.
 */
export interface ChoiceCardsProps extends Omit<React.ComponentPropsWithoutRef<"fieldset">, "items" | "value" | "defaultValue" | "onChange" | "name" | "id" | "required" | "error" | "labels" | "legendHint" | "ref" | "showIcons" | "showMeta" | "metaFont" | "mode" | "columns" | "legend" | "disabled" | "demo"> {
  /**
   * The cards: [{ value, title, description?, meta?, icon?, disabled? }]. \`icon\` is a React node or a built-in icon name. An item's own data-… and aria-… keys go onto its card.
   * @default []
   */
  items?: Array<{ value: string; title: React.ReactNode; description?: React.ReactNode; meta?: React.ReactNode; icon?: string | React.ReactNode; disabled?: boolean }>;
  /**
   * Controlled selection: a value, or an array of values in multiple mode. Leave undefined to let it keep its own.
   */
  value?: string | string[];
  /** Selected on first render when uncontrolled, and what a form reset returns to. */
  defaultValue?: string | string[];
  /** (value, item) => void; value is an array in multiple mode. On a form reset item is null. */
  onChange?: ((value: string | string[] | null, item: { value: string; title: React.ReactNode; description?: React.ReactNode; meta?: React.ReactNode; icon?: string | React.ReactNode; disabled?: boolean } | null) => void);
  /**
   * Input name, so the selection is submitted with a <form> (one entry per ticked box in multiple mode).
   */
  name?: string;
  /** id of the <fieldset>. */
  id?: string;
  /**
   * The form will not submit until one card is chosen (at least one in multiple mode).
   * @default false
   */
  required?: boolean;
  /** An error you already have, shown under the cards and announced; the inputs get aria-invalid. */
  error?: string;
  /**
   * Replaces the component's own words one key at a time: \`required\` (the browser message when multiple mode needs a tick) and \`pickAny\` (the hint after the legend in multiple mode). The rest come from a Phrasebook on Theme, then English.
   */
  labels?: { required?: string; pickAny?: string };
  /**
   * Dim text after the legend. Defaults to "pick any" in multiple mode and nothing in single mode; pass "" to hide it.
   */
  legendHint?: string;
  /**
   * Forwarded to the <fieldset> (measure it, scroll it into view). ref.current.focus() moves focus to the checked card (the first checked one in multiple mode), else the first enabled card; use it to send someone back to the group after a validation error. With every card disabled it does nothing.
   */
  ref?: React.Ref<HTMLFieldSetElement>;
  /**
   * Show each item's icon. Only items that have an \`icon\` draw one, so with no icons in \`items\` this has nothing to hide.
   * @default true
   */
  showIcons?: boolean;
  /**
   * Show each item's \`meta\` line (a price, a duration).
   * @default true
   */
  showMeta?: boolean;
  /**
   * Face of the meta line: "mono" (the default, for prices and figures) or "text" to set it in the body font.
   * @default "mono"
   */
  metaFont?: "mono" | "text";
  /**
   * Mode
   * @default "single"
   */
  mode?: "single" | "multiple";
  /**
   * Columns
   * @default 3
   */
  columns?: number;
  /**
   * Legend
   * @default ""
   */
  legend?: string;
  /**
   * Disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Choice Cards. Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.
 * Docs: the \`usage\` field of components/choice-cards/meta.json.
 */
export declare function ChoiceCards(props: ChoiceCardsProps): React.ReactElement | null;`,N={slug:"choice-cards",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record's example compiles under strict TypeScript: its handler keeps the value when it is a string (it is an array in multiple mode and null after a form reset to nothing). The component did not change."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The fieldset carries data-disabled and data-invalid, and each card data-checked when chosen and data-disabled when it cannot be chosen; the record lists them, with data-meta-font, in its styling field. An item's data- and aria- keys go onto its card. New `labels` prop: the component's words come from one English table, which `labels` or a Phrasebook on Theme can change one word at a time. Descriptions read their size from the type scale's small step."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the check sits at the reading end of each card, the price on a phone lines up at the end, and in multiple mode ArrowRight moves to the previous card and ArrowLeft to the next."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Choice Cards."}]},L=[],q=["segmented-control","radio-group","checkbox"],I={slug:e,name:t,export:"ChoiceCards",category:n,categoryName:o,subcategory:a,subcategoryName:s,level:i,platform:r,tier:d,lead:l,description:c,hint:h,usage:m,intents:u,states:p,keyboard:g,screenReader:f,controls:y,presets:b,props:k,exports:w,matrix:v,styling:x,demoProps:R,install:C,theming:A,usageSnippet:S,dependencies:T,files:D,typed:M,types:F,history:N,recipes:L,related:q};export{n as category,o as categoryName,y as controls,I as default,R as demoProps,T as dependencies,c as description,w as exports,D as files,h as hint,N as history,C as install,u as intents,g as keyboard,l as lead,i as level,v as matrix,t as name,r as platform,b as presets,k as props,L as recipes,q as related,f as screenReader,e as slug,p as states,x as styling,a as subcategory,s as subcategoryName,A as theming,d as tier,M as typed,F as types,m as usage,S as usageSnippet};
