const e="alert-banner",t="Alert Banner",n="feedback",o="Feedback",a="status",s="Status",i="primitive",r="web",l="free",d="Inline message with a tone, an action pair and dismiss.",c="Dismissing folds the height away so content below closes the gap smoothly; non-urgent banners can count down and dismiss themselves.",h="Dismiss it: the space folds closed instead of jumping.",p="Use for page-level state that persists until handled (billing, quota, outages, a failed load). Pass `tone`, `title`, `description` and, if the user can act, `actionLabel` with `onAction`; set `loading` while that action runs. Keep it mounted and drive `open`/`onOpenChange`, or mount it conditionally (it animates in). Closed, it leaves no box in the layout (the root is hidden once the fold ends), so it never takes a slot in a parent's `gap`. Spacing: in a flex column with `gap`, just place it; the banner folds that gap with itself. In normal block flow, give it `gapAfter` (or `gapBefore`) instead of a margin or a wrapper: that space folds with it. In a grid with a row gap the gap appears and goes at once at the ends of the animation; put the banner in a flex column instead if that matters. Use toasts for passing events.",u=["inline warning message","show an error banner on the page","announcement bar with an action","storage almost full notice"],g=["default","empty"],f=[{keys:"Enter / Space",does:"Runs the focused action button.",when:"an action is focused"},{keys:"Enter / Space",does:"Dismisses the banner; focus moves to the restore link when it is shown.",when:"the × is focused"},{keys:"Enter / Space",does:"Brings the banner back and moves focus to its ×.",when:"the restore link is focused"}],b='Warning and danger banners are role="alert" and info and success banners role="status" (`role` overrides it), so the title and description are read when the banner appears. The × is a button named by `dismissLabel` ("Dismiss"); a busy action has aria-busy.',m=[{group:"Tone",key:"tone",label:"Tone",type:"select",options:["info","success","warning","danger"],default:"warning"},{group:"Tone",key:"surface",label:"Surface",type:"select",options:["soft","outline","solid"],default:"soft"},{group:"Content",key:"title",label:"Title",type:"text",default:""},{group:"Content",key:"description",label:"Description",type:"text",default:""},{group:"Content",key:"actionLabel",label:"Action",type:"text",default:""},{group:"Content",key:"secondaryLabel",label:"Secondary action",type:"text",default:""},{group:"Behaviour",key:"dismissible",label:"Dismissible",type:"toggle",default:!0},{group:"Behaviour",key:"autoDismiss",label:"Auto-dismiss (s, info/success)",type:"range",min:0,max:15,step:1,default:0},{group:"Layout",key:"showIcon",label:"Icon",type:"toggle",default:!0},{group:"Layout",key:"fullWidth",label:"Full width",type:"toggle",default:!1},{group:"Layout",key:"maxWidth",label:"Max width",type:"range",min:280,max:960,step:10,default:560},{group:"State",key:"loading",label:"Action busy",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Behaviour",key:"showRestore",label:"Restore link",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],y={"Payment failed":{tone:"danger",actionLabel:"Update card",secondaryLabel:""},"Update ready":{tone:"info",surface:"outline",actionLabel:"Reload",secondaryLabel:"Later"},"Solid success":{tone:"success",surface:"solid",actionLabel:"",secondaryLabel:"",autoDismiss:6}},w=[{key:"tone",control:{label:"Tone",group:"Tone",kind:"select"},options:["info","success","warning","danger"],type:'"info" | "success" | "warning" | "danger"',default:"warning"},{key:"surface",control:{label:"Surface",group:"Tone",kind:"select"},options:["soft","outline","solid"],type:'"soft" | "outline" | "solid"',default:"soft",description:'How the banner is drawn: "soft" is a light wash of the tone with a tinted border, "outline" is the plain surface with a hairline and a bar of the tone down the left edge, and "solid" fills the banner with the tone.'},{key:"title",control:{label:"Title",group:"Content",kind:"text"},type:"ReactNode",default:"",description:"One-line heading. Blank shows no title."},{key:"description",control:{label:"Description",group:"Content",kind:"text"},type:"ReactNode",default:"",description:"Body text, a string or markup (links, bold). Blank shows none."},{key:"actionLabel",control:{label:"Action",group:"Content",kind:"text"},type:"string",default:"",description:"Primary button text. Empty renders no button."},{key:"secondaryLabel",control:{label:"Secondary action",group:"Content",kind:"text"},type:"string",default:"",description:"Secondary (outlined) button text. Empty renders no button."},{key:"dismissible",control:{label:"Dismissible",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0},{key:"autoDismiss",control:{label:"Auto-dismiss (s, info/success)",group:"Behaviour",kind:"range"},range:{min:0,max:15,step:1},type:"number",default:0},{key:"showIcon",control:{label:"Icon",group:"Layout",kind:"toggle"},type:"boolean",default:!0},{key:"fullWidth",control:{label:"Full width",group:"Layout",kind:"toggle"},type:"boolean",default:!1,description:"Fill the container instead of capping at maxWidth."},{key:"maxWidth",control:{label:"Max width",group:"Layout",kind:"range"},range:{min:280,max:960,step:10},type:"number | string",default:560,description:"Width cap when not fullWidth (number = px, or any CSS length)."},{key:"loading",control:{label:"Action busy",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"The primary action is running: shows a spinner and the button will not fire again until you clear it."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Disables both action buttons and the close button."},{key:"showRestore",control:{label:"Restore link",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Fill a blank title and description with sample copy per tone. Gallery only; leave off in real UI."},{key:"children",type:"ReactNode",description:"Extra content under the description (a list, a code, a link row)."},{key:"onAction",type:'(which: "primary" | "secondary", event: React.MouseEvent<HTMLButtonElement>) => void',description:"Called for either action button, with which one was pressed."},{key:"onSecondary",type:"(event: React.MouseEvent<HTMLButtonElement>) => void",description:'(event) => void, for the secondary button only (onAction is also called with "secondary").'},{key:"onDismiss",type:"() => void",description:"() => void, when the close button (or auto-dismiss) closes the banner."},{key:"open",type:"boolean",description:"Controlled open state. Pass it with onOpenChange; leave it out to let the banner keep its own."},{key:"defaultOpen",type:"boolean",description:"Initial open state when uncontrolled.",default:!0},{key:"onOpenChange",type:"(open: boolean) => void",description:"(open: boolean) => void, when dismiss, auto-dismiss or the restore link wants to change it."},{key:"icon",type:"ReactNode",description:"Replaces the tone's icon (16px works best). Hide the icon with showIcon={false}."},{key:"appear",type:"boolean",description:"Animate in when first mounted. Set false if the banner is on screen at page load.",default:!0},{key:"role",type:"string",description:'Overrides the live-region role. Default: "alert" for warning and danger, "status" for info and success.'},{key:"restoreLabel",type:"string",description:"Text of the link shown after dismissing when showRestore is on. Left out, it is the Phrasebook's word when a <Theme> gives one.",default:"Show the banner again"},{key:"dismissLabel",type:"string",description:"Accessible name of the close button. Left out, it is the Phrasebook's word when a <Theme> gives one.",default:"Dismiss"},{key:"gapBefore",type:"number | string",description:"Space the banner owns above itself (number = px, or a CSS length). It opens and folds with the banner's height on the same spring, so nothing jumps; reduced motion: instant. Use it instead of a margin or wrapper of your own.",default:0},{key:"gapAfter",type:"number | string",description:"Space the banner owns below itself, folding with it the same way (e.g. 20 between the banner and the next section in normal block flow).",default:0},{key:"foldParentGap",type:"boolean",description:"In a flex column with a row `gap`, also fold that one gap with the banner (a negative bottom margin on the same spring), so opening and closing slide instead of jumping by the gap. Closed, the root is hidden either way and takes no slot in the gap. No effect in other layouts.",default:!0},{key:"ref",type:"Ref<HTMLDivElement>",description:"The root wrapper, for measuring or scrolling to the banner."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],k=[],v={variant:null,size:null},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","the banner is showing (not closed, not folded away)"],["data-empty","there is nothing to show: no title, description, children or action labels"],["data-disabled","`disabled` is on: its buttons are turned off"],["data-loading","`loading` is on: the main action is busy"]]}]},S={demo:!0,showRestore:!0,actionLabel:"Upgrade plan",secondaryLabel:"Manage files"},R="npm i motion react react-dom   # React 18 or 19, motion >= 11",L="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",T=`import { AlertBanner } from "./components/alert-banner";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [error, setError] = useState<Error | null>(null);
const [busy, setBusy] = useState(false);

{error && (
  <AlertBanner
    tone="danger"
    title="We couldn't load your figures"
    description={error.message}
    actionLabel="Try again"
    loading={busy}
    onAction={async () => { setBusy(true); await reload(); setBusy(false); }}
    onDismiss={() => setError(null)}
    fullWidth
  />
)}`,A=[],B=[{path:"alert-banner/index.jsx",bytes:13905},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624}],D=!0,C=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface AlertBannerProps extends Omit<React.ComponentPropsWithoutRef<"div">, "title" | "description" | "children" | "actionLabel" | "secondaryLabel" | "onAction" | "onSecondary" | "onDismiss" | "open" | "defaultOpen" | "onOpenChange" | "icon" | "loading" | "disabled" | "fullWidth" | "maxWidth" | "appear" | "role" | "restoreLabel" | "dismissLabel" | "gapBefore" | "gapAfter" | "foldParentGap" | "demo" | "surface" | "ref" | "tone" | "dismissible" | "autoDismiss" | "showIcon" | "showRestore"> {
  /**
   * One-line heading. Blank shows no title.
   * @default ""
   */
  title?: React.ReactNode;
  /**
   * Body text, a string or markup (links, bold). Blank shows none.
   * @default ""
   */
  description?: React.ReactNode;
  /** Extra content under the description (a list, a code, a link row). */
  children?: React.ReactNode;
  /**
   * Primary button text. Empty renders no button.
   * @default ""
   */
  actionLabel?: string;
  /**
   * Secondary (outlined) button text. Empty renders no button.
   * @default ""
   */
  secondaryLabel?: string;
  /** Called for either action button, with which one was pressed. */
  onAction?: ((which: "primary" | "secondary", event: React.MouseEvent<HTMLButtonElement>) => void);
  /** (event) => void, for the secondary button only (onAction is also called with "secondary"). */
  onSecondary?: ((event: React.MouseEvent<HTMLButtonElement>) => void);
  /** () => void, when the close button (or auto-dismiss) closes the banner. */
  onDismiss?: (() => void);
  /** Controlled open state. Pass it with onOpenChange; leave it out to let the banner keep its own. */
  open?: boolean;
  /**
   * Initial open state when uncontrolled.
   * @default true
   */
  defaultOpen?: boolean;
  /** (open: boolean) => void, when dismiss, auto-dismiss or the restore link wants to change it. */
  onOpenChange?: ((open: boolean) => void);
  /** Replaces the tone's icon (16px works best). Hide the icon with showIcon={false}. */
  icon?: React.ReactNode;
  /**
   * The primary action is running: shows a spinner and the button will not fire again until you clear it.
   * @default false
   */
  loading?: boolean;
  /**
   * Disables both action buttons and the close button.
   * @default false
   */
  disabled?: boolean;
  /**
   * Fill the container instead of capping at maxWidth.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Width cap when not fullWidth (number = px, or any CSS length).
   * @default 560
   */
  maxWidth?: number | string;
  /**
   * Animate in when first mounted. Set false if the banner is on screen at page load.
   * @default true
   */
  appear?: boolean;
  /**
   * Overrides the live-region role. Default: "alert" for warning and danger, "status" for info and success.
   */
  role?: string;
  /**
   * Text of the link shown after dismissing when showRestore is on. Left out, it is the Phrasebook's word when a <Theme> gives one.
   * @default "Show the banner again"
   */
  restoreLabel?: string;
  /**
   * Accessible name of the close button. Left out, it is the Phrasebook's word when a <Theme> gives one.
   * @default "Dismiss"
   */
  dismissLabel?: string;
  /**
   * Space the banner owns above itself (number = px, or a CSS length). It opens and folds with the banner's height on the same spring, so nothing jumps; reduced motion: instant. Use it instead of a margin or wrapper of your own.
   * @default 0
   */
  gapBefore?: number | string;
  /**
   * Space the banner owns below itself, folding with it the same way (e.g. 20 between the banner and the next section in normal block flow).
   * @default 0
   */
  gapAfter?: number | string;
  /**
   * In a flex column with a row \`gap\`, also fold that one gap with the banner (a negative bottom margin on the same spring), so opening and closing slide instead of jumping by the gap. Closed, the root is hidden either way and takes no slot in the gap. No effect in other layouts.
   * @default true
   */
  foldParentGap?: boolean;
  /**
   * Fill a blank title and description with sample copy per tone. Gallery only; leave off in real UI.
   * @default false
   */
  demo?: boolean;
  /**
   * How the banner is drawn: "soft" is a light wash of the tone with a tinted border, "outline" is the plain surface with a hairline and a bar of the tone down the left edge, and "solid" fills the banner with the tone.
   * @default "soft"
   */
  surface?: "soft" | "outline" | "solid";
  /** The root wrapper, for measuring or scrolling to the banner. */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Tone
   * @default "warning"
   */
  tone?: "info" | "success" | "warning" | "danger";
  /**
   * Dismissible
   * @default true
   */
  dismissible?: boolean;
  /**
   * Auto-dismiss (s, info/success)
   * @default 0
   */
  autoDismiss?: number;
  /**
   * Icon
   * @default true
   */
  showIcon?: boolean;
  /**
   * Restore link
   * @default false
   */
  showRestore?: boolean;
}

/**
 * Alert Banner. Inline message with a tone, an action pair and dismiss.
 * Docs: the \`usage\` field of components/alert-banner/meta.json.
 */
export declare function AlertBanner(props: AlertBannerProps): React.ReactElement | null;`,E={slug:"alert-banner",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-04",kind:"changed",summary:"The sample's addresses use the reserved `.example` ending (studio.example) instead of a made-up domain that could be someone's real site. Only sample text changed."},{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record's example compiles under strict TypeScript: its error state is `useState<Error | null>(null)`. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the event of `onAction` and `onSecondary` as React's own, `React.MouseEvent<HTMLButtonElement>`, which is what they always received. It was typed with the browser's event, which refused a handler written the usual React way in strict TypeScript. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:'The root carries data-empty when there is nothing to show, data-open while the banner shows, and data-disabled and data-loading while those props are on, for your own CSS to hook. The default words of the restore link and the × ("Show the banner again", "Dismiss") are kept in a table, so a Phrasebook given to <Theme> translates them; `restoreLabel` and `dismissLabel` still win. The title and the description read their sizes from the theme\'s type scale (h6 and small); with no scale set they look the same.'},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the outline surface's tone bar, the countdown line and the padding sit on the reading side's start, and the countdown shrinks toward it."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Alert Banner."}]},I=[{slug:"sign-in",name:"Sign in, whole flow on one screen"}],W=["badge","badge-counter","kbd"],P={slug:e,name:t,export:"AlertBanner",category:n,categoryName:o,subcategory:a,subcategoryName:s,level:i,platform:r,tier:l,lead:d,description:c,hint:h,usage:p,intents:u,states:g,keyboard:f,screenReader:b,controls:m,presets:y,props:w,exports:k,matrix:v,styling:x,demoProps:S,install:R,theming:L,usageSnippet:T,dependencies:A,files:B,typed:D,types:C,history:E,recipes:I,related:W};export{n as category,o as categoryName,m as controls,P as default,S as demoProps,A as dependencies,c as description,k as exports,B as files,h as hint,E as history,R as install,u as intents,f as keyboard,d as lead,i as level,v as matrix,t as name,r as platform,y as presets,w as props,I as recipes,W as related,b as screenReader,e as slug,g as states,x as styling,a as subcategory,s as subcategoryName,L as theming,l as tier,D as typed,C as types,p as usage,T as usageSnippet};
