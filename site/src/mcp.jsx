import { useMemo } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Theme } from "../../components/_shared/theme.jsx";
import { SITE_PRESET, siteTokens, useSiteMode } from "./lib/theme.js";
import { Flat } from "./lib/Flat.jsx";
import { Cursor } from "./lib/Cursor.jsx";
import { MenuHeader } from "./sections/nav/Menu.jsx";
import { McpPage } from "./sections/mcp/McpPage.jsx";
import "./site.css";

// The MCP page, tweensmith.com/mcp/ (owner, 2026-12-09), a document of its own (mcp/index.html) with the landing page's
// top bar and no footer (owner: "Should either have no footer or minimal footer"). The page is short, so the bar stays in
// view and the floating copy of it is not needed. The light and dark switch is in the landing page's footer; here the
// page follows the visitor's choice made there, or the system.
function McpApp() {
  const { mode } = useSiteMode();
  const tokens = useMemo(() => siteTokens(mode), [mode]);
  return (
    <Theme preset={SITE_PRESET} mode={mode} buttonShape="pill" className="page" style={tokens}>
      <Flat>
        <a className="skip" href="#main">Skip to content</a>
        <MenuHeader />
        <McpPage mode={mode} />
        <Cursor />
      </Flat>
    </Theme>
  );
}

// The kit's rule (tokens.json): wrap apps in <MotionConfig reducedMotion="user">.
createRoot(document.getElementById("root")).render(
  <MotionConfig reducedMotion="user">
    <McpApp />
  </MotionConfig>
);
