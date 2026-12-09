const n=`# Cursor

Save this as \`.cursor/mcp.json\` in the project, or as \`~/.cursor/mcp.json\` for every project:

\`\`\`json
{
  "mcpServers": {
    "tweensmith": {
      "command": "npx",
      "args": ["-y", "@tweensmith/mcp@latest"]
    }
  }
}
\`\`\`

A server in the project's file has to be approved before Cursor loads it. In a terminal, in the project, the first line approves it and the second lists its tools:

\`\`\`bash
cursor-agent mcp enable tweensmith
cursor-agent mcp list-tools tweensmith
\`\`\`
`;export{n as default};
