const e="separator",t="Separator",n="display",a="Display",o="containers",r="Containers",i="primitive",s="web",l="free",d="2026-11-22",p="A hairline rule between two groups of content, the same weight as the kit's card edges.",c='It draws itself the first time it comes into view (outward from its label when it has one), once. It can carry a label in the line ("or" between sign-in options and a form), stand vertical between items in a toolbar or a row of actions, and be drawn solid, dashed or fading toward its ends.',h='Scroll it into view: each line draws itself once, and the "or" line draws outward from the word.',u='Use between two groups that need a visible break: sections of a card or menu, sign-in options and a form (`label="or"`), groups of buttons in a toolbar (`orientation="vertical"`; it stretches to the row\'s height). Place it between the two groups; it brings its own space on the axis it separates (`spacing`, 16px by default, 0 for none) and `inset` shortens the line from both ends (px, or true for 16px). It draws itself once when it first comes into view; pass `draw={false}` where many separators appear at once (a long settings page) or the motion would distract. It is decorative by default and hidden from screen readers; pass `decorative={false}` when the break carries meaning a screen reader should hear (it becomes role="separator" and a text label names it). Often space alone separates better than a line: try a larger gap first. The row lines of a list or table belong to that list or table (Data Table, Accordion), not to separators between rows.',m=["divider line between sections","or divider between sign in options","horizontal rule with a label in the middle","vertical divider between toolbar buttons","separator between menu groups"],g=["default"],b=[],f='Decorative by default: role="none" and hidden from assistive technology. With `decorative={false}` it is role="separator" with aria-orientation, named by a text `label`.',y=[{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Layout",key:"orientation",label:"Orientation",type:"select",options:["horizontal","vertical"],default:"horizontal"},{group:"Layout",key:"align",label:"Label position",type:"select",options:["center","start","end"],default:"center"},{group:"Layout",key:"spacing",label:"Spacing (px)",type:"range",min:0,max:48,step:2,default:16},{group:"Layout",key:"inset",label:"Inset (px)",type:"range",min:0,max:48,step:2,default:0},{group:"Style",key:"kind",label:"Kind",type:"select",options:["line","dashed","fade"],default:"line"},{group:"Behaviour",key:"draw",label:"Draw on first view",type:"toggle",default:!0},{group:"Behaviour",key:"decorative",label:"Decorative (hidden from screen readers)",type:"toggle",default:!0},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={Or:{label:"or"},"Section heading":{label:"Billing",align:"start"},Fading:{kind:"fade"}},v=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"ReactNode",default:"",description:"Text (or a node) that sits in the line, in the kit's small label type. Long text wraps; each line part keeps at least 24px."},{key:"orientation",control:{label:"Orientation",group:"Layout",kind:"select"},options:["horizontal","vertical"],type:'"horizontal" | "vertical"',default:"horizontal",description:"Horizontal fills its container's width; vertical stretches to its flex parent's height (at least 16px) for toolbars and rows of actions."},{key:"align",control:{label:"Label position",group:"Layout",kind:"select"},options:["center","start","end"],type:'"center" | "start" | "end"',default:"center",description:"Where the label sits. start and end put it flush at that edge with the line running to the other."},{key:"spacing",control:{label:"Spacing (px)",group:"Layout",kind:"range"},range:{min:0,max:48,step:2},type:"number",default:16,description:"Margin on the axis it separates, in px (above and below a horizontal one, left and right of a vertical one). 0 for none."},{key:"inset",control:{label:"Inset (px)",group:"Layout",kind:"range"},range:{min:0,max:48,step:2},type:"number | boolean",default:0,description:"Shortens the line from both ends, in px; true insets it 16px."},{key:"kind",control:{label:"Kind",group:"Style",kind:"select"},options:["line","dashed","fade"],type:'"line" | "dashed" | "fade"',default:"line",description:"line: the kit's hairline. dashed: a dashed line. fade: the line fades out toward its ends (toward the outer ends when it has a label)."},{key:"draw",control:{label:"Draw on first view",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0,description:"Draw the line in (about 400ms) the first time it comes into view, once. Reduced motion: never drawn, just there."},{key:"decorative",control:{label:"Decorative (hidden from screen readers)",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0,description:'true: role="none", hidden from assistive technology. false: role="separator" with aria-orientation, named by a text label.'},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"With no label: show a sample sign-in panel using all three kinds of separator. Gallery only."},{key:"ref",type:"Ref<HTMLDivElement>",description:"The root <div>."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],k=[],x={variant:null,size:null},S={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-kind","`line` `dashed` `fade`","never; line by default"],["data-align","`center` `start` `end`","never; center by default"]]}]},T={demo:!0},L="npm i motion react react-dom   # React 18 or 19, motion >= 11",R="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",z=`import { Theme } from "./components/_shared/theme";
import { Separator } from "./components/separator";
import { Button } from "./components/button";
import { TextField } from "./components/text-field";

<Theme preset="tweensmith" mode="dark">
  <Button variant="primary" fullWidth onClick={signInWithPasskey}>Continue with passkey</Button>
  <Separator label="or" spacing={20} />
  <TextField label="Work email" type="email" value={email} onChange={setEmail} />
  
  <div role="toolbar" aria-label="Formatting" style={{ display: "flex", alignItems: "center" }}>
    <button type="button" aria-label="Bold" onClick={toggleBold}>B</button>
    <button type="button" aria-label="Italic" onClick={toggleItalic}>I</button>
    <Separator orientation="vertical" spacing={6} inset={6} />
    <button type="button" aria-label="Add link" onClick={addLink}>Link</button>
  </div>
</Theme>`,D=[],I=[{path:"separator/index.jsx",bytes:13792},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268}],B=!0,C=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface SeparatorProps extends Omit<React.ComponentPropsWithoutRef<"div">, "orientation" | "kind" | "label" | "align" | "inset" | "spacing" | "decorative" | "draw" | "demo" | "ref"> {
  /**
   * Horizontal fills its container's width; vertical stretches to its flex parent's height (at least 16px) for toolbars and rows of actions.
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * line: the kit's hairline. dashed: a dashed line. fade: the line fades out toward its ends (toward the outer ends when it has a label).
   * @default "line"
   */
  kind?: "line" | "dashed" | "fade";
  /**
   * Text (or a node) that sits in the line, in the kit's small label type. Long text wraps; each line part keeps at least 24px.
   * @default ""
   */
  label?: React.ReactNode;
  /**
   * Where the label sits. start and end put it flush at that edge with the line running to the other.
   * @default "center"
   */
  align?: "center" | "start" | "end";
  /**
   * Shortens the line from both ends, in px; true insets it 16px.
   * @default 0
   */
  inset?: number | boolean;
  /**
   * Margin on the axis it separates, in px (above and below a horizontal one, left and right of a vertical one). 0 for none.
   * @default 16
   */
  spacing?: number;
  /**
   * true: role="none", hidden from assistive technology. false: role="separator" with aria-orientation, named by a text label.
   * @default true
   */
  decorative?: boolean;
  /**
   * Draw the line in (about 400ms) the first time it comes into view, once. Reduced motion: never drawn, just there.
   * @default true
   */
  draw?: boolean;
  /**
   * With no label: show a sample sign-in panel using all three kinds of separator. Gallery only.
   * @default false
   */
  demo?: boolean;
  /** The root <div>. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Separator. A hairline rule between two groups of content, the same weight as the kit's card edges.
 * Docs: the \`usage\` field of components/separator/meta.json.
 */
export declare function Separator(props: SeparatorProps): React.ReactElement | null;`,W={slug:"separator",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-04",kind:"changed",summary:"The gallery's sample address uses the reserved `.example` ending (you@company.example) instead of a made-up domain that could be someone's real site. Only sample text changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The margins from `spacing` and the width and margins from `inset` are set by the stylesheet now, not written on the element, so a single class of your own can change them. It looks the same."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-22",kind:"added",summary:"First version of Separator."}]},N=[],A=["card","accordion","carousel"],O={slug:e,name:t,export:"Separator",category:n,categoryName:a,subcategory:o,subcategoryName:r,level:i,platform:s,tier:l,added:d,lead:p,description:c,hint:h,usage:u,intents:m,states:g,keyboard:b,screenReader:f,controls:y,presets:w,props:v,exports:k,matrix:x,styling:S,demoProps:T,install:L,theming:R,usageSnippet:z,dependencies:D,files:I,typed:B,types:C,history:W,recipes:N,related:A};export{d as added,n as category,a as categoryName,y as controls,O as default,T as demoProps,D as dependencies,c as description,k as exports,I as files,h as hint,W as history,L as install,m as intents,b as keyboard,p as lead,i as level,x as matrix,t as name,s as platform,w as presets,v as props,N as recipes,A as related,f as screenReader,e as slug,g as states,S as styling,o as subcategory,r as subcategoryName,R as theming,l as tier,B as typed,C as types,u as usage,z as usageSnippet};
