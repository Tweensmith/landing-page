const e="date-field",t="Date Field",a="forms",n="Forms",s="pickers",o="Pickers",r="primitive",l="web",i="free",d="2026-11-30",h="A date someone types, part by part, in the order their language writes it, with the calendar one press away for a date they need to find.",p="Each part is a spinbutton whose digits roll in the direction of the step; a picked or pasted date rolls every part that changes, together, once; a day past its month's end comes to rest on the last day and one line says why.",c="Type a date part by part, or press the calendar button.",u='Use for a date someone already knows and wants to type: a date of birth, an expiry date, a due date, a date written on a document. The calendar button opens the kit\'s Date Picker in a Popover for a date they need to find; `calendar={false}` drops both (a date of birth rarely needs one). For a calendar that is always shown, or for a start and end, use Date Picker. The parts follow the Theme\'s locale (or `locale`): day, month and year in that language\'s order and with its separators and digits; `month="short"` writes the month as the locale\'s short name and still takes it typed by number or by its first letters. Each part takes digits and moves on by itself when another digit could not fit (a 4 in the day goes on, a 1 waits); the locale\'s separator keys (/ . - and space) move on too. The year wants all four digits: a two-digit year is never guessed, and the field says so when it is left at two. A day past its month\'s end (31, then February) is kept as typed until the field is left or the year is whole, then comes to rest on the last day with one line saying why. Value: `value` + `onChange` (controlled) or `defaultValue`, always an ISO "YYYY-MM-DD" string or null while the date is unfinished; `onChange(value, { segment, how })` says which part changed ("day", "month", "year" or "all") and how ("typed", "stepped", "picked", "settled", "pasted", "cleared" or "reset"). A `value` that is not a date the field can read (undefined, null, "", a malformed string, an impossible day, an invalid Date) shows the empty field. A controlled field keeps what the reader typed while `value` stays what it was, and takes a new `value` from outside in place of a half-typed date, without calling onChange. `min`, `max` ("YYYY-MM-DD") and `isDateDisabled(date, iso)` limit the calendar and, typed, show a line with the range written in the locale; the value is still reported so the app decides. `error` (your own message) wins over the field\'s lines; `invalid` marks it without a message. `name` puts the ISO value in a form through a hidden input; `required` is carried by a stand-in input, so the form\'s own validation stops a submit while the date is empty or unfinished, says "Enter a date." and puts focus in the first empty part; a form reset brings back `defaultValue`. Enter in a part submits the form around it. `clearable` adds a clear button while there is a date. Paste a date in ISO form or in the locale\'s own numeric form into any part to fill all three; anything else is refused with one line and nothing changes; copy gives the date as shown. Right to left the parts keep the order Intl gives and the left and right arrow keys move the way the parts are drawn; digits typed in Latin or in the locale\'s own script are both taken, and shown in the locale\'s digits. On touch every part and button is a 44px target, and each part opens the phone\'s number pad. `labels` replaces the words it writes: name, day, month, year, dayPlaceholder, monthPlaceholder, yearPlaceholder, empty, openCalendar, calendar, clear, settled, settledAnyYear, yearDigits, incomplete, required, between, from, until, unavailable and pasteRefused (`settled` and `settledAnyYear` are { one, other } and get {month} and {number}; `between` gets {start} and {end}, `from` {start}, `until` {end}, `unavailable` {date}); the calendar inside keeps its own words. A Phrasebook on <Theme> fills the rest.',y=["date of birth input","expiry date field","due date input","typed date field with a calendar button","date input that follows the locale's order"],g=["default","focus","open","error","disabled","empty"],m=[{keys:"Tab",does:"Moves through the parts, then the clear button and the calendar button."},{keys:"Character",does:'A digit types into the part and moves on when no other digit could fit; a separator (/ . - space) moves on; with month "short", letters pick the month by its name.'},{keys:"ArrowUp / ArrowDown",does:"One more or one less, wrapping within the part (the day within its month when the month is known). An empty part starts at its first or last value; the year starts at this year."},{keys:"PageUp / PageDown",does:"A larger step: a week of days, three months, ten years."},{keys:"Home / End",does:"The part's first or last value (the year's come from `min` and `max`)."},{keys:"ArrowLeft / ArrowRight",does:"The part before or after, the way the parts are drawn (right to left, ArrowLeft goes on)."},{keys:"Backspace",does:"Clears the part; on an empty part, steps back to the one before."},{keys:"Delete",does:"Clears the part."},{keys:"Enter",does:"Submits the form around the field."},{keys:"Escape",does:"Closes the calendar without a change, back on the calendar button."}],f='A group named by `label` (else `aria-label`, else "Date") holding one spinbutton per part, named "Day", "Month" and "Year", each with aria-valuenow, aria-valuemin and aria-valuemax; aria-valuetext says the whole date in words once it is whole ("Friday, 12 March 2027"), else the part\'s own value, or "Empty". The hint, error or note line is each part\'s description and is read in a live region (assertive for an error). `required`, `readOnly`, `disabled` and an error are set on every part. The calendar button is named "Open calendar" and says whether the calendar is open; the calendar is a dialog named by the field\'s label, and the Date Picker inside speaks for itself.',b=[{group:"Content",key:"label",label:"Label",type:"text",default:"Date"},{group:"Content",key:"hint",label:"Hint",type:"text",default:""},{group:"Look",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Look",key:"month",label:"Month",type:"select",options:["numeric","short"],default:"numeric"},{group:"Behaviour",key:"calendar",label:"Calendar button",type:"toggle",default:!0},{group:"Behaviour",key:"clearable",label:"Clear button",type:"toggle",default:!1},{group:"Behaviour",key:"weekStartsOn",label:"Week starts on",type:"select",options:[{value:1,label:"Monday"},{value:0,label:"Sunday"}],default:1},{group:"Behaviour",key:"spring",label:"Roll spring",type:"select",options:["snappy","settle","soft"],default:"snappy"},{group:"State",key:"required",label:"Required",type:"toggle",default:!1},{group:"State",key:"invalid",label:"Invalid",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"State",key:"readOnly",label:"Read only",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={"Date of birth":{label:"Date of birth",calendar:!1,required:!0,hint:"As it appears on your ID."},"Month as a word":{label:"Due date",month:"short",clearable:!0}},k=[{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"Date"},{key:"hint",control:{label:"Hint",group:"Content",kind:"text"},type:"string",default:""},{key:"size",control:{label:"Size",group:"Look",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"month",control:{label:"Month",group:"Look",kind:"select"},options:["numeric","short"],type:'"numeric" | "short"',default:"numeric"},{key:"calendar",control:{label:"Calendar button",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0},{key:"clearable",control:{label:"Clear button",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"weekStartsOn",control:{label:"Week starts on",group:"Behaviour",kind:"select"},options:[1,0],type:"1 | 0",default:1},{key:"spring",control:{label:"Roll spring",group:"Behaviour",kind:"select"},options:["snappy","settle","soft"],type:'"snappy" | "settle" | "soft"',default:"snappy"},{key:"required",control:{label:"Required",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"invalid",control:{label:"Invalid",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"readOnly",control:{label:"Read only",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"value",type:"string | null",description:'Controlled value, "YYYY-MM-DD" or null. Pass it with onChange. A value that is not a real day reads as the empty field.'},{key:"defaultValue",type:"string | null",description:'Starting value when uncontrolled, "YYYY-MM-DD"; also what a form reset brings back.'},{key:"onChange",type:'(value: string | null, detail: { segment: "day" | "month" | "year" | "all"; how: "typed" | "stepped" | "picked" | "settled" | "pasted" | "cleared" | "reset" }) => void',description:"Called when the value changes: the ISO date once it is whole and real, null when it stops being whole. Not called for a change that came in through `value`."},{key:"error",type:"string",description:"Your own message: shown under the box in place of the field's own lines, and the box turns the danger colour."},{key:"min",type:"string",description:'The first day that can be chosen, "YYYY-MM-DD": days before it are off in the calendar, and a typed day before it shows a line with the range.'},{key:"max",type:"string",description:'The last day that can be chosen, "YYYY-MM-DD", the same way.'},{key:"isDateDisabled",type:"(date: Date, iso: string) => boolean",description:"Return true for a day that cannot be chosen (a weekend, a holiday): off in the calendar, and a line when typed."},{key:"locale",type:"string",description:"A BCP 47 locale for the parts' order, separators, digits and month names, and the calendar. Defaults to the Theme's locale."},{key:"name",type:"string",description:"Form field name: a hidden input carries the ISO value (empty while unfinished). Not submitted when disabled."},{key:"labels",type:"{ name?: string; day?: string; month?: string; year?: string; dayPlaceholder?: string; monthPlaceholder?: string; yearPlaceholder?: string; empty?: string; openCalendar?: string; calendar?: string; clear?: string; settled?: string | { one?: string; other: string }; settledAnyYear?: string | { one?: string; other: string }; yearDigits?: string; incomplete?: string; required?: string; between?: string; from?: string; until?: string; unavailable?: string; pasteRefused?: string }",description:"Replaces the words the field writes; see usage for each key and its placeholders."},{key:"ref",type:"Ref<HTMLDivElement>",description:"Goes to the root <div> (the element that holds the label, the box and the message line)."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*, onFocus, onBlur) goes to the root <div>; aria-label names the field when it has no label. className and style are merged with the component's own."}],v=[],D={variant:null,size:["sm","md","lg"]},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"],["data-readonly","`readOnly` is on"],["data-invalid","the field is marked wrong: a line shows under the box, `error` is set, or `invalid` is on"],["data-error","an error line shows under the box (`error`, or one of the field's own)"],["data-open","the calendar is open"],["data-empty","no part holds anything"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `md` `lg`","never; md by default"],["data-month","`numeric` `short`","never; numeric by default"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-date-field-fill","`--ts-surface`","The box's background"],["--ts-date-field-line","`--ts-line`","The box's line at rest (hover, focus and error keep the field family's rings)"],["--ts-date-field-radius","`--ts-radius-md`","The box's corners"],["--ts-date-field-height","34px, 48px or 52px by size (on touch 44px, 52px or 52px), times --ts-size","The box's height"],["--ts-date-field-segment-fill","`--ts-accent`","The part that has focus"],["--ts-date-field-segment-ink","`--ts-accent-ink`","The digits of the part that has focus"],["--ts-date-field-placeholder-ink","`--ts-ink2`","An empty part's placeholder"]]}]},Y={demo:!0},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",C="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",T=`import { Theme } from "./components/_shared/theme";
import { DateField } from "./components/date-field";

<Theme preset="tweensmith" mode="dark">
  <DateField
    label="Date of birth"
    name="birth"
    calendar={false}
    required
    max={todayIso}
    value={birth}
    onChange={(value) => setBirth(value)}
  />
</Theme>`,A=[],M=[{path:"date-field/index.jsx",bytes:50352},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/field.jsx",bytes:8094},{path:"_shared/icons.jsx",bytes:6588},{path:"_shared/track.js",bytes:21056},{path:"popover/index.jsx",bytes:18768},{path:"_shared/overlay.jsx",bytes:20148},{path:"date-picker/index.jsx",bytes:38062},{path:"_shared/media.js",bytes:1103}],R=!0,P=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, data-*, onFocus, onBlur) goes to the root <div>; aria-label names the field when it has no label. className and style are merged with the component's own.
 */
export interface DateFieldProps extends Omit<React.ComponentPropsWithoutRef<"div">, "value" | "defaultValue" | "onChange" | "error" | "min" | "max" | "isDateDisabled" | "locale" | "name" | "labels" | "ref" | "label" | "hint" | "size" | "month" | "calendar" | "clearable" | "weekStartsOn" | "spring" | "required" | "invalid" | "disabled" | "readOnly" | "demo"> {
  /**
   * Controlled value, "YYYY-MM-DD" or null. Pass it with onChange. A value that is not a real day reads as the empty field.
   */
  value?: string | null;
  /** Starting value when uncontrolled, "YYYY-MM-DD"; also what a form reset brings back. */
  defaultValue?: string | null;
  /**
   * Called when the value changes: the ISO date once it is whole and real, null when it stops being whole. Not called for a change that came in through \`value\`.
   */
  onChange?: ((value: string | null, detail: { segment: "day" | "month" | "year" | "all"; how: "typed" | "stepped" | "picked" | "settled" | "pasted" | "cleared" | "reset" }) => void);
  /**
   * Your own message: shown under the box in place of the field's own lines, and the box turns the danger colour.
   */
  error?: string;
  /**
   * The first day that can be chosen, "YYYY-MM-DD": days before it are off in the calendar, and a typed day before it shows a line with the range.
   */
  min?: string;
  /** The last day that can be chosen, "YYYY-MM-DD", the same way. */
  max?: string;
  /**
   * Return true for a day that cannot be chosen (a weekend, a holiday): off in the calendar, and a line when typed.
   */
  isDateDisabled?: ((date: Date, iso: string) => boolean);
  /**
   * A BCP 47 locale for the parts' order, separators, digits and month names, and the calendar. Defaults to the Theme's locale.
   */
  locale?: string;
  /**
   * Form field name: a hidden input carries the ISO value (empty while unfinished). Not submitted when disabled.
   */
  name?: string;
  /** Replaces the words the field writes; see usage for each key and its placeholders. */
  labels?: { name?: string; day?: string; month?: string; year?: string; dayPlaceholder?: string; monthPlaceholder?: string; yearPlaceholder?: string; empty?: string; openCalendar?: string; calendar?: string; clear?: string; settled?: string | { one?: string; other: string }; settledAnyYear?: string | { one?: string; other: string }; yearDigits?: string; incomplete?: string; required?: string; between?: string; from?: string; until?: string; unavailable?: string; pasteRefused?: string };
  /** Goes to the root <div> (the element that holds the label, the box and the message line). */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Label
   * @default "Date"
   */
  label?: string;
  /**
   * Hint
   * @default ""
   */
  hint?: string;
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Month
   * @default "numeric"
   */
  month?: "numeric" | "short";
  /**
   * Calendar button
   * @default true
   */
  calendar?: boolean;
  /**
   * Clear button
   * @default false
   */
  clearable?: boolean;
  /**
   * Week starts on
   * @default 1
   */
  weekStartsOn?: 1 | 0;
  /**
   * Roll spring
   * @default "snappy"
   */
  spring?: "snappy" | "settle" | "soft";
  /**
   * Required
   * @default false
   */
  required?: boolean;
  /**
   * Invalid
   * @default false
   */
  invalid?: boolean;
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
 * Date Field. A date someone types, part by part, in the order their language writes it, with the calendar one press away for a date they need to find.
 * Docs: the \`usage\` field of components/date-field/meta.json.
 */
export declare function DateField(props: DateFieldProps): React.ReactElement | null;`,O={slug:"date-field",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"changed",summary:"With a mouse too, the calendar in the popover is one card, not a padded card inside the popover's padded card: the calendar gives up its own padding and edge and the popover is 312px wide (it was 344px). The days keep their size and place. On a phone or a touch screen nothing changed."},{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"On a phone or any touch screen the calendar's days are 44px wide (they were 40px, under the size a finger needs). The calendar sat as a padded card inside the popover's padded card; on a small screen it now gives up its own padding and edge, so the popover is its one card. With a mouse on a wide screen nothing changed. On a screen 320px wide the days are 39px: seven of 44px do not fit."},{version:"0.1.0",date:"2026-11-30",kind:"added",summary:"First version of Date Field."}]},F=[],q=["date-picker","range-slider","slider"],B={slug:e,name:t,export:"DateField",category:a,categoryName:n,subcategory:s,subcategoryName:o,level:r,platform:l,tier:i,added:d,lead:h,description:p,hint:c,usage:u,intents:y,states:g,keyboard:m,screenReader:f,controls:b,presets:w,props:k,exports:v,matrix:D,styling:x,demoProps:Y,install:S,theming:C,usageSnippet:T,dependencies:A,files:M,typed:R,types:P,history:O,recipes:F,related:q};export{d as added,a as category,n as categoryName,b as controls,B as default,Y as demoProps,A as dependencies,p as description,v as exports,M as files,c as hint,O as history,S as install,y as intents,m as keyboard,h as lead,r as level,D as matrix,t as name,l as platform,w as presets,k as props,F as recipes,q as related,f as screenReader,e as slug,g as states,x as styling,s as subcategory,o as subcategoryName,C as theming,i as tier,R as typed,P as types,u as usage,T as usageSnippet};
