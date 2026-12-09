const e="switch",t="Switch",n="forms",o="Forms",s="choices",a="Choices",i="primitive",r="web",l="free",d="On/off setting with label and description.",h="Under the `porcelain` preset the on track is green with a white thumb. The thumb stretches as it travels and settles with a squash; the whole row is clickable. role=switch, with a hidden checkbox that carries the value in a form.",c="Toggle it. Click anywhere on the row.",u="Use for a setting that takes effect as soon as it flips (notifications, dark mode). Give it `label` (and `description` if it needs one), then either `checked` + `onChange` (controlled) or `defaultChecked` (it keeps its own state). Inside a <form>, set `name` and the value is submitted like a checkbox. Pass `bordered={false}` for plain rows in a list, `showRow={false}` with `aria-label` (or `label`, which then becomes the accessible name) for a bare switch, and `error` for a message you already have. If the choice only applies after a Save button, a switch reads wrong: say so in the label or description, or use a Checkbox, the kit's control for a choice that applies when a form is saved. The on track uses the preset's on-state colour (green in `porcelain`; presets without one use their accent). The thumb takes the surface colour in every preset. Porcelain's green is under 3:1 against its light canvas by choice: the thumb's position carries the state. A look can make every switch larger or smaller with one number: set `--ts-size` on any element around them (1 when unset) and the track, its padding and the thumb's travel follow.",p=["toggle a setting on or off","notification preferences","settings row with a switch","enable dark mode toggle"],f=["default","hover","focus","selected","disabled"],w=[{keys:"Space / Enter",does:"Turns the switch on or off."}],m="A switch named by `label` (or `aria-label` when there is no row), with `description` read after it; it says on or off as it changes. With `error` it is marked invalid and the message is read as its description.",g=[{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"description",label:"Description",type:"text",default:""},{group:"State",key:"defaultChecked",label:"On initially",type:"toggle",default:!1},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"showIcons",label:"Icons in thumb",type:"toggle",default:!1},{group:"Style",key:"showRow",label:"Show as settings row",type:"toggle",default:!0},{group:"Style",key:"bordered",label:"Bordered row",type:"toggle",default:!0},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={"Bare switch":{showRow:!1},"Dark mode":{label:"Dark mode",description:"Follows your system by default.",defaultChecked:!0},"Plain row":{bordered:!1}},y=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:""},{key:"description",control:{label:"Description",group:"Content",kind:"text"},type:"string",default:""},{key:"defaultChecked",control:{label:"On initially",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Starting state when uncontrolled; also what a form reset returns to."},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"showIcons",control:{label:"Icons in thumb",group:"Style",kind:"toggle"},type:"boolean",default:!1},{key:"showRow",control:{label:"Show as settings row",group:"Style",kind:"toggle"},type:"boolean",default:!0},{key:"bordered",control:{label:"Bordered row",group:"Style",kind:"toggle"},type:"boolean",default:!0,description:"Draw the labelled row as a bordered card. false gives a plain row for lists of settings."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"The form will not submit while the switch is off (native validation)."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"checked",type:"boolean",description:"Controlled state. Pass it with onChange and the switch shows exactly this. Leave undefined to let the switch keep its own state."},{key:"onChange",type:"(checked: boolean, event?: React.MouseEvent<HTMLButtonElement>) => void",description:"(checked: boolean, event) => void, on every toggle (and on form reset if the state changes, with no event). The event is the click on the switch, or on its row when the row is shown."},{key:"name",type:"string",description:"Form field name. The hidden checkbox submits `value` under this name when on, nothing when off."},{key:"value",type:"string",description:"Value submitted when on.",default:"on"},{key:"id",type:"string",description:"Id for the switch button (and the base for its label and description ids)."},{key:"error",type:"string",description:"An error you already have, shown under the label and announced."},{key:"maxWidth",type:"number",description:"Widest the labelled row grows, in px. 0 lets it fill its container.",default:400},{key:"ref",type:"Ref<HTMLButtonElement>",description:"Goes to the switch <button>, for focus()."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],k=[],v={variant:null,size:["sm","md","lg"]},S={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`; the switch's button when there is no row (`showRow={false}`, or no label or description). The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-checked","the switch is on"],["data-disabled","`disabled` is on"],["data-invalid","`error` is set"]]}]},x={demo:!0,showIcons:!0},T="npm i motion react react-dom   # React 18 or 19, motion >= 11",R="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",C=`import { Theme } from "./components/_shared/theme";
import { Switch } from "./components/switch";

<Theme preset="tweensmith" mode="dark">
  <Switch
    label="Weekly digest"
    description="Mentions, replies and what shipped."
    name="digest"
    checked={digest}
    onChange={setDigest}
    bordered={false}
    maxWidth={0}
  />
</Theme>`,D=[],I=[{path:"switch/index.jsx",bytes:11049},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624}],z=!0,W=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface SwitchProps extends Omit<React.ComponentPropsWithoutRef<"div">, "checked" | "defaultChecked" | "onChange" | "name" | "value" | "id" | "required" | "error" | "bordered" | "maxWidth" | "ref" | "label" | "description" | "size" | "showIcons" | "showRow" | "disabled" | "demo"> {
  /**
   * Controlled state. Pass it with onChange and the switch shows exactly this. Leave undefined to let the switch keep its own state.
   */
  checked?: boolean;
  /**
   * Starting state when uncontrolled; also what a form reset returns to.
   * @default false
   */
  defaultChecked?: boolean;
  /**
   * (checked: boolean, event) => void, on every toggle (and on form reset if the state changes, with no event). The event is the click on the switch, or on its row when the row is shown.
   */
  onChange?: ((checked: boolean, event?: React.MouseEvent<HTMLButtonElement>) => void);
  /** Form field name. The hidden checkbox submits \`value\` under this name when on, nothing when off. */
  name?: string;
  /**
   * Value submitted when on.
   * @default "on"
   */
  value?: string;
  /** Id for the switch button (and the base for its label and description ids). */
  id?: string;
  /**
   * The form will not submit while the switch is off (native validation).
   * @default false
   */
  required?: boolean;
  /** An error you already have, shown under the label and announced. */
  error?: string;
  /**
   * Draw the labelled row as a bordered card. false gives a plain row for lists of settings.
   * @default true
   */
  bordered?: boolean;
  /**
   * Widest the labelled row grows, in px. 0 lets it fill its container.
   * @default 400
   */
  maxWidth?: number;
  /** Goes to the switch <button>, for focus(). */
  ref?: React.Ref<HTMLButtonElement>;
  /**
   * Label
   * @default ""
   */
  label?: string;
  /**
   * Description
   * @default ""
   */
  description?: string;
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Icons in thumb
   * @default false
   */
  showIcons?: boolean;
  /**
   * Show as settings row
   * @default true
   */
  showRow?: boolean;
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
 * Switch. On/off setting with label and description.
 * Docs: the \`usage\` field of components/switch/meta.json.
 */
export declare function Switch(props: SwitchProps): React.ReactElement | null;`,E={slug:"switch",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onChange`'s event as React's own, `React.MouseEvent<HTMLButtonElement>`, and says where it comes from: the click on the switch, or on its row when the row is shown; none on a form reset. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"accessibility",summary:"The off track is stronger: 48% of the ink in light mode and 40% in dark (it was 16%), so an off switch stands at least 3 to 1 against its surface in every preset. Its hover tone follows (56% and 48%). On is unchanged."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The root (the row, or the bare switch) carries data-checked, data-disabled and data-invalid while each state is on; the record lists them in its styling field. The description reads its size from the type scale's small step."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the switch is mirrored, so off sits at the right and the thumb travels left to on, instead of running past the end of the track."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"A look can scale every switch with one number, `--ts-size` (1 when unset): the track, its padding and the thumb's travel follow. Nothing changes where it is not set."},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Switch."}]},L=[],P=["checkbox","segmented-control","mode-switch"],M={slug:e,name:t,export:"Switch",category:n,categoryName:o,subcategory:s,subcategoryName:a,level:i,platform:r,tier:l,lead:d,description:h,hint:c,usage:u,intents:p,states:f,keyboard:w,screenReader:m,controls:g,presets:b,props:y,exports:k,matrix:v,styling:S,demoProps:x,install:T,theming:R,usageSnippet:C,dependencies:D,files:I,typed:z,types:W,history:E,recipes:L,related:P};export{n as category,o as categoryName,g as controls,M as default,x as demoProps,D as dependencies,h as description,k as exports,I as files,c as hint,E as history,T as install,p as intents,w as keyboard,d as lead,i as level,v as matrix,t as name,r as platform,b as presets,y as props,L as recipes,P as related,m as screenReader,e as slug,f as states,S as styling,s as subcategory,a as subcategoryName,R as theming,l as tier,z as typed,W as types,u as usage,C as usageSnippet};
