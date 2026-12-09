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
// The repository, the install command and the MCP server went on for the open-source release on 10 December 2026,
// once @tweensmith/runtime and @tweensmith/mcp were on npm. Each value is the one in the kit's release.config.json and
// the docs (Install, MCP server), so the page and the docs give the same command.
//
// While developing, the page's own server has nothing under /docs/ and would answer with the page itself. If the docs
// run on a dev server of their own, set VITE_DOCS_DEV to its address (no trailing slash) in a .env.development.local
// beside this page, which git leaves out; the docs links then go there, to pages that sit at its root. Without it they
// go where a built page sends them. Only the dev server reads that file, so a built page is unchanged.
const docsBeside = typeof __DOCS_BESIDE__ !== "undefined" && __DOCS_BESIDE__;
const DEV_DOCS = (import.meta.env?.DEV && import.meta.env.VITE_DOCS_DEV) || null;
const DOCS = DEV_DOCS ?? (docsBeside ? "/docs" : "https://tweensmith.com/docs");
const MCP_ARGS = ["-y", "@tweensmith/mcp@latest"];
const MCP_RUN = ["npx", ...MCP_ARGS].join(" ");

export const links = {
  repo: {
    live: true, href: "https://github.com/Tweensmith/tweensmith",
    slug: "Tweensmith/tweensmith",   // the star count in the top bar and the hero is asked of GitHub when the page is built
    label: "GitHub repository", short: "GitHub",
    what: "The free components as open source: source, tokens, guidelines and the checker.",
    pending: "The repository is not public yet.",
  },
  install: {
    live: true, href: `${DOCS}/start/install/`, command: "npx shadcn@latest add https://tweensmith.com/r/{slug}.json",
    label: "Install a component", short: "Install",
    what: "One command puts a free component's source in your project.",
    pending: "The install command is published with the repository.",
  },
  docs: {
    live: docsBeside, href: `${DOCS}/`,   // where the docs are served; a page of theirs also ends in a slash (docsPage)
    label: "Documentation", short: "Docs",
    what: "A page per component: props, states, keyboard, motion.",
    pending: "The docs are published with tweensmith.com.",
  },
  mcp: {
    live: true, href: `${DOCS}/agents/mcp/`,
    config: JSON.stringify({ mcpServers: { tweensmith: { command: "npx", args: MCP_ARGS } } }, null, 2),   // for clients that take a settings block
    // the command that adds it, per tool in src/tools.js; Cursor takes a settings file, so it leads to its own page in the docs (toolPage)
    setup: {
      "claude-code": `claude mcp add tweensmith -- ${MCP_RUN}`,
      codex: `codex mcp add tweensmith -- ${MCP_RUN}`,
      opencode: `opencode mcp add tweensmith -- ${MCP_RUN}`,
    },
    label: "Brief: the MCP server", short: "Brief MCP",
    what: "The free part of Brief, the agent kit: a local server your agent asks for components, ranges and recipes.",
    pending: "It runs locally from the kit today; setup instructions arrive with the repository.",
  },
  llms: {
    live: docsBeside, href: DEV_DOCS ? `${DEV_DOCS}/llms.txt` : "/llms.txt",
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
