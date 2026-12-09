const e="number-ticker",t="Number Ticker",n="display",a="Display",r="numbers",o="Numbers",s="primitive",i="web",l="free",d="Animated number whose digits are physical wheels: pass `value` and each column springs on an endless 0–9 reel keyed by place value.",c="In carry mode it travels the true distance like a mechanical counter (9 → 0 carries the next wheel), or it takes the shortest path. Columns start from the right like a carry, smear with a vertical motion blur proportional to their speed, new thousands separators and digits grow in, and compact units roll (999.9K → 1.0M). Up and down changes flash an arrow and a tint (inverted or neutral when up is bad). Formats via Intl, inherits any font size, announces the settled value once, cuts straight to the value under reduced motion. `demo` shows it on a live crowdfunding launch page.",u="Press + Pledge or Studio order: the wheels carry right to left and blur with speed.",p='<NumberTicker value={n} format="currency" label="Raised so far" /> for any figure that changes in place: totals, prices, counts, KPIs. It inherits font size and weight, so the same component sits in a 13px table cell or a 96px hero. Format with `format` (integer, decimal, currency, compact, compact-currency, percent), `decimals`, `currency`, `locale`, or raw Intl.NumberFormat `options`; add units with `prefix` / `suffix`. Use carry mode for totals that only grow, `direction="shortest"` for values that wander (prices, rates); set `cueTone="inverted"` where up is bad (a cost) or `"neutral"`, or `cue={false}`. Give it a `label`; set `announce` on the one figure a screen reader should hear change (it speaks the settled value once). `Ticker` is the same component under its older name.',h=["animated number counter","odometer rolling digits","live fundraising total that ticks up","count up stat on scroll into view","stock price ticker with up down flash"],m=["default","loading","empty"],f=[{keys:"Tab",does:"Moves through + Pledge, + Studio order, Refund and Pause (or Resume); the number itself is not a stop.",when:"the `demo` board"},{keys:"Enter / Space",does:"Adds a pledge, adds a studio order, refunds one pledge, or pauses and resumes the live stream; the totals roll to their new values.",when:"the `demo` board"}],g='The rolling digits are hidden from screen readers; a visually hidden copy reads `label` then the formatted value (with string `prefix` and `suffix`), or "loading". In a right-to-left page the digits still read left to right. With `announce` that copy is a polite, atomic status region that speaks the settled value once, about 0.9s after it stops changing, never the frames in between; `announceEvery` spaces announcements further apart. The up/down cue is decoration and is not read.',y=[{group:"Value",key:"value",label:"Value",type:"range",min:0,max:25e5,step:.01,unit:"$",default:0},{group:"Value",key:"format",label:"Format",type:"select",options:["integer","decimal","currency","compact-currency","compact","percent"],default:"integer"},{group:"Wheels",key:"direction",label:"Direction",type:"select",options:["carry","shortest","direct"],default:"carry"},{group:"Wheels",key:"blur",label:"Motion blur",type:"range",min:0,max:2,step:.1,default:1},{group:"Wheels",key:"stiffness",label:"Stiffness",type:"range",min:60,max:600,step:10,default:170},{group:"Wheels",key:"damping",label:"Damping",type:"range",min:8,max:60,step:1,default:22},{group:"Wheels",key:"stagger",label:"Carry stagger",type:"range",min:0,max:120,step:5,unit:"ms",default:45},{group:"Behaviour",key:"cue",label:"Up / down cue",type:"toggle",default:!0},{group:"Behaviour",key:"cueTone",label:"Cue colours",type:"select",options:["default","inverted","neutral"],default:"default"},{group:"Behaviour",key:"countUp",label:"Count up on view",type:"toggle",default:!1},{group:"Demo",key:"live",label:"Live pledges",type:"toggle",default:!0},{group:"Demo",key:"interval",label:"Pledge interval",type:"range",min:600,max:4e3,step:100,unit:"ms",default:1600},{group:"Demo",key:"size",label:"Demo hero size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={"Mechanical counter":{direction:"carry",blur:1.6,stiffness:120,damping:20,stagger:75},"Snappy, shortest path":{direction:"shortest",blur:.4,stiffness:420,damping:34,stagger:15},"Million moment":{value:999640,format:"compact-currency",interval:1100},"Count up on view":{countUp:!0,live:!1},"Percent of goal":{format:"percent"},Quiet:{cue:!1,blur:0,size:"sm",interval:2600}},w=[{key:"value",control:{label:"Value",group:"Value",kind:"range"},range:{min:0,max:25e5,step:.01,unit:"$"},type:"number | null",default:0,description:"The number to show. Changing it rolls the wheels to the new value. null shows the loading placeholder."},{key:"format",control:{label:"Format",group:"Value",kind:"select"},options:["integer","decimal","currency","compact-currency","compact","percent"],type:'"integer" | "decimal" | "currency" | "compact" | "compact-currency" | "percent"',default:"integer",description:"How the number is formatted (percent expects a fraction: 0.42 → 42%)."},{key:"direction",control:{label:"Direction",group:"Wheels",kind:"select"},options:["carry","shortest","direct"],type:'"carry" | "shortest" | "direct"',default:"carry",description:"Which way the digits roll: carry, shortest, direct."},{key:"blur",control:{label:"Motion blur",group:"Wheels",kind:"range"},range:{min:0,max:2,step:.1},type:"number",default:1},{key:"stiffness",control:{label:"Stiffness",group:"Wheels",kind:"range"},range:{min:60,max:600,step:10},type:"number",default:170},{key:"damping",control:{label:"Damping",group:"Wheels",kind:"range"},range:{min:8,max:60,step:1},type:"number",default:22},{key:"stagger",control:{label:"Carry stagger",group:"Wheels",kind:"range"},range:{min:0,max:120,step:5,unit:"ms"},type:"number",default:45},{key:"cue",control:{label:"Up / down cue",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0,description:"Flash an up / down arrow and tint beside the number when the value changes. Space for the arrow is kept at all times (about half a character), so nothing shifts; turn it off for a number set inside a sentence."},{key:"cueTone",control:{label:"Cue colours",group:"Behaviour",kind:"select"},options:["default","inverted","neutral"],type:'"default" | "inverted" | "neutral"',default:"default",description:"Colour of the up/down flash: default paints up green and down red; inverted paints up red (a cost, a latency); neutral uses the accent for both."},{key:"countUp",control:{label:"Count up on view",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"live",control:{label:"Live pledges",group:"Demo",kind:"toggle"},type:"boolean",default:!0},{key:"interval",control:{label:"Pledge interval",group:"Demo",kind:"range"},range:{min:600,max:4e3,step:100,unit:"ms"},type:"number",default:1600},{key:"size",control:{label:"Demo hero size",group:"Demo",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg" | number',default:"md",description:"Only with `demo`: font size of the board's hero total, sm 56px, md 84px, lg 104px; it still shrinks to fit a narrow board. A number sets it in px exactly. The ticker itself inherits its font size from its parent."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Show the launch-day board (live pledges, reward table) instead of a single number. Leave off in real UI. `live`, `interval` and `size` only apply to it."},{key:"decimals",type:"number",description:'Fraction digits. Defaults per format (decimal and currency 2, percent 1, compact 1 above 1,000). With the default "integer" format a value that has a fraction keeps up to two places; pass 0 to round.'},{key:"currency",type:"string",description:"ISO currency code for currency formats.",default:"USD"},{key:"locale",type:"string",description:'BCP 47 locale for separators and symbols (digits stay Latin). Default: the locale of the nearest <Theme> ("en-US" when none sets one).'},{key:"options",type:"Intl.NumberFormatOptions",description:`Raw Intl options merged over the format's own, e.g. { style: "unit", unit: "kilometer" } or { signDisplay: "always" }.`},{key:"prefix",type:"string | ReactNode",description:'Text before the number ("~", "Up to "). Strings are included in what screen readers hear.'},{key:"suffix",type:"string | ReactNode",description:'Text after the number (" /mo", " users"). Sits right after the digits; the up/down arrow goes after it.'},{key:"cuePosition",type:'"end" | "start"',description:"Which side the arrow sits on (start for right-aligned table cells).",default:"end"},{key:"from",type:"number",description:"With countUp, the number it counts up from when it scrolls into view.",default:0},{key:"label",type:"string",description:'What the number is ("Raised so far"). Read before the value by screen readers.'},{key:"announce",type:"boolean",description:"Speak changes in a polite live region: the settled value once (about 0.9s after it stops changing), never the frames in between.",default:!1},{key:"announceEvery",type:"number",description:"Minimum ms between announcements, for values that change all the time (a live total).",default:0},{key:"loading",type:"boolean",description:"Show a placeholder bar instead of the number.",default:!1},{key:"placeholder",type:"number",description:"Width of the loading placeholder in em.",default:3.2},{key:"ref",type:"Ref<HTMLSpanElement>",description:"The number's root span."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <span>. className and style are merged with the component's own."}],v=[],k={variant:null,size:["sm","md","lg"]},x={lead:"The attributes are on the root, where your `className` lands. The root is `<span>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-loading","`loading` is on: the placeholder bar shows"],["data-empty","`value` is null and not loading: the placeholder bar shows"]]}]},T={demo:!0,value:12845124e-1,format:"currency"},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",R="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",D=`import { Theme } from "./components/_shared/theme";
import { NumberTicker } from "./components/number-ticker";

<Theme preset="tweensmith" mode="dark">
  <h2 style={{ fontSize: 48 }}>
    <NumberTicker value={raised} format="currency" currency="EUR" locale="de-DE" label="Raised so far" announce />
  </h2>
  
  <NumberTicker value={monthlyCost} format="currency" decimals={0} suffix=" /mo" direction="shortest" cueTone="inverted" label="Monthly cost" />
  
  <NumberTicker value={distance} options={{ style: "unit", unit: "kilometer", maximumFractionDigits: 1 }} />
</Theme>`,N=[],W=[{path:"number-ticker/index.jsx",bytes:45292},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/page.jsx",bytes:6754},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/art.jsx",bytes:7926},{path:"_shared/chart.jsx",bytes:23343}],U=!0,P=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <span>. className and style are merged with the component's own.
 */
export interface NumberTickerProps extends Omit<React.ComponentPropsWithoutRef<"span">, "value" | "format" | "decimals" | "currency" | "locale" | "options" | "prefix" | "suffix" | "cue" | "direction" | "cueTone" | "cuePosition" | "from" | "label" | "announce" | "announceEvery" | "loading" | "placeholder" | "size" | "demo" | "ref" | "blur" | "stiffness" | "damping" | "stagger" | "countUp" | "live" | "interval"> {
  /**
   * The number to show. Changing it rolls the wheels to the new value. null shows the loading placeholder.
   * @default 0
   */
  value?: number | null;
  /**
   * How the number is formatted (percent expects a fraction: 0.42 → 42%).
   * @default "integer"
   */
  format?: "integer" | "decimal" | "currency" | "compact" | "compact-currency" | "percent";
  /**
   * Fraction digits. Defaults per format (decimal and currency 2, percent 1, compact 1 above 1,000). With the default "integer" format a value that has a fraction keeps up to two places; pass 0 to round.
   */
  decimals?: number;
  /**
   * ISO currency code for currency formats.
   * @default "USD"
   */
  currency?: string;
  /**
   * BCP 47 locale for separators and symbols (digits stay Latin). Default: the locale of the nearest <Theme> ("en-US" when none sets one).
   */
  locale?: string;
  /**
   * Raw Intl options merged over the format's own, e.g. { style: "unit", unit: "kilometer" } or { signDisplay: "always" }.
   */
  options?: Intl.NumberFormatOptions;
  /** Text before the number ("~", "Up to "). Strings are included in what screen readers hear. */
  prefix?: string | React.ReactNode;
  /**
   * Text after the number (" /mo", " users"). Sits right after the digits; the up/down arrow goes after it.
   */
  suffix?: string | React.ReactNode;
  /**
   * Flash an up / down arrow and tint beside the number when the value changes. Space for the arrow is kept at all times (about half a character), so nothing shifts; turn it off for a number set inside a sentence.
   * @default true
   */
  cue?: boolean;
  /**
   * Which way the digits roll: carry, shortest, direct.
   * @default "carry"
   */
  direction?: "carry" | "shortest" | "direct";
  /**
   * Colour of the up/down flash: default paints up green and down red; inverted paints up red (a cost, a latency); neutral uses the accent for both.
   * @default "default"
   */
  cueTone?: "default" | "inverted" | "neutral";
  /**
   * Which side the arrow sits on (start for right-aligned table cells).
   * @default "end"
   */
  cuePosition?: "end" | "start";
  /**
   * With countUp, the number it counts up from when it scrolls into view.
   * @default 0
   */
  from?: number;
  /** What the number is ("Raised so far"). Read before the value by screen readers. */
  label?: string;
  /**
   * Speak changes in a polite live region: the settled value once (about 0.9s after it stops changing), never the frames in between.
   * @default false
   */
  announce?: boolean;
  /**
   * Minimum ms between announcements, for values that change all the time (a live total).
   * @default 0
   */
  announceEvery?: number;
  /**
   * Show a placeholder bar instead of the number.
   * @default false
   */
  loading?: boolean;
  /**
   * Width of the loading placeholder in em.
   * @default 3.2
   */
  placeholder?: number;
  /**
   * Only with \`demo\`: font size of the board's hero total, sm 56px, md 84px, lg 104px; it still shrinks to fit a narrow board. A number sets it in px exactly. The ticker itself inherits its font size from its parent.
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | number;
  /**
   * Show the launch-day board (live pledges, reward table) instead of a single number. Leave off in real UI. \`live\`, \`interval\` and \`size\` only apply to it.
   * @default false
   */
  demo?: boolean;
  /** The number's root span. */
  ref?: React.Ref<HTMLSpanElement>;
  /**
   * Motion blur
   * @default 1
   */
  blur?: number;
  /**
   * Stiffness
   * @default 170
   */
  stiffness?: number;
  /**
   * Damping
   * @default 22
   */
  damping?: number;
  /**
   * Carry stagger
   * @default 45
   */
  stagger?: number;
  /**
   * Count up on view
   * @default false
   */
  countUp?: boolean;
  /**
   * Live pledges
   * @default true
   */
  live?: boolean;
  /**
   * Pledge interval
   * @default 1600
   */
  interval?: number;
}

/**
 * Number Ticker. Animated number whose digits are physical wheels: pass \`value\` and each column springs on an endless 0–9 reel keyed by place value.
 * Docs: the \`usage\` field of components/number-ticker/meta.json.
 */
export declare function NumberTicker(props: NumberTickerProps): React.ReactElement | null;`,z={slug:"number-ticker",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-04",kind:"motion",summary:"A digit's wheel asks the browser for a layer of its own (`will-change: transform`) only while it turns, and gives it back when it comes to rest; it held one for as long as it was on the page. A page with many resting tickers keeps less memory. The turn itself is unchanged."},{version:"0.1.0",date:"2026-12-02",kind:"fixed",summary:"Under React's StrictMode in development, a number that grew by a digit left its new leading digits blank. They now roll in as they do in a production build."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:'The number carries data-loading while loading and data-empty when it has no value, its promised names are listed in a styling field, and the words read to screen readers ("loading", and the label before the value) can come from a Phrasebook.'},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In a right-to-left page the digits keep their left-to-right order, and the up/down arrow sits at the end the space is kept for, not over the digits."},{version:"0.1.0",date:"2026-11-25",kind:"fixed",summary:"In the sample, the row of buttons keeps each label on one line on phones 360px wide and up; narrower than that, the row wraps as a whole."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel, except one that went down a half pixel so its text stays on one line.",scope:"kit"},{version:"0.1.0",date:"2026-11-23",kind:"motion",summary:"A digit or separator slot animates its width as it arrives or leaves, so the text around the number moves with it; the digits themselves roll by transform."},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Number Ticker."}]},C=[],I=[],F={slug:e,name:t,export:"NumberTicker",category:n,categoryName:a,subcategory:r,subcategoryName:o,level:s,platform:i,tier:l,lead:d,description:c,hint:u,usage:p,intents:h,states:m,keyboard:f,screenReader:g,controls:y,presets:b,props:w,exports:v,matrix:k,styling:x,demoProps:T,install:S,theming:R,usageSnippet:D,dependencies:N,files:W,typed:U,types:P,history:z,recipes:C,related:I};export{n as category,a as categoryName,y as controls,F as default,T as demoProps,N as dependencies,c as description,v as exports,W as files,u as hint,z as history,S as install,h as intents,f as keyboard,d as lead,s as level,k as matrix,t as name,i as platform,b as presets,w as props,C as recipes,I as related,g as screenReader,e as slug,m as states,x as styling,r as subcategory,o as subcategoryName,R as theming,l as tier,U as typed,P as types,p as usage,D as usageSnippet};
