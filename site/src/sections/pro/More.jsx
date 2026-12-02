import { lazy, useCallback, useLayoutEffect, useRef } from "react";
import { Lazy } from "../../lib/Lazy.jsx";
import { proSoon } from "../../copy.jsx";
import { Title } from "../../lib/Title.jsx";
import { WaitForm, useWaitlist } from "./shared.jsx";
import { Balance } from "./Balance.jsx";
import { Hidden } from "./Hidden.jsx";
import { Tag } from "./Tag.jsx";

// Four apps made from Pro components, under the words: their own chunk, loaded as the section comes near. The four
// earlier boards (an angled board, a window, an assembly and a deck) are parked in sections/parked/Boards.jsx.
const Showcase = lazy(() => import("./Showcase.jsx").then((m) => ({ default: m.Showcase })));

/** The Pro section: the balance, and under its one point the name, the line and the email field, over the shelves the
 *  pointer uncovers. Until a service takes addresses (src/links.js, `waitlist`) there is no field and nothing in its place
 *  (owner, 2026-12-01: "Remove 'Not live yet'"). The pointer is followed over the whole section. */
export function More({ mode }) {
  const w = useWaitlist();
  const hidden = useRef(null);
  const tag = useRef(null);
  const ripple = useCallback((x, y, s) => hidden.current?.ripple(x, y, s), []);
  const hit = useCallback((x, y, s) => { ripple(x, y, s); tag.current?.kick((x < window.innerWidth / 2 ? -1 : 1) * s * 70); }, [ripple]);
  const down = useCallback(() => tag.current?.drop(), []);
  // The shelves the pointer uncovers stay above the four apps: the layer ends where the showcase starts and fades out
  // before it, so nothing is drawn behind the names above the frame or the presets under it (owner, 2026-12-02:
  // "manage the distracting background around the action btns above and below the dashboard").
  const below = useRef(null);
  useLayoutEffect(() => {
    const el = below.current, sect = el?.closest("section");
    if (!el || !sect) return;
    const set = () => sect.style.setProperty("--pw-top", `${el.offsetTop}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(sect);
    return () => ro.disconnect();
  }, []);
  const [name, line] = [<>{proSoon.name} <Tag ref={tag} onLand={ripple}>{proSoon.tier}</Tag><span className="sr">.</span></>, proSoon.title[1]];
  return (
    <>
      <Hidden ref={hidden} />
      <Balance onHit={hit} onDown={down} />
      <div className="pwsay">
        <Title id="pro-h" parts={[name, line]} />
        {w.open && <WaitForm w={w} />}
      </div>
      <div ref={below}><Lazy minHeight={900} margin="900px 0px"><Showcase mode={mode} /></Lazy></div>
    </>
  );
}
