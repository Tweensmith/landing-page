const e="list",t="List",n="display",s="Display",i="lists",a="Lists",o="primitive",r="web",l="free",d="2026-11-25",h="The plain list an app is made of: rows with a leading mark, a title, a line under it and something at the end, and its sibling, the description list of term and value pairs (an account's details, an order summary).",c="The row is the unit. A row with href or onPress is one target the size of the whole row, a real link or button, and a control in its trailing slot is a separate target beside it, never inside it. One highlight for the whole list glides on a named spring to the row under the pointer and to the row with keyboard focus; it appears in place, fades where it is when the pointer leaves, dips under a press, and the dividers it touches step back. The parts line up across rows without a table: every title starts on one line whether or not its row has a leading mark, and every meta ends on one line whether or not its row has a trailing control. Text in a row can still be selected by dragging.",p="Move the pointer down the crew: one highlight travels from row to row and the dividers beside it step back. Press a row to open that person; the On call switches work without opening the row. Tab through the rows and switches, Enter opens. Drag across a row to select its text.",u='Use for the everyday lists an app is made of: people, settings, files, recent items, search results, menus of destinations; and DescriptionList for details shown as term and value (an account, an order, a shipment) or a summary with a total. Not for rows that arrive live and keep their place as data changes (Arrivals), who-did-what feeds (Activity Feed), nested data (Tree View), records you sort by column (Data Table), or choosing one option from a set (Radio Group, Select). A list is not a listbox: there is no selection model and no arrow-key handling; every target is a Tab stop in order, so it works inside any page. Rows: pass ListRow children or `items` (row props with an `id`; the same markup). A row with `href` is a link and with `onPress` a button, and that link or button IS the row (leading, title, description, meta and `children` are inside it), so the browser\'s own behaviour holds: open in a new tab, copy link, Enter, and Space on a button. Anything in `trailing` (a Switch, a Button, a menu) sits beside the target over the row\'s end, so a press on it never presses the row and the row\'s highlight steps off while the pointer is on it. Never put an interactive element in a target row\'s `children`; put it in `trailing`. Parts line up because the list is one grid whose columns every row shares: the leading column is as wide as the widest leading mark and empty when no row has one, so titles start on one line; meta (a time, an amount, in tabular figures) ends on one line whether or not a row has a trailing control. `lines` truncates the title to 1 or 2 lines or lets it wrap. `dividers`: "inset" starts where the text starts, "full" runs edge to edge, "none"; there is one hairline between two rows and none at the ends, and the ones the highlight touches step back. `current` marks a row (aria-current) with a bar at its start; `disabled` on a row or the list. `ordered` makes an <ol> and numbers rows that have no leading mark. The highlight follows the latest of pointer and keyboard focus; `highlight={false}` turns it off (focus rings stay). Dragging across a row selects its text (the click that ends the drag does not press the row); a plain press presses it. The price of that: a link row cannot be dragged out as a link. Touch: rows are at least 44px on phones and touch screens; a finger that rests on a row lights it and lifting presses it; a finger that scrolls lights nothing. DescriptionList: `items` ({ term, value, hint?, total? }) or your own <dt>/<dd> children (put data-total on the last pair for a total line). The term column is as wide as the longest term up to 40% (--ts-description-list-term-share); values line up and wrap under their own start. When the list itself is narrower than `stackBelow` px (default 360; 0 never), each term stacks over its value; it measures its own width, not the window\'s. `align="between"` puts values at the end in tabular figures for a summary. It has no motion of its own.',m=["list of people with avatars and a switch on some rows","settings list where each row opens a page and some rows have a toggle","clickable list rows with a title, a subtitle and a time at the end","order summary with amounts aligned at the end and a total line","account details as label and value pairs","description list that stacks on a narrow container","list with a hover highlight that slides between rows"],g=["default","hover","active","focus","disabled"],w=[{keys:"Tab / Shift+Tab",does:"Moves through the rows that are targets and the controls in their trailing slots, in reading order. The highlight follows focus onto a row and steps off onto a trailing control."},{keys:"Enter",does:"Follows a link row or presses a button row."},{keys:"Space",does:"Presses a button row (on a link row it scrolls the page, as on any link)."}],y='A list (an ordered list with `ordered`) named by `label`, announced with its number of items; each row is a list item. A target row is a link or a button named by its title and described by its description and meta; aria-current="page" on a current link row, "true" on a current button row or plain row. Disabled rows are disabled buttons, or links with no href and aria-disabled. A trailing control is announced as itself, after its row. The highlight is hidden from assistive technology. DescriptionList is a <dl> named by `label`: terms and their definitions in order.',f=[{group:"Layout",key:"dividers",label:"Dividers",type:"select",options:["inset","full","none"],default:"inset"},{group:"Layout",key:"density",label:"Density",type:"select",options:["comfortable","compact"],default:"comfortable"},{group:"Layout",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Layout",key:"ordered",label:"Ordered",type:"toggle",default:!1},{group:"Motion",key:"highlight",label:"Travelling highlight",type:"toggle",default:!0},{group:"Motion",key:"spring",label:"Spring",type:"select",options:["snappy","settle","soft","entrance","playful"],default:"snappy"},{group:"Content",key:"label",label:"Label",type:"text",default:""},{group:"Content",key:"as",label:"Root element",type:"select",options:["div","nav","section","aside"],default:"div"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={Settings:{dividers:"full",density:"compact",size:"md"},Quiet:{dividers:"none",spring:"settle"}},k=[{key:"dividers",control:{label:"Dividers",group:"Layout",kind:"select"},options:["inset","full","none"],type:'"inset" | "full" | "none"',default:"inset",description:'Hairlines between rows: "inset" starts where the text starts (not under the leading mark), "full" runs edge to edge. Never before the first row or after the last; the ones beside the highlight step back.'},{key:"density",control:{label:"Density",group:"Layout",kind:"select"},options:["comfortable","compact"],type:'"comfortable" | "compact"',default:"comfortable",description:"Row height and padding."},{key:"size",control:{label:"Size",group:"Layout",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md",description:"Type size, padding and row height."},{key:"ordered",control:{label:"Ordered",group:"Layout",kind:"toggle"},type:"boolean",default:!1,description:"Render an <ol>; rows with no leading mark are numbered in the leading column."},{key:"highlight",control:{label:"Travelling highlight",group:"Motion",kind:"toggle"},type:"boolean",default:!0,description:"The one highlight that travels to the row under the pointer and the row with keyboard focus. Off: no highlight; focus rings stay."},{key:"spring",control:{label:"Spring",group:"Motion",kind:"select"},options:["snappy","settle","soft","entrance","playful"],type:'"snappy" | "settle" | "soft" | "entrance" | "playful"',default:"snappy",description:"The kit's named spring the highlight travels and dips on (tokens.json motion.springs)."},{key:"label",control:{label:"Label",group:"Content",kind:"text"},type:"string",default:"",description:"Accessible name of the list (and of the landmark when `as` is nav, section or aside)."},{key:"as",control:{label:"Root element",group:"Content",kind:"select"},options:["div","nav","section","aside"],type:'"div" | "nav" | "section" | "aside"',default:"div",description:"The wrapper element that holds the list and its highlight. nav, section or aside make it a landmark named by `label`."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Every row is disabled: no presses, no highlight. Trailing controls are yours to disable."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"With no rows: a depot's crew on shift with details and hours beside them. For the gallery and the docs: the sample page is a file of its own beside the component, which an install does not include, and without that file `demo` changes nothing (with no rows the list draws an empty list, as without `demo`)."},{key:"children",type:"ReactNode",description:"ListRow elements. Leave out and pass `items` instead."},{key:"items",type:'Array<{ id: string | number; leading?: ReactNode; title?: ReactNode; description?: ReactNode; meta?: ReactNode; trailing?: ReactNode; href?: string; target?: string; onPress?: (event: React.MouseEvent<HTMLButtonElement>) => void; current?: boolean; disabled?: boolean; lines?: number | "wrap" }>',description:"The rows as data: each item is a ListRow's props plus an `id` (its key). Renders the same markup as ListRow children; an item's data-* and aria-* keys go onto its <li>."},{key:"linkAs",type:"component",description:"The component rows with `href` render as (your router's link), in place of <a>, for every row that does not set its own. It receives href, target, rel, className, aria-* attributes, onClick, draggable and the row's content. Left out, the Theme's `link` setting, else <a>."},{key:"className",type:"string",description:"Class on the wrapper."},{key:"style",type:"React.CSSProperties",description:"Style on the wrapper; set the variables in its styling list here to tune the look."},{key:"ref",type:"Ref<HTMLElement>",description:"The wrapper element (it holds the highlight and the <ul> or <ol>)."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*, aria-*, event handlers) goes to the wrapper <div>."}],v=[{export:"ListRow",description:"One row of a List, an <li>. With `href` a link and with `onPress` a button, and that target is the whole row; `trailing` sits beside it, never inside it. Without either, plain content. Use it only inside a List.",props:[{key:"leading",type:"ReactNode",description:"The mark at the start: an Avatar, an icon, a number. Its column is shared by every row, so titles line up whether or not a row has one."},{key:"title",type:"ReactNode",description:"The row's title; it names a target row."},{key:"description",type:"ReactNode",description:'The line under the title (up to two lines unless `lines` is "wrap"); it describes a target row.'},{key:"meta",type:"ReactNode",description:"Short text at the end: a time, an amount. Right-aligned (start-aligned in right to left) in tabular figures; it describes a target row."},{key:"trailing",type:"ReactNode",description:"A control at the end (Switch, Button, menu): a separate target beside the row, never inside it."},{key:"children",type:"ReactNode",description:"Anything under the text (tags, a progress bar). Inside a target row it is part of the target, so nothing interactive."},{key:"href",type:"string",description:"Makes the row a link."},{key:"target",type:"string",description:'The link\'s target; "_blank" gets rel="noopener noreferrer" unless you pass `rel`.'},{key:"rel",type:"string",description:"The link's rel."},{key:"onPress",type:"(event: React.MouseEvent<HTMLButtonElement>) => void",description:"Makes the row a button (or runs before a link row's navigation, with the link's click). Not called by a press on the trailing control, nor by the click that ends a drag that selected text."},{key:"current",type:"boolean",description:"Marks the row as the current one: aria-current and a bar at its start.",default:!1},{key:"disabled",type:"boolean",description:"The row cannot be pressed or focused and gets no highlight.",default:!1},{key:"lines",type:'number | "wrap"',description:'How a long title shows: 1 (one line with an ellipsis), 2 (two lines), or "wrap" (wrapped in full).',default:1},{key:"linkAs",type:"component",description:"The component this row's link renders as (your router's link), in place of <a>. Left out, the List's `linkAs`, then the Theme's `link` setting, else <a>."},{key:"className",type:"string",description:"Class on the <li>."},{key:"style",type:"React.CSSProperties",description:"Style on the <li>."},{key:"ref",type:"Ref<HTMLLIElement>",description:"The <li>."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*) goes to the <li>."}],example:`<ListRow
  leading={<Avatar name="Ines Duarte" aria-hidden="true" />}
  title="Ines Duarte"
  description="Shift lead"
  meta="8 h"
  onPress={() => openPerson("ines")}
  trailing={<Switch size="sm" aria-label="On call: Ines Duarte" checked={onCall} onChange={setOnCall} />}
/>`},{export:"DescriptionList",description:"Term and value pairs in a real <dl>: an account's details, an order summary. The term column is as wide as the longest term up to 40% of the width, values line up and a long value wraps under its own start; narrower than `stackBelow` (its own width, not the window's) it stacks each term over its value. `align=\"between\"` puts values at the end in tabular figures; a `total` item is the last line of a summary. No motion of its own.",props:[{key:"items",type:"Array<{ id?: string | number; term: ReactNode; value: ReactNode; hint?: ReactNode; total?: boolean }>",description:"The pairs. `hint` is a small note under the term; `total` styles the pair as a summary's total line. An item's data-* and aria-* keys go onto its <dt>."},{key:"children",type:"ReactNode",description:"Your own <dt>/<dd> pairs (optionally each pair in a <div>) instead of `items`; data-total on a dt and its dd makes a total line."},{key:"align",type:'"start" | "between"',description:'"start": values start after the term column. "between": values sit at the end in tabular figures.',default:"start"},{key:"stackBelow",type:"number",description:"Width in px of the list itself below which each term stacks over its value. 0 never stacks.",default:360},{key:"dividers",type:'"full" | "none"',description:"A hairline between pairs, none before the first or after the last. A total line has its own rule either way.",default:"full"},{key:"density",type:'"comfortable" | "compact"',description:"Padding of each pair.",default:"comfortable"},{key:"size",type:'"sm" | "md" | "lg"',description:"Type size and spacing.",default:"md"},{key:"label",type:"string",description:"Accessible name of the <dl>.",default:""},{key:"className",type:"string",description:"Class on the <dl>."},{key:"style",type:"React.CSSProperties",description:"Style on the <dl>; the --ts-description-list-* variables in the styling list tune the look."},{key:"ref",type:"Ref<HTMLDListElement>",description:"The <dl>."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*, aria-*) goes to the <dl>."}],example:`<DescriptionList
  label="Order summary"
  align="between"
  items={[
    { term: "Subtotal", value: "€184.00" },
    { term: "Delivery", hint: "Lisbon, next day", value: "€6.50" },
    { term: "Total", value: "€190.50", total: true },
  ]}
/>`}],R={variant:null,size:["sm","md","lg"]},T={lead:"Unless a row says otherwise, the attributes are on the root, where your `className` lands. The root is `<div>`; the element `as` names (nav, section or aside); DescriptionList's root is its `<dl>`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","On","When"],rows:[["data-disabled","the root","`disabled` is on (every row disabled)"],["data-disabled","each row (its `<li>`)","the row's `disabled` is on, or the List's"],["data-current","each row (its `<li>`)","the row's `current` is on"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-size","`sm` `md` `lg`","never; md by default (also on DescriptionList's `<dl>`)"],["data-density","`comfortable` `compact`","never; comfortable by default (also on DescriptionList's `<dl>`)"],["data-dividers","`inset` `full` `none`","never; inset by default (DescriptionList: full or none, full by default)"],["data-align","`start` `between`","never on DescriptionList's `<dl>`; start by default"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-list-pad-x","12px (sm 10px, lg 16px)","Space at the start and end of every row"],["--ts-list-pad-y","11px (sm 8px, lg 14px; less when compact)","Space above and below a row's content"],["--ts-list-gap","12px (sm 10px, lg 14px)","Space between the leading mark, the text, the meta and the trailing control"],["--ts-list-row-height","56px (sm 44px, lg 68px; less when compact)","A row's least height (44px at least on phones and touch screens)"],["--ts-list-title-size","14.5px (sm 13.5px, lg the type scale's h5, 16px)","The title's font size"],["--ts-list-description-size","the type scale's small, 13px (sm 12.5px, lg the scale's body, 14px)","The description's font size"],["--ts-list-meta-size","13px (sm 12.5px, lg 14px)","The meta's font size, and an ordered list's numbers"],["--ts-list-divider","1px","The thickness of the hairline between rows"],["--ts-list-divider-line","`--ts-line`","The colour of the hairline between rows"],["--ts-list-marker-fill","`--ts-accent`","The bar that marks the current row. Only with `current`."],["--ts-list-highlight-fill","`--ts-ink`, drawn at 6.5% (7.5% in dark mode)","The travelling highlight's colour"],["--ts-list-highlight-radius","`--ts-radius-md`","The travelling highlight's corners (and the focus ring's)"],["--ts-list-dip","2px","How far the highlight draws in on each side under a press"],["--ts-description-list-term-share","40%","DescriptionList: the widest the term column grows, as a share of the width"],["--ts-description-list-gap","20px (sm 16px, lg 24px)","DescriptionList: space between a term and its value"],["--ts-description-list-pad-y","10px (sm 8px, lg 13px, compact 5px)","DescriptionList: space above and below each pair"],["--ts-description-list-term-size","13.5px (sm 12.5px, lg 15px)","DescriptionList: the term's font size"],["--ts-description-list-value-size","the type scale's body, 14px (sm the scale's small, 13px; lg its lead, 16px)","DescriptionList: the value's font size"],["--ts-description-list-hint-size","the type scale's caption, 12px (sm 11.5px, lg the scale's small, 13px)","DescriptionList: the hint's font size"],["--ts-description-list-total-size","16px (sm 14.5px, lg 19px)","DescriptionList: the total value's font size"],["--ts-description-list-divider","1px","DescriptionList: the thickness of the hairline between pairs and of the total's rule"],["--ts-description-list-divider-line","`--ts-line`","DescriptionList: the colour of the hairline between pairs"]]}]},L={demo:!0},x="npm i motion react react-dom   # React 18 or 19, motion >= 11",N="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",S=`import { Theme } from "./components/_shared/theme";
import { List, ListRow, DescriptionList } from "./components/list";
import { Avatar } from "./components/avatar";
import { Switch } from "./components/switch";

<Theme preset="tweensmith" mode="dark">
  <List label="On shift today" dividers="inset">
    <ListRow
      leading={<Avatar name="Ines Duarte" aria-hidden="true" />}
      title="Ines Duarte"
      description="Shift lead"
      meta="8 h"
      onPress={() => setOpen("ines")}
      trailing={<Switch size="sm" aria-label="On call: Ines Duarte" checked={onCall} onChange={setOnCall} />}
    />
    <ListRow title="Rota for next week" description="Published Friday" href="/rota/next" />
    <ListRow title="Depot address" description="Rua do Porto 14, Lisbon" />
  </List>
  
  <DescriptionList
    label="Hours this week"
    align="between"
    items={[
      { term: "Hours worked", value: "42.5 h" },
      { term: "Overtime", value: "2.5 h" },
      { term: "Paid hours", value: "43.8 h", total: true },
    ]}
  />
</Theme>`,A=[],D=[{path:"list/index.jsx",bytes:38794},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268}],z=!0,P=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, data-*, aria-*, event handlers) goes to the wrapper <div>.
 */
export interface ListProps extends Omit<React.ComponentPropsWithoutRef<"div">, "children" | "items" | "ordered" | "dividers" | "density" | "size" | "highlight" | "spring" | "label" | "disabled" | "linkAs" | "demo" | "as" | "className" | "style" | "ref"> {
  /** ListRow elements. Leave out and pass \`items\` instead. */
  children?: React.ReactNode;
  /**
   * The rows as data: each item is a ListRow's props plus an \`id\` (its key). Renders the same markup as ListRow children; an item's data-* and aria-* keys go onto its <li>.
   */
  items?: Array<{ id: string | number; leading?: React.ReactNode; title?: React.ReactNode; description?: React.ReactNode; meta?: React.ReactNode; trailing?: React.ReactNode; href?: string; target?: string; onPress?: ((event: React.MouseEvent<HTMLButtonElement>) => void); current?: boolean; disabled?: boolean; lines?: number | "wrap" }>;
  /**
   * Render an <ol>; rows with no leading mark are numbered in the leading column.
   * @default false
   */
  ordered?: boolean;
  /**
   * Hairlines between rows: "inset" starts where the text starts (not under the leading mark), "full" runs edge to edge. Never before the first row or after the last; the ones beside the highlight step back.
   * @default "inset"
   */
  dividers?: "inset" | "full" | "none";
  /**
   * Row height and padding.
   * @default "comfortable"
   */
  density?: "comfortable" | "compact";
  /**
   * Type size, padding and row height.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * The one highlight that travels to the row under the pointer and the row with keyboard focus. Off: no highlight; focus rings stay.
   * @default true
   */
  highlight?: boolean;
  /**
   * The kit's named spring the highlight travels and dips on (tokens.json motion.springs).
   * @default "snappy"
   */
  spring?: "snappy" | "settle" | "soft" | "entrance" | "playful";
  /**
   * Accessible name of the list (and of the landmark when \`as\` is nav, section or aside).
   * @default ""
   */
  label?: string;
  /**
   * Every row is disabled: no presses, no highlight. Trailing controls are yours to disable.
   * @default false
   */
  disabled?: boolean;
  /**
   * The component rows with \`href\` render as (your router's link), in place of <a>, for every row that does not set its own. It receives href, target, rel, className, aria-* attributes, onClick, draggable and the row's content. Left out, the Theme's \`link\` setting, else <a>.
   */
  linkAs?: React.ElementType;
  /**
   * With no rows: a depot's crew on shift with details and hours beside them. For the gallery and the docs: the sample page is a file of its own beside the component, which an install does not include, and without that file \`demo\` changes nothing (with no rows the list draws an empty list, as without \`demo\`).
   * @default false
   */
  demo?: boolean;
  /**
   * The wrapper element that holds the list and its highlight. nav, section or aside make it a landmark named by \`label\`.
   * @default "div"
   */
  as?: "div" | "nav" | "section" | "aside";
  /** Class on the wrapper. */
  className?: string;
  /** Style on the wrapper; set the variables in its styling list here to tune the look. */
  style?: React.CSSProperties;
  /** The wrapper element (it holds the highlight and the <ul> or <ol>). */
  ref?: React.Ref<HTMLElement>;
}

/**
 * List. The plain list an app is made of: rows with a leading mark, a title, a line under it and something at the end, and its sibling, the description list of term and value pairs (an account's details, an order summary).
 * Docs: the \`usage\` field of components/list/meta.json.
 */
export declare function List(props: ListProps): React.ReactElement | null;

/** Other attributes: Any other attribute (id, data-*) goes to the <li>. */
export interface ListRowProps extends Omit<React.ComponentPropsWithoutRef<"li">, "leading" | "title" | "description" | "meta" | "trailing" | "children" | "href" | "target" | "rel" | "onPress" | "current" | "disabled" | "lines" | "linkAs" | "className" | "style" | "ref"> {
  /**
   * The mark at the start: an Avatar, an icon, a number. Its column is shared by every row, so titles line up whether or not a row has one.
   */
  leading?: React.ReactNode;
  /** The row's title; it names a target row. */
  title?: React.ReactNode;
  /** The line under the title (up to two lines unless \`lines\` is "wrap"); it describes a target row. */
  description?: React.ReactNode;
  /**
   * Short text at the end: a time, an amount. Right-aligned (start-aligned in right to left) in tabular figures; it describes a target row.
   */
  meta?: React.ReactNode;
  /** A control at the end (Switch, Button, menu): a separate target beside the row, never inside it. */
  trailing?: React.ReactNode;
  /**
   * Anything under the text (tags, a progress bar). Inside a target row it is part of the target, so nothing interactive.
   */
  children?: React.ReactNode;
  /** Makes the row a link. */
  href?: string;
  /** The link's target; "_blank" gets rel="noopener noreferrer" unless you pass \`rel\`. */
  target?: string;
  /** The link's rel. */
  rel?: string;
  /**
   * Makes the row a button (or runs before a link row's navigation, with the link's click). Not called by a press on the trailing control, nor by the click that ends a drag that selected text.
   */
  onPress?: ((event: React.MouseEvent<HTMLButtonElement>) => void);
  /**
   * Marks the row as the current one: aria-current and a bar at its start.
   * @default false
   */
  current?: boolean;
  /**
   * The row cannot be pressed or focused and gets no highlight.
   * @default false
   */
  disabled?: boolean;
  /**
   * How a long title shows: 1 (one line with an ellipsis), 2 (two lines), or "wrap" (wrapped in full).
   * @default 1
   */
  lines?: number | "wrap";
  /**
   * The component this row's link renders as (your router's link), in place of <a>. Left out, the List's \`linkAs\`, then the Theme's \`link\` setting, else <a>.
   */
  linkAs?: React.ElementType;
  /** Class on the <li>. */
  className?: string;
  /** Style on the <li>. */
  style?: React.CSSProperties;
  /** The <li>. */
  ref?: React.Ref<HTMLLIElement>;
}

/**
 * One row of a List, an <li>. With \`href\` a link and with \`onPress\` a button, and that target is the whole row; \`trailing\` sits beside it, never inside it. Without either, plain content. Use it only inside a List.
 */
export declare function ListRow(props: ListRowProps): React.ReactElement | null;

/** Other attributes: Any other attribute (id, data-*, aria-*) goes to the <dl>. */
export interface DescriptionListProps extends Omit<React.ComponentPropsWithoutRef<"dl">, "items" | "children" | "align" | "stackBelow" | "dividers" | "density" | "size" | "label" | "className" | "style" | "ref"> {
  /**
   * The pairs. \`hint\` is a small note under the term; \`total\` styles the pair as a summary's total line. An item's data-* and aria-* keys go onto its <dt>.
   */
  items?: Array<{ id?: string | number; term: React.ReactNode; value: React.ReactNode; hint?: React.ReactNode; total?: boolean }>;
  /**
   * Your own <dt>/<dd> pairs (optionally each pair in a <div>) instead of \`items\`; data-total on a dt and its dd makes a total line.
   */
  children?: React.ReactNode;
  /**
   * "start": values start after the term column. "between": values sit at the end in tabular figures.
   * @default "start"
   */
  align?: "start" | "between";
  /**
   * Width in px of the list itself below which each term stacks over its value. 0 never stacks.
   * @default 360
   */
  stackBelow?: number;
  /**
   * A hairline between pairs, none before the first or after the last. A total line has its own rule either way.
   * @default "full"
   */
  dividers?: "full" | "none";
  /**
   * Padding of each pair.
   * @default "comfortable"
   */
  density?: "comfortable" | "compact";
  /**
   * Type size and spacing.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Accessible name of the <dl>.
   * @default ""
   */
  label?: string;
  /** Class on the <dl>. */
  className?: string;
  /** Style on the <dl>; the --ts-description-list-* variables in the styling list tune the look. */
  style?: React.CSSProperties;
  /** The <dl>. */
  ref?: React.Ref<HTMLDListElement>;
}

/**
 * Term and value pairs in a real <dl>: an account's details, an order summary. The term column is as wide as the longest term up to 40% of the width, values line up and a long value wraps under its own start; narrower than \`stackBelow\` (its own width, not the window's) it stacks each term over its value. \`align="between"\` puts values at the end in tabular figures; a \`total\` item is the last line of a summary. No motion of its own.
 */
export declare function DescriptionList(props: DescriptionListProps): React.ReactElement | null;`,C={slug:"list",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The depot crew page the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Avatar, Switch or Badge, so installing List brings none of them along; what you put in a row is still yours to import. With `demo` and no sample file the list draws from its props. One rule is written with its element: the one that gives back the pointer to what sits in a row's trailing slot tied with Switch's own rule on its input, and won only because List used to load Switch first; it now wins in either order, and a disabled control in the slot stays off as before. The list itself and the gallery's sample are unchanged."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onPress`'s event, on ListRow and in `items`, as React's own, `React.MouseEvent<HTMLButtonElement>`, and says that on a link row it is the link's click. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"The --ts-list-* and --ts-description-list-* variables now take effect from a class of yours or from an element around the list, as well as from style, and a value you set wins at every size and density; the look is unchanged."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The side padding of a row is `--ts-list-pad-x` (it was `--ts-list-pad`), as the variable names agreed for the kit read."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Variables renamed to the kit's scheme, each listed in the record's new styling field: --ts-list-py, -row, -title, -desc, -meta, -divider-ink, -current-ink, -hl-ink and -hl-radius are --ts-list-pad-y, -row-height, -title-size, -description-size, -meta-size, -divider-line, -marker-fill, -highlight-fill and -highlight-radius; --ts-dlist-* is --ts-description-list-* (py is pad-y, term, value, hint and total end in -size, divider-ink is divider-line); the highlight's opacities and inset and the total's rule colour are private. The description and value sizes that sit on the type scale follow it."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Rows with href are drawn with `linkAs` (on the row or the List) or the Theme's link component when one is set; a row's data-current and data-disabled can no longer be replaced by an attribute of the same name passed to it; a DescriptionList item's data-* and aria-* keys reach its term."},{version:"0.1.0",date:"2026-11-25",kind:"added",summary:"First version of List, ListRow and DescriptionList: rows that are one honest target each, parts that line up across rows, one highlight that travels between rows, and a real description list."}]},M=[],E=["select","radio-group","switch"],O={slug:e,name:t,export:"List",category:n,categoryName:s,subcategory:i,subcategoryName:a,level:o,platform:r,tier:l,added:d,lead:h,description:c,hint:p,usage:u,intents:m,states:g,keyboard:w,screenReader:y,controls:f,presets:b,props:k,exports:v,matrix:R,styling:T,demoProps:L,install:x,theming:N,usageSnippet:S,dependencies:A,files:D,typed:z,types:P,history:C,recipes:M,related:E};export{d as added,n as category,s as categoryName,f as controls,O as default,L as demoProps,A as dependencies,c as description,v as exports,D as files,p as hint,C as history,x as install,m as intents,w as keyboard,h as lead,o as level,R as matrix,t as name,r as platform,b as presets,k as props,M as recipes,E as related,y as screenReader,e as slug,g as states,T as styling,i as subcategory,a as subcategoryName,N as theming,l as tier,z as typed,P as types,u as usage,S as usageSnippet};
