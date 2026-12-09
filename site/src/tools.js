// The agent tools the hero names (owner, 2026-12-01: all four). Only ones the MCP server has been connected to and has
// answered, each in an empty folder with settings of its own. `id` is the heading on the docs' MCP page it leads to.
//   Claude Code   `claude mcp list` reports it connected
//   Cursor        `cursor-agent mcp list-tools` lists the server's tools
//   Codex         its app server's `mcpServerStatus/list` lists the server's tools
//   OpenCode      `opencode mcp list` reports it connected
// `mark: false` sets the tile as the tool's name in text instead of its maker's logo. Claude's logo needs Anthropic's
// prior written approval, asked for on 2026-12-01; until a person there says yes in writing, tweensmith.com shows the
// name (LAUNCH-WEEK.md, Wed 9). Naming the tool in plain text is allowed. On a yes, delete `mark: false`.
export const TOOLS = [
  { id: "claude-code", name: "Claude Code", mark: false },
  { id: "cursor", name: "Cursor" },
  { id: "codex", name: "Codex" },
  { id: "opencode", name: "OpenCode" },
];
