const e=`# Accessibility

## What every component holds to

- Every interactive part is reachable by keyboard and has a role and a name.
- Focus is visible: a \`:focus-visible\` ring in \`var(--ts-focus)\`.
- Text holds 4.5:1 against its ground in every preset, in light and in dark. [Colour](/foundations/colour) lists the measured ratios.
- On a phone or a touch screen a target is at least 44px, with at least 8px between neighbours.
- A result that arrives later is announced. Button does it with a live region.
- Nothing needs hover alone: what hover shows is also reachable by tap or by focus.
- At 390px wide nothing scrolls sideways and nothing is cut off.

## What each page records

| Recorded | Components |
|---|---|
| The keys it answers to | 51 of 56 |
| What a screen reader says | 56 of 56 |
| Its states | 56 of 56 |
| A tested range on at least one number | 40 of 56 |

The keys and the screen-reader notes on a component's page are the same text the MCP server gives an agent.
`;export{e as default};
