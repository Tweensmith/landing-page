import * as kitTheme from "../../../components/_shared/theme.jsx";

// Nothing on these pages is raised (owner, 2026-11-22). The `porcelain` preset still switches the kit's raised
// material on for Button and Switch, so each page switches it back off for everything inside it. Written to keep
// working once the kit no longer has the material at all. Used by the landing page (App.jsx) and the MCP page (mcp.jsx).
const Material = kitTheme.MaterialContext;
const FLAT = Object.freeze({ raised: false });
export const Flat = ({ children }) => (Material ? <Material.Provider value={FLAT}>{children}</Material.Provider> : children);
