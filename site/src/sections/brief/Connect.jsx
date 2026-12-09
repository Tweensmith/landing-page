import { useState } from "react";
import { Theme } from "../../../../components/_shared/theme.jsx";
import { Icon } from "../../../../components/_shared/icons.jsx";
import { Tabs } from "../../../../components/tabs/index.jsx";
import { CopyButton } from "../../../../components/copy-button/index.jsx";
import { links, docsPage } from "../../links.js";
import { sections } from "../../copy.jsx";
import { TOOLS } from "../../tools.js";
import { NotYet } from "../get/dest.jsx";

/*
 * Connect your agent, under the Brief band: the kit's Tabs, one per tool Brief has been connected to (src/tools.js),
 * by name. The tools' logos stay in the hero, the one place the owner allowed them.
 *
 * Once the MCP server is published (src/links.js, `mcp.live` and `mcp.setup`), a tool's panel is the command that adds
 * it, with a key that copies it. Until then it leads to that tool's heading on the docs' MCP page, and to "Not live
 * yet" where the docs are not beside the page either.
 */
function Line({ tool, dest }) {
  const command = dest.mcp.live ? dest.mcp.setup?.[tool.id] : null;
  const page = docsPage("/agents/mcp");
  if (command) return <div className="bcon__line"><code className="mono bcon__cmd">{command}</code><CopyButton className="bcon__copy" value={command} showValue={false} /></div>;
  if (page !== "#get") return <div className="bcon__line"><a className="bcon__go" href={`${page}#${tool.id}`}>{sections.brief.setUp(tool.name)}<Icon name="arrowRight" size={20} /></a></div>;
  return <div className="bcon__line"><NotYet /></div>;
}

export function Connect({ dest = links }) {
  const [id, setId] = useState(TOOLS[0].id);
  return (
    <Theme preset="tweensmith" mode="dark" buttonShape="pill" className="bcon">
      <Tabs className="bcon__tabs" surface="line" label={sections.brief.connect} value={id} onChange={(v) => setId(String(v))}
        tabs={TOOLS.map((t) => ({ id: t.id, label: t.name, content: <Line tool={t} dest={dest} /> }))} />
    </Theme>
  );
}
