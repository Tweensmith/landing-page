import { motion, useReducedMotion } from "motion/react";
import { motionTokens } from "virtual:catalogue";
import { docsPage } from "../../links.js";
import { hero } from "../../copy.jsx";
import { TOOLS } from "../../tools.js";
import { MARKS } from "./marks.jsx";

/*
 * The agent tools Brief has been connected to, standing on the hero's lines. They drop onto one line and rest there;
 * when the cursor raises the swell the line lifts them with it (Hero.jsx moves `.tool__ride`). The link itself stays
 * where it is, so what you press does not move away from the hand. Each leads to its own heading on the MCP page.
 * A tool whose maker has not approved its logo here (src/tools.js, `mark: false`) stands as its name instead.
 */
export function Tools({ rides, mode }) {
  const reduce = !!useReducedMotion();
  return (
    <ul className="tools" role="list" aria-label={hero.tools}>
      {TOOLS.map((t, i) => (
        <motion.li key={t.id} initial={reduce ? false : { y: -34, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", ...motionTokens.springs.playful, delay: 0.75 + i * 0.09, opacity: { duration: 0.2, delay: 0.75 + i * 0.09 } }}>
          <a className="tool" href={hrefOf(t)} aria-label={hero.tool(t.name)} title={t.name}>
            <span className={t.mark === false ? "tool__ride tool__ride--name" : "tool__ride"} ref={(el) => { rides.current[i] = el; }}>
              {t.mark === false ? <span aria-hidden>{t.name}</span> : MARKS[t.id]({ dark: mode === "dark" })}
            </span>
          </a>
        </motion.li>
      ))}
    </ul>
  );
}
const hrefOf = (t) => { const page = docsPage("/agents/mcp"); return page === "#get" ? page : `${page}#${t.id}`; };
