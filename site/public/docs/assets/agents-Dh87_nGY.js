const e=`# Brief

Brief is what you hand a coding agent before it starts work with Tweensmith.

| Piece | What it is | Where |
|---|---|---|
| MCP server | 8 tools: search by what the interface needs to do, a component's source and spec, the tokens, the recipes | \`@tweensmith/mcp\` on npm, [set it up](/agents/mcp) |
| llms.txt | A map of these docs as plain text. Every page is also Markdown at its own address with \`.md\` added | [llms.txt](/llms.txt), [llms-full.txt](/llms-full.txt) |
| Skill | The kit's rules for an agent building an app: wrap in a Theme, never hard-code colour, pick springs by name, give everything a rest state | [SKILL.md](/SKILL.md), or \`skills/tweensmith/\` in the repository |
| AGENTS.md | The rules for an agent working inside the repository | \`AGENTS.md\` in the repository |
| Guidelines | The full rules the skill is drawn from, served by \`get_guidelines\` | \`guidelines.md\` in the package and in the repository |

## Install the skill

Save [SKILL.md](/SKILL.md) in a folder named \`tweensmith\`, inside the folder your agent loads skills from. For Claude Code that is \`.claude/skills/tweensmith/SKILL.md\` in the project.

## Prompt for a recipe

A recipe is a whole screen assembled from components, with its layout, props, state and an acceptance list.

\`\`\`text
Build the sign-in screen from the Tweensmith recipe "sign-in".
Call get_recipe for it first, then get_component for each component it names.
Copy each component's files from the package @tweensmith/mcp, at the version in _shared/release.json if there is one. Do not type them out.
Use the source as it is and tune it through props.
Check the result against the recipe's acceptance list.
\`\`\`
`;export{e as default};
