import { categories } from "virtual:catalogue";
import { freeWeb } from "./lib/counts.js";
import { links, hrefFor, docsPage } from "./links.js";
import { CATEGORY_ROWS, DOCS_MAP } from "./lists.js";
import { showFree } from "./lib/showFree.js";
import { Icon } from "../../components/_shared/icons.jsx";
import { Art } from "../../components/_shared/art.jsx";

/*
 * The site's menu, in one place: the header's mega menu, the floating navbar's and the footer's columns all read
 * this (owner, 2026-11-23: a mega menu with "Product" first and the components under their categories, and more
 * footer columns). The menu is settled (owner, 2026-11-23); its wording is mine and not approved.
 *
 * What it links to outside the page is in links.js: the docs and llms.txt are on where they are served beside the
 * page. Until a destination is live its link goes to the "Get it" section, as every other link on the page does; no
 * address is guessed. The files in the repository are
 * addressed from the repository's own address once that exists (GitHub serves /blob/HEAD/<file> for any
 * repository, whatever its main branch is called).
 *
 * Shown: only what exists in the free release. Not shown, and where each goes when it exists: Expo (Product and
 * Docs), Evidence (the test results are not to be put on the page), Privacy and Terms (not written), and Pro's
 * own panel (Pricing, Looks, Bands, Panels, Instruments), which replaces the plain Pro link at the paid launch.
 * Recipes leads to the one recipe the docs record as free (docs/docs.config.json).
 */
// The menu and the footer are on two pages: the landing page and the MCP page (/mcp, whose <html> carries
// data-page="mcp"). On the MCP page a link to a part of the landing page leads back to it.
export const away = typeof document !== "undefined" && !!document.documentElement.dataset.page;
export const home = (href) => (away && href?.startsWith("#") ? `/${href}` : href);
/** The MCP page's address: tweensmith.com/mcp (owner, 2026-12-09). */
export const MCP_PAGE = "/mcp/";

// A page of the docs site, by its path in the docs' own map (docs/generated/site.json).
const inDocs = (path) => home(docsPage(path));
const inRepo = (file) => (links.repo.live && links.repo.href ? `${links.repo.href.replace(/\/$/, "")}/blob/HEAD/${file}` : home("#get"));

// Product: six categories and no component names (owner, 2026-11-23: "A lot of abstraction is needed for
// Product to reduce the numbers of contents in it", then "Our Product need better structuring into categories
// and subcategories"; the structure the owner took forward is research/product-structure/STRUCTURE.md, passed
// on by the planning session). One more entry, Screens, stands for what is built from components and is the
// panel's featured card; at the paid launch the other kinds (Bands, Panels, Looks, Instruments) join it, and a
// Web / Expo switch arrives with the native core. Subcategories belong to the free set and the docs, not here.
//
// The six are the kit's own categories (categories.json, and `category` in each meta.json); the names shown are
// the kit's. The other categories of the Components kind (AI, Showpieces) have nothing free in them, so they have
// no row yet. The icons and the one-line descriptions are the page's: the kit's own descriptions cover the whole
// library, Pro included, and this menu shows the free release. They are mine and the planning session's, and
// not approved. The rows are in lists.js, which the build holds against the kit.
export const FAMILIES = CATEGORY_ROWS.map((f) => ({
  ...f,
  label: categories.find((c) => c.id === f.id)?.name ?? f.id,
  items: freeWeb.filter((m) => m.category === f.id).sort((a, b) => a.name.localeCompare(b.name)),
}));
/** The free components category by category, A to Z inside each: the order the free set's row uses with this menu. */
export const freeByFamily = FAMILIES.flatMap((f) => f.items.map((m) => m.slug));

const AGENTS = [
  { icon: "sparkle", label: "Brief", description: "The agent kit: what is in it and how to prompt with it.", href: inDocs("/agents") },
  { icon: "server", label: "MCP", description: "A local server your agent asks for components, ranges and recipes.", href: MCP_PAGE },
  { icon: "doc", label: "llms.txt", description: "A map of the docs as plain text, with no server.", href: home(hrefFor("llms")) },
];
// Docs, on the docs site's own map (lists.js; the build holds it against docs/generated/site.json).
const DOCS = DOCS_MAP.map(({ heading, links: pages }) => ({ heading, links: pages.map(({ label, path }) => ({ label, href: inDocs(path) })) }));
// Only files the public repository holds (scripts/public-tree.mjs). The kit's ROADMAP.md is a working file and is not
// one of them, so there is no Roadmap link.
const REPO = [
  { label: "Contributing", href: inRepo("CONTRIBUTING.md") },
  { label: "Licence (MIT)", href: inRepo("LICENSE") },
  { label: "Security", href: inRepo("SECURITY.md") },
  { label: "Code of conduct", href: inRepo("CODE_OF_CONDUCT.md") },
];

export const menuItems = [
  { id: "product", label: "Product" },
  { id: "agents", label: "Agents" },
  { id: "docs", label: "Docs" },
  { id: "open", label: "Open source" },
  // the Pro section's tag, small and still (owner, 2026-12-02: "Can the Pro text on the navbar be a smaller version of
  // the Pro badge?"); styles in sections/nav/nav.css, since the Pro section's own sheet loads only when it is near
  { id: "pro", label: <span className="navpro"><span className="navpro__pin" aria-hidden /><span className="navpro__word">Pro</span></span>, href: home("#pro") },
];

/**
 * The panels, filled the way the library's own Mega Menu is: rows with an icon and one line, at most one featured
 * card with art behind it, plain lists under a heading, and a line at the foot. The classes on the card and the
 * art are the kit's (components/mega-menu, components/_shared/art.jsx); nothing here restyles them.
 * `close` shuts the open panel: the card and the foot line are the page's own links and need it.
 */
export function menuPanels(close) {
  const card = (href, art, title, text) => (
    <a href={href} onClick={close} className="ts-mm__feat">
      <Art art={art} lite style={{ position: "absolute", inset: 0 }} />
      <div><b>{title}</b><small>{text}</small></div>
    </a>
  );
  const foot = (href, icon, text) => <a className="sitemenu__foot" href={href} onClick={close}><Icon name={icon} size={14} />{text}<Icon name="arrowRight" size={13} /></a>;
  return {
    product: {
      width: 600,
      // a category's row opens the free set on that category: its first component under the mark, the rest after it
      columns: [{ links: FAMILIES.map((f) => ({ icon: f.icon, label: f.label, description: f.description, href: home("#catalogue"), onClick: away ? undefined : () => showFree(f.items[0].slug) })) }],
      featured: card(home("#specimens"), "chrome", "Screens", "A whole screen, built from the free set."),
    },
    agents: {
      width: 600,
      columns: [{ links: AGENTS }],
      featured: card(home("#agent"), "glacier", "What your agent receives", "Presets, states and tested ranges, as data."),
    },
    docs: { width: 560, columns: DOCS, footer: foot(home("#faq"), "help", away ? "Questions, answered on the home page" : "Questions, answered on this page") },
    open: {
      width: 440,
      columns: [
        { heading: "The release", links: [{ label: links.repo.label, href: home(hrefFor("repo")) }, { label: "Where to get it", href: home("#get") }] },
        { heading: "In the repository", links: REPO },
      ],
    },
  };
}

/** The footer's columns, from the same lists. */
export const footerColumns = [
  { id: "product", title: "Product", priority: 1, links: [
    { label: "Live components", href: home("#specimens") },
    { label: "The free set", href: home("#catalogue") },
    { label: "Pro", href: home("#pro") },
  ] },
  { id: "agents", title: "Agents", priority: 2, links: [
    ...AGENTS.map(({ label, href }) => ({ label, href })),
    { label: "What your agent receives", href: home("#agent") },
  ] },
  { id: "docs", title: "Docs", priority: 3, links: [
    ...DOCS[0].links, { label: "Motion", href: inDocs("/foundations/motion") }, { label: "Accessibility", href: inDocs("/foundations/accessibility") },
    { label: "Changelog", href: inDocs("/changelog") },
  ] },
  // Until the repository is public these are names, not links: an <a> with no address (the kit's Footer passes `href`
  // as it is), styled as text in foot.css. They all went to "Get it" before, which says nothing about any of them
  // (owner, 2026-12-02, from the audit).
  { id: "open", title: "Open source", priority: 4, links: [{ label: links.repo.label, href: home(hrefFor("repo")) }, ...REPO].map((l) => (l.href === home("#get") ? { label: l.label } : l)) },
];
