const e="range-slider",t="Range Slider",n="forms",a="Forms",o="pickers",r="Pickers",s="primitive",i="web",l="free",d="Dual-thumb range with a histogram behind the track that lights up inside the selected range, so people see how much their filter keeps.",h="Two keyboard sliders, and hidden inputs that carry both ends in a form.",m="Drag either thumb, or click the track.",u="Use in filter panels for numeric ranges (price, size, year). Set `min`, `max`, `step` and `label` (or `aria-label`), then `value` + `onChange` (controlled, [low, high]) or `defaultValue`. Use `onChangeEnd` to fetch results once a drag or key press is done instead of on every move. `formatValue` formats the numbers on screen and for screen readers (or use `prefix`). Pass real counts in `data` so the histogram tells the truth; with no `data` there is no histogram. Set `name` to submit both ends in a <form>.",g=["price range filter","pick a min and max","dual thumb slider","filter results by range"],p=["default","focus","dragging","disabled"],c=[{keys:"Tab",does:"Moves to the low thumb, then to the high thumb."},{keys:"ArrowRight / ArrowUp",does:"Moves the focused thumb up one step. In right to left ArrowLeft moves it up."},{keys:"ArrowLeft / ArrowDown",does:"Moves the focused thumb down one step. In right to left ArrowRight moves it down."},{keys:"PageUp / PageDown",does:"Moves the focused thumb ten steps up or down."},{keys:"Shift+ArrowRight / Shift+ArrowUp / Shift+ArrowLeft / Shift+ArrowDown",does:"Moves the focused thumb ten steps."},{keys:"Home / End",does:"Moves the focused thumb to the lowest or highest value it may take; the thumbs stay one step apart and never cross."}],b="A group named by `label` (or `aria-label`) holding two sliders named by `minLabel` and `maxLabel`. Each says its value through `formatValue` (or `prefix`), with a trailing + at the top when `openEnded`, and its range stops one step short of the other thumb; the readout of both ends is a polite live region, so a drag is announced too. With `error` both thumbs are marked invalid and the message is read as their description.",f=[{group:"Range",key:"min",label:"Min",type:"range",min:0,max:500,step:10,default:0},{group:"Range",key:"max",label:"Max",type:"range",min:100,max:5e3,step:10,default:100},{group:"Range",key:"step",label:"Step",type:"range",min:1,max:100,step:1,default:1},{group:"Histogram",key:"bins",label:"Bins",type:"range",min:8,max:64,step:1,default:32},{group:"Histogram",key:"showHistogram",label:"Show histogram",type:"toggle",default:!0},{group:"Content",key:"openEnded",label:"Open-ended max (+)",type:"toggle",default:!1},{group:"Content",key:"prefix",label:"Prefix",type:"text",default:""},{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],y={"No histogram":{showHistogram:!1},Fine:{bins:60,step:5}},w=[{key:"min",control:{label:"Min",group:"Range",kind:"range"},range:{min:0,max:500,step:10},type:"number",default:0},{key:"max",control:{label:"Max",group:"Range",kind:"range"},range:{min:100,max:5e3,step:10},type:"number",default:100},{key:"step",control:{label:"Step",group:"Range",kind:"range"},range:{min:1,max:100,step:1},type:"number",default:1},{key:"bins",control:{label:"Bins",group:"Histogram",kind:"range"},range:{min:8,max:64,step:1},type:"number",default:32},{key:"showHistogram",control:{label:"Show histogram",group:"Histogram",kind:"toggle"},type:"boolean",default:!0},{key:"openEnded",control:{label:"Open-ended max (+)",group:"Content",kind:"toggle"},type:"boolean",default:!1,description:'Add "+" to the max end label ("$1,000+").'},{key:"prefix",control:{label:"Prefix",group:"Content",kind:"text"},type:"string",default:""},{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:""},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"value",type:"[number, number]",description:"Controlled range [low, high]. Pass it with onChange and the thumbs show exactly this. Leave undefined to let the slider keep its own."},{key:"defaultValue",type:"[number, number]",description:"Starting range when uncontrolled; also what a form reset returns to. Defaults to [min, max]."},{key:"low",type:"number",description:"Older way to seed the low end when uncontrolled; defaultValue wins."},{key:"high",type:"number",description:"Older way to seed the high end when uncontrolled; defaultValue wins."},{key:"onChange",type:"(range: [number, number]) => void",description:"([low, high]) => void, on every move (drag, click, key)."},{key:"onChangeEnd",type:"(range: [number, number]) => void",description:"([low, high]) => void, once when a drag ends and after each key press: the committed range."},{key:"formatValue",type:"(value: number) => string",description:"(n: number) => string, used for the readout, the drag bubble, the end labels and aria-valuetext. Overrides `prefix`."},{key:"data",type:"number[]",description:"Counts per bin for the histogram, low to high across min-max; bars are scaled to the largest count."},{key:"minLabel",type:"string",description:`Accessible name of the low thumb. When left out: "Minimum", or the Phrasebook's word on Theme.`},{key:"maxLabel",type:"string",description:`Accessible name of the high thumb. When left out: "Maximum", or the Phrasebook's word on Theme.`},{key:"name",type:"string | [string, string]",description:"Form field name. One string submits both ends under that name (read with formData.getAll); a pair names them separately."},{key:"id",type:"string",description:"Id for the root group."},{key:"error",type:"string",description:"An error you already have, shown under the slider and announced."},{key:"ref",type:"Ref<HTMLSpanElement>",description:"Goes to the low thumb (role=slider), for focus()."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],k=[],x={variant:null,size:null},v={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-invalid","`error` is set"],["data-dragging","a thumb is held under the pointer"]]}]},S={demo:!0,max:1e3,step:10,prefix:"$",openEnded:!0},R="npm i motion react react-dom   # React 18 or 19, motion >= 11",A="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",C=`import { Theme } from "./components/_shared/theme";
import { RangeSlider } from "./components/range-slider";

<Theme preset="tweensmith" mode="dark">
  <RangeSlider
    label="Price"
    min={0}
    max={500}
    step={5}
    name={["priceMin", "priceMax"]}
    value={price}
    onChange={setPrice}
    onChangeEnd={(range) => refetch({ price: range })}
    formatValue={(n) => \`$\${n}\`}
    data={countsPerBin}
  />
</Theme>`,M=[],P=[{path:"range-slider/index.jsx",bytes:13358},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624}],L=!0,T=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface RangeSliderProps extends Omit<React.ComponentPropsWithoutRef<"div">, "value" | "defaultValue" | "low" | "high" | "onChange" | "onChangeEnd" | "formatValue" | "data" | "minLabel" | "maxLabel" | "openEnded" | "name" | "id" | "error" | "ref" | "min" | "max" | "step" | "bins" | "showHistogram" | "prefix" | "label" | "disabled" | "demo"> {
  /**
   * Controlled range [low, high]. Pass it with onChange and the thumbs show exactly this. Leave undefined to let the slider keep its own.
   */
  value?: [number, number];
  /** Starting range when uncontrolled; also what a form reset returns to. Defaults to [min, max]. */
  defaultValue?: [number, number];
  /** Older way to seed the low end when uncontrolled; defaultValue wins. */
  low?: number;
  /** Older way to seed the high end when uncontrolled; defaultValue wins. */
  high?: number;
  /** ([low, high]) => void, on every move (drag, click, key). */
  onChange?: ((range: [number, number]) => void);
  /** ([low, high]) => void, once when a drag ends and after each key press: the committed range. */
  onChangeEnd?: ((range: [number, number]) => void);
  /**
   * (n: number) => string, used for the readout, the drag bubble, the end labels and aria-valuetext. Overrides \`prefix\`.
   */
  formatValue?: ((value: number) => string);
  /** Counts per bin for the histogram, low to high across min-max; bars are scaled to the largest count. */
  data?: number[];
  /** Accessible name of the low thumb. When left out: "Minimum", or the Phrasebook's word on Theme. */
  minLabel?: string;
  /** Accessible name of the high thumb. When left out: "Maximum", or the Phrasebook's word on Theme. */
  maxLabel?: string;
  /**
   * Add "+" to the max end label ("$1,000+").
   * @default false
   */
  openEnded?: boolean;
  /**
   * Form field name. One string submits both ends under that name (read with formData.getAll); a pair names them separately.
   */
  name?: string | [string, string];
  /** Id for the root group. */
  id?: string;
  /** An error you already have, shown under the slider and announced. */
  error?: string;
  /** Goes to the low thumb (role=slider), for focus(). */
  ref?: React.Ref<HTMLSpanElement>;
  /**
   * Min
   * @default 0
   */
  min?: number;
  /**
   * Max
   * @default 100
   */
  max?: number;
  /**
   * Step
   * @default 1
   */
  step?: number;
  /**
   * Bins
   * @default 32
   */
  bins?: number;
  /**
   * Show histogram
   * @default true
   */
  showHistogram?: boolean;
  /**
   * Prefix
   * @default ""
   */
  prefix?: string;
  /**
   * Label
   * @default ""
   */
  label?: string;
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
 * Range Slider. Dual-thumb range with a histogram behind the track that lights up inside the selected range, so people see how much their filter keeps.
 * Docs: the \`usage\` field of components/range-slider/meta.json.
 */
export declare function RangeSlider(props: RangeSliderProps): React.ReactElement | null;`,E={slug:"range-slider",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:'An end of `value` or `defaultValue` that is not a number (undefined, null, an empty string) no longer shows "NaN": the low end rests at `min` and the high end at `max` until a number arrives. Numbers passed as strings are read as numbers, so the arrow keys step them instead of jumping.'},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:'The root carries data-disabled, data-invalid, and data-dragging while a thumb is held; the record lists them in its styling field. The thumbs\' default names ("Minimum", "Maximum") come from one English table, so a Phrasebook on Theme can change them; `minLabel` and `maxLabel` still win.'},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the track runs from the right, so the selection, the thumbs and a pointer press land where they should, ArrowLeft moves a thumb up and ArrowRight down, and the readout sits at the end of the header."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Range Slider."}]},D=[],V=["slider","date-picker","stepper"],H={slug:e,name:t,export:"RangeSlider",category:n,categoryName:a,subcategory:o,subcategoryName:r,level:s,platform:i,tier:l,lead:d,description:h,hint:m,usage:u,intents:g,states:p,keyboard:c,screenReader:b,controls:f,presets:y,props:w,exports:k,matrix:x,styling:v,demoProps:S,install:R,theming:A,usageSnippet:C,dependencies:M,files:P,typed:L,types:T,history:E,recipes:D,related:V};export{n as category,a as categoryName,f as controls,H as default,S as demoProps,M as dependencies,h as description,k as exports,P as files,m as hint,E as history,R as install,g as intents,c as keyboard,d as lead,s as level,x as matrix,t as name,i as platform,y as presets,w as props,D as recipes,V as related,b as screenReader,e as slug,p as states,v as styling,o as subcategory,r as subcategoryName,A as theming,l as tier,L as typed,T as types,u as usage,C as usageSnippet};
