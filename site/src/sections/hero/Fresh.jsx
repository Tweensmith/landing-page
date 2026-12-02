import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";
import { motionTokens } from "virtual:catalogue";
import { Icon } from "../../../../components/_shared/icons.jsx";
import { docsPage } from "../../links.js";
import { hero } from "../../copy.jsx";
import { freshSet } from "../../lib/fresh.js";
import { showFree } from "../../lib/showFree.js";

/*
 * The pill over the sentence: what is new. One link. The names of the newest free components run past on a reel, oldest
 * first, and it comes to rest on the newest, once. There is a tick for each: the lit one goes along with the reel and ends
 * on the newest, in the brand's green, as the full stop is when the sentence is at rest. The chip says how many others. It is drawn in
 * the space that was already there above the sentence, so nothing in the hero moves for it.
 * Under the cursor it runs once more, slower, and always finishes, so it never stops between two names.
 * A light runs round the rim all the time (owner, 2026-12-01: "it should move slowly out of hover state"), and faster under
 * the cursor.
 * Reduced motion: the light stays in its place, and the reel is at rest from the start.
 */
const ROW = 20;    // px, one name on the reel (.fresh__name)
const HOVER = 2.6;   // how many times slower the run on hover is than the one on load

const PLACE = 100;  // degrees: where the light starts, and where it stays under reduced motion
const SLOW = 12;    // seconds, one time round by itself
const FAST = 3.2;   // seconds, one time round under the cursor
const TURN = 0.45;  // seconds it takes, about, to change from one speed to the other

/** The light round the rim: its angle, kept in --beam on the pill. It runs only while the pill is on the screen. */
function useBeam(reduce) {
  const pill = useRef(null);
  const over = useRef(false);
  useEffect(() => {
    const el = pill.current;
    if (!el) return;
    let at = PLACE, v = 360 / SLOW, last = 0, raf = 0;
    const put = () => el.style.setProperty("--beam", `${at.toFixed(2)}deg`);
    put();
    if (reduce) return;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      v += (360 / (over.current ? FAST : SLOW) - v) * (1 - Math.exp(-dt / TURN));
      at = (at + v * dt) % 360;
      put();
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    if (typeof IntersectionObserver === "undefined") { start(); return stop; }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(el);
    return () => { io.disconnect(); stop(); };
  }, [reduce]);
  return { pill, enter: () => { over.current = true; }, leave: () => { over.current = false; } };
}

export function Fresh() {
  const reduce = !!useReducedMotion();
  const set = useMemo(() => freshSet(), []);
  const reel = useMemo(() => [...set].reverse(), [set]);   // the newest is the last to come by
  const beam = useBeam(reduce);
  const strip = useRef(null), ticks = useRef(null);
  const play = useRef(null);
  useLayoutEffect(() => {
    const s = strip.current;
    if (!s) return;
    // The strip starts with a second copy of the newest, so a run on hover leaves from the name it rests on.
    const last = reel.length;
    let at = last, anim, running = false;
    const put = () => {
      s.style.transform = `translate3d(0, ${(-at * ROW).toFixed(2)}px, 0)`;
      const on = Math.round(Math.max(0, Math.min(last, at))) || last;
      for (let n = 1; n <= last; n++) ticks.current.children[n - 1].toggleAttribute("data-on", n === on);
    };
    const run = (from, slow, delay = 0) => {
      if (reduce || running || last < 2) return;
      running = true; at = from; put();
      const { stiffness, damping } = motionTokens.springs.soft;
      // `slow` stretches the same curve in time: 1 is the run on load
      anim = animate(from, last, { type: "spring", stiffness: (stiffness * 0.22) / slow ** 2, damping: (damping * 0.5) / slow, restDelta: 0.01, restSpeed: 0.05, delay,
        onUpdate: (n) => { at = n; put(); }, onComplete: () => { at = last; put(); running = false; } });
    };
    play.current = () => run(0, HOVER);
    put();
    run(1, 1, 0.75);
    return () => { anim?.stop(); play.current = null; };
  }, [reel, reduce]);

  if (!set.length) return null;
  const [first, ...others] = set;
  const href = docsPage(`/components/${first.slug}`);
  const toDocs = href !== "#get";
  return (
    <div className="fresh">
      <a className="fresh__pill" ref={beam.pill} href={toDocs ? href : "#cat-h"} onClick={toDocs ? undefined : () => showFree(first.slug)} onPointerEnter={(e) => { if (e.pointerType === "mouse") { play.current?.(); beam.enter(); } }} onPointerLeave={beam.leave} aria-label={hero.fresh(first.name, others.map((m) => m.name))}>
        <span className="fresh__ticks" ref={ticks} aria-hidden>{reel.map((m) => <i key={m.slug} />)}</span>
        <span className="fresh__new" aria-hidden>{hero.freshWord}</span>
        <span className="fresh__reel" aria-hidden>
          <span className="fresh__strip" ref={strip}>{[first, ...reel].map((m, n) => <span key={n} className="fresh__name">{m.name}</span>)}</span>
        </span>
        {others.length > 0 && <span className="chip mono fresh__chip" aria-hidden>+{others.length}</span>}
        <span className="fresh__go" aria-hidden><Icon name="arrowRight" size={15} /></span>
      </a>
    </div>
  );
}
