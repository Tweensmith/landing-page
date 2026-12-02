// Every destination the page sends people to, in one place.
//
// A destination that is not live has `live` false, and the page shows "Not live yet" or links to the "Get it" section
// instead. Nothing here is a guessed address. When one goes live: fill in its `href` (and `command` for install,
// `config` for the MCP server) and set `live: true`. In `command`, write {slug} where the component's name goes (the
// page puts a name there). Nothing else on the page needs to change; the hero, the top bar, the "Get it" section, the
// closing band and the footer all read this.
//
// The docs and llms.txt are on (owner, 2026-11-30). They are served on the page's own domain by the deploy that
// assembles tweensmith.com (scripts/assemble-deploy.mjs: the docs under /docs/, llms.txt at the root), so their
// addresses start at the root. They are on only in a build made beside the docs, which the kit is and the public copy
// of this page is not (vite.config.js, __DOCS_BESIDE__): that copy is served alone, where /docs/ has nothing.
//
// Off: the repository is not public, the install command needs the runtime package on npm, and the MCP setup needs
// its package on npm.
const docsBeside = typeof __DOCS_BESIDE__ !== "undefined" && __DOCS_BESIDE__;

export const links = {
  repo: {
    live: false, href: null,
    slug: null,   // "owner/name" once the repository is public: the star count in the top bar and the hero is then read live from GitHub
    label: "GitHub repository", short: "GitHub",
    what: "The free components as open source: source, tokens, guidelines and the checker.",
    pending: "The repository is not public yet.",
  },
  install: {
    live: false, href: null, command: null,
    label: "Install a component", short: "Install",
    what: "One command puts a free component's source in your project.",
    pending: "The install command is published with the repository.",
  },
  docs: {
    live: docsBeside, href: "/docs/",   // where the docs are served; a page of theirs also ends in a slash (docsPage)
    label: "Documentation", short: "Docs",
    what: "A page per component: props, states, keyboard, motion.",
    pending: "The docs are published with tweensmith.com.",
  },
  mcp: {
    live: false, href: null,
    config: null,   // the snippet a person pastes into their agent's MCP settings, once the server is published
    label: "Brief: the MCP server", short: "Brief MCP",
    what: "The free part of Brief, the agent kit: a local server your agent asks for components, ranges and recipes.",
    pending: "It runs locally from the kit today; setup instructions arrive with the repository.",
  },
  llms: {
    live: docsBeside, href: "/llms.txt",
    label: "Brief: llms.txt", short: "llms.txt",
    what: "A map of the docs as plain text, which an agent can read without a server.",
    pending: "Published with the docs.",
  },
};

/** The Pro waitlist form. No service is chosen to collect addresses, so submitting saves nothing. */
export const waitlist = { live: false, endpoint: null };

/** href for a call to action: the real destination once live, the "Get it" section until then. */
export const hrefFor = (key) => (links[key].live && links[key].href ? links[key].href : "#get");

/**
 * href for a page of the docs, from its path in the docs' own map ("/start/install"): the page once the docs are live,
 * the "Get it" section until then. Each page is a folder with an index.html, so its address ends in a slash, as in the
 * docs' own links; without it some hosts redirect and some find nothing.
 */
export const docsPage = (path) => (links.docs.live && links.docs.href ? `${links.docs.href.replace(/\/$/, "")}${path}/` : "#get");
