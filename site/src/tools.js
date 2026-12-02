// The agent tools the hero names (owner, 2026-12-01: all four). Only ones the MCP server has been connected to and has
// answered, each in an empty folder with settings of its own. `id` is the heading on the docs' MCP page it leads to.
//   Claude Code   `claude mcp list` reports it connected
//   Cursor        `cursor-agent mcp list-tools` lists the server's tools
//   Codex         its app server's `mcpServerStatus/list` lists the server's tools
//   OpenCode      `opencode mcp list` reports it connected
export const TOOLS = [
  { id: "claude-code", name: "Claude Code" },
  { id: "cursor", name: "Cursor" },
  { id: "codex", name: "Codex" },
  { id: "opencode", name: "OpenCode" },
];
