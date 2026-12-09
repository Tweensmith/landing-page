const e="button-group",t="Button Group",o="actions",n="Actions",a="buttons",s="Buttons",r="primitive",i="web",l="free",d="2026-11-25",h="A set of actions that belong together (Save / Save and close; Reply, Forward, Archive; Previous / Next), drawn and behaving as one object that always fits where it is put.",u="When its row is too narrow, the trailing actions (lowest priority first) fold into one More button that opens the kit's Dropdown Menu with exactly those actions, decided by measuring before paint, so a narrow first paint never shows a wrapped or clipped row; when room returns they come back. An action that leaves closes into the More button and one that returns opens out of it on a named spring, the neighbours sliding by transform. Attached, it is one outline: outer corners follow the theme's button shape, inner corners are square, and there is exactly one hairline between neighbours whatever their variants; the seam beside a hovered or pressed button steps back, and the focused button's ring draws whole above its neighbours.",c="Drag the handle on the panel's edge (or focus it and use the arrow keys): the actions fold into More and come back as the room does.",p="Use for two to about eight actions that belong to one thing (a record, a view, a selection) and should read as one object. Not for choosing one option out of several (use Segmented Control: a group chooses nothing), not for a row of icon-only tools with tooltips and arrow-key movement (use Icon Toolbar), and not for one main action with alternatives under it (Split Button). Children are Buttons: `<ButtonGroup label=\"Message\"><Button>Reply</Button><Button>Forward</Button></ButtonGroup>`. The group's `size`, `variant` and `disabled` reach every Button that did not set its own (the child's own prop wins); a child's ref, handlers and aria-* are untouched. A DropdownMenu child gets a Button trigger in the group's style and, folded, becomes a submenu of More; a wrapper around one Button (a Tooltip) passes the defaults to that Button; any other child keeps its own look and takes its slot, seam and outline. `priority` (higher stays longer) and `menuLabel` (the menu text of an icon-only button) are read from a child and never reach the DOM. Folding needs a box: a horizontal group asks for its natural width and may shrink below it, so put it in a flex row (give it `flex: 0 1 auto`) or a block; two groups in one row share the room in proportion to their natural widths. `fullWidth` shares the row equally between the actions that show. A vertical group never folds. `overflow=\"none\"` keeps every action in the row and lets the group keep its natural width. Right to left mirrors corners, seams and the fold. Touch: every button is at least 44px tall on a touch screen, the More button at least 44px wide, and folded actions are rows of the menu, 44px on touch. Name the group with `label` (or aria-labelledby): it is required for an icon-only set and the group warns in development without one. Under reduced motion actions fold and return at once, in place; the seams still step back (a colour change). Print shows every action, none in a menu.",b=["group of related action buttons","toolbar of text buttons above a table that fits a narrow screen","save and save and close buttons joined together","previous and next buttons as one control","actions that collapse into a more menu when there is no room","joined buttons with one outline","reply forward archive actions in a row"],m=["default","hover","focus","active","disabled"],g=[{keys:"Tab / Shift+Tab",does:"Moves between the buttons in order: each is its own tab stop, and the More button is the last when actions are folded. The group takes no arrow keys."},{keys:"Enter / Space",does:"Presses the focused button; on More, opens the menu on its first item."},{keys:"ArrowDown / ArrowUp",does:"Opens the menu on its first or last item.",when:"on the More button"},{keys:"ArrowDown / ArrowUp / Home / End",does:"Moves between the folded actions; Enter or Space does what the button did and closes the menu.",when:"in the More menu"},{keys:"Escape",does:"Closes the menu and puts focus back on More.",when:"in the More menu"}],y='A group (role="group") named by `label`. Each action is announced as its own button. When actions are folded the last button is the More button, named "3 more actions" (from `labels.count`), a menu button that says whether it is expanded; its menu items carry each action\'s label, and a disabled action is a disabled item. An action that folds while it has focus hands focus to More, and takes it back when it returns, so focus is never lost to the page.',f=[{group:"Look",key:"attached",label:"Attached",type:"toggle",default:!0},{group:"Look",key:"variant",label:"Variant",type:"select",options:["primary","secondary","ghost","danger"],default:"secondary"},{group:"Look",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Layout",key:"orientation",label:"Orientation",type:"select",options:["horizontal","vertical"],default:"horizontal"},{group:"Layout",key:"fullWidth",label:"Full width",type:"toggle",default:!1},{group:"Layout",key:"overflow",label:"When there is no room",type:"select",options:["fold","none"],default:"fold"},{group:"Motion",key:"spring",label:"Spring",type:"select",options:["snappy","settle","soft","entrance","playful"],default:"snappy"},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],w={Apart:{attached:!1},Quiet:{variant:"ghost"}},v=[{key:"attached",control:{label:"Attached",group:"Look",kind:"toggle"},type:"boolean",default:!0,description:"Join the buttons into one outline with one hairline between neighbours. false: the same set with a gap (--ts-button-group-gap) and every button its own shape."},{key:"variant",control:{label:"Variant",group:"Look",kind:"select"},options:["primary","secondary","ghost","danger"],type:'"primary" | "secondary" | "ghost" | "danger"',default:"secondary",description:"The Button variant passed to every child that does not set its own, and the More button's. A child may use any Button variant."},{key:"size",control:{label:"Size",group:"Look",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md",description:"Passed to every Button that does not set its own, and to the More button."},{key:"orientation",control:{label:"Orientation",group:"Layout",kind:"select"},options:["horizontal","vertical"],type:'"horizontal" | "vertical"',default:"horizontal",description:"A vertical group stacks the actions, gives them one width and never folds."},{key:"fullWidth",control:{label:"Full width",group:"Layout",kind:"toggle"},type:"boolean",default:!1,description:"Fill the row and share it equally between the actions that show."},{key:"overflow",control:{label:"When there is no room",group:"Layout",kind:"select"},options:["fold","none"],type:'"fold" | "none"',default:"fold",description:"fold: trailing actions fold into More when the row is too narrow. none: every action stays in the row, at the group's natural width."},{key:"spring",control:{label:"Spring",group:"Motion",kind:"select"},options:["snappy","settle","soft","entrance","playful"],type:'"snappy" | "settle" | "soft" | "entrance" | "playful"',default:"snappy",description:"The kit's named spring that folding and returning move on."},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1,description:"Disables every Button that does not set its own `disabled`, and the More button."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"With no children: a Northwind schedule whose toolbar folds as its panel is narrowed by a handle. Gallery only."},{key:"children",type:"ReactNode",description:"The actions, in order: Buttons, a DropdownMenu, a wrapper around one Button (a Tooltip), or another element. A child may carry `priority` (number, higher stays in the row longest; default 0) and `menuLabel` (the text its menu item shows, for an icon-only button); both are read by the group and never reach the DOM."},{key:"label",type:"string",description:"The group's accessible name. Required for an icon-only set (or pass aria-labelledby); the group warns in development without one."},{key:"labels",type:"{ more?: string; count?: string | { one?: string; other?: string }; options?: string; action?: string }",description:'Every fixed string: `more` names the menu ("More"), `count` names the More button, with {n} for how many actions it holds ("{n} more actions"; a { one, other } pair picks by the count); `options` and `action` are the menu text of a Dropdown Menu or a Button that gives none ("Options", "Continue"). A Phrasebook on <Theme> sets them for every group.'},{key:"onFoldChange",type:"(count: number) => void",description:"Called with how many actions are in the menu, each time that number changes (not on a first measure that folds none)."},{key:"as",type:"string",description:"The root element's tag.",default:"div"},{key:"className",type:"string",description:"Class on the root element."},{key:"style",type:"React.CSSProperties",description:"Style on the root element (set the variables listed under styling here)."},{key:"ref",type:"Ref<HTMLDivElement>",description:"The root element."},{key:"...rest",type:"attributes",description:"Any other attribute (id, data-*, aria-labelledby, event handlers) goes to the root <div> (or the `as` tag)."}],k=[],x={variant:["primary","secondary","ghost","danger"],size:["sm","md","lg"]},B={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`; the `as` tag when it is set. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-disabled","`disabled` is on"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-orientation","`horizontal` `vertical`","never; horizontal by default"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-button-group-radius","`--ts-radius-button` (`--ts-radius-md` when the theme sets none)","The outer corners of the joined outline. Only with `attached`."],["--ts-button-group-line","`--ts-line`","The joined outline's edge. Only with `attached`."],["--ts-button-group-seam-line","`--ts-ink` at 16%","The hairline between two buttons that are not filled. Only with `attached`."],["--ts-button-group-seam-fill","`--ts-bg` at 58%","The seam between two filled buttons (primary, danger), the page showing through. Only with `attached`."],["--ts-button-group-gap","8px","Space between the buttons. Only with `attached` off."]]}]},M={demo:!0},T="npm i motion react react-dom   # React 18 or 19, motion >= 11",A="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",S=`import { Theme } from "./components/_shared/theme";
import { ButtonGroup } from "./components/button-group";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <ButtonGroup label="Invoice actions" onFoldChange={(n) => track("folded", n)}>
    <Button variant="primary" priority={2} onClick={send}>Send</Button>
    <Button onClick={duplicate}>Duplicate</Button>
    <Button onClick={download}>Download PDF</Button>
    <Button variant="danger" onClick={remove}>Delete</Button>
  </ButtonGroup>
</Theme>`,D=[],R=[{path:"button-group/index.jsx",bytes:42937},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624},{path:"button/index.jsx",bytes:16753},{path:"dropdown-menu/index.jsx",bytes:12249},{path:"_shared/overlay.jsx",bytes:20171},{path:"_shared/menu.jsx",bytes:14030},{path:"_shared/media.js",bytes:1103}],C=!0,z=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, data-*, aria-labelledby, event handlers) goes to the root <div> (or the \`as\` tag).
 */
export interface ButtonGroupProps extends Omit<React.ComponentPropsWithoutRef<"div">, "children" | "attached" | "orientation" | "size" | "variant" | "fullWidth" | "overflow" | "spring" | "label" | "labels" | "disabled" | "onFoldChange" | "demo" | "as" | "className" | "style" | "ref"> {
  /**
   * The actions, in order: Buttons, a DropdownMenu, a wrapper around one Button (a Tooltip), or another element. A child may carry \`priority\` (number, higher stays in the row longest; default 0) and \`menuLabel\` (the text its menu item shows, for an icon-only button); both are read by the group and never reach the DOM.
   */
  children?: React.ReactNode;
  /**
   * Join the buttons into one outline with one hairline between neighbours. false: the same set with a gap (--ts-button-group-gap) and every button its own shape.
   * @default true
   */
  attached?: boolean;
  /**
   * A vertical group stacks the actions, gives them one width and never folds.
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * Passed to every Button that does not set its own, and to the More button.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * The Button variant passed to every child that does not set its own, and the More button's. A child may use any Button variant.
   * @default "secondary"
   */
  variant?: "primary" | "secondary" | "ghost" | "danger";
  /**
   * Fill the row and share it equally between the actions that show.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * fold: trailing actions fold into More when the row is too narrow. none: every action stays in the row, at the group's natural width.
   * @default "fold"
   */
  overflow?: "fold" | "none";
  /**
   * The kit's named spring that folding and returning move on.
   * @default "snappy"
   */
  spring?: "snappy" | "settle" | "soft" | "entrance" | "playful";
  /**
   * The group's accessible name. Required for an icon-only set (or pass aria-labelledby); the group warns in development without one.
   */
  label?: string;
  /**
   * Every fixed string: \`more\` names the menu ("More"), \`count\` names the More button, with {n} for how many actions it holds ("{n} more actions"; a { one, other } pair picks by the count); \`options\` and \`action\` are the menu text of a Dropdown Menu or a Button that gives none ("Options", "Continue"). A Phrasebook on <Theme> sets them for every group.
   */
  labels?: { more?: string; count?: string | { one?: string; other?: string }; options?: string; action?: string };
  /**
   * Disables every Button that does not set its own \`disabled\`, and the More button.
   * @default false
   */
  disabled?: boolean;
  /**
   * Called with how many actions are in the menu, each time that number changes (not on a first measure that folds none).
   */
  onFoldChange?: ((count: number) => void);
  /**
   * With no children: a Northwind schedule whose toolbar folds as its panel is narrowed by a handle. Gallery only.
   * @default false
   */
  demo?: boolean;
  /**
   * The root element's tag.
   * @default "div"
   */
  as?: string;
  /** Class on the root element. */
  className?: string;
  /** Style on the root element (set the variables listed under styling here). */
  style?: React.CSSProperties;
  /** The root element. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Button Group. A set of actions that belong together (Save / Save and close; Reply, Forward, Archive; Previous / Next), drawn and behaving as one object that always fits where it is put.
 * Docs: the \`usage\` field of components/button-group/meta.json.
 */
export declare function ButtonGroup(props: ButtonGroupProps): React.ReactElement | null;`,j={slug:"button-group",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"In the gallery sample, the handle that resizes the panel takes a finger: its touch area is 45px wide (it was 36px, part of it past the screen's edge on a phone). The component itself did not change."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"Its --ts-button-group-* variables now take effect from a class of yours or from an element around the group, as well as from style; the look is unchanged."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:`With one folded action, the More button's name reads "1 more action"; it read "1 more actions".`},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Its variables take the component's full name: --ts-bgrp-gap, -line and -radius are now --ts-button-group-gap, -line and -radius, and the two seam colours can be set as --ts-button-group-seam-line and --ts-button-group-seam-fill; the rest are private. The root carries `data-disabled` while disabled, the record lists all of these in a `styling` field, and `labels` can be set for every group from a Phrasebook on <Theme>, with `options` and `action` for the menu's fallback names."},{version:"0.1.0",date:"2026-11-25",kind:"added",summary:"First version of Button Group: related actions drawn as one outline with one hairline between neighbours, folding the trailing ones into a More menu when the row is too narrow."}]},L=[],P=["icon-toolbar","segmented-control","button"],N={slug:e,name:t,export:"ButtonGroup",category:o,categoryName:n,subcategory:a,subcategoryName:s,level:r,platform:i,tier:l,added:d,lead:h,description:u,hint:c,usage:p,intents:b,states:m,keyboard:g,screenReader:y,controls:f,presets:w,props:v,exports:k,matrix:x,styling:B,demoProps:M,install:T,theming:A,usageSnippet:S,dependencies:D,files:R,typed:C,types:z,history:j,recipes:L,related:P};export{d as added,o as category,n as categoryName,f as controls,N as default,M as demoProps,D as dependencies,u as description,k as exports,R as files,c as hint,j as history,T as install,b as intents,g as keyboard,h as lead,r as level,x as matrix,t as name,i as platform,w as presets,v as props,L as recipes,P as related,y as screenReader,e as slug,m as states,B as styling,a as subcategory,s as subcategoryName,A as theming,l as tier,C as typed,z as types,p as usage,S as usageSnippet};
