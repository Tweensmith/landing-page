// The agent tools the hero names (owner, 2026-12-01: all four). Only ones the MCP server has been connected to and has
// answered, each in an empty folder with settings of its own. `id` names the tool's own page in the docs (toolPage).
//   Claude Code   `claude mcp list` reports it connected
//   Cursor        `cursor-agent mcp list-tools` lists the server's tools
//   Codex         its app server's `mcpServerStatus/list` lists the server's tools
//   OpenCode      `opencode mcp list` reports it connected
// Each tile shows the tool's own mark, as it is, with the tool's name as the link's label (owner, 2026-12-09).
import { docsPage } from "./links.js";

export const TOOLS = [
  { id: "claude-code", name: "Claude Code" },
  { id: "cursor", name: "Cursor" },
  { id: "codex", name: "Codex" },
  { id: "opencode", name: "OpenCode" },
];

// The MCP page (/mcp) adds one more tile, for any other client, with a glyph of ours in place of a mark.
export const OTHER = { id: "other", name: "Other" };

/** The tool's own setup page in the docs, opened in a new tab (owner, 2026-12-09: "To open on a new page"). */
export const toolPage = (id) => docsPage(`/agents/mcp/${id}`);
