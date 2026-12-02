const e="swatch",t="Swatch",a="display",o="Display",s="colour",n="Colour",i="primitive",r="web",h="free",l="2026-11-27",c="One colour shown as a chip, with its name and its value beside or under it.",d="The value is a CSS colour: a hex, an rgb() or oklch(), a named colour, or one of your variables. It can print the value as you wrote it or what it comes to as hex, read from the page, so a variable shows its real colour in the current theme and mode. The chip keeps an edge of its own, so white on a white card is still seen, and a colour that is not solid shows a checker through it. With `copy` the whole swatch is a button: a press copies what is printed and a check lands on the chip in ink that reads on that colour. What is not a colour shows the checker alone.",p="Press a swatch: the value is copied and a check lands on the chip. Switch the gallery's mode and the hex values follow.",u='Use to show a colour, not to choose one: a brand page, a list of tokens, a colour dot beside a label in a table or a chart\'s legend. `value` is a CSS colour: a hex, `rgb()`, `oklch()`, a named colour, `color-mix()`, or a variable such as `var(--ts-accent)` or one of your own. It is written into a style, so only what a colour is written with is let through (letters, digits, `# . , % / + - * ( )`, the colour and maths functions, 200 characters at most): a semicolon, a `url()`, a comment or `inherit` is refused, and once the page is live the browser is asked whether the text is a colour at all. What is refused, and what is not a colour, shows the checker alone, prints nothing, cannot be copied and carries `data-empty`. On a server a word that is not a colour is printed until the page is live. A variable that holds something other than a colour paints nothing. `name` is the word beside it. `detail` is what is printed after the name: `"value"` (the default) prints the value as you wrote it, `"hex"` prints what the colour comes to as six hex digits (eight when it is not solid; a fully clear colour prints as written), and `"none"` prints nothing. The hex is read from the painted chip once the page is live, so a variable prints its colour in the current theme. It is read again after every render of the swatch, when the Theme above changes its mode or preset, and when the system\'s colour scheme turns; a variable changed on some other element with no render is not seen. On a server and before the page is live it prints the value as written, so the text, and a copy button\'s name, change once on load. A colour outside sRGB is printed as the nearest sRGB hex. `layout="stacked"` puts a wide tile above the words, as on a paint card; `shape="circle"` makes the chip a dot. Sizes: the chip is 16, 24 or 40px, the tile 64, 88 or 120px wide; `--ts-swatch-width` sets a tile\'s width (`100%` fills a grid cell). With no name and no detail it is a chip alone, an image named by its value for a screen reader; give it an `aria-label` when the value alone means nothing ("Status: paid"). An `aria-label` on a swatch that has words makes the whole swatch one image with that name. Colour should not be the only thing that tells two things apart: keep a word beside it. `copy` makes the whole swatch one button that copies what is printed (the value as written when nothing is printed); `onCopy` is given the copied text, also when the press closed whatever held the swatch. An `onClick` of your own runs first, and calling `preventDefault()` in it stops the copy. It falls back to the older copy command where the clipboard is not allowed, and says so when both fail. With `copy` a hidden status message follows the button as a second element: count it in `:last-child` and `:nth-child` rules. On a touch screen a copy swatch is at least 44px each way, which makes a line of text it sits in 44px tall. `disabled` dims the swatch, and with `copy` it cannot be pressed. `labels` holds the phrases to translate. With `demo` the ref and the other attributes go to the wrapper around the six samples. It adds no margin, and in print the chip keeps its colour. The attributes and variables you can restyle with are listed under styling.',m=["colour swatch with its name and hex value","show a brand colour as a chip","copy a colour's hex value on click","list the theme's colours on a docs page","colour dot beside a label","display a CSS variable's colour and what it resolves to","paint card style colour tile","colour key for a chart legend"],y=["default","hover","focus","success","error","disabled","empty"],w=[{keys:"Tab",does:"With `copy`: moves to the swatch. Without it the swatch is not a stop."},{keys:"Enter / Space",does:"With `copy`: copies what is printed."}],g='Without `copy` it is plain text, the name and what is printed, and the chip is hidden from a screen reader. A chip with no words, and any swatch you give an `aria-label`, is one image with that name; a `role` of your own is kept. A chip with no words and no colour has no role and no name. With `copy` it is a button named "Copy", the name and the text that will be copied ("Copy Accent, #c8ff3d"), and it is disabled when there is nothing to copy. After a press "Copied #c8ff3d" (what was copied) or "Copy failed" is said through a polite status message, and a second copy is said again. In forced colours the chip keeps its true colour and gains an edge.',b=[{group:"Content",key:"detail",label:"Detail",type:"select",options:["value","hex","none"],default:"value"},{group:"Style",key:"layout",label:"Layout",type:"select",options:["inline","stacked"],default:"inline"},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"shape",label:"Shape",type:"select",options:["rounded","circle"],default:"rounded"},{group:"State",key:"copy",label:"Press to copy",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],f={"Paint cards":{layout:"stacked",detail:"hex",copy:!0},Dots:{shape:"circle",size:"sm",detail:"none"},Tokens:{detail:"value",copy:!0}},v=[{key:"detail",control:{label:"Detail",group:"Content",kind:"select"},options:["value","hex","none"],type:'"value" | "hex" | "none"',default:"value",description:"What is printed after the name: the value as written, what it comes to as hex (read from the page, so a variable follows the theme and mode), or nothing."},{key:"layout",control:{label:"Layout",group:"Style",kind:"select"},options:["inline","stacked"],type:'"inline" | "stacked"',default:"inline",description:"inline puts the words beside a small chip; stacked puts them under a wide tile."},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md",description:"Chip 16, 24 or 40px; stacked tile 64, 88 or 120px wide."},{key:"shape",control:{label:"Shape",group:"Style",kind:"select"},options:["rounded","circle"],type:'"rounded" | "circle"',default:"rounded",description:"The chip's shape."},{key:"copy",control:{label:"Press to copy",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Make the swatch a button that copies what is printed."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Dims the swatch; with `copy` it also cannot be pressed."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"With no value: six of the theme's own colours. Gallery only."},{key:"value",type:"string",description:"A CSS colour: a hex, rgb(), hsl(), oklch(), a named colour, color-mix() or var(--your-variable). Text that holds anything a colour is not written with is refused.",default:""},{key:"name",type:"string",description:"The colour's name, printed beside or under the chip.",default:""},{key:"labels",type:"{ copy?: string, copyThis?: string, copied?: string, copiedValue?: string, failed?: string }",description:`The phrases for the tooltip and the screen reader. Defaults: Copy, "{copy} {what}" (the button's name: {what} is the name and the value), Copied, "{copied} {value}" (said after a copy), Copy failed. A Theme's Phrasebook can give them too; these win.`},{key:"onCopy",type:"(text: string) => void",description:"Called with the text that was copied, also when the press removed the swatch."},{key:"className",type:"string",description:"Class on the root, beside the component's own."},{key:"style",type:"React.CSSProperties",description:"Style on the root. The variables under styling can be set here or on any element above."},{key:"ref",type:"Ref<HTMLElement>",description:"The root: a span, or the button with `copy`. With `demo`, the wrapper around the samples."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <span> (the <button> with `copy`). An `aria-label` of your own replaces the built one, and makes a swatch without `copy` one image with that name."}],k=[],x={variant:null,size:["sm","md","lg"]},S={lead:"The attributes are on the root, where your `className` lands. The root is `<span>`; a button when `copy` is on. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-empty","there is no colour to show"],["data-success","for 1.6s after a copy"],["data-error","after a copy that failed"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `lg`","`md`"],["data-layout","`stacked`","`inline`"],["data-shape","`circle`","`rounded`"],["data-copy","present when on","off"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-swatch-gap","8px, 10px or 12px by size (stacked: 8px at every size)","Chip to words"],["--ts-swatch-width","64px, 88px or 120px by size","The tile's width. Only with `stacked`."],["--ts-swatch-ink","`--ts-ink`","The name's colour"],["--ts-swatch-detail-ink","`--ts-ink2`","The printed value's colour"],["--ts-swatch-chip-radius","`--ts-radius-sm`, at most 30% (stacked: `--ts-radius-md`)","The chip's corners; a circle (`shape` circle) stays round and does not read it"],["--ts-swatch-chip-line","`--ts-ink` at 16%","The chip's edge"]]}]},T={demo:!0,detail:"hex",copy:!0},C="npm i motion react react-dom   # React 18 or 19, motion >= 11",W="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",A=`import { Theme } from "./components/_shared/theme";
import { Swatch } from "./components/swatch";

<Theme preset="tweensmith" mode="dark">
  {/* a brand colour, copied on a press */}
  <Swatch name="Signal" value="#c8ff3d" copy />
  
  {/* a token: prints the colour the variable comes to in the current mode */}
  <Swatch name="Accent" value="var(--ts-accent)" detail="hex" copy />
  
  {/* paint cards */}
  <div style={{ display: "flex", gap: 16 }}>
    {brand.map((c) => <Swatch key={c.name} layout="stacked" name={c.name} value={c.hex} />)}
  </div>
  
  {/* a dot beside a label in a legend */}
  <Swatch shape="circle" size="sm" value={series.colour} name={series.label} detail="none" />
</Theme>`,R=[],D=[{path:"swatch/index.jsx",bytes:21091},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6588},{path:"swatch/core.js",bytes:6112}],P=!0,z=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <span> (the <button> with \`copy\`). An \`aria-label\` of your own replaces the built one, and makes a swatch without \`copy\` one image with that name.
 */
export interface SwatchProps extends Omit<React.ComponentPropsWithoutRef<"span">, "value" | "name" | "detail" | "layout" | "size" | "shape" | "copy" | "disabled" | "labels" | "onCopy" | "demo" | "className" | "style" | "ref"> {
  /**
   * A CSS colour: a hex, rgb(), hsl(), oklch(), a named colour, color-mix() or var(--your-variable). Text that holds anything a colour is not written with is refused.
   * @default ""
   */
  value?: string;
  /**
   * The colour's name, printed beside or under the chip.
   * @default ""
   */
  name?: string;
  /**
   * What is printed after the name: the value as written, what it comes to as hex (read from the page, so a variable follows the theme and mode), or nothing.
   * @default "value"
   */
  detail?: "value" | "hex" | "none";
  /**
   * inline puts the words beside a small chip; stacked puts them under a wide tile.
   * @default "inline"
   */
  layout?: "inline" | "stacked";
  /**
   * Chip 16, 24 or 40px; stacked tile 64, 88 or 120px wide.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * The chip's shape.
   * @default "rounded"
   */
  shape?: "rounded" | "circle";
  /**
   * Make the swatch a button that copies what is printed.
   * @default false
   */
  copy?: boolean;
  /**
   * Dims the swatch; with \`copy\` it also cannot be pressed.
   * @default false
   */
  disabled?: boolean;
  /**
   * The phrases for the tooltip and the screen reader. Defaults: Copy, "{copy} {what}" (the button's name: {what} is the name and the value), Copied, "{copied} {value}" (said after a copy), Copy failed. A Theme's Phrasebook can give them too; these win.
   */
  labels?: { copy?: string; copyThis?: string; copied?: string; copiedValue?: string; failed?: string };
  /** Called with the text that was copied, also when the press removed the swatch. */
  onCopy?: ((text: string) => void);
  /**
   * With no value: six of the theme's own colours. Gallery only.
   * @default false
   */
  demo?: boolean;
  /** Class on the root, beside the component's own. */
  className?: string;
  /** Style on the root. The variables under styling can be set here or on any element above. */
  style?: React.CSSProperties;
  /** The root: a span, or the button with \`copy\`. With \`demo\`, the wrapper around the samples. */
  ref?: React.Ref<HTMLElement>;
}

/**
 * Swatch. One colour shown as a chip, with its name and its value beside or under it.
 * Docs: the \`usage\` field of components/swatch/meta.json.
 */
export declare function Swatch(props: SwatchProps): React.ReactElement | null;`,I={slug:"swatch",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:'The sample (`demo`) works on React 18. It stopped there with "Unexpected ref object provided for button" and took the page around it down. Nothing changes on React 19, and a swatch used without `demo` was never affected.'},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Its words are read through the Phrasebook: `labels` still wins, then a Theme's Phrasebook, then the English. The button's name and the message after a copy are each one entry (copyThis, copiedValue) built from the single words, so labels that give only copy, copied and failed read as before. The copy button's corners sit on a rule one class strong, so a class of yours can change them. Its restyling attributes and variables moved from the usage text to the record's styling field."},{version:"0.1.0",date:"2026-11-27",kind:"changed",summary:"Its record names the element other attributes go to, the root <span>, so its types say so. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-27",kind:"added",summary:"First version of Swatch."}]},N=[],O=["hex-field","swatch-group"],j={slug:e,name:t,export:"Swatch",category:a,categoryName:o,subcategory:s,subcategoryName:n,level:i,platform:r,tier:h,added:l,lead:c,description:d,hint:p,usage:u,intents:m,states:y,keyboard:w,screenReader:g,controls:b,presets:f,props:v,exports:k,matrix:x,styling:S,demoProps:T,install:C,theming:W,usageSnippet:A,dependencies:R,files:D,typed:P,types:z,history:I,recipes:N,related:O};export{l as added,a as category,o as categoryName,b as controls,j as default,T as demoProps,R as dependencies,d as description,k as exports,D as files,p as hint,I as history,C as install,m as intents,w as keyboard,c as lead,i as level,x as matrix,t as name,r as platform,f as presets,v as props,N as recipes,O as related,g as screenReader,e as slug,y as states,S as styling,s as subcategory,n as subcategoryName,W as theming,h as tier,P as typed,z as types,u as usage,A as usageSnippet};
