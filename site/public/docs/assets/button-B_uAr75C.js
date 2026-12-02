const e="button",t="Button",n="actions",o="Actions",a="buttons",s="Buttons",i="primitive",r="web",l="free",d="Themed button in primary, secondary, ghost, danger and danger-quiet variants.",h="Presses on a spring; while `loading` it morphs into a circle with a spinner (keeping its place in the layout), and on `success` draws a check before the label returns. It never plays that cycle on its own: you drive it from your async work.",c="Click it. Switch states, theme and mode in the panel.",u='Use for every clickable action. One primary per view; secondary and ghost for the rest; danger only for destructive actions, danger-quiet for a destructive action that should not shout (a Remove link in a list, a Cancel subscription in settings). Start with `label` (or children) and `onClick`; set `type="submit"` inside a form. Drive `loading` / `success` from your own async call: while either is on the button will not fire `onClick` or submit again, so a double click cannot run the action twice. `demo` (old name `simulate`) fakes a working-then-done cycle on click for the gallery; it is off by default, leave it off in real UI. One shape per surface, not a mix: to round every button, set `buttonShape="pill"` on `<Theme>`, which also reaches the buttons that Modal, Card, CTA Band and the other components draw. `shape="pill"` rounds this one button whatever the Theme says; the default, `"rounded"`, follows the Theme (its corner size unless `buttonShape` is set). A look can make every button larger or smaller with one number: set `--ts-size` on any element around them (1 when unset; 1.12 is 12% larger) and the height, side padding and type follow, the loading circle included.',p=["primary call to action","submit a form","save or confirm an action","button with loading state","submit button that shows it is saving","destructive delete button","secondary or ghost button","quiet or outline delete button"],b=["default","hover","focus","active","disabled","loading","success"],g=[{keys:"Enter / Space",does:"Presses the button and calls onClick.",when:"not loading, showing success or disabled"},{keys:"Enter / Space",does:"Does nothing: the press is dropped, so the action cannot run twice.",when:"loading or showing success"},{keys:"Enter",does:"Follows the link and calls onClick. Space does not, as with any link.",when:"with `href`, not loading, showing success or disabled"}],m='A native button named by `label` or its text (pass `aria-label` when children are not plain text). While loading it is aria-busy and keeps its label as its name, and a polite live region says "<label>: working", then "<label>: done" on success. Disabled is the native disabled state, so it leaves the Tab order. With `href` it is a link named the same way; disabled, it has no href, says aria-disabled and leaves the Tab order; loading or showing success, it has no href, so it cannot be followed, and stays in the Tab order.',y=[{group:"Content",key:"label",label:"Label",type:"text",default:"Continue"},{group:"Style",key:"variant",label:"Variant",type:"select",options:["primary","secondary","ghost","danger","danger-quiet"],default:"primary"},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"shape",label:"Shape",type:"select",options:["rounded","pill"],default:"rounded"},{group:"Style",key:"fullWidth",label:"Full width",type:"toggle",default:!1},{group:"Behaviour",key:"loading",label:"Loading",type:"toggle",default:!1},{group:"Behaviour",key:"success",label:"Success",type:"toggle",default:!1},{group:"Behaviour",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Motion",key:"pressScale",label:"Press scale",type:"range",min:.85,max:1,step:.01,default:.96},{group:"Demo",key:"demo",label:"Sample content (fake async on click)",type:"toggle",default:!1}],f={Delete:{variant:"danger",label:"Delete project"},Quiet:{variant:"ghost",label:"Skip for now"},Checkout:{size:"lg",fullWidth:!0,label:"Pay now"},"Quiet delete":{variant:"danger-quiet",label:"Remove"},Pill:{shape:"pill",label:"Get started"}},k=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"Continue",description:"The button text. Also its accessible name while it shows the spinner or the check."},{key:"variant",control:{label:"Variant",group:"Style",kind:"select"},options:["primary","secondary","ghost","danger","danger-quiet"],type:'"primary" | "secondary" | "ghost" | "danger" | "danger-quiet"',default:"primary",description:"Emphasis. danger-quiet is an outlined danger for destructive actions that should not be the loudest thing on screen."},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md",description:"Height of the button: 34px, 42px or 52px. On a phone or a touch screen every size is at least 44px tall."},{key:"shape",control:{label:"Shape",group:"Style",kind:"select"},options:["rounded","pill"],type:'"rounded" | "pill"',default:"rounded"},{key:"fullWidth",control:{label:"Full width",group:"Style",kind:"toggle"},type:"boolean",default:!1,description:"Fill the width of the container. Use it for the one action of a form or a phone bar."},{key:"loading",control:{label:"Loading",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1,description:"You own it: set it when your async work starts and clear it when it ends. Shows the spinner and blocks clicks."},{key:"success",control:{label:"Success",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1,description:"Set it briefly after the work succeeds to draw the check; clicks are blocked while it shows."},{key:"disabled",control:{label:"Disabled",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1,description:"Native disabled: not focusable, not clickable, dimmed."},{key:"pressScale",control:{label:"Press scale",group:"Motion",kind:"range"},range:{min:.85,max:1,step:.01},type:"number",default:.96},{key:"demo",control:{label:"Sample content (fake async on click)",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"children",type:"node",description:"Content instead of `label`, when you need markup. Wins over `label`; pass `aria-label` if it is not plain text."},{key:"onClick",type:"(event: React.MouseEvent<HTMLButtonElement>) => void",description:"(event) => void. Called on click unless the button is loading, showing success or disabled. Two clicks in the same tick call it once. With href the button is a link and the event is the link's."},{key:"icon",type:"node",description:"Optional leading icon, rendered before the label."},{key:"type",type:'"button" | "submit" | "reset"',description:'Native button type. Use "submit" inside a <form>; while loading or success a submit button does not submit again.',default:"button"},{key:"href",type:"string",description:"Makes the button a link to this address, with the same look and states. While disabled it has no href, is aria-disabled and leaves the Tab order; while loading or showing success it has no href, so it cannot be followed twice."},{key:"linkAs",type:"component",description:"The component the link is drawn with when `href` is set: a router's link, which takes `href` and an anchor's props and forwards its ref. Defaults to the Theme's `link` setting, else <a>."},{key:"priority",type:"number",description:"Only inside a Button Group: which actions stay in the row longest when it is too narrow (higher stays longer; the group counts a missing one as 0). The group reads it from its children. On a button outside a group it does nothing and never reaches the DOM."},{key:"menuLabel",type:"string",description:"Only inside a Button Group: the text this action's menu item shows when it folds into More, for an icon-only button. The group reads it from its children. On a button outside a group it does nothing and never reaches the DOM."},{key:"simulate",type:"boolean",description:"Old name for `demo`. Still works.",default:!1},{key:"labels",type:"{ working?: string, done?: string, fallbackName?: string }",description:'Change any of the button\'s words. `working` and `done` are what the live region says, with {label} for the button\'s text (defaults "{label}: working" and "{label}: done"); `fallbackName` stands in for a label that is not plain text (default "Button"). A Phrasebook on <Theme> sets them for every button.'},{key:"...rest",type:"attributes",description:"Any other button attribute (name, value, form, aria-label, aria-describedby, data-*, tabIndex) goes to the <button>, or to the link with `href`. className and style are merged with the button's own; its size is set in the stylesheet, so a class can change its height, padding or type size."},{key:"ref",type:"Ref<HTMLButtonElement>",description:"Forwarded to the <button> (or the link with `href`), so a Button can be a Modal `trigger`, a popover anchor, or be focused after an error."}],w=[],v={variant:["primary","secondary","ghost","danger","danger-quiet"],size:["sm","md","lg"]},S={lead:"The attributes are on the root, where your `className` lands. The root is `<button>`; a link (an `<a>`, or `linkAs` or the Theme's link) when `href` is set. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-loading","`loading` is on: the spinner shows"],["data-success","`success` is on and it is not loading: the check shows"]]}]},x={demo:!0},T="npm i motion react react-dom   # React 18 or 19, motion >= 11",B="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",C=`import { Button } from "./components/button";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [saving, setSaving] = useState(false);

<Button
  label="Save changes"
  type="submit"
  loading={saving}
  onClick={async () => {
    setSaving(true);
    try { await save(); } finally { setSaving(false); }
  }}
/>;

<Button variant="danger-quiet" label="Remove member" onClick={() => remove(id)} />;`,R=[],N=[{path:"button/index.jsx",bytes:16753},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268}],O=!0,M=`import type * as React from "react";

/**
 * Other attributes: Any other button attribute (name, value, form, aria-label, aria-describedby, data-*, tabIndex) goes to the <button>, or to the link with \`href\`. className and style are merged with the button's own; its size is set in the stylesheet, so a class can change its height, padding or type size.
 */
export interface ButtonProps extends Omit<React.ComponentPropsWithoutRef<"button">, "label" | "children" | "onClick" | "icon" | "type" | "href" | "linkAs" | "priority" | "menuLabel" | "loading" | "success" | "disabled" | "variant" | "size" | "fullWidth" | "simulate" | "labels" | "ref" | "shape" | "pressScale" | "demo"> {
  /**
   * The button text. Also its accessible name while it shows the spinner or the check.
   * @default "Continue"
   */
  label?: string;
  /**
   * Content instead of \`label\`, when you need markup. Wins over \`label\`; pass \`aria-label\` if it is not plain text.
   */
  children?: React.ReactNode;
  /**
   * (event) => void. Called on click unless the button is loading, showing success or disabled. Two clicks in the same tick call it once. With href the button is a link and the event is the link's.
   */
  onClick?: ((event: React.MouseEvent<HTMLButtonElement>) => void);
  /** Optional leading icon, rendered before the label. */
  icon?: React.ReactNode;
  /**
   * Native button type. Use "submit" inside a <form>; while loading or success a submit button does not submit again.
   * @default "button"
   */
  type?: "button" | "submit" | "reset";
  /**
   * Makes the button a link to this address, with the same look and states. While disabled it has no href, is aria-disabled and leaves the Tab order; while loading or showing success it has no href, so it cannot be followed twice.
   */
  href?: string;
  /**
   * The component the link is drawn with when \`href\` is set: a router's link, which takes \`href\` and an anchor's props and forwards its ref. Defaults to the Theme's \`link\` setting, else <a>.
   */
  linkAs?: React.ElementType;
  /**
   * Only inside a Button Group: which actions stay in the row longest when it is too narrow (higher stays longer; the group counts a missing one as 0). The group reads it from its children. On a button outside a group it does nothing and never reaches the DOM.
   */
  priority?: number;
  /**
   * Only inside a Button Group: the text this action's menu item shows when it folds into More, for an icon-only button. The group reads it from its children. On a button outside a group it does nothing and never reaches the DOM.
   */
  menuLabel?: string;
  /**
   * You own it: set it when your async work starts and clear it when it ends. Shows the spinner and blocks clicks.
   * @default false
   */
  loading?: boolean;
  /**
   * Set it briefly after the work succeeds to draw the check; clicks are blocked while it shows.
   * @default false
   */
  success?: boolean;
  /**
   * Native disabled: not focusable, not clickable, dimmed.
   * @default false
   */
  disabled?: boolean;
  /**
   * Emphasis. danger-quiet is an outlined danger for destructive actions that should not be the loudest thing on screen.
   * @default "primary"
   */
  variant?: "primary" | "secondary" | "ghost" | "danger" | "danger-quiet";
  /**
   * Height of the button: 34px, 42px or 52px. On a phone or a touch screen every size is at least 44px tall.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Fill the width of the container. Use it for the one action of a form or a phone bar.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Old name for \`demo\`. Still works.
   * @default false
   * @deprecated Old name for \`demo\`. Still works.
   */
  simulate?: boolean;
  /**
   * Change any of the button's words. \`working\` and \`done\` are what the live region says, with {label} for the button's text (defaults "{label}: working" and "{label}: done"); \`fallbackName\` stands in for a label that is not plain text (default "Button"). A Phrasebook on <Theme> sets them for every button.
   */
  labels?: { working?: string; done?: string; fallbackName?: string };
  /**
   * Forwarded to the <button> (or the link with \`href\`), so a Button can be a Modal \`trigger\`, a popover anchor, or be focused after an error.
   */
  ref?: React.Ref<HTMLButtonElement>;
  /**
   * Shape
   * @default "rounded"
   */
  shape?: "rounded" | "pill";
  /**
   * Press scale
   * @default 0.96
   */
  pressScale?: number;
  /**
   * Sample content (fake async on click)
   * @default false
   */
  demo?: boolean;
}

/**
 * Button. Themed button in primary, secondary, ghost, danger and danger-quiet variants.
 * Docs: the \`usage\` field of components/button/meta.json.
 */
export declare function Button(props: ButtonProps): React.ReactElement | null;`,A={slug:"button",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"changed",summary:"`priority` and `menuLabel`, which Button Group reads from its child buttons, are now props of Button, so `<Button priority={2}>` inside a group compiles under TypeScript. A button outside a group ignores them, and they no longer land on the element as attributes there (React used to warn about `menuLabel`). Nothing else about the button changed."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onClick`'s event as React's own, `React.MouseEvent<HTMLButtonElement>`, which is what it always received, and says that with `href` it is the link's. It was typed with the browser's event, which refused a handler written the usual React way in strict TypeScript. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"motion",summary:"The loading morph shrinks from the button's own width instead of dropping to a sliver first, and coming back from the tick no longer overshoots and pushes what is beside it."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"New `href` and `linkAs`: with `href` the button is a link (an <a>, or your router's link) with the same look and states; while disabled or busy it cannot be followed. New `labels` to change the words the live region says. The root carries `data-disabled`, `data-loading` and `data-success` while those states are on, and the record lists them in a `styling` field."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Height, side padding, type size and full width are set in the button's stylesheet rather than inline, so a class of yours can change them. Nothing looks different."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"A look can scale every button with one number, `--ts-size` (1 when unset): height, side padding and type follow, and a loading button stays a centred circle. Nothing changes where it is not set."},{version:"0.1.0",date:"2026-11-25",kind:"fixed",summary:"A full-width button in its loading state keeps its round shape inside a flex row; it used to shrink to a sliver the width of its spinner."},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Button."}]},z=[{slug:"sign-in",name:"Sign in, whole flow on one screen"}],W=["button-group","icon-toolbar","copy-button"],D={slug:e,name:t,export:"Button",category:n,categoryName:o,subcategory:a,subcategoryName:s,level:i,platform:r,tier:l,lead:d,description:h,hint:c,usage:u,intents:p,states:b,keyboard:g,screenReader:m,controls:y,presets:f,props:k,exports:w,matrix:v,styling:S,demoProps:x,install:T,theming:B,usageSnippet:C,dependencies:R,files:N,typed:O,types:M,history:A,recipes:z,related:W};export{n as category,o as categoryName,y as controls,D as default,x as demoProps,R as dependencies,h as description,w as exports,N as files,c as hint,A as history,T as install,p as intents,g as keyboard,d as lead,i as level,v as matrix,t as name,r as platform,f as presets,k as props,z as recipes,W as related,m as screenReader,e as slug,b as states,S as styling,a as subcategory,s as subcategoryName,B as theming,l as tier,O as typed,M as types,u as usage,C as usageSnippet};
