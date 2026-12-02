import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { useReducedMotion } from "motion/react";

/*
 * The word Pro, as a tag held by one pin (owner, 2026-12-01: "What if the Pro is creatively designed as a Badge or
 * something?"). It is the last piece to come down: it drops after the beam's pieces, lands in its place at the end of
 * the name, swings on its pin and comes to rest; the pin is then the rest green, like the point under the beam. The
 * landings on the beam, the page's scroll and a passing pointer set it swinging again. The hues in its letters and
 * round its edge run with the angle, so they come to rest with it.
 *
 * It is a word, not a control: nothing happens on a press. `ref.drop()` lets it go (once), `ref.kick(n)` knocks it.
 * `onLand(x, y, strength)` when it lands. Under reduced motion it hangs at rest and nothing moves it.
 */
const SPRING = [90, 6.4];      // the kit's "playful" stiffness, let swing a little longer: it hangs, the beam is held
const REST = -5, G = 2900, FROM = 190;

export const Tag = forwardRef(function Tag({ children, onLand }, ref) {
  const tag = useRef(null), api = useRef(null);
  const still = useReducedMotion();
  const tell = useRef(onLand); tell.current = onLand;
  const dropped = useRef(false);
  useImperativeHandle(ref, () => ({ drop: () => api.current?.drop(), kick: (n) => api.current?.kick(n) }), []);

  useEffect(() => {
    const el = tag.current;
    const s = { a: REST, v: 0, y: 0, vy: 0, state: "rest" };
    let raf = 0, last = 0, seen = true;
    const paint = () => {
      el.style.transform = `translateY(${-s.y}px) rotate(${s.a}deg)`;
      el.style.setProperty("--run", `${(s.a - REST) * 2.2}%`);
    };
    const rest = () => { s.a = REST; s.v = s.y = s.vy = 0; s.state = "rest"; el.style.opacity = 1; paint(); el.toggleAttribute("data-rest", true); };
    const loop = (now) => {
      raf = 0;
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000)); last = now;
      for (let i = 0; i < 2; i++) {
        const h = dt / 2;
        if (s.state === "air") {
          s.vy -= G * h; s.y += s.vy * h;
          if (s.y <= 0) {
            s.y = 0; s.state = "down"; s.v += 260;
            const r = el.getBoundingClientRect();
            tell.current?.(r.left + r.width / 2, r.top + r.height / 2, 1);
          }
        }
        s.v += (-SPRING[0] * (s.a - REST) - SPRING[1] * s.v) * h;
        s.a = Math.max(-40, Math.min(40, s.a + s.v * h));
      }
      el.style.opacity = s.state === "air" ? Math.min(1, (FROM - s.y) / 40 + .1) : 1;
      if (s.state !== "air" && Math.abs(s.a - REST) < .06 && Math.abs(s.v) < .6) return rest();
      paint();
      raf = requestAnimationFrame(loop);
    };
    const wake = () => { if (raf || document.hidden) return; el.toggleAttribute("data-rest", false); last = performance.now(); raf = requestAnimationFrame(loop); };

    if (still || dropped.current) { dropped.current = true; rest(); }
    else { s.state = "wait"; el.style.opacity = 0; }
    if (still) return;

    api.current = {
      drop: () => {
        if (s.state !== "wait") return;
        dropped.current = true;
        if (!seen || document.hidden) return rest();
        s.state = "air"; s.y = FROM; s.vy = -80; s.a = 16; s.v = 0; wake();
      },
      kick: (n) => { if (s.state === "wait" || s.state === "air" || !seen) return; s.state = "down"; s.v = Math.max(-320, Math.min(320, s.v + n)); wake(); },
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (!seen && s.state !== "wait") { cancelAnimationFrame(raf); raf = 0; rest(); }
    });
    io.observe(el.parentElement);
    let y = window.scrollY;
    const scroll = () => { const d = window.scrollY - y; y = window.scrollY; api.current?.kick(Math.max(-40, Math.min(40, d)) * 1.4); };
    const hide = () => { if (document.hidden && raf) { cancelAnimationFrame(raf); raf = 0; rest(); } };
    // a pointer knocks it the way the hand is going; one lying still under a scrolling page does not
    let px = null, py = null;
    const track = (e) => { px = e.clientX; py = e.clientY; };
    const knock = (e) => {
      const d = px === null ? 0 : e.clientX - px, far = px === null ? 9 : Math.hypot(d, e.clientY - py);
      if (e.pointerType === "mouse" ? far < 1 : e.type !== "pointerdown") return;
      const r = el.getBoundingClientRect(), way = e.pointerType === "mouse" && d ? Math.sign(d) : e.clientX < r.left + r.width / 2 ? 1 : -1;
      api.current?.kick(way * (140 + Math.min(160, Math.abs(e.pointerType === "mouse" ? d : 10) * 8)));
    };
    const hold = el.parentElement, host = el.closest("section") ?? hold;
    host.addEventListener("pointermove", track);
    hold.addEventListener("pointerenter", knock); hold.addEventListener("pointerdown", knock);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", hide);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); api.current = null;
      host.removeEventListener("pointermove", track); hold.removeEventListener("pointerenter", knock); hold.removeEventListener("pointerdown", knock);
      window.removeEventListener("scroll", scroll); document.removeEventListener("visibilitychange", hide);
    };
  }, [still]);

  return (
    <span className="pwtag">
      <span className="pwtag__in" ref={tag}><span className="pwtag__pin" aria-hidden /><span className="pwtag__word">{children}</span></span>
    </span>
  );
});
