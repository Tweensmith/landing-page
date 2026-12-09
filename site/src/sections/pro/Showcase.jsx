import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { motionTokens } from "virtual:catalogue";
import * as kitTheme from "../../../../components/_shared/theme.jsx";
import { THEMES } from "../../../../components/_shared/themes.js";
import { Icon } from "../../../../components/_shared/icons.jsx";
import { Sidebar } from "../../../../components/sidebar/index.jsx";
import { LiquidTabs } from "../../../../components/liquid-tabs/index.jsx";
import "./showcase.css";

/*
 * Five apps made from Pro components, shown straight on and at a size that reads (owner, 2026-12-02: "Lets do better
 * please … Intentional and professional display, rich contents on the dashboards"). Each screen is a whole app with
 * its own sidebar, header and actions, filled with the components' own sample content, and every part of it works.
 *
 * Ours, not borrowed: the screens are chosen on a line, where the rest point of the beam above comes to rest under the
 * chosen name; the frame carries the beam's colours on its edge; and under it the seven colour presets the kit ships
 * re-colour the app as it stands, which answers "are the components customisable?" on the page itself.
 *
 * The app is one picture at every width: drawn at its own size (W × H) and scaled down as a whole to fit, so a phone sees
 * the same desktop app, smaller (owner, 2026-12-02: "the whole dashboard ought to scale down as one to fit the small
 * screen size"). Below 0.6 of its size it is too small to use with a finger and its drag areas would catch the page's
 * scroll, so there it is a picture only (inert); the names above it and the presets under it still work.
 */
const { Theme } = kitTheme;
const W = 1240, H = 780;

// Each app is its own chunk: the first loads with the showcase, the others once it has drawn, or when chosen.
const load = { energy: () => import("./apps/Energy.jsx"), agent: () => import("./apps/Agent.jsx"), billing: () => import("./apps/Billing.jsx"), projects: () => import("./apps/Projects.jsx"), fitness: () => import("./apps/Fitness.jsx") };
const APPS = Object.fromEntries(Object.entries(load).map(([k, f]) => [k, lazy(f)]));

// Fitness's tab icon: the dumbbell from the owner's own Binectics dashboards (the Library item's mark), drawn the way the kit
// draws its icons (owner, 2026-12-09: "Use a fitness icon here"). The kit's set has no dumbbell, and Liquid Tabs takes a drawn icon.
const DUMBBELL = (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false" style={{ flexShrink: 0 }}>
    <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
  </svg>
);

const SCREENS = [
  { id: "energy", label: "Home energy", short: "Energy", icon: "zap", nav: [["overview", "Overview", "home"], ["usage", "Usage", "chart"], ["devices", "Devices", "layers"], ["bills", "Bills", "doc"]], who: "Elm Cottage" },
  { id: "agent", label: "Agent desk", short: "Agents", icon: "sparkle", nav: [["inbox", "Inbox", "inbox"], ["agents", "Agents", "sparkle"], ["runs", "Runs", "zap"], ["reports", "Reports", "chart"]], who: "Fernhill Supply" },
  { id: "billing", label: "Billing", short: "Billing", icon: "doc", nav: [["plan", "Plan", "star"], ["usage", "Usage", "chart"], ["invoices", "Invoices", "doc"], ["team", "Team", "users"]], who: "Northwind" },
  { id: "projects", label: "Hiring board", short: "Hiring", icon: "users", nav: [["board", "Board", "grid"], ["people", "People", "users"], ["calendar", "Calendar", "calendar"], ["notes", "Notes", "doc"]], who: "Studio Orbit" },
  // from the owner's own gym dashboard (owner, 2026-12-02: "make it the fifth one, call it Fitness"): its sidebar in three
  // groups. The first has no heading: the kit Sidebar measures its highlight in screen pixels, so in the scaled-down frame
  // it lands off the current row by the scale's share of the row's distance from the top (site/NOTES.md, kit asks)
  { id: "fitness", label: "Fitness", short: "Fitness", icon: DUMBBELL, who: "Iron Lab", groups: [
    ["operate", null, [["overview", "Overview", "home"], ["members", "Members", "users", "1,284"], ["schedule", "Schedule", "calendar"], ["checkins", "Check-ins", "check", "412"], ["devices", "Devices", "phone"]]],
    ["money", "Money", [["payouts", "Payouts", "doc"], ["revenue", "Revenue", "chart"], ["plans", "Plans and pricing", "star"]]],
    ["manage", "Manage", [["locations", "Locations", "pin", "4"], ["staff", "Staff", "user"]]],
  ] },
];
// the sidebar's groups: a screen gives `groups` ([id, label, rows]) or one unlabelled group, `nav`; a row is [id, label, icon, count?]
const row = ([id, label, icon, badge]) => ({ id, label, icon, ...(badge ? { badge } : null) });
const navOf = (s) => s.groups ? s.groups.map(([id, label, rows]) => ({ id, ...(label ? { label } : null), items: rows.map(row) })) : [{ id: "main", items: s.nav.map(row) }];
const firstOf = (s) => (s.groups ? s.groups[0][2] : s.nav)[0][0];
const PRESETS = Object.entries(THEMES).map(([id, t]) => ({ id, label: t.label }));

function useWidth(ref) {
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el); setW(el.clientWidth);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

/** The apps, on the kit's own Liquid Tabs (free): the page's switch is one of the components it sells. On a phone five names
 *  do not fit, so there the chosen app shows its icon and name and the others their icon, the name kept for screen readers. */
function Line({ value, onChange, short, mode }) {
  const label = (s) => !short ? s.label : s.id === value ? s.short : <span className="sr">{s.short}</span>;
  return (
    <div className="sc-line">
      <LiquidTabs tabs={SCREENS.map((s) => ({ id: s.id, label: label(s), icon: s.icon }))} value={value} onChange={(i, l, id) => onChange(String(id))}
        showContent={false} panelId="sc-app" ariaLabel="Apps"
        // no pale fill in dark mode: the chosen tab is a lifted dark surface there, with the ink in full
        {...(mode === "dark" ? { accent: "color-mix(in oklab, var(--ts-surface) 84%, var(--ts-ink))", accentInk: "var(--ts-ink)" } : null)} />
    </div>
  );
}

/** The seven colour presets the kit ships, by name. Under the current one a line fills in that preset's own colour; when it
 *  is full the app takes the next preset. A pick starts the round again from the preset picked (owner, 2026-12-02:
 *  "Selecting a theme should not stop its autoswitching"). */
const TURN = 6;   // seconds each preset is shown for
function Presets({ value, turn, onPick, onNext, auto, paused, mode }) {
  return (
    <div className="sc-presets" role="radiogroup" aria-label="Colour preset">
      {PRESETS.map((p) => {
        const on = value === p.id;
        return (
          <button key={p.id} type="button" role="radio" aria-checked={on} className="sc-preset" onClick={() => onPick(p.id)}>
            {p.label}
            {on && (
              <Theme preset={p.id} mode={mode} as="span" className="sc-preset__run" aria-hidden>
                <i key={`${value}-${turn}`} data-run={auto || undefined} data-paused={paused || undefined} style={{ animationDuration: `${TURN}s` }} onAnimationEnd={onNext} />
              </Theme>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Showcase({ mode = "light" }) {
  const band = useRef(null), frame = useRef(null);
  const still = useReducedMotion();
  const bw = useWidth(band);
  const [screen, setScreen] = useState("energy");
  const [preset, setPreset] = useState("tweensmith");
  // the presets take turns; a pick starts the round again from it. It waits while the app is pointed at, while the
  // showcase is out of view and while the page is hidden, and never runs under reduced motion
  const [turn, setTurn] = useState(0);
  const [over, setOver] = useState(false), [inside, setInside] = useState(false), [hidden, setHidden] = useState(false);
  const inView = useInView(band, { amount: 0.4 });
  useEffect(() => { const f = () => setHidden(document.hidden); document.addEventListener("visibilitychange", f); return () => document.removeEventListener("visibilitychange", f); }, []);
  const running = !still;
  const paused = over || inside || hidden || !inView;
  const next = () => setPreset((p) => PRESETS[(PRESETS.findIndex((x) => x.id === p) + 1) % PRESETS.length].id);
  const pick = (id) => { setPreset(id); setTurn((t) => t + 1); };
  const small = bw > 0 && bw < 900;
  // the whole frame in the window, with the line above it and the presets under it
  const s = bw ? Math.min(1, (bw - (small ? 32 : 96)) / W, Math.max(0.6, (window.innerHeight - 150) / H)) : 0.5;
  const picture = s < 0.6;
  // The app answers the pointer passing over it (tooltips, highlights, the sparklines' scrub) and nothing else: a press, a
  // click or a drag inside it does nothing, and the keyboard passes over it (owner, 2026-12-02: "the dashboard should
  // only react to hover, must not be actionable by mouse clicks").
  const stop = (e) => { e.preventDefault(); e.stopPropagation(); };
  const hoverOnly = {
    onPointerDownCapture: stop, onMouseDownCapture: stop, onClickCapture: stop, onDoubleClickCapture: stop, onAuxClickCapture: stop,
    onDragStartCapture: stop, onSubmitCapture: stop, onKeyDownCapture: stop,
    onFocusCapture: (e) => {
      // focus that lands inside goes on to the switch above or the presets below, the way the keyboard was travelling
      const from = e.relatedTarget, f = frame.current;
      const back = from && f && !!(from.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_PRECEDING);
      const to = back ? band.current?.querySelector('.sc-line [role="tab"][aria-selected="true"]') : band.current?.querySelector('.sc-preset[aria-checked="true"]');
      (to ?? e.target).focus?.(); if (!to) e.target.blur?.();
    },
  };
  useLayoutEffect(() => { frame.current?.toggleAttribute("inert", picture); }, [picture]);
  const S = SCREENS.find((x) => x.id === screen), App = APPS[screen];
  // the other apps, fetched once the first has drawn, so a choice opens at once
  useEffect(() => { const t = setTimeout(() => Object.values(load).forEach((f) => f()), 2500); return () => clearTimeout(t); }, []);
  const { stiffness, damping } = motionTokens.springs.settle;

  const body = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={screen} className="sc-main" initial={still ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={still ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -8 }}
        transition={{ type: "spring", stiffness, damping, opacity: { duration: 0.18 } }}>
        <Suspense fallback={<div className="sc-wait" aria-hidden />}><App narrow={false} picture={picture} /></Suspense>
      </motion.div>
    </AnimatePresence>
  );
  const app = (
    <Theme preset={preset} mode={mode} buttonShape="pill" className="sc-app" id="sc-app" role="tabpanel" aria-labelledby={`sc-tab-${screen}`}>
      {(
        <div className="sc-side">
          <Sidebar key={screen} items={navOf(S)} footerItems={[{ id: "settings", label: "Settings", icon: "settings" }]}
            defaultValue={firstOf(S)} collapsible={false} drawerBelow={0} width={216} header={<b className="sc-who"><Icon name="grid" size={16} />{S.who}</b>} />
        </div>
      )}
      {body}
    </Theme>
  );

  return (
    <div className="sc" ref={band}>
      <Line value={screen} onChange={setScreen} short={bw > 0 && bw < 560} mode={mode} />
      <div className="sc-stage" onPointerEnter={(e) => e.pointerType === "mouse" && setOver(true)} onPointerLeave={() => setOver(false)}
        onFocus={() => setInside(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setInside(false); }}>
        <div className="sc-fit" style={{ width: W * s, height: H * s }}>
          <div className="sc-frame" ref={frame} aria-hidden style={{ width: W, height: H, transform: s < 1 ? `scale(${s})` : undefined }} {...hoverOnly}>{app}</div>
        </div>
        <p className="sr">{S.label}: a sample app built from Pro components.</p>
      </div>
      <Presets value={preset} turn={turn} onPick={pick} onNext={next} auto={running} paused={paused} mode={mode} />
    </div>
  );
}
