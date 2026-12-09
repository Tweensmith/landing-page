import { motion, useReducedMotion } from "motion/react";
import { motionTokens } from "virtual:catalogue";
import { hero, mcpPage } from "../../copy.jsx";
import { TOOLS, toolPage } from "../../tools.js";
import { MARKS } from "./marks.jsx";

/*
 * The agent tools Brief has been connected to, standing on the hero's lines. They drop onto one line and rest there;
 * when the cursor raises the swell the line lifts them with it (Hero.jsx moves `.tool__ride`). The link itself stays
 * where it is, so what you press does not move away from the hand. Each opens that tool's own page in the docs, in a
 * new tab (owner, 2026-12-09).
 */
export function Tools({ rides, mode }) {
  const reduce = !!useReducedMotion();
  return (
    <ul className="tools" role="list" aria-label={hero.tools}>
      {TOOLS.map((t, i) => (
        <motion.li key={t.id} initial={reduce ? false : { y: -34, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", ...motionTokens.springs.playful, delay: 0.75 + i * 0.09, opacity: { duration: 0.2, delay: 0.75 + i * 0.09 } }}>
          <a className="tool" href={toolPage(t.id)} {...(toolPage(t.id).startsWith("#") ? {} : { target: "_blank", rel: "noopener" })} aria-label={toolPage(t.id).startsWith("#") ? hero.tool(t.name) : `${hero.tool(t.name)} ${mcpPage.newTab}`} title={t.name}><span className="tool__ride" ref={(el) => { rides.current[i] = el; }}>{MARKS[t.id]({ dark: mode === "dark" })}</span></a>
        </motion.li>
      ))}
    </ul>
  );
}
