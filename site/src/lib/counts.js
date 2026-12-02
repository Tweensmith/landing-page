import { web, totals } from "virtual:catalogue";

import { SPECIMEN_SLUGS } from "../lists.js";

const freeWeb = web.filter((m) => m.free);

/** Every number the page states, computed from the kit's meta.json files at build time. */
export const counts = {
  native: totals.patterns, // the Expo app patterns, shown as a preview; the native core is not one of them and is not out
  freeWeb: freeWeb.length,
  freeWebPresets: freeWeb.filter((m) => m.presets > 0).length,
  freeWebStates: freeWeb.filter((m) => m.states > 0).length,
  freeWebRanged: freeWeb.filter((m) => m.ranges > 0).length,
  freeWebPresetTotal: freeWeb.reduce((n, m) => n + m.presets, 0),
  specimens: SPECIMEN_SLUGS.length,
};
export { freeWeb };
