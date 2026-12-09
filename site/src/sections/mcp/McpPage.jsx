import { Badge } from "../../../../components/badge/index.jsx";
import { Icon } from "../../../../components/_shared/icons.jsx";
import { docsPage } from "../../links.js";
import { home } from "../../menu.jsx";
import { mcpPage as copy } from "../../copy.jsx";
import { TOOLS, OTHER, toolPage } from "../../tools.js";
import { MARKS } from "../hero/marks.jsx";
import "./mcp.css";

/*
 * The MCP page (owner, 2026-12-09: "A dedicated MCP page like mobbins, then each agent tools links to its dedicated page
 * on the documentation library", "To open on a new page"). Organised as the MCP settings page the owner pointed to, drawn
 * as ours: the name with a Beta tag, one sentence, one link to the docs, and a tile per agent tool, the tool's own mark
 * over its name, with a last tile for any other client. Every link leaves for the docs in a new tab.
 *
 * Nothing else is on the page: no tool reference, no call order, no small print, nothing that moves on its own.
 */
// Where the docs are not beside the page, a docs address is the landing page's "Get it" section instead (links.js), which
// opens in the same tab.
const out = (href) => (href.startsWith("#") ? { href: home(href) } : { href, target: "_blank", rel: "noopener" });
const NewTab = ({ href }) => (href.startsWith("#") ? null : <span className="sr"> {copy.newTab}</span>);

function Tile({ tool, children }) {
  const href = toolPage(tool.id);
  return (
    <li>
      <a className="mcp__tile" {...out(href)}>
        <span className="mcp__mark" aria-hidden>{children}</span>
        <span className="mcp__name">{tool.name}</span>
        <NewTab href={href} />
      </a>
    </li>
  );
}

export function McpPage({ mode }) {
  const dark = mode === "dark", docs = docsPage("/agents/mcp");
  return (
    <main id="main" tabIndex={-1} className="mcp">
      <div className="mcp__head">
        <h1 className="mcp__title">{copy.title}<Badge className="mcp__tag" tone="accent" size="sm">{copy.tag}</Badge></h1>
        <p className="mcp__line">{copy.line}</p>
        <a className="mcp__docs" {...out(docs)}>
          {copy.docs}<Icon name="external" size={14} /><NewTab href={docs} />
        </a>
      </div>
      <h2 className="sr" id="mcp-tools">{copy.tools}</h2>
      <ul className="mcp__tools" role="list" aria-labelledby="mcp-tools">
        {TOOLS.map((t) => <Tile key={t.id} tool={t}>{MARKS[t.id]({ dark, size: 30 })}</Tile>)}
        <Tile tool={OTHER}><Icon name="plus" size={28} /></Tile>
      </ul>
    </main>
  );
}
