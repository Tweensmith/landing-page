const e="card",t="Card",n="display",o="Display",a="containers",i="Containers",r="primitive",s="web",d="free",l="2026-11-22",c="The general surface: a titled card or panel for a block of anything (a settings section, an order summary, a sign-in panel, a feed).",h="Title, description, eyebrow, icon tile, header actions, media (above or beside), a body and a footer bar, all as props; CardHeader, CardBody, CardFooter and CardSection (a body slice divided by a rule) as named exports for richer layouts. Four surfaces (card, outline, plain, sunken), an accent tone for the one thing to do, comfortable or compact padding that follows the card's own width. With href or onClick the whole card is one link or button: it lifts on hover, gives under the press and nudges its arrow, while buttons inside stay clickable. collapsible folds the body on a height spring. Parts settle in once on first view.",p="Turn on Sample content, then hover the Billing card (it lifts, its arrow nudges) and open Danger zone.",u='Use for any titled block on a screen: a settings section, an order summary, a sign-in panel, a dashboard or feed panel, a profile block. Pass `title` (it labels the region; set its level with `titleAs`, h3 by default), then `description`, `eyebrow`, `icon` (a kit icon name or a node), `actions` (buttons or a menu at the header\'s end), `children` for the body and `footer` for a bar under a hairline (`footerAlign` end, start or between). `media` puts an image above the header, or beside it with `layout="side"` (it stacks again on a narrow card); `mediaRatio` such as "16/9" fixes its shape. Put several body slices in `CardSection` (its own `title`, `description`, `actions` and a rule above every section after the first): settings rows are `<CardSection title description actions={<Switch showRow={false} aria-label=… />} />`. `flush` lets a table or list run edge to edge under the header. `surface`: card (default), outline, plain (structure only, no padding: for a card inside a card) or sunken (a well); `tone="accent"` outlines the one card that says begin here. `density="compact"` for tighter panels. Make the whole card one target with `href` (a link: middle-click and modifier-click open a new tab) or `onClick` (a button; with `selected` it is a toggle and says so); buttons and links inside stay clickable on their own. `collapsible` turns the header into a button that folds the body and footer (`open` / `defaultOpen` / `onOpenChange(open, event)`); a card is pressable or collapsible, not both (collapsible wins). A card with no visible title takes `aria-label`, which also names its link, button or toggle. Set `loading` while you fetch (bars in the body, the header stays) and `disabled` to dim it and make its link, button or fold inert. For anything richer, pass `CardHeader`, `CardBody` (`flush`) and `CardFooter` (`align`) as children instead of the props; the card still folds, links and arrives the same way. Not for: a figure with a trend (Stat Card), a set of options to choose from (Choice Cards), a file or generated output (Artifact Card), a message about the page\'s state (Alert Banner).',f=["card panel with a title, body and footer","settings section card with rows divided by rules","clickable card that links to a page","collapsible card that folds its content","order summary panel with a total in the footer","content card with an image on top"],g=["default","hover","focus","selected","loading","open"],b=[{keys:"Tab",does:"Stops on the card's link or button (its title), then on each control inside the card in turn; a folded body is skipped."},{keys:"Enter",does:"Follows the card's link, or presses the card's button.",when:"the card has href or onClick"},{keys:"Space",does:"Presses the card's button; a selectable card toggles selected.",when:"the card has onClick and no href"},{keys:"Enter / Space",does:"Opens or folds the body.",when:"collapsible, on the header"}],y="A titled card is a region named by its title (`title`, or `aria-label`). A pressable card is one link or button named by the title and described by `description`; a selected link card is marked current and a selectable button card says pressed or not pressed. A collapsible header is a button that says expanded or collapsed, and a loading card is busy with a status that reads `loadingLabel`.",m=[{group:"Content",key:"title",label:"Title",type:"text",default:""},{group:"Content",key:"description",label:"Description",type:"text",default:""},{group:"Content",key:"eyebrow",label:"Eyebrow",type:"text",default:""},{group:"Look",key:"surface",label:"Surface",type:"select",options:["card","outline","plain","sunken"],default:"card"},{group:"Look",key:"tone",label:"Tone",type:"select",options:["neutral","accent"],default:"neutral"},{group:"Look",key:"density",label:"Density",type:"select",options:["comfortable","compact"],default:"comfortable"},{group:"Layout",key:"layout",label:"Media placement (your media)",type:"select",options:["stack","side"],default:"stack"},{group:"Layout",key:"footerAlign",label:"Footer align",type:"select",options:["end","start","between"],default:"end"},{group:"Layout",key:"flush",label:"Flush body",type:"toggle",default:!1},{group:"Layout",key:"maxWidth",label:"Max width (0 = none)",type:"range",min:0,max:960,step:10,default:0},{group:"Layout",key:"fullWidth",label:"Full width",type:"toggle",default:!1},{group:"Behaviour",key:"collapsible",label:"Collapsible",type:"toggle",default:!1},{group:"Behaviour",key:"defaultOpen",label:"Open at first",type:"toggle",default:!0},{group:"Motion",key:"appear",label:"Arrive on first view",type:"toggle",default:!0},{group:"State",key:"loading",label:"Loading",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],k={"Compact outline":{surface:"outline",density:"compact"},"Begin here":{tone:"accent"},Well:{surface:"sunken"}},w=[{key:"title",control:{label:"Title",group:"Content",kind:"text"},type:"node",default:"",description:"The heading. Labels the card's region, and is the text of the card's link or button when it is pressable or collapsible."},{key:"description",control:{label:"Description",group:"Content",kind:"text"},type:"node",default:"",description:"A muted line under the title. Also describes the card's link, button or fold toggle."},{key:"eyebrow",control:{label:"Eyebrow",group:"Content",kind:"text"},type:"node",default:"",description:'A small mono uppercase label above the title ("Billing").'},{key:"surface",control:{label:"Surface",group:"Look",kind:"select"},options:["card","outline","plain","sunken"],type:'"card" | "outline" | "plain" | "sunken"',default:"card",description:"card: the surface colour with a hairline. outline: hairline only. plain: no surface and no padding, the structure only (a card inside a card). sunken: the second surface colour, no line (a well)."},{key:"tone",control:{label:"Tone",group:"Look",kind:"select"},options:["neutral","accent"],type:'"neutral" | "accent"',default:"neutral",description:"accent outlines the card in the accent at reduced strength: the one thing to do on a screen."},{key:"density",control:{label:"Density",group:"Look",kind:"select"},options:["comfortable","compact"],type:'"comfortable" | "compact"',default:"comfortable",description:"Padding: 24px (16px when the card is under 440px wide), or 16px (12px)."},{key:"layout",control:{label:"Media placement (your media)",group:"Layout",kind:"select"},options:["stack","side"],type:'"stack" | "side"',default:"stack",description:"Media above the header, or beside header and body. Side stacks again when the card is under 480px wide."},{key:"footerAlign",control:{label:"Footer align",group:"Layout",kind:"select"},options:["end","start","between"],type:'"end" | "start" | "between"',default:"end",description:"How the footer's items sit in the bar."},{key:"flush",control:{label:"Flush body",group:"Layout",kind:"toggle"},type:"boolean",default:!1,description:"The body drops its side and bottom padding so a table or a list runs edge to edge; header and footer keep theirs."},{key:"maxWidth",control:{label:"Max width (0 = none)",group:"Layout",kind:"range"},range:{min:0,max:960,step:10},type:"number | string",default:0,description:"Caps the width (px or a CSS length). 0: none; the card fills its container."},{key:"fullWidth",control:{label:"Full width",group:"Layout",kind:"toggle"},type:"boolean",default:!1,description:"Ignore maxWidth and fill the container."},{key:"collapsible",control:{label:"Collapsible",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1,description:"The header becomes a button with a turning chevron that folds the body and footer. Takes precedence over href / onClick."},{key:"defaultOpen",control:{label:"Open at first",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0,description:"Starting open state when uncontrolled."},{key:"appear",control:{label:"Arrive on first view",group:"Motion",kind:"toggle"},type:"boolean",default:!0,description:"Parts settle in once on first view (under 400ms). Never on re-render, after server rendering, when the card mounts scrolled past, or under reduced motion."},{key:"loading",control:{label:"Loading",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Keeps the header and footer and shows skeleton bars in the body (aria-busy)."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Dims the card and makes its link, button or fold toggle inert. Controls you put inside are yours to disable."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"icon",type:"string | node",description:"A kit icon name or a node, drawn in a tile before the title."},{key:"actions",type:"node",description:"Buttons, a menu trigger or a badge at the header's end. They wrap under the title on a narrow card and stay clickable on a pressable card."},{key:"media",type:"node",description:'An image, video or drawing, full bleed above the header (or beside it with layout="side"). An <img> inside is cropped to cover.'},{key:"mediaRatio",type:"string | number",description:'Aspect ratio of the media box ("16/9", 1.5). Without it the media keeps its own height.'},{key:"children",type:"node",description:"The body. Or CardHeader / CardBody / CardFooter parts, which replace the header, body and footer props."},{key:"footer",type:"node",description:"Content of the footer bar under a hairline: actions, a total, a note."},{key:"href",type:"string",description:"Makes the whole card one link. Middle-click and modifier-click open a new tab as any link does."},{key:"target",type:"string",description:'Link target with href. _blank shows an external mark and adds rel="noopener noreferrer".'},{key:"rel",type:"string",description:"Link rel with href."},{key:"linkAs",type:"component",description:"The component the card's link is drawn with when it has `href`: a router's link, which takes href, target, rel, className, aria-* and event handlers. Defaults to the Theme's `link` setting, else <a>."},{key:"onClick",type:"(event: React.MouseEvent<HTMLButtonElement>) => void",description:"(event) => void. With href it runs on the link's click (preventDefault for client routing) and the event is the link's; alone it makes the whole card one button."},{key:"selected",type:"boolean",description:"Draws the chosen state (an accent ring and a check). Pass true or false on an onClick card and it is a toggle button (aria-pressed); leave it out and the card is a plain button. On a link, true sets aria-current."},{key:"open",type:"boolean",description:"Controlled open state of a collapsible card."},{key:"onOpenChange",type:"(open: boolean, event: React.MouseEvent<HTMLButtonElement>) => void",description:"(open, event) => void when the header is pressed."},{key:"loadingLabel",type:"string",description:"What a screen reader hears while loading. A Phrasebook on <Theme> sets it for every card (key `loading`).",default:"Loading"},{key:"as",type:"string",description:'The root element. Default "section" when there is a title (a region named by it), else "div". Use "article" or "li" where that fits.',default:"section | div"},{key:"titleAs",type:'"h2" | "h3" | "h4"',description:"Heading level of the title; the caller sets it to fit the page outline.",default:"h3"},{key:"ref",type:"Ref<HTMLElement>",description:"The root element."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root: a <div>, a <section> when the card has a title, or the tag given in `as`. className and style are merged with the component's own."}],v=[{export:"CardHeader",description:"The header row on its own: icon tile, eyebrow, title, description and actions, plus the card's arrow or chevron. Inside a pressable or collapsible Card its title becomes the link, button or fold toggle.",props:[{key:"title",type:"node",description:"The heading; names the card's region."},{key:"description",type:"node",description:"A muted line under the title."},{key:"eyebrow",type:"node",description:"Small label above the title."},{key:"icon",type:"string | node",description:"Kit icon name or node in a tile."},{key:"actions",type:"node",description:"Controls at the header's end."},{key:"titleAs",type:"string",description:"Heading element.",default:"h3"},{key:"children",type:"node",description:"Extra content at the end of the row."},{key:"ref",type:"Ref<HTMLDivElement>",description:"The header <div>."}],example:'<CardHeader icon="users" title="Members" description="12 of 15 seats used" actions={<Button size="sm" variant="secondary" label="Invite" />} />'},{export:"CardBody",description:"The body. Shows the card's skeleton while the Card is loading.",props:[{key:"flush",type:"boolean",description:"No side or bottom padding: a table or list runs edge to edge.",default:!1},{key:"children",type:"node",description:"The content."},{key:"ref",type:"Ref<HTMLDivElement>",description:"The body <div>."}],example:"<CardBody flush><table>…</table></CardBody>"},{export:"CardFooter",description:"The footer bar under a hairline.",props:[{key:"align",type:'"end" | "start" | "between"',description:"How the items sit.",default:"end"},{key:"children",type:"node",description:"Actions, a total, a note."},{key:"ref",type:"Ref<HTMLDivElement>",description:"The footer <div>."}],example:'<CardFooter align="between"><span>Total</span><strong>{total}</strong></CardFooter>'},{export:"CardSection",description:"A slice of the body with an optional title, description and actions, and a full-width rule above every section after the first. A settings row is a section whose actions hold the control.",props:[{key:"title",type:"node",description:"Section heading; names it as a group."},{key:"description",type:"node",description:"A muted line under the title."},{key:"actions",type:"node",description:"A control at the row's end (a Switch, a Button)."},{key:"titleAs",type:"string",description:"Heading element.",default:"h4"},{key:"children",type:"node",description:"Content under the head."},{key:"ref",type:"Ref<HTMLDivElement>",description:"The section <div>."}],example:'<CardSection title="Email digest" description="Mondays at 9:00" actions={<Switch showRow={false} aria-label="Email digest" checked={digest} onChange={setDigest} />} />'}],C={variant:null,size:null},R={lead:"The attributes are on the root, where your `className` lands. The root is `<section>`; a div when the card has no title, or the tag given in `as`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-selected","`selected` is on"],["data-loading","`loading` is on: skeleton bars in the body"],["data-open","a collapsible card is open"],["data-disabled","`disabled` is on"]]}]},T={demo:!0},x="npm i motion react react-dom   # React 18 or 19, motion >= 11",A="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",S=`import { Theme } from "./components/_shared/theme";
import { Card, CardHeader, CardBody, CardFooter, CardSection } from "./components/card";
import { Button } from "./components/button";
import { Switch } from "./components/switch";
import { Pagination } from "./components/pagination";

<Theme preset="tweensmith" mode="dark">
  {/* a settings block: two rows divided by a rule, Save in the footer */}
  <Card title="Notifications" description="Where we reach you about orders." titleAs="h2"
    footer={<Button size="sm" label="Save" loading={saving} onClick={save} />}>
    <CardSection title="Order emails" description="A receipt and shipping updates."
      actions={<Switch showRow={false} aria-label="Order emails" checked={emails} onChange={setEmails} />} />
    <CardSection title="Text messages" description="Only when a courier is on the way."
      actions={<Switch showRow={false} aria-label="Text messages" checked={sms} onChange={setSms} />} />
  </Card>
  
  {/* the whole card is one link; the Pause button inside still works on its own */}
  <Card icon="calendar" eyebrow="Subscription" title="Coffee, every 2 weeks" description={\`Next box \${nextDate}\`}
    href="/subscriptions/42" actions={<Button size="sm" variant="ghost" label="Pause" onClick={pause} />} />
  
  {/* folds; the parent owns the state */}
  <Card title="Delivery notes" collapsible open={notesOpen} onOpenChange={setNotesOpen}>{notes}</Card>
  
  {/* parts form, for a custom header and a table that runs edge to edge */}
  <Card>
    <CardHeader title="Invoices" actions={<Button size="sm" variant="secondary" label="Export" />} />
    <CardBody flush><table>…</table></CardBody>
    <CardFooter align="between"><span>{count} invoices</span><Pagination total={count} page={page} onPageChange={setPage} /></CardFooter>
  </Card>
</Theme>`,L=[],N=[{path:"card/index.jsx",bytes:36608},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624}],B=!0,E=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root: a <div>, a <section> when the card has a title, or the tag given in \`as\`. className and style are merged with the component's own.
 */
export interface CardProps extends Omit<React.ComponentPropsWithoutRef<"div">, "title" | "description" | "eyebrow" | "icon" | "actions" | "media" | "mediaRatio" | "layout" | "children" | "footer" | "footerAlign" | "surface" | "tone" | "density" | "flush" | "href" | "target" | "rel" | "linkAs" | "onClick" | "selected" | "collapsible" | "open" | "defaultOpen" | "onOpenChange" | "loading" | "loadingLabel" | "disabled" | "appear" | "as" | "titleAs" | "maxWidth" | "fullWidth" | "ref" | "demo"> {
  /**
   * The heading. Labels the card's region, and is the text of the card's link or button when it is pressable or collapsible.
   */
  title?: React.ReactNode;
  /** A muted line under the title. Also describes the card's link, button or fold toggle. */
  description?: React.ReactNode;
  /** A small mono uppercase label above the title ("Billing"). */
  eyebrow?: React.ReactNode;
  /** A kit icon name or a node, drawn in a tile before the title. */
  icon?: string | React.ReactNode;
  /**
   * Buttons, a menu trigger or a badge at the header's end. They wrap under the title on a narrow card and stay clickable on a pressable card.
   */
  actions?: React.ReactNode;
  /**
   * An image, video or drawing, full bleed above the header (or beside it with layout="side"). An <img> inside is cropped to cover.
   */
  media?: React.ReactNode;
  /** Aspect ratio of the media box ("16/9", 1.5). Without it the media keeps its own height. */
  mediaRatio?: string | number;
  /**
   * Media above the header, or beside header and body. Side stacks again when the card is under 480px wide.
   * @default "stack"
   */
  layout?: "stack" | "side";
  /**
   * The body. Or CardHeader / CardBody / CardFooter parts, which replace the header, body and footer props.
   */
  children?: React.ReactNode;
  /** Content of the footer bar under a hairline: actions, a total, a note. */
  footer?: React.ReactNode;
  /**
   * How the footer's items sit in the bar.
   * @default "end"
   */
  footerAlign?: "end" | "start" | "between";
  /**
   * card: the surface colour with a hairline. outline: hairline only. plain: no surface and no padding, the structure only (a card inside a card). sunken: the second surface colour, no line (a well).
   * @default "card"
   */
  surface?: "card" | "outline" | "plain" | "sunken";
  /**
   * accent outlines the card in the accent at reduced strength: the one thing to do on a screen.
   * @default "neutral"
   */
  tone?: "neutral" | "accent";
  /**
   * Padding: 24px (16px when the card is under 440px wide), or 16px (12px).
   * @default "comfortable"
   */
  density?: "comfortable" | "compact";
  /**
   * The body drops its side and bottom padding so a table or a list runs edge to edge; header and footer keep theirs.
   * @default false
   */
  flush?: boolean;
  /** Makes the whole card one link. Middle-click and modifier-click open a new tab as any link does. */
  href?: string;
  /** Link target with href. _blank shows an external mark and adds rel="noopener noreferrer". */
  target?: string;
  /** Link rel with href. */
  rel?: string;
  /**
   * The component the card's link is drawn with when it has \`href\`: a router's link, which takes href, target, rel, className, aria-* and event handlers. Defaults to the Theme's \`link\` setting, else <a>.
   */
  linkAs?: React.ElementType;
  /**
   * (event) => void. With href it runs on the link's click (preventDefault for client routing) and the event is the link's; alone it makes the whole card one button.
   */
  onClick?: ((event: React.MouseEvent<HTMLButtonElement>) => void);
  /**
   * Draws the chosen state (an accent ring and a check). Pass true or false on an onClick card and it is a toggle button (aria-pressed); leave it out and the card is a plain button. On a link, true sets aria-current.
   */
  selected?: boolean;
  /**
   * The header becomes a button with a turning chevron that folds the body and footer. Takes precedence over href / onClick.
   * @default false
   */
  collapsible?: boolean;
  /** Controlled open state of a collapsible card. */
  open?: boolean;
  /**
   * Starting open state when uncontrolled.
   * @default true
   */
  defaultOpen?: boolean;
  /** (open, event) => void when the header is pressed. */
  onOpenChange?: ((open: boolean, event: React.MouseEvent<HTMLButtonElement>) => void);
  /**
   * Keeps the header and footer and shows skeleton bars in the body (aria-busy).
   * @default false
   */
  loading?: boolean;
  /**
   * What a screen reader hears while loading. A Phrasebook on <Theme> sets it for every card (key \`loading\`).
   * @default "Loading"
   */
  loadingLabel?: string;
  /**
   * Dims the card and makes its link, button or fold toggle inert. Controls you put inside are yours to disable.
   * @default false
   */
  disabled?: boolean;
  /**
   * Parts settle in once on first view (under 400ms). Never on re-render, after server rendering, when the card mounts scrolled past, or under reduced motion.
   * @default true
   */
  appear?: boolean;
  /**
   * The root element. Default "section" when there is a title (a region named by it), else "div". Use "article" or "li" where that fits.
   * @default "section | div"
   */
  as?: string;
  /**
   * Heading level of the title; the caller sets it to fit the page outline.
   * @default "h3"
   */
  titleAs?: "h2" | "h3" | "h4";
  /**
   * Caps the width (px or a CSS length). 0: none; the card fills its container.
   * @default 0
   */
  maxWidth?: number | string;
  /**
   * Ignore maxWidth and fill the container.
   * @default false
   */
  fullWidth?: boolean;
  /** The root element. */
  ref?: React.Ref<HTMLElement>;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Card. The general surface: a titled card or panel for a block of anything (a settings section, an order summary, a sign-in panel, a feed).
 * Docs: the \`usage\` field of components/card/meta.json.
 */
export declare function Card(props: CardProps): React.ReactElement | null;

export interface CardHeaderProps {
  /** The heading; names the card's region. */
  title?: React.ReactNode;
  /** A muted line under the title. */
  description?: React.ReactNode;
  /** Small label above the title. */
  eyebrow?: React.ReactNode;
  /** Kit icon name or node in a tile. */
  icon?: string | React.ReactNode;
  /** Controls at the header's end. */
  actions?: React.ReactNode;
  /**
   * Heading element.
   * @default "h3"
   */
  titleAs?: string;
  /** Extra content at the end of the row. */
  children?: React.ReactNode;
  /** The header <div>. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * The header row on its own: icon tile, eyebrow, title, description and actions, plus the card's arrow or chevron. Inside a pressable or collapsible Card its title becomes the link, button or fold toggle.
 */
export declare function CardHeader(props: CardHeaderProps): React.ReactElement | null;

export interface CardBodyProps {
  /**
   * No side or bottom padding: a table or list runs edge to edge.
   * @default false
   */
  flush?: boolean;
  /** The content. */
  children?: React.ReactNode;
  /** The body <div>. */
  ref?: React.Ref<HTMLDivElement>;
}

/** The body. Shows the card's skeleton while the Card is loading. */
export declare function CardBody(props: CardBodyProps): React.ReactElement | null;

export interface CardFooterProps {
  /**
   * How the items sit.
   * @default "end"
   */
  align?: "end" | "start" | "between";
  /** Actions, a total, a note. */
  children?: React.ReactNode;
  /** The footer <div>. */
  ref?: React.Ref<HTMLDivElement>;
}

/** The footer bar under a hairline. */
export declare function CardFooter(props: CardFooterProps): React.ReactElement | null;

export interface CardSectionProps {
  /** Section heading; names it as a group. */
  title?: React.ReactNode;
  /** A muted line under the title. */
  description?: React.ReactNode;
  /** A control at the row's end (a Switch, a Button). */
  actions?: React.ReactNode;
  /**
   * Heading element.
   * @default "h4"
   */
  titleAs?: string;
  /** Content under the head. */
  children?: React.ReactNode;
  /** The section <div>. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * A slice of the body with an optional title, description and actions, and a full-width rule above every section after the first. A settings row is a section whose actions hold the control.
 */
export declare function CardSection(props: CardSectionProps): React.ReactElement | null;`,H={slug:"card",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The workspace settings column the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Button or Switch, so installing Card brings neither along; what you put in its slots is still yours to import. With `demo` and no sample file the card draws from its props. The card itself and the gallery's sample are unchanged."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the click event of `onClick` and `onOpenChange` as React's own, `React.MouseEvent<HTMLButtonElement>`, and says that with `href` it is the link's. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"New `linkAs`: a card with `href` can draw its link with your router's link (or the Theme's `link` setting). The root carries `data-selected`, `data-loading`, `data-open` and `data-disabled` while those states are on, listed in a new `styling` field. Titles and running text read the Theme's type scale, and the loading word can come from a Phrasebook. Nothing looks different with no settings."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the link card's arrow points and nudges toward the start of the line, header and section actions sit at the line's end, and side media keeps its rounded corners on the outer side."},{version:"0.1.0",date:"2026-11-22",kind:"added",summary:"First version of Card."}]},M=[],D=["choice-cards","alert-banner","separator"],P={slug:e,name:t,export:"Card",category:n,categoryName:o,subcategory:a,subcategoryName:i,level:r,platform:s,tier:d,added:l,lead:c,description:h,hint:p,usage:u,intents:f,states:g,keyboard:b,screenReader:y,controls:m,presets:k,props:w,exports:v,matrix:C,styling:R,demoProps:T,install:x,theming:A,usageSnippet:S,dependencies:L,files:N,typed:B,types:E,history:H,recipes:M,related:D};export{l as added,n as category,o as categoryName,m as controls,P as default,T as demoProps,L as dependencies,h as description,v as exports,N as files,p as hint,H as history,x as install,f as intents,b as keyboard,c as lead,r as level,C as matrix,t as name,s as platform,k as presets,w as props,M as recipes,D as related,y as screenReader,e as slug,g as states,R as styling,a as subcategory,i as subcategoryName,A as theming,d as tier,B as typed,E as types,u as usage,S as usageSnippet};
