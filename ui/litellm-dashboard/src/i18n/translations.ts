// Aggregated gettext-style translation dictionary.
//
// Keys are the original English source strings; values are the Chinese
// translations. `t(source)` returns the translation when the language is
// "zh" and falls back to the original source otherwise, so adding a new
// translatable string only requires wrapping it in `t(...)` and adding an
// entry to the relevant module dictionary under ./locales.
//
// Strings without an entry render in their original English, so partial
// coverage is always safe.

import { common } from "./locales/common";
import { keys } from "./locales/keys";
import { misc } from "./locales/misc";
import { models } from "./locales/models";
import { safety } from "./locales/safety";
import { settings } from "./locales/settings";
import { teamsUsers } from "./locales/teamsUsers";
import { usageLogs } from "./locales/usageLogs";

export type Language = "en" | "zh";

// Later spreads win on key collisions; `common` is the shared base.
export const zhDictionary: Record<string, string> = {
  ...common,
  ...keys,
  ...models,
  ...teamsUsers,
  ...usageLogs,
  ...safety,
  ...settings,
  ...misc,
};
