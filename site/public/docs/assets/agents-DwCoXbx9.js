const e=`# Brief

Brief is what you hand a coding agent before it starts work with Tweensmith.

| Piece | What it is | Where |
|---|---|---|
| MCP server | 8 tools: search by what the interface needs to do, a component's source and spec, the tokens, the recipes | \`mcp/server.mjs\`, [set it up](/agents/mcp) |
| llms.txt | A map of these docs as plain text. Every page is also Markdown at its own address with \`.md\` added | [llms.txt](/llms.txt), [llms-full.txt](/llms-full.txt) |
| Skill | The kit's rules for an agent building an app: wrap in a Theme, never hard-code colour, pick springs by name, give everything a rest state | \`skills/tweensmith/SKILL.md\` |
| AGENTS.md | The rules for an agent working inside the repository | \`AGENTS.md\` |
| Guidelines | The full rules the skill is drawn from, served by \`get_guidelines\` | \`guidelines.md\` |

## Install the skill

Copy the folder \`skills/tweensmith/\` into the folder your agent loads skills from. For Claude Code that is \`.claude/skills/\` in the project.

## Prompt for a recipe

A recipe is a whole screen assembled from components, with its layout, props, state and an acceptance list.

\`\`\`text
Build the sign-in screen from the Tweensmith recipe "sign-in".
Call get_recipe for it first, then get_component for each component it names.
Use each component's source as it is and tune it through props.
Check the result against the recipe's acceptance list.
\`\`\`
`;export{e as default};
