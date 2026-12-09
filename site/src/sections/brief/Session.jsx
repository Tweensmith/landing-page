import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { motionTokens, web } from "virtual:catalogue";
import session from "../../data/mcp-session.json";
import { Theme } from "../../../../components/_shared/theme.jsx";
import { Icon } from "../../../../components/_shared/icons.jsx";
import { Title } from "../../lib/Title.jsx";
import { Tabs } from "../../../../components/tabs/index.jsx";
import { Loader } from "../../../../components/loader/index.jsx";
import { useOnScreen } from "../../lib/Lazy.jsx";
import { inert } from "../../lib/inert.js";
import { sections } from "../../copy.jsx";
import { APPS } from "./Apps.jsx";
import { Connect } from "./Connect.jsx";

/*
 * Brief, at work. A job in a builder's words; on the left the calls an agent makes to the kit's MCP server for it, in
 * the order the docs give, each with what the server answered; on the right the screen those answers build. Every
 * tool name, argument, match, count, state and size is the server's own reply, captured by scripts/capture-session.mjs
 * into src/data/mcp-session.json; nothing in the session half is typed here.
 *
 * It plays while it is on screen and moves to the next job when one is done. Choosing a job plays that one and stays
 * on it. Under reduced motion each job is shown finished, and choosing one changes it at once.
 */
const SETTLE = motionTokens.springs.settle;

// Every job's parts must be free components this page can show; the build stops here otherwise.
const FREE = new Set(web.filter((m) => m.free).map((m) => m.slug));
for (const job of session.jobs) {
  if (!APPS[job.id]) throw new Error(`Brief band: no app pane for the job "${job.id}"`);
  const [first] = job.steps;
  const slugs = first.tool === "get_recipe" ? (first.reply.tier === "free" ? first.reply.components : [null]) : [first.reply.top?.[0]?.slug];
  for (const s of slugs) if (!FREE.has(s)) throw new Error(`Brief band: "${job.id}" leads to "${s}", which is not a free web component`);
}
const JOBS = session.jobs;

// The beats of one job, and how long each is held (ms): the ask, then each call running and answered, then the
// screen tuned twice. Stage of the app pane: the plan once the first call has answered, built once the last has.
const BEATS = [400, 900, 650, 1000, 650, 1000, 750, 1500, 1500, 3400];
const LAST = BEATS.length - 1;
const ANSWERED = (call) => 3 + call * 2; // beat at which call 0, 1, 2 has its answer
const RUNNING = (call) => 2 + call * 2;

const q = (s) => `“${s}”`;
const list = (a, n = 3) => (a.length > n ? `${a.slice(0, n).join(", ")} and ${a.length - n} more` : a.join(", "));
/** One call: its arguments as the line under its name, and its answer. Words only: the figures come from the reply. */
function describe(step) {
  const { tool, args, reply } = step;
  if (tool === "search_components") return { args: q(args.query), answer: `${reply.matches} matches. First: ${reply.top[0].name}` };
  if (tool === "get_recipe") return { args: q(args.slug), answer: `${reply.components.length} components, ${reply.acceptance} checks to pass` };
  if (tool === "get_component" && reply.each) return { args: `${reply.each.length} components, reference`, chips: reply.each.map((x) => x.name) };
  if (tool === "get_component" && reply.files) {
    const many = Array.isArray(args.slug);
    // the component folders first, then the shared files; past five, the rest as a count
    const ordered = [...reply.files].sort((a, b) => a.startsWith("_") - b.startsWith("_") || a.localeCompare(b));
    const files = ordered.length > 5 ? [...ordered.slice(0, 4), `and ${ordered.length - 4} more`] : ordered;
    return { args: many ? `${args.slug.length} components, in full` : `${q(args.slug)}, in full`, answer: `${reply.files.length} files`, files };
  }
  return { args: `${q(args.slug)}, reference`, answer: `${reply.props} props, ${reply.states.length} states: ${list(reply.states, 5)}` };
}

function Call({ step, k, n }) {
  const reduce = !!useReducedMotion();
  const d = describe(step);
  const done = k >= ANSWERED(n);
  return (
    <motion.li className="bcall" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", ...SETTLE, opacity: { duration: 0.18 } }}>
      <div className="bcall__head">
        <span className="bcall__dot" data-done={done ? "" : undefined} aria-hidden>{done ? <Icon name="check" size={12} /> : <Loader size={16} tone="ink" label="" />}</span>
        {/* one call per component: a step that asks for several is that many calls, and says so */}
        <code className="mono bcall__tool">{step.tool}{Array.isArray(step.args.slug) && <span className="bcall__times"> × {step.args.slug.length}</span>}</code>
        <span className="mono bcall__kb">{done ? `${step.kb} KB` : ""}</span>
      </div>
      <div className="mono bcall__args">{d.args}</div>
      <AnimatePresence initial={false}>
        {done && (
          <motion.div className="bcall__answer" initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ type: "spring", ...SETTLE, opacity: { duration: 0.2 } }}>
            {d.answer && <p>{d.answer}</p>}
            {(d.chips || d.files) && (
              <ul className="bcall__chips" role="list">
                {(d.chips ?? d.files).map((c, i) => (
                  <motion.li key={c} className={d.files ? "mono" : undefined} initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", ...SETTLE, delay: i * 0.035, opacity: { duration: 0.15, delay: i * 0.035 } }}>{c}</motion.li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export function Session({ mode }) {
  const reduce = !!useReducedMotion();
  const [j, setJ] = useState(0);
  const [k, setK] = useState(0);
  const [auto, setAuto] = useState(true);
  const [over, setOver] = useState(false);
  const root = useRef(null);
  const seen = useOnScreen(root, "-15% 0px");
  const job = JOBS[j];
  const at = reduce ? LAST : k;

  useEffect(() => {
    if (reduce || !seen) return;
    if (at === LAST && (!auto || over)) return;
    const t = setTimeout(() => {
      if (at < LAST) setK(at + 1);
      else { setJ((x) => (x + 1) % JOBS.length); setK(0); }
    }, BEATS[at]);
    return () => clearTimeout(t);
  }, [at, seen, reduce, auto, over]);

  const choose = (i) => { setAuto(false); setJ(i); setK(0); };
  const App = APPS[job.id];
  const stage = at >= ANSWERED(2) ? "built" : at >= ANSWERED(0) ? "plan" : "empty";
  const tune = Math.max(0, at - ANSWERED(2));
  const calls = job.steps.filter((_, n) => at >= RUNNING(n));

  return (
    <>
      <header className="bf__head">
        <Title id="brief-h" parts={sections.brief.title} />
      </header>
      <Tabs className="bf__jobs" surface="pill" label={sections.brief.jobs} value={job.id} onChange={(id) => choose(JOBS.findIndex((x) => x.id === id))}
        tabs={JOBS.map((x) => ({ id: x.id, label: sections.brief.short[x.id] ?? x.ask }))} />

      <div ref={root} className="bf__frame" onPointerEnter={() => setOver(true)} onPointerLeave={() => setOver(false)}>
        <Theme preset="tweensmith" mode="dark" className="bf__session" aria-label={sections.brief.session(job.ask)} role="region">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={job.id} className="bf__log" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.15 } }}>
              {at >= 1 && (
                <motion.p className="bf__ask" initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", ...SETTLE }}>{job.ask}</motion.p>
              )}
              <ol className="bf__calls" role="list">
                {calls.map((s, n) => <Call key={n} step={s} k={at} n={n} />)}
              </ol>
            </motion.div>
          </AnimatePresence>
        </Theme>
        <Theme preset="tweensmith" mode={mode} buttonShape="pill" className="bf__app" role="region" aria-label={sections.brief.app}>
          <div className="bf__screen" key={job.id} ref={inert(true)}>
            {stage !== "empty" && <App built={stage === "built"} tune={tune} />}
          </div>
        </Theme>
      </div>

      <Connect />
    </>
  );
}
