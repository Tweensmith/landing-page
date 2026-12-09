const e="slider",t="Slider",a="forms",n="Forms",r="pickers",s="Pickers",o="primitive",l="web",i="free",d="2026-11-30",h="One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.",u="The thumb is held, not teleported: a press on the track sends it there on a spring, a drag takes it over without a jump, and while it is held a value tag rises above it and leans against the travel, standing upright again when the hand stops.",p="Drag the thumb, press the track, or use the arrow keys.",m='Use for one number on a scale where the place matters more than the exact digits: a volume, a brightness, an opacity, a zoom level, a tip, a price cap. For two ends of a range use Range Slider; for an exact count use Stepper; for a score use Rating. Set `min`, `max` and `step` (or `step="any"` for a continuous value; a step that does not divide the range still reaches `max` with End), a `label` (or `aria-label`), then `value` + `onChange` (controlled) or `defaultValue`. `onChange` fires as the value changes; `onChangeEnd` once when a drag, a press or a key press is done, never for a value that did not change: save there. A controlled slider follows the hand while it is held and then rests on the value it reported; when `value` has not followed 300ms after the hand or key lets go, it goes back to `value`. A value outside `min`..`max` is drawn at the nearest end and never written back; a `value` that is not a number (still loading) rests at `min`, or at `origin` when that is set. `origin` is where the fill grows from (default `min`): `origin={0}` on -50..50 fills from the middle, for a balance, a pan or an exposure. `marks` is `true` for a tick at every step (past 20 steps, one tick every few steps so there are at most 21) or a list of `{ value, label? }`; labelled marks are written under the track and a pointer press on one sends the thumb there. `snap="marks"` makes the marks the only values: the thumb follows the finger freely while held, the value changes once each time it comes nearest another mark, and it lands on that mark when let go. `tag` is "hold" (the default: while held or focused from the keyboard), "always" or "never"; `showValue` writes the value at the end of the label row. `formatValue(value)` writes the number on screen and for screen readers; without it numbers are written through Intl in the Theme\'s locale. `name` puts the value in a form through a hidden input; a form reset brings back `defaultValue`; `disabled` is not submitted. `required` means nothing for a slider (it always has a value), so there is no such prop. `readOnly` keeps it focusable and announced but it does not move. `orientation="vertical"` puts min at the bottom and takes its height from `length` (px or any CSS length) or from its container. A wheel over the slider scrolls the page, never the value. On touch: a horizontal slider lets a vertical page scroll that starts on it go on as a scroll (nothing changes until it is a tap or a drag along the track), and the thumb\'s target is 44px or more at every size. `labels` replaces the words it writes itself: `name` (the accessible name when there is no label) and `markValue` ("{value}, {mark}", said on a labelled mark when `formatValue` is not given); a Phrasebook on <Theme> fills the rest.',c=["volume slider","single value slider","brightness or opacity control","zoom level slider","balance slider with a centre","pick one number by dragging"],g=["default","focus","dragging","disabled","error"],b=[{keys:"Tab",does:"Moves to the thumb (not when disabled)."},{keys:"ArrowRight / ArrowUp",does:'One step up; with snap "marks", the next mark. In right to left ArrowLeft is the one that adds, ArrowRight takes away.'},{keys:"ArrowLeft / ArrowDown",does:'One step down; with snap "marks", the mark before.'},{keys:"PageUp / PageDown",does:'A tenth of the range up or down (or `largeStep`), at least one step; with snap "marks", to the mark nearest that far on.'},{keys:"Home / End",does:'To `min` or `max` (with snap "marks", the first or the last mark).'}],f='One slider (role slider) named by `label`, else `aria-label`, else "Value". It says its value through `formatValue` as aria-valuetext (on a labelled mark without `formatValue`: "50, Half"), with aria-valuemin, aria-valuemax, aria-valuenow and aria-orientation. `readOnly` is aria-readonly, `disabled` aria-disabled and out of the Tab order, `error` aria-invalid with the message read as its description (a hint is read the same way). The label row\'s readout, the tag and the mark labels are hidden from screen readers: the slider says the value itself.',y=[{group:"Scale",key:"min",label:"Min",type:"range",min:-100,max:0,step:10,default:0},{group:"Scale",key:"max",label:"Max",type:"range",min:10,max:1e3,step:10,default:100},{group:"Scale",key:"step",label:"Step",type:"range",min:1,max:50,step:1,default:1},{group:"Behaviour",key:"snap",label:"Snap to",type:"select",options:["step","marks"],default:"step"},{group:"Behaviour",key:"tag",label:"Value tag",type:"select",options:["hold","always","never"],default:"hold"},{group:"Behaviour",key:"spring",label:"Spring",type:"select",options:["snappy","settle","soft"],default:"snappy"},{group:"Look",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Look",key:"orientation",label:"Orientation",type:"select",options:["horizontal","vertical"],default:"horizontal"},{group:"Look",key:"showValue",label:"Value in the label row",type:"toggle",default:!0},{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"hint",label:"Hint",type:"text",default:""},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"readOnly",label:"Read only",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],k={Vertical:{orientation:"vertical",label:"Level",tag:"always"},"Large, tag always":{size:"lg",tag:"always",label:"Brightness"}},v=[{key:"min",control:{label:"Min",group:"Scale",kind:"range"},range:{min:-100,max:0,step:10},type:"number",default:0},{key:"max",control:{label:"Max",group:"Scale",kind:"range"},range:{min:10,max:1e3,step:10},type:"number",default:100},{key:"step",control:{label:"Step",group:"Scale",kind:"range"},range:{min:1,max:50,step:1},type:'number | "any"',default:1,description:'The gap between the values the thumb can rest on; 1 when left out. `"any"` lets it rest anywhere under a pointer, and an arrow key then moves a hundredth of the range.'},{key:"snap",control:{label:"Snap to",group:"Behaviour",kind:"select"},options:["step","marks"],type:'"step" | "marks"',default:"step"},{key:"tag",control:{label:"Value tag",group:"Behaviour",kind:"select"},options:["hold","always","never"],type:'"hold" | "always" | "never"',default:"hold"},{key:"spring",control:{label:"Spring",group:"Behaviour",kind:"select"},options:["snappy","settle","soft"],type:'"snappy" | "settle" | "soft"',default:"snappy"},{key:"size",control:{label:"Size",group:"Look",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"orientation",control:{label:"Orientation",group:"Look",kind:"select"},options:["horizontal","vertical"],type:'"horizontal" | "vertical"',default:"horizontal"},{key:"showValue",control:{label:"Value in the label row",group:"Look",kind:"toggle"},type:"boolean",default:!0},{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:""},{key:"hint",control:{label:"Hint",group:"Content",kind:"text"},type:"string",default:""},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"readOnly",control:{label:"Read only",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"value",type:"number",description:"Controlled value. Pass it with onChange; the thumb rests where it says (drawn at the nearest end when outside min..max, never written back). Leave undefined to let the slider keep its own."},{key:"defaultValue",type:"number",description:"Starting value when uncontrolled, put on the nearest step; also what a form reset brings back. Defaults to `origin`, else `min`."},{key:"onChange",type:"(value: number) => void",description:"Called as the value changes: each step a drag crosses, a press on the track or a mark, each key press."},{key:"onChangeEnd",type:"(value: number) => void",description:"Called once when a drag, a press or a key press is done, with the value it left; not called when the value did not change."},{key:"origin",type:"number",description:"The value the fill grows from. Defaults to `min`; `origin={0}` on -50..50 fills from the middle to the thumb on either side."},{key:"marks",type:"boolean | Array<{ value: number; label?: string } | null>",description:"`true`: a tick at every step (one every few steps past 20). A list: a tick at each value, and its label under the track; a pointer press on a label sends the thumb there. Entries that are null, have no value, sit outside min..max or repeat a value are left out."},{key:"largeStep",type:"number",description:"How far PageUp and PageDown move. Defaults to a tenth of the range, at least one step."},{key:"formatValue",type:"(value: number) => string",description:"Writes the value for the label row, the tag and aria-valuetext. Without it numbers are written through Intl in the Theme's locale."},{key:"error",type:"string",description:"An error you already have: the thumb ring and the fill turn the danger colour and the message shows under the slider and is announced."},{key:"name",type:"string",description:"Form field name: a hidden input carries the value in a <form>. A form reset brings back defaultValue; when disabled it is not submitted."},{key:"length",type:"number | string",description:"The track's height when vertical: px as a number, or any CSS length. Left out, a vertical slider fills its container's height (160px when the container gives none)."},{key:"labels",type:"{ name?: string; markValue?: string }",description:'Replaces the words the slider writes itself: `name` ("Value", the accessible name when there is no label) and `markValue` ("{value}, {mark}").'},{key:"ref",type:"Ref<HTMLDivElement>",description:"Goes to the root <div>."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*, aria-*) goes to the root <div>; aria-label and aria-describedby go to the slider itself. className and style are merged with the component's own."}],w=[],x={variant:null,size:["sm","md","lg"]},S={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-readonly","`readOnly` is on"],["data-invalid","`error` is set"],["data-dragging","the thumb is held under a pointer (a drag, or a press on the track until it is let go)"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `md` `lg`","never; md by default"],["data-orientation","`horizontal` `vertical`","never; horizontal by default"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-slider-track-thickness","3px, 4px or 6px by size","The track's thickness"],["--ts-slider-track-fill","`--ts-ink` at 48% (40% in dark mode)","The track's colour where the value has not filled it"],["--ts-slider-value-fill","`--ts-accent` (with an error: `--ts-danger`)","The filled part of the track and the ticks it has passed"],["--ts-slider-radius","fully round","The track's corners"],["--ts-slider-thumb-size","18px, 22px or 26px by size (on touch 24px, 28px or 32px); its target stays 44px or more","The thumb's width and height"],["--ts-slider-thumb-fill","`--ts-surface`","The thumb's face"],["--ts-slider-thumb-border","2px","The thickness of the thumb's ring"],["--ts-slider-thumb-line","`--ts-accent` (with an error: `--ts-danger`)","The colour of the thumb's ring"],["--ts-slider-thumb-radius","fully round","The thumb's corners"],["--ts-slider-mark-size","6px","The length of each tick under the track"],["--ts-slider-mark-fill","`--ts-ink` at 50%","The ticks the value has not passed"],["--ts-slider-tag-fill","`--ts-ink`","The value tag's background"],["--ts-slider-tag-ink","`--ts-bg`","The value tag's text"]]}]},V={demo:!0},T="npm i motion react react-dom   # React 18 or 19, motion >= 11",z="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",C=`import { Theme } from "./components/_shared/theme";
import { Slider } from "./components/slider";

<Theme preset="tweensmith" mode="dark">
  <Slider
    label="Volume"
    min={0}
    max={100}
    name="volume"
    value={volume}
    onChange={setVolume}
    onChangeEnd={(v) => save({ volume: v })}
    formatValue={(v) => \`\${v}%\`}
  />
</Theme>`,A=[],R=[{path:"slider/index.jsx",bytes:44171},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/track.js",bytes:21056}],D=!0,L=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, data-*, aria-*) goes to the root <div>; aria-label and aria-describedby go to the slider itself. className and style are merged with the component's own.
 */
export interface SliderProps extends Omit<React.ComponentPropsWithoutRef<"div">, "value" | "defaultValue" | "onChange" | "onChangeEnd" | "origin" | "step" | "marks" | "largeStep" | "formatValue" | "error" | "name" | "length" | "labels" | "ref" | "min" | "max" | "snap" | "tag" | "spring" | "size" | "orientation" | "showValue" | "label" | "hint" | "disabled" | "readOnly" | "demo"> {
  /**
   * Controlled value. Pass it with onChange; the thumb rests where it says (drawn at the nearest end when outside min..max, never written back). Leave undefined to let the slider keep its own.
   */
  value?: number;
  /**
   * Starting value when uncontrolled, put on the nearest step; also what a form reset brings back. Defaults to \`origin\`, else \`min\`.
   */
  defaultValue?: number;
  /**
   * Called as the value changes: each step a drag crosses, a press on the track or a mark, each key press.
   */
  onChange?: ((value: number) => void);
  /**
   * Called once when a drag, a press or a key press is done, with the value it left; not called when the value did not change.
   */
  onChangeEnd?: ((value: number) => void);
  /**
   * The value the fill grows from. Defaults to \`min\`; \`origin={0}\` on -50..50 fills from the middle to the thumb on either side.
   */
  origin?: number;
  /**
   * The gap between the values the thumb can rest on; 1 when left out. \`"any"\` lets it rest anywhere under a pointer, and an arrow key then moves a hundredth of the range.
   */
  step?: number | "any";
  /**
   * \`true\`: a tick at every step (one every few steps past 20). A list: a tick at each value, and its label under the track; a pointer press on a label sends the thumb there. Entries that are null, have no value, sit outside min..max or repeat a value are left out.
   */
  marks?: boolean | Array<{ value: number; label?: string } | null>;
  /** How far PageUp and PageDown move. Defaults to a tenth of the range, at least one step. */
  largeStep?: number;
  /**
   * Writes the value for the label row, the tag and aria-valuetext. Without it numbers are written through Intl in the Theme's locale.
   */
  formatValue?: ((value: number) => string);
  /**
   * An error you already have: the thumb ring and the fill turn the danger colour and the message shows under the slider and is announced.
   */
  error?: string;
  /**
   * Form field name: a hidden input carries the value in a <form>. A form reset brings back defaultValue; when disabled it is not submitted.
   */
  name?: string;
  /**
   * The track's height when vertical: px as a number, or any CSS length. Left out, a vertical slider fills its container's height (160px when the container gives none).
   */
  length?: number | string;
  /**
   * Replaces the words the slider writes itself: \`name\` ("Value", the accessible name when there is no label) and \`markValue\` ("{value}, {mark}").
   */
  labels?: { name?: string; markValue?: string };
  /** Goes to the root <div>. */
  ref?: React.Ref<HTMLDivElement>;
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
   * Snap to
   * @default "step"
   */
  snap?: "step" | "marks";
  /**
   * Value tag
   * @default "hold"
   */
  tag?: "hold" | "always" | "never";
  /**
   * Spring
   * @default "snappy"
   */
  spring?: "snappy" | "settle" | "soft";
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Orientation
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * Value in the label row
   * @default true
   */
  showValue?: boolean;
  /**
   * Label
   * @default ""
   */
  label?: string;
  /**
   * Hint
   * @default ""
   */
  hint?: string;
  /**
   * Disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Read only
   * @default false
   */
  readOnly?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Slider. One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.
 * Docs: the \`usage\` field of components/slider/meta.json.
 */
export declare function Slider(props: SliderProps): React.ReactElement | null;`,O={slug:"slider",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-04",kind:"accessibility",summary:"The part of the track the value has not filled is drawn in ink at 48% (40% in dark mode), as Switch's off track is, so the track stands at 3:1 or more against the page in every preset; it was the second surface, which some presets drew close to the page. `--ts-slider-track-fill` still overrides it."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:'The record types `step` as a number or "any", which the slider always took, and lets a `marks` list hold a null entry, which it always left out. Nothing in the component changed.'},{version:"0.1.0",date:"2026-11-30",kind:"added",summary:"First version of Slider."}]},P=[],E=["range-slider","stepper","rating"],H={slug:e,name:t,export:"Slider",category:a,categoryName:n,subcategory:r,subcategoryName:s,level:o,platform:l,tier:i,added:d,lead:h,description:u,hint:p,usage:m,intents:c,states:g,keyboard:b,screenReader:f,controls:y,presets:k,props:v,exports:w,matrix:x,styling:S,demoProps:V,install:T,theming:z,usageSnippet:C,dependencies:A,files:R,typed:D,types:L,history:O,recipes:P,related:E};export{d as added,a as category,n as categoryName,y as controls,H as default,V as demoProps,A as dependencies,u as description,w as exports,R as files,p as hint,O as history,T as install,c as intents,b as keyboard,h as lead,o as level,x as matrix,t as name,l as platform,k as presets,v as props,P as recipes,E as related,f as screenReader,e as slug,g as states,S as styling,r as subcategory,s as subcategoryName,z as theming,i as tier,D as typed,L as types,m as usage,C as usageSnippet};
