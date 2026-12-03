export const locales = ["zh", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh";

export const htmlLang: Record<Locale, string> = {
  zh: "zh-CN",
  en: "en",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export interface Localized {
  zh: string;
  en: string;
}

export function pick(localized: Localized, lang: Locale): string {
  return localized[lang];
}

/** /en/solutions/search -> /solutions/search ; already-clean paths pass through */
export function stripLocale(path: string): string {
  return path.replace(/^\/(zh|en)(?=\/|$)/, "");
}

/** /solutions/search -> /zh/solutions/search */
export function localizedPath(lang: Locale, path: string): string {
  if (!path.startsWith("/") || path.startsWith("mailto:")) return path;
  return `/${lang}${path === "/" ? "" : path}`;
}