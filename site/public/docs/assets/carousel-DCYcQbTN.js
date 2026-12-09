const e="carousel",t="Carousel",s="display",n="Display",o="containers",a="Containers",r="composite",i="web",l="free",d="2026-11-25",h="Flat slides in a row that you drag, flick, swipe sideways on a trackpad or step through with arrows, dots and keys.",p="It knows where it will come to rest the moment you let go: the release speed is projected forward, the slide to land on is picked, and one spring runs there starting at your hand's own speed, so there is no stop and no second move. The dots, the count and the arrows change at that moment. Held, the row follows the finger exactly; a vertical swipe stays the page's scroll. The ends give and spring back, or with loop it goes round without cloning a single slide. Any slide shape: a number of slides per view (fractional, to show a peek), or each slide its own width.",c="Drag the row and let go: the dot lights where it will land before it gets there. Flick to pass several. Tab to the region and use the arrow keys, Home and End.",u='Use for a handful of things of the same kind that do not all need to be seen at once: release notes, featured items, testimonials, a set of plans or photos on a phone. Not for content people must compare side by side (use a grid or a table), not for a single sequence people must complete (use a Stepper), and not as the only way to reach important actions: what is on slide five is easy to miss. Each child is a slide. `perView` is how many slides show at once (1.2 shows a peek of the next one) or "auto" (each slide is as wide as its own content or CSS); `gap` is the space between them in px (default the `--ts-carousel-gap` variable, 16px); `align` puts the landing slide at the start or the centre. Slide widths are CSS: `--ts-carousel-per` and `--ts-carousel-gap` on the root, or your own width on each slide with perView "auto". A resize keeps the current slide in place. Release: a slow drag past half a slide advances one; a release at 300px/s or faster always lands ahead of its motion; the landing coasts 0.2s of the release speed (capped at 6000px/s) and is never more than `maxFlick` slides from where the drag began. Without `loop` the row gives past the ends and springs back, and the arrow at an end is disabled. With `loop` the slides go round with no clones: each slide is placed by its own transform where it can be seen, so the DOM holds each one once. Looping needs the slides together to be wider than the view plus the widest slide (five slides at perView 1.2 do; three at perView 3 do not, and then it does not loop). Reading and Tab order are always the slides\' own order. Uncontrolled: `defaultIndex`. Controlled: `index` with `onIndexChange(index, reason)`; a landing you do not take goes back to `index`. The ref is the root element and carries `next()`, `prev()` and `goTo(i)`. `autoplay` (milliseconds) advances by itself with a visible Pause / Play; it waits while a pointer is over it, keyboard focus is inside, a finger is down, the tab is hidden or it is off screen, and stops for good once the reader moves it. Leave it off unless the content is a showcase. Slides that are not wholly in view are inert; a press on a peeking slide brings it in. Mark a part of a slide that drags by itself with `data-carousel-ignore` (inputs, textareas, selects and sliders are left alone already). Touch: the row takes a sideways swipe and leaves a vertical one to the page (touch-action: pan-y); arrows and dots are 44px targets on touch screens. Under reduced motion a drag still follows the finger, every landing is immediate with a 0.2s fade, and autoplay never starts. Print shows every slide, stacked. `demo` shows Northwind\'s What\'s new (gallery only); with the default `perView` it shows 1.2 slides on a wide screen and one on a phone.',g=["a row of cards you can swipe through","what's new or release notes carousel on a product home","slider of slides with arrows and dots","swipeable gallery that snaps to each slide","show one and a bit cards so the next one peeks","looping carousel without duplicated slides","accessible carousel with keyboard and screen reader support"],w=["default","active","focus","disabled"],y=[{keys:"Tab",does:"Reaches the region (one stop), then the controls inside the slides that are wholly in view, then Pause, the dots and the arrows."},{keys:"ArrowRight / ArrowLeft",does:"Next or previous slide (mirrored right to left). Wraps with loop.",when:"focus anywhere in the region, not in a field or a control that uses arrow keys"},{keys:"Home / End",does:"First or last slide.",when:"focus in the region"},{keys:"PageDown / PageUp",does:"Forward or back by as many slides as are wholly in view.",when:"focus in the region"},{keys:"Enter / Space",does:"On an arrow, a dot or Pause: presses it."}],m='A region named by `label` with the role description "carousel" and the description "Arrow keys move between slides." Each slide is a group with the role description "slide" named "3 of 7"; slides not wholly in view are inert, so they are not read until they are shown. The arrows are buttons named "Previous slide" and "Next slide" (disabled at an end without loop); the dots are a group "Choose a slide" of buttons named "Slide 3 of 7", the current one marked aria-current. When the reader changes the slide (drag, wheel, keys, arrows, dots), a polite live line says "Slide 3 of 7"; it is silent while autoplay runs, and for changes made by the app. Pause / Play is a button named "Pause" or "Play". Every string is in `labels`.',f=[{group:"Layout",key:"perView",label:"Slides in view",type:"select",options:[1,1.2,1.5,2,3,"auto"],default:1},{group:"Layout",key:"align",label:"Align",type:"select",options:["start","center"],default:"start"},{group:"Movement",key:"loop",label:"Loop",type:"toggle",default:!1},{group:"Movement",key:"maxFlick",label:"Most slides a flick passes",type:"range",min:1,max:6,step:1,default:3},{group:"Movement",key:"spring",label:"Spring",type:"select",options:["snappy","settle","soft","entrance","playful"],default:"settle"},{group:"Movement",key:"draggable",label:"Drag and swipe",type:"toggle",default:!0},{group:"Movement",key:"autoplay",label:"Autoplay",type:"select",options:[!1,4e3,6e3,9e3],default:!1},{group:"Controls",key:"arrows",label:"Arrows",type:"toggle",default:!0},{group:"Controls",key:"dots",label:"Dots",type:"toggle",default:!0},{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"State",key:"defaultIndex",label:"Starting slide",type:"range",min:0,max:4,step:1,default:0},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={"Peek and loop":{perView:1.2,loop:!0},"Centred cards":{perView:1.5,align:"center",loop:!0},Showcase:{autoplay:6e3,loop:!0}},k=[{key:"perView",control:{label:"Slides in view",group:"Layout",kind:"select"},options:[1,1.2,1.5,2,3,"auto"],type:'number | "auto"',default:1,description:'Slides in view at once; fractional shows a peek of the next one. "auto": each slide is as wide as its content or your CSS.'},{key:"align",control:{label:"Align",group:"Layout",kind:"select"},options:["start","center"],type:'"start" | "center"',default:"start",description:'Where the landing slide sits in the view. Without loop, "start" stops at the last full view; "center" centres every slide, the first and last too.'},{key:"loop",control:{label:"Loop",group:"Movement",kind:"toggle"},type:"boolean",default:!1,description:"Go round, with no cloned slides. Needs the slides together to be wider than the view plus the widest slide; below that it does not loop."},{key:"maxFlick",control:{label:"Most slides a flick passes",group:"Movement",kind:"range"},range:{min:1,max:6,step:1},type:"number",default:3,description:"The most slides one release can pass, counted from where the drag began."},{key:"spring",control:{label:"Spring",group:"Movement",kind:"select"},options:["snappy","settle","soft","entrance","playful"],type:'"snappy" | "settle" | "soft" | "entrance" | "playful"',default:"settle",description:"The kit's named spring each landing runs on (tokens.json motion.springs)."},{key:"draggable",control:{label:"Drag and swipe",group:"Movement",kind:"toggle"},type:"boolean",default:!0,description:"Drag, flick and the sideways trackpad swipe. false leaves arrows, dots and keys."},{key:"autoplay",control:{label:"Autoplay",group:"Movement",kind:"select"},options:[!1,4e3,6e3,9e3],type:"number | false",default:!1,description:"Milliseconds per slide, or false. Waits on hover, keyboard focus inside, a finger down, a hidden tab and off screen; stops for good when the reader moves the row; never under reduced motion."},{key:"arrows",control:{label:"Arrows",group:"Controls",kind:"toggle"},type:"boolean",default:!0,description:"Previous and next buttons (the kit's Button)."},{key:"dots",control:{label:"Dots",group:"Controls",kind:"toggle"},type:"boolean",default:!0,description:"One dot per landing, the current one marked; with autoplay the current dot fills as the time passes."},{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"",description:`The region's accessible name ("Slides" when empty).`},{key:"defaultIndex",control:{label:"Starting slide",group:"State",kind:"range"},range:{min:0,max:4,step:1},type:"number",default:0,description:"Starting slide when uncontrolled. Shown in place on a server render when perView is a number."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"The row does not move: no drag, wheel or keys; arrows, dots and Pause are disabled. What is in the slides still works."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"With no children: Northwind's What's new, five release cards. Gallery only."},{key:"children",type:"ReactNode",description:'The slides: each child is one slide, wrapped in a group named "3 of 7". A slide keeps working: a press that does not move reaches its links and buttons.'},{key:"index",type:"number",description:"Controlled slide index. Pass it with onIndexChange; a landing you do not take goes back here. A new value moves the row there quietly (no live line)."},{key:"onIndexChange",type:'(index: number, reason: "drag" | "wheel" | "key" | "arrow" | "dot" | "press" | "autoplay" | "api") => void',description:"Called the moment a landing is decided (at the release, not on arrival), once per new slide."},{key:"gap",type:"number",description:"Space between slides in px. Left out, the --ts-carousel-gap variable (16px)."},{key:"labels",type:"{ carousel?: string; slide?: string; name?: string; previous?: string; next?: string; pause?: string; play?: string; dots?: string; hint?: string; slideOf?: string | ((i: number, n: number) => string); goTo?: string | ((i: number, n: number) => string); announce?: string | ((i: number, n: number) => string) }",description:`Every fixed string: the role descriptions, button names, the dots' group, the keys hint, each slide's name ("{index} of {count}", read "3 of 7"), each dot's name and the live line ("Slide {index} of {count}"). The last three take {index} and {count}, or a function (index, count) as before. A Phrasebook on <Theme> sets them for every carousel.`},{key:"as",type:"string",description:"The root element's tag.",default:"section"},{key:"className",type:"string",description:"Class on the root."},{key:"style",type:"React.CSSProperties",description:"Style on the root (set the variables listed under styling here)."},{key:"ref",type:"Ref<HTMLElement & { next(): void; prev(): void; goTo(index: number): void }>",description:"The root element. It carries next(), prev() and goTo(i), which move the row like the arrows (quietly: no live line, autoplay keeps going)."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*, aria-*, event handlers) goes to the root <section>."}],v=[],x={variant:null,size:null},S={lead:"The attributes are on the root, where your `className` lands. The root is `<section>`; the `as` tag when it is set. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-align","`center`","`start`"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-carousel-per","`perView`, 1 by default (a value you set wins over the prop)","How many slides show at once. Only with `perView` a number."],["--ts-carousel-gap","16px, or `gap` when it is set (a value you set wins over the prop)","Space between slides"],["--ts-carousel-radius","`--ts-radius-lg`","The corners of the focus ring"],["--ts-carousel-dot-width","18px","Each dot's width"],["--ts-carousel-dot-height","3px","Each dot's height"]]}]},T={demo:!0},C="npm i motion react react-dom   # React 18 or 19, motion >= 11",P="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",A=`import { Carousel } from "./components/carousel";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [slide, setSlide] = useState(0);

<Carousel label="What's new" perView={1.2} loop index={slide} onIndexChange={(i) => setSlide(i)}>
  {releases.map((r) => (
    <article key={r.id} className="release">
      <h3>{r.title}</h3>
      <p>{r.summary}</p>
      <a href={r.href}>Read more</a>
    </article>
  ))}
</Carousel>`,W=[],R=[{path:"carousel/index.jsx",bytes:42862},{path:"button/index.jsx",bytes:16753},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/track.js",bytes:21056}],V=!0,N=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, data-*, aria-*, event handlers) goes to the root <section>.
 */
export interface CarouselProps extends Omit<React.ComponentPropsWithoutRef<"section">, "children" | "index" | "defaultIndex" | "onIndexChange" | "perView" | "gap" | "align" | "loop" | "maxFlick" | "arrows" | "dots" | "autoplay" | "draggable" | "spring" | "label" | "labels" | "disabled" | "demo" | "as" | "className" | "style" | "ref"> {
  /**
   * The slides: each child is one slide, wrapped in a group named "3 of 7". A slide keeps working: a press that does not move reaches its links and buttons.
   */
  children?: React.ReactNode;
  /**
   * Controlled slide index. Pass it with onIndexChange; a landing you do not take goes back here. A new value moves the row there quietly (no live line).
   */
  index?: number;
  /**
   * Starting slide when uncontrolled. Shown in place on a server render when perView is a number.
   * @default 0
   */
  defaultIndex?: number;
  /** Called the moment a landing is decided (at the release, not on arrival), once per new slide. */
  onIndexChange?: ((index: number, reason: "drag" | "wheel" | "key" | "arrow" | "dot" | "press" | "autoplay" | "api") => void);
  /**
   * Slides in view at once; fractional shows a peek of the next one. "auto": each slide is as wide as its content or your CSS.
   * @default 1
   */
  perView?: number | "auto";
  /** Space between slides in px. Left out, the --ts-carousel-gap variable (16px). */
  gap?: number;
  /**
   * Where the landing slide sits in the view. Without loop, "start" stops at the last full view; "center" centres every slide, the first and last too.
   * @default "start"
   */
  align?: "start" | "center";
  /**
   * Go round, with no cloned slides. Needs the slides together to be wider than the view plus the widest slide; below that it does not loop.
   * @default false
   */
  loop?: boolean;
  /**
   * The most slides one release can pass, counted from where the drag began.
   * @default 3
   */
  maxFlick?: number;
  /**
   * Previous and next buttons (the kit's Button).
   * @default true
   */
  arrows?: boolean;
  /**
   * One dot per landing, the current one marked; with autoplay the current dot fills as the time passes.
   * @default true
   */
  dots?: boolean;
  /**
   * Milliseconds per slide, or false. Waits on hover, keyboard focus inside, a finger down, a hidden tab and off screen; stops for good when the reader moves the row; never under reduced motion.
   * @default false
   */
  autoplay?: number | false;
  /**
   * Drag, flick and the sideways trackpad swipe. false leaves arrows, dots and keys.
   * @default true
   */
  draggable?: boolean;
  /**
   * The kit's named spring each landing runs on (tokens.json motion.springs).
   * @default "settle"
   */
  spring?: "snappy" | "settle" | "soft" | "entrance" | "playful";
  /**
   * The region's accessible name ("Slides" when empty).
   * @default ""
   */
  label?: string;
  /**
   * Every fixed string: the role descriptions, button names, the dots' group, the keys hint, each slide's name ("{index} of {count}", read "3 of 7"), each dot's name and the live line ("Slide {index} of {count}"). The last three take {index} and {count}, or a function (index, count) as before. A Phrasebook on <Theme> sets them for every carousel.
   */
  labels?: { carousel?: string; slide?: string; name?: string; previous?: string; next?: string; pause?: string; play?: string; dots?: string; hint?: string; slideOf?: string | (((i: number, n: number) => string)); goTo?: string | (((i: number, n: number) => string)); announce?: string | (((i: number, n: number) => string)) };
  /**
   * The row does not move: no drag, wheel or keys; arrows, dots and Pause are disabled. What is in the slides still works.
   * @default false
   */
  disabled?: boolean;
  /**
   * With no children: Northwind's What's new, five release cards. Gallery only.
   * @default false
   */
  demo?: boolean;
  /**
   * The root element's tag.
   * @default "section"
   */
  as?: string;
  /** Class on the root. */
  className?: string;
  /** Style on the root (set the variables listed under styling here). */
  style?: React.CSSProperties;
  /**
   * The root element. It carries next(), prev() and goTo(i), which move the row like the arrows (quietly: no live line, autoplay keeps going).
   */
  ref?: React.Ref<HTMLElement & { next: (() => void); prev: (() => void); goTo: ((index: number) => void) }>;
}

/**
 * Carousel. Flat slides in a row that you drag, flick, swipe sideways on a trackpad or step through with arrows, dots and keys.
 * Docs: the \`usage\` field of components/carousel/meta.json.
 */
export declare function Carousel(props: CarouselProps): React.ReactElement | null;`,M={slug:"carousel",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"Its --ts-carousel-* variables now take effect from a class of yours or from an element around the carousel, as well as from style, and a value you set wins over `perView` and `gap`; the look is unchanged."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Its variables take the component's full name: --ts-car-gap, -per and -radius are now --ts-carousel-gap, -per and -radius, and the dots can be sized with --ts-carousel-dot-width and --ts-carousel-dot-height; the rest are private. `data-disabled` is written with no value, and the record lists these in a `styling` field. `labels` can be set for every carousel from a Phrasebook on <Theme>; the slide names take {index} and {count}, and functions still work."},{version:"0.1.0",date:"2026-11-25",kind:"added",summary:"First version of Carousel."}]},I=[],D=["accordion","separator","card"],L={slug:e,name:t,export:"Carousel",category:s,categoryName:n,subcategory:o,subcategoryName:a,level:r,platform:i,tier:l,added:d,lead:h,description:p,hint:c,usage:u,intents:g,states:w,keyboard:y,screenReader:m,controls:f,presets:b,props:k,exports:v,matrix:x,styling:S,demoProps:T,install:C,theming:P,usageSnippet:A,dependencies:W,files:R,typed:V,types:N,history:M,recipes:I,related:D};export{d as added,s as category,n as categoryName,f as controls,L as default,T as demoProps,W as dependencies,p as description,v as exports,R as files,c as hint,M as history,C as install,g as intents,y as keyboard,h as lead,r as level,x as matrix,t as name,i as platform,b as presets,k as props,I as recipes,D as related,m as screenReader,e as slug,w as states,S as styling,o as subcategory,a as subcategoryName,P as theming,l as tier,V as typed,N as types,u as usage,A as usageSnippet};
