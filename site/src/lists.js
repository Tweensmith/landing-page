// What the page names by hand from the kit and the docs, in plain data, so the build can hold it against them
// (checkLists in vite.config.js). When one of these falls behind, the build stops and says which; nothing here is
// checked in the visitor's browser, where a failed check left the whole page blank (2026-11-28 and 2026-11-30).
// The free set's row is not here: the build writes its loaders from each component's tier (virtual:free-set).

/** The free components that make up the working screen in the live section (sections/live/Screen.jsx). */
export const SPECIMEN_SLUGS = [
  "breadcrumbs", "avatar-group", "badge", "segmented-control", "stepper", "select",
  "switch", "text-field", "number-ticker", "button", "toast-stack",
];

/** The components "What your agent receives" walks through (sections/agent/States.jsx). */
export const STATE_SLUGS = ["button", "text-field", "copy-button", "checkbox", "otp-input"];

/** The menu's categories (src/menu.jsx): every free component is in one, and each has something free in it. */
export const CATEGORY_ROWS = [
  { id: "actions", icon: "zap", description: "Buttons, a copy button and an icon toolbar." },
  { id: "forms", icon: "edit", description: "Text entry, choices and pickers, with their error states." },
  { id: "feedback", icon: "bell", description: "Status, loading and messages." },
  { id: "overlays", icon: "window", description: "Dialogs, menus and popovers." },
  { id: "navigation", icon: "navigation", description: "Tabs, breadcrumbs and pagination." },
  { id: "display", icon: "layers", description: "Cards, avatars, accordion and number ticker." },
];

/** The Pro components the page itself is built with. The build stops if any other Pro component's source gets in. */
export const PRO_IN_USE = ["mega-menu", "footer", "cta-band",
  // the four apps in the Pro section (sections/pro/Showcase.jsx)
  "sidebar", "stat-card", "area-chart", "radial-gauge", "data-table", "activity-feed", "agent-steps", "chat-composer",
  "usage-billing", "plan-switcher", "invoice-list", "kanban",
  // and what those import themselves
  "delta-chip", "tool-call", "reasoning-fold", "approval-gate", "model-menu"];

/** The Docs panel, on the docs site's own map (docs/generated/site.json): its groups, page titles and paths. */
export const DOCS_MAP = [
  { heading: "Start", links: [
    { label: "Introduction", path: "/start/introduction" },
    { label: "Components", path: "/components" },
    { label: "Install", path: "/start/install" },
    { label: "Theme", path: "/start/theme" },
    { label: "First component", path: "/start/first-component" },
  ] },
  { heading: "Foundations", links: [
    { label: "Motion", path: "/foundations/motion" },
    { label: "Colour", path: "/foundations/colour" },
    { label: "Dark mode", path: "/foundations/dark-mode" },
    { label: "Type, space and radius", path: "/foundations/tokens" },
    { label: "Accessibility", path: "/foundations/accessibility" },
    { label: "Customising", path: "/foundations/customising" },
    { label: "Composition", path: "/foundations/composition" },
  ] },
  { heading: "Reference", links: [
    { label: "Recipes", path: "/recipes/sign-in" },
    { label: "Changelog", path: "/changelog" },
  ] },
];
/** Docs pages linked to from elsewhere in the menu and the footer. */
export const DOCS_OTHER = ["/agents", "/agents/mcp", ...["claude-code", "cursor", "codex", "opencode", "other"].map((t) => `/agents/mcp/${t}`)];
