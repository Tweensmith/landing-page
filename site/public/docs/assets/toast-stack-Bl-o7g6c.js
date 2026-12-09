const t="toast-stack",e="Toast Stack",s="feedback",o="Feedback",a="messages",n="Messages",i="composite",r="web",d="free",l="Render once, call toast() from anywhere.",h="Toasts stack like cards, fan open on hover or focus, flick away sideways, and pause their timers while you read or the tab is hidden.",c="Hover the stack to fan it open. Flick a toast sideways to dismiss.",p="Mount <ToastStack fixed /> once at the app root, then call toast({ title, description, tone, duration, action: { label, onClick }, onDismiss }) from anywhere: event handlers, effects, plain modules. It returns the toast's id; toast.dismiss(id), toast.update(id, patch), toast.success(title, opts), toast.error(title, opts), toast.warning, toast.info are there too, and useToast() gives the same functions plus the toasts on screen. Use danger tone only for failures (it is announced as an alert; other tones are polite status); one action at most. A toast's own keys that start with data- or aria- (a test id) go onto its list item. Timers pause while the stack is hovered or focused and while the tab is hidden. `demo` (old name `showDemo`) adds the gallery's sample toasts and their triggers: leave it off in real UI.",m=["show a toast notification","snackbar message after saving","notify the user something happened","undo toast"],g=["default","open"],u=[{keys:"Tab",does:"Moves to the front toast's action and × button; the stack fans open, its timers pause, and the toasts behind become Tab stops.",when:"toasts are showing"},{keys:"Enter / Space",does:"Runs the focused action or dismisses the toast; focus moves to the next toast, or back to where it was before the stack when none are left."},{keys:"Escape",does:"Dismisses the toast that holds focus, with the same focus move."}],f='An ordered list named by `label` ("Notifications"); while the stack is collapsed the toasts behind the front one are inert and hidden, until hover, focus or a tap fans it open. Each new toast is spoken once through a polite status region, or an assertive alert region for danger toasts; the × is named "Dismiss notification" (`labels.dismiss`), and a swipe has the × as its button equivalent.',b=[{group:"Layout",key:"position",label:"Position",type:"select",options:["bottom-right","bottom-left","bottom-center","top-right","top-left","top-center"],default:"bottom-right"},{group:"Layout",key:"max",label:"Visible",type:"range",min:1,max:5,step:1,default:3},{group:"Layout",key:"expand",label:"Always expanded",type:"toggle",default:!1},{group:"Timing",key:"duration",label:"Duration (ms, 0 = stay)",type:"range",min:0,max:12e3,step:500,default:6e3},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1},{group:"Demo",key:"height",label:"Demo height",type:"range",min:240,max:520,step:10,default:360}],y={Expanded:{expand:!0},Top:{position:"top-center"},Sticky:{duration:0}},w=[{key:"position",control:{label:"Position",group:"Layout",kind:"select"},options:["bottom-right","bottom-left","bottom-center","top-right","top-left","top-center"],type:'"bottom-right" | "bottom-left" | "bottom-center" | "top-right" | "top-left" | "top-center"',default:"bottom-right",description:"Corner or edge the stack grows from. On phones (≤640px) a fixed stack spans the width at the top or bottom edge."},{key:"max",control:{label:"Visible",group:"Layout",kind:"range"},range:{min:1,max:5,step:1},type:"number",default:3,description:"How many toasts are visible at once; older ones wait behind."},{key:"expand",control:{label:"Always expanded",group:"Layout",kind:"toggle"},type:"boolean",default:!1},{key:"duration",control:{label:"Duration (ms, 0 = stay)",group:"Timing",kind:"range"},range:{min:0,max:12e3,step:500},type:"number",default:6e3,description:"Milliseconds before a toast dismisses itself; 0 keeps toasts until closed. A toast's own `duration` (or `persist: true`) overrides it."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Show the gallery's sample toasts and trigger buttons. Same as the older `showDemo`, which still works. Leave off in real UI."},{key:"height",control:{label:"Demo height",group:"Demo",kind:"range"},range:{min:240,max:520,step:10},type:"number",default:360},{key:"fixed",type:"boolean",description:"Pin the stack to the viewport at `position`. Use this in an app; without it the stack sits in the flow (the gallery stage).",default:!1},{key:"offset",type:"number | string | { x?: number | string; y?: number | string }",description:"Distance from the screen edges when fixed (px or any CSS length). Raise y to clear a bottom tab bar or dock; on phones it is added above the safe area. Defaults to 16px (12px above the safe area on phones)."},{key:"label",type:"string",description:"Accessible name of the notification list.",default:"Notifications"},{key:"labels",type:"{ dismiss?: string }",description:`Words it writes itself, for translation: dismiss ("Dismiss notification", the × button's name). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.`},{key:"showDemo",type:"boolean",description:"Older name for `demo`, kept working.",default:!1},{key:"ref",type:"Ref<HTMLOListElement>",description:"The list element that holds the toasts (focus it to let keyboard users reach them)."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the list of toasts, an <ol>, and so do className and style, merged with the list's own."}],k=[{export:"toast",description:'Shows a toast from anywhere, in React or outside it, and returns its id: `toast("Saved")` or `toast({ title, description, tone, duration, action })`. Passing an id already shown replaces that toast in place. `toast.dismiss(id)` removes one (or every toast with no id), `toast.update(id, patch)` changes one that is showing without restarting its timer, and `toast.success`, `toast.error`, `toast.warning` and `toast.info` set the tone. A <ToastStack> on the page draws them.',props:[],example:""},{export:"useToast",description:'The toast API as a hook, with the toasts on screen: const { toast, dismiss, update, success, error, toasts } = useToast(). `toast("Saved")` or `toast({ title, description, tone })` shows one and returns its id; `dismiss(id)` removes it (or every toast with no id); `update(id, patch)` changes a toast that is showing without restarting its timer. The same functions are on the plain `toast` export, which works outside React too.',props:[],example:""}],x={variant:null,size:null},v={lead:"Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<ol>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","On","When"],rows:[["data-open","each toast","while the toast is showing: not past `max` and not leaving"]]}]},T={demo:!0},S="npm i motion react react-dom   # React 18 or 19, motion >= 11",D="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",R=`import { ToastStack } from "./components/toast-stack";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
// once, at the app root
<ToastStack fixed position="bottom-right" offset={{ y: 72 }} />

// anywhere in the app
import { toast } from "./components/toast-stack";
const id = toast({
  title: "Invoice archived",
  description: "INV-0411 moved to Archive.",
  tone: "success",
  duration: 8000,
  action: { label: "Undo", onClick: () => restore("INV-0411") },
  onDismiss: (id, reason) => console.log(reason), // "timeout" | "close" | "swipe" | "action" | "dismiss"
});
toast.update(id, { title: "Invoice archived for good" });
toast.dismiss(id);`,A=[],P=[{path:"toast-stack/index.jsx",bytes:21481},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624}],j=!0,L=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the list of toasts, an <ol>, and so do className and style, merged with the list's own.
 */
export interface ToastStackProps extends Omit<React.ComponentPropsWithoutRef<"ol">, "fixed" | "position" | "offset" | "duration" | "max" | "label" | "labels" | "demo" | "showDemo" | "ref" | "expand" | "height"> {
  /**
   * Pin the stack to the viewport at \`position\`. Use this in an app; without it the stack sits in the flow (the gallery stage).
   * @default false
   */
  fixed?: boolean;
  /**
   * Corner or edge the stack grows from. On phones (≤640px) a fixed stack spans the width at the top or bottom edge.
   * @default "bottom-right"
   */
  position?: "bottom-right" | "bottom-left" | "bottom-center" | "top-right" | "top-left" | "top-center";
  /**
   * Distance from the screen edges when fixed (px or any CSS length). Raise y to clear a bottom tab bar or dock; on phones it is added above the safe area. Defaults to 16px (12px above the safe area on phones).
   */
  offset?: number | string | { x?: number | string; y?: number | string };
  /**
   * Milliseconds before a toast dismisses itself; 0 keeps toasts until closed. A toast's own \`duration\` (or \`persist: true\`) overrides it.
   * @default 6000
   */
  duration?: number;
  /**
   * How many toasts are visible at once; older ones wait behind.
   * @default 3
   */
  max?: number;
  /**
   * Accessible name of the notification list.
   * @default "Notifications"
   */
  label?: string;
  /**
   * Words it writes itself, for translation: dismiss ("Dismiss notification", the × button's name). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.
   */
  labels?: { dismiss?: string };
  /**
   * Show the gallery's sample toasts and trigger buttons. Same as the older \`showDemo\`, which still works. Leave off in real UI.
   * @default false
   */
  demo?: boolean;
  /**
   * Older name for \`demo\`, kept working.
   * @default false
   */
  showDemo?: boolean;
  /** The list element that holds the toasts (focus it to let keyboard users reach them). */
  ref?: React.Ref<HTMLOListElement>;
  /**
   * Always expanded
   * @default false
   */
  expand?: boolean;
  /**
   * Demo height
   * @default 360
   */
  height?: number;
}

/**
 * Toast Stack. Render once, call toast() from anywhere.
 * Docs: the \`usage\` field of components/toast-stack/meta.json.
 */
export declare function ToastStack(props: ToastStackProps): React.ReactElement | null;

/**
 * Shows a toast from anywhere, in React or outside it, and returns its id: \`toast("Saved")\` or \`toast({ title, description, tone, duration, action })\`. Passing an id already shown replaces that toast in place. \`toast.dismiss(id)\` removes one (or every toast with no id), \`toast.update(id, patch)\` changes one that is showing without restarting its timer, and \`toast.success\`, \`toast.error\`, \`toast.warning\` and \`toast.info\` set the tone. A <ToastStack> on the page draws them.
 */
export declare const toast: (((input: string | { id?: string; title?: string; description?: string; tone?: "neutral" | "success" | "danger" | "warning" | "info"; duration?: number; persist?: boolean; icon?: string; action?: { label: string; onClick?: ((id: string) => void) }; onDismiss?: ((id: string, reason: string) => void) }) => string)) & { dismiss: ((id?: string, reason?: string) => void); update: ((id: string, patch: object) => boolean); success: ((title: string, options?: object) => string); error: ((title: string, options?: object) => string); warning: ((title: string, options?: object) => string); info: ((title: string, options?: object) => string) };

/**
 * The toast API as a hook, with the toasts on screen: const { toast, dismiss, update, success, error, toasts } = useToast(). \`toast("Saved")\` or \`toast({ title, description, tone })\` shows one and returns its id; \`dismiss(id)\` removes it (or every toast with no id); \`update(id, patch)\` changes a toast that is showing without restarting its timer. The same functions are on the plain \`toast\` export, which works outside React too.
 */
export declare function useToast(): { toast: ((input: string | { title?: string; description?: string; tone?: string; id?: string; duration?: number }) => string); dismiss: ((id?: string, reason?: string) => void); update: ((id: string, patch: object) => boolean); success: ((title: string, options?: object) => string); error: ((title: string, options?: object) => string); toasts: object[] };`,N={slug:"toast-stack",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"The record lists `toast` and `useToast` among the exports, so the generated types declare both and `import { toast }` compiles in TypeScript."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Each toast carries data-open while it shows (it goes as the toast leaves) and takes the data- and aria- keys given to toast(); the promised names are listed in a styling field, the × button's name comes from a new `labels` prop or a Phrasebook, the title reads the type scale, and the edge-distance variables written from `offset` lost the prefix."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In a right-to-left page a toast's padding follows the text direction and its timer bar shrinks toward the start of the line (the right), as it does toward the left in left to right."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-23",kind:"motion",summary:"A toast animates its height when the stack fans open or closes, so the toasts around it move with it; everything else moves by transform."},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Toast Stack."}]},I=[{slug:"sign-in",name:"Sign in, whole flow on one screen"}],C=["empty-state","tooltip"],O={slug:t,name:e,export:"ToastStack",category:s,categoryName:o,subcategory:a,subcategoryName:n,level:i,platform:r,tier:d,lead:l,description:h,hint:c,usage:p,intents:m,states:g,keyboard:u,screenReader:f,controls:b,presets:y,props:w,exports:k,matrix:x,styling:v,demoProps:T,install:S,theming:D,usageSnippet:R,dependencies:A,files:P,typed:j,types:L,history:N,recipes:I,related:C};export{s as category,o as categoryName,b as controls,O as default,T as demoProps,A as dependencies,h as description,k as exports,P as files,c as hint,N as history,S as install,m as intents,u as keyboard,l as lead,i as level,x as matrix,e as name,r as platform,y as presets,w as props,I as recipes,C as related,f as screenReader,t as slug,g as states,v as styling,a as subcategory,n as subcategoryName,D as theming,d as tier,j as typed,L as types,p as usage,R as usageSnippet};
