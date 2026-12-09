const e="badge",t="Badge",o="feedback",n="Feedback",a="status",s="Status",r="primitive",i="web",l="free",d="2026-11-22",c="A short status label or tag on a row, a card or a heading: Paid, Draft, Beta, 3 new.",h="When its text changes the old word rolls out, the new one rolls in, the colour cross-fades to the new tone and the width springs to the new word, so the row does not jump. Optional status dot that can pulse for something live. The same part is the kit's tag and filter chip: pressable (a button with a tick when selected) or removable (a real × button); BadgeGroup animates tags in and out of a wrapping row.",p="Watch order #1043: the status rolls to the next word and the badge's width springs to fit it.",u="Use for a short word or two that labels or classifies something (a status on a row, \"Beta\" on a heading, a category on a card), and for tags a person presses or removes (filter chips, labels on an issue). Pass the label as `children`, a `tone` for its meaning (neutral, accent, info, success, warning, danger) and `surface` for its weight (soft by default, solid for the one that must stand out, outline for the quietest). Keep a status badge mounted and change its children and tone: the change animates instead of swapping. `dot` adds a status dot, `pulse` makes it breathe for something live (Live, Recording). For a filter chip pass `onClick` and `selected` (true or false); it is announced as a toggle (aria-pressed). `onClick` alone is a plain button. For a link pass `href`. For a removable tag pass `onRemove(event)` and remove the item from your array there; put the badges in a BadgeGroup so the removal and the neighbours' slide animate and focus moves to the next tag. `maxWidth` truncates long text with an ellipsis and puts the full text in `title`. An icon-only badge (an `icon` and no children) needs an `aria-label`. Uppercase is your choice: pass the text as you want it shown. Do not use it for a count on the corner of an icon or avatar (use Badge Counter), for typing tags into a field (use Tag Input), or for a message with a title and actions (use Alert Banner). Note that Badge Counter's file also exports a function named `Badge`; import this one from components/badge.",g=["status badge on a table row","label a card as new or beta","order status pill paid pending shipped","removable filter tags above a list","filter chips you can toggle","live indicator with a pulsing dot"],m=["default","hover","focus","active","selected","disabled"],b=[{keys:"Enter / Space",does:"Presses the badge; a toggle badge flips its selected state and its tick.",when:"the badge has onClick"},{keys:"Enter / Space",does:"Removes the badge; focus moves to the next badge, else the previous one, else the group.",when:"the × is focused"},{keys:"Delete / Backspace",does:"Removes the focused badge, as its × would.",when:"the badge has onRemove"}],f='A plain badge is text; a pressable one is a button (aria-pressed when `selected` is passed) or a link (aria-current when selected), named by its text. The remove button is named "`removeLabel` <text>" ("Remove Wholesale"); the dot, icon and tick are hidden. An icon-only badge needs an aria-label.',y=[{group:"Content",key:"children",label:"Label",type:"text",default:""},{group:"Content",key:"icon",label:"Icon",type:"select",options:["","check","clock","alert","star","zap","lock"],default:""},{group:"Style",key:"tone",label:"Tone",type:"select",options:["neutral","accent","info","success","warning","danger"],default:"neutral"},{group:"Style",key:"surface",label:"Surface",type:"select",options:["soft","solid","outline"],default:"soft"},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"shape",label:"Shape",type:"select",options:["pill","rounded"],default:"pill"},{group:"Style",key:"dot",label:"Status dot",type:"toggle",default:!1},{group:"Style",key:"pulse",label:"Pulse the dot",type:"toggle",default:!1},{group:"Layout",key:"maxWidth",label:"Max width (0 = none)",type:"range",min:0,max:320,step:10,default:0},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={Paid:{children:"Paid",tone:"success"},Live:{children:"Live",tone:"danger",dot:!0,pulse:!0},"Beta, solid":{children:"Beta",tone:"accent",surface:"solid",size:"sm"},"Square tag":{children:"design-system",surface:"outline",shape:"rounded"}},k=[{key:"children",control:{label:"Label",group:"Content",kind:"text"},type:"ReactNode",default:"",description:"The label. A string or number rolls and springs its width when it changes; other nodes swap without the roll."},{key:"icon",control:{label:"Icon",group:"Content",kind:"select"},options:["","check","clock","alert","star","zap","lock"],type:"string | ReactNode",default:"",description:'An icon before the label: a kit icon name ("check", "clock", "alert"...) or your own node. Alone, with no children, it makes an icon-only badge that needs an aria-label.'},{key:"tone",control:{label:"Tone",group:"Style",kind:"select"},options:["neutral","accent","info","success","warning","danger"],type:'"neutral" | "accent" | "info" | "success" | "warning" | "danger"',default:"neutral",description:"Colour role. info uses the accent colour, as Alert Banner does. A change cross-fades the colours."},{key:"surface",control:{label:"Surface",group:"Style",kind:"select"},options:["soft","solid","outline"],type:'"soft" | "solid" | "outline"',default:"soft",description:"How it is drawn: soft is a tint of the tone, solid fills it with the tone, outline is a hairline in the tone on a clear ground."},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md",description:"Height 18, 22 or 26px (labels, not controls). Pressable and removable badges still get a 44px touch target on a coarse pointer."},{key:"shape",control:{label:"Shape",group:"Style",kind:"select"},options:["pill","rounded"],type:'"pill" | "rounded"',default:"pill",description:"Fully round ends, or small corners for a squarer tag."},{key:"dot",control:{label:"Status dot",group:"Style",kind:"toggle"},type:"boolean",default:!1,description:"A status dot before the label in the tone's colour."},{key:"pulse",control:{label:"Pulse the dot",group:"Style",kind:"toggle"},type:"boolean",default:!1,description:"With dot: one soft ring leaves the dot, slowly and endlessly, for something live. Reduced motion: a still halo instead."},{key:"maxWidth",control:{label:"Max width (0 = none)",group:"Layout",kind:"range"},range:{min:0,max:320,step:10},type:"number",default:0,description:"Widest it may get, in px; longer text ends in an ellipsis and the full text goes in title. 0: no cap."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Faded; a pressable badge and its × cannot be used and leave the tab order."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"With no children, icon or dot: show a sample order list. Gallery only."},{key:"onRemove",type:"(event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLSpanElement>) => void",description:'(event) => void. Adds a × button named "<removeLabel> <label>"; Delete or Backspace on the focused badge calls it too. Remove the item from your data here.'},{key:"removeLabel",type:"string",description:`First words of the × button's accessible name; the label text follows. Without it, the Theme's Phrasebook, else "Remove".`,default:"Remove"},{key:"onClick",type:"(event: React.MouseEvent<HTMLButtonElement>) => void",description:"(event) => void. Makes the badge a <button> that gives under the press; with href the badge is a link, this runs on its click and the event is the link's. Pass `selected` (true or false) as well and it is announced as a toggle (aria-pressed); without it, a plain button."},{key:"href",type:"string",description:"Makes the badge a link (<a>). selected sets aria-current."},{key:"linkAs",type:"component",description:"The component the link is drawn with when `href` is given (a router's link, which takes `href`). Defaults to the Theme's `link` setting, else a plain <a>."},{key:"selected",type:"boolean",description:"The chosen state of a filter chip: accent fill with a tick that draws in. Passing it (true or false) with onClick makes the badge a toggle button."},{key:"ref",type:"Ref<HTMLElement>",description:"The root element: <span>, or the <button> / <a> of a pressable badge."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the badge's root: a <span>, an <a> with href, a <button> with onClick. className and style are merged with the component's own."}],v=[{export:"BadgeGroup",description:`A wrapping row of badges with a gap that owns their motion: an added badge fades and scales in, a removed one fades out where it stood while its neighbours slide into the gap, across rows too. Map your array into Badge children with your own keys and remove the item in onRemove; the animation comes for free. When a focused badge is removed, focus moves to the next badge's button, else the previous one, else the group itself (it has tabIndex -1). With label it is a named group (role="group"). Reduced motion: badges come and go at once.`,props:[{key:"children",type:"node",description:"Badge elements with stable keys (other elements work too)."},{key:"gap",type:"number | string",description:"Space between badges (number = px). At least 10px on a coarse pointer, so touch targets do not meet.",default:6},{key:"wrap",type:"boolean",description:"Wrap onto more rows when the row is full. false keeps one line.",default:!0},{key:"label",type:"string",description:'Accessible name; makes the row role="group" ("Filters", "Labels").',default:""},{key:"className",type:"string",description:"Class on the row."},{key:"style",type:"React.CSSProperties",description:"Style on the row; other props go to the root too."},{key:"ref",type:"Ref<HTMLDivElement>",description:"The row's <div>."}],example:`<BadgeGroup label="Labels">
  {labels.map((l) => (
    <Badge key={l.id} tone={l.tone} onRemove={() => removeLabel(l.id)}>{l.name}</Badge>
  ))}
</BadgeGroup>`}],x={variant:null,size:["sm","md","lg"]},R={lead:"The attributes are on the root, where your `className` lands. The root is `<span>`; a `<button>` with `onClick`, an `<a>` with `href` (or the `linkAs` component); with `onRemove` it stays a `<span>` holding the control and the ×. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-selected","`selected` is on"],["data-disabled","`disabled` is on"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-tone","`neutral` `accent` `info` `success` `warning` `danger`","never; neutral by default"],["data-surface","`soft` `solid` `outline`","never; soft by default"],["data-size","`sm` `md` `lg`","never; md by default"],["data-shape","`pill` `rounded`","never; pill by default"]]}]},B={demo:!0},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",T="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",A=`import { Badge, BadgeGroup } from "./components/badge";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const STATUS = { draft: ["Draft", "neutral"], sent: ["Sent", "info"], paid: ["Paid", "success"], overdue: ["Overdue", "danger"] } as const;
const [word, tone] = STATUS[invoice.status];

<h2>Invoice {invoice.number} <Badge tone={tone}>{word}</Badge></h2>;

<BadgeGroup label="Filters">
  <Badge key="mine" selected={onlyMine} onClick={() => setOnlyMine((v) => !v)}>Assigned to me</Badge>
  {filters.map((f) => (
    <Badge key={f.id} onRemove={() => setFilters((all) => all.filter((x) => x.id !== f.id))} removeLabel="Remove filter">{f.label}</Badge>
  ))}
</BadgeGroup>;`,L=[],C=[{path:"badge/index.jsx",bytes:27803},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624}],P=!0,W=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the badge's root: a <span>, an <a> with href, a <button> with onClick. className and style are merged with the component's own.
 */
export interface BadgeProps extends Omit<React.ComponentPropsWithoutRef<"span">, "children" | "tone" | "surface" | "size" | "shape" | "icon" | "dot" | "pulse" | "onRemove" | "removeLabel" | "onClick" | "href" | "linkAs" | "selected" | "disabled" | "maxWidth" | "demo" | "ref"> {
  /**
   * The label. A string or number rolls and springs its width when it changes; other nodes swap without the roll.
   * @default ""
   */
  children?: React.ReactNode;
  /**
   * Colour role. info uses the accent colour, as Alert Banner does. A change cross-fades the colours.
   * @default "neutral"
   */
  tone?: "neutral" | "accent" | "info" | "success" | "warning" | "danger";
  /**
   * How it is drawn: soft is a tint of the tone, solid fills it with the tone, outline is a hairline in the tone on a clear ground.
   * @default "soft"
   */
  surface?: "soft" | "solid" | "outline";
  /**
   * Height 18, 22 or 26px (labels, not controls). Pressable and removable badges still get a 44px touch target on a coarse pointer.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Fully round ends, or small corners for a squarer tag.
   * @default "pill"
   */
  shape?: "pill" | "rounded";
  /**
   * An icon before the label: a kit icon name ("check", "clock", "alert"...) or your own node. Alone, with no children, it makes an icon-only badge that needs an aria-label.
   * @default ""
   */
  icon?: string | React.ReactNode;
  /**
   * A status dot before the label in the tone's colour.
   * @default false
   */
  dot?: boolean;
  /**
   * With dot: one soft ring leaves the dot, slowly and endlessly, for something live. Reduced motion: a still halo instead.
   * @default false
   */
  pulse?: boolean;
  /**
   * (event) => void. Adds a × button named "<removeLabel> <label>"; Delete or Backspace on the focused badge calls it too. Remove the item from your data here.
   */
  onRemove?: ((event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLSpanElement>) => void);
  /**
   * First words of the × button's accessible name; the label text follows. Without it, the Theme's Phrasebook, else "Remove".
   * @default "Remove"
   */
  removeLabel?: string;
  /**
   * (event) => void. Makes the badge a <button> that gives under the press; with href the badge is a link, this runs on its click and the event is the link's. Pass \`selected\` (true or false) as well and it is announced as a toggle (aria-pressed); without it, a plain button.
   */
  onClick?: ((event: React.MouseEvent<HTMLButtonElement>) => void);
  /** Makes the badge a link (<a>). selected sets aria-current. */
  href?: string;
  /**
   * The component the link is drawn with when \`href\` is given (a router's link, which takes \`href\`). Defaults to the Theme's \`link\` setting, else a plain <a>.
   */
  linkAs?: React.ElementType;
  /**
   * The chosen state of a filter chip: accent fill with a tick that draws in. Passing it (true or false) with onClick makes the badge a toggle button.
   */
  selected?: boolean;
  /**
   * Faded; a pressable badge and its × cannot be used and leave the tab order.
   * @default false
   */
  disabled?: boolean;
  /**
   * Widest it may get, in px; longer text ends in an ellipsis and the full text goes in title. 0: no cap.
   * @default 0
   */
  maxWidth?: number;
  /**
   * With no children, icon or dot: show a sample order list. Gallery only.
   * @default false
   */
  demo?: boolean;
  /** The root element: <span>, or the <button> / <a> of a pressable badge. */
  ref?: React.Ref<HTMLElement>;
}

/**
 * Badge. A short status label or tag on a row, a card or a heading: Paid, Draft, Beta, 3 new.
 * Docs: the \`usage\` field of components/badge/meta.json.
 */
export declare function Badge(props: BadgeProps): React.ReactElement | null;

export interface BadgeGroupProps {
  /** Badge elements with stable keys (other elements work too). */
  children?: React.ReactNode;
  /**
   * Space between badges (number = px). At least 10px on a coarse pointer, so touch targets do not meet.
   * @default 6
   */
  gap?: number | string;
  /**
   * Wrap onto more rows when the row is full. false keeps one line.
   * @default true
   */
  wrap?: boolean;
  /**
   * Accessible name; makes the row role="group" ("Filters", "Labels").
   * @default ""
   */
  label?: string;
  /** Class on the row. */
  className?: string;
  /** Style on the row; other props go to the root too. */
  style?: React.CSSProperties;
  /** The row's <div>. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * A wrapping row of badges with a gap that owns their motion: an added badge fades and scales in, a removed one fades out where it stood while its neighbours slide into the gap, across rows too. Map your array into Badge children with your own keys and remove the item in onRemove; the animation comes for free. When a focused badge is removed, focus moves to the next badge's button, else the previous one, else the group itself (it has tabIndex -1). With label it is a named group (role="group"). Reduced motion: badges come and go at once.
 */
export declare function BadgeGroup(props: BadgeGroupProps): React.ReactElement | null;`,M={slug:"badge",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record's example compiles under strict TypeScript: its status table is `as const`, so each tone is one of Badge's tones. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the events of `onClick` and `onRemove` as React's own (a click on the button, or Delete / Backspace on the badge), and says that with `href` the badge is a link whose click `onClick` then gets. They were typed with the browser's events. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Writes data-selected and data-disabled on the root, for selectors; the record lists what it promises for restyling. A link is drawn with `linkAs`, or the Theme's link setting. The remove button's words read from the Phrasebook when `removeLabel` is not given."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: on a touch screen the remove button's and the label's larger touch areas reach toward each other on the mirrored sides."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-22",kind:"added",summary:"First version of Badge."}]},E=[],D=["badge-counter","alert-banner","tag-input"],F={slug:e,name:t,export:"Badge",category:o,categoryName:n,subcategory:a,subcategoryName:s,level:r,platform:i,tier:l,added:d,lead:c,description:h,hint:p,usage:u,intents:g,states:m,keyboard:b,screenReader:f,controls:y,presets:w,props:k,exports:v,matrix:x,styling:R,demoProps:B,install:S,theming:T,usageSnippet:A,dependencies:L,files:C,typed:P,types:W,history:M,recipes:E,related:D};export{d as added,o as category,n as categoryName,y as controls,F as default,B as demoProps,L as dependencies,h as description,v as exports,C as files,p as hint,M as history,S as install,g as intents,b as keyboard,c as lead,r as level,x as matrix,t as name,i as platform,w as presets,k as props,E as recipes,D as related,f as screenReader,e as slug,m as states,R as styling,a as subcategory,s as subcategoryName,T as theming,l as tier,P as typed,W as types,u as usage,A as usageSnippet};
