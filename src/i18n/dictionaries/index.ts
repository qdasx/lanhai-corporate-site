import type { Dictionary } from "./en";
import { dictionary as en } from "./en";
import { dictionary as zh } from "./zh";
import type { Locale } from "../config";

export type { Dictionary } from "./en";

export const dictionaries: Record<Locale, Dictionary> = { zh, en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}