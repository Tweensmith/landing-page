const n=`# Motion

Movement is written down as 5 named springs. They are where anything that moves starts from.

::springs

| Spring | Stiffness | Damping | At rest after | Passes its target by |
|---|---|---|---|---|
| \`snappy\` | 420 | 34 | 0.20s | 1% |
| \`settle\` | 220 | 24 | 0.26s | 1% |
| \`soft\` | 120 | 18 | 0.36s | 1% |
| \`entrance\` | 90 | 16 | 0.44s | 1% |
| \`playful\` | 90 | 9 | 0.88s | 18% |

The last two columns are worked out from the first two: when the spring is within 2% of where it is going, and how far it overshoots on the way.

Each is a \`transition\` for the \`motion\` library:

\`\`\`json
{
  "snappy": {
    "type": "spring",
    "stiffness": 420,
    "damping": 34
  },
  "settle": {
    "type": "spring",
    "stiffness": 220,
    "damping": 24
  },
  "soft": {
    "type": "spring",
    "stiffness": 120,
    "damping": 18
  },
  "entrance": {
    "type": "spring",
    "stiffness": 90,
    "damping": 16
  },
  "playful": {
    "type": "spring",
    "stiffness": 90,
    "damping": 9
  }
}
\`\`\`

## In UI you write

Take a spring by its numbers and pass it as the transition:

\`\`\`tsx
import { motion } from "motion/react";

const settle = { type: "spring", stiffness: 220, damping: 24 } as const;

<motion.aside animate={{ x: open ? 0 : -320 }} transition={settle} />
\`\`\`

The MCP server's \`get_design_tokens\` returns the same values to an agent.

## Eases and durations

An ease is for what has no distance to travel: opacity and colour.

| Ease | Cubic bezier |
|---|---|
| \`out\` | 0.2, 0.8, 0.2, 1 |
| \`inOut\` | 0.65, 0, 0.35, 1 |

| Duration | Seconds |
|---|---|
| \`micro\` | 0.15 |
| \`fade\` | 0.28 |
| \`move\` | 0.45 |
| \`sweep\` | 0.8 |

Entrances are staggered by 0.06s.

## Rules

- Springs for anything the pointer touches. Eases only for opacity and colour.
- One entrance per section, on the \`entrance\` spring.
- Everything comes to rest. An animation ends on a pose the component defines, and a gesture that is interrupted carries its speed into the next spring.
- A value that changes morphs to the new one. It is not removed and drawn again.
- A drag follows the finger directly. The spring starts when the finger lets go, at the speed the finger had.

## Reduced motion

Wrap the app once in \`<MotionConfig reducedMotion="user">\` from \`motion/react\`. Inside a component, ask with \`useReducedMotion()\` from \`components/_shared/theme\`, not the motion library's hook: it gives a server-rendered page and the browser the same answer while the page loads.

\`\`\`tsx
import { motion } from "motion/react";
import { useReducedMotion } from "./components/_shared/theme";

function Notice({ children }: { children: React.ReactNode }) {
  const calm = useReducedMotion();
  return (
    <motion.div initial={{ opacity: 0, y: calm ? 0 : 12 }} animate={{ opacity: 1, y: 0 }}>
      {children}
    </motion.div>
  );
}
\`\`\`

Under reduced motion a component goes to its rest pose with a short fade, with no travel, tilt or bounce.
`;export{n as default};
