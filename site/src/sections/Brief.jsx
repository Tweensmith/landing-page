import { lazy } from "react";
import { Lazy } from "../lib/Lazy.jsx";
import "./brief/brief.css";

// Brief, the agent kit, at work (owner, 2026-12-02: show what the agent tools do the way the Pro section shows Pro):
// a job, the calls an agent makes to the kit's MCP server for it with the server's real answers, and the screen they
// build; under it, the line that connects your own agent. sections/brief/Session.jsx.
const Session = lazy(() => import("./brief/Session.jsx").then((m) => ({ default: m.Session })));

export function Brief({ mode = "dark" }) {
  return (
    <section className="section bf" id="brief" aria-labelledby="brief-h">
      <Lazy minHeight={0} fallback={<div className="bf__wait" aria-hidden />}>
        <Session mode={mode} />
      </Lazy>
    </section>
  );
}
