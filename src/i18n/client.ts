"use client";

import { useParams, usePathname } from "next/navigation";
import { dictionaries } from "@/i18n/dictionaries";
import { isLocale, localizedPath, stripLocale, locales } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function useI18n() {
  const params = useParams<{ lang?: string }>();
  const lang: Locale = isLocale(params?.lang) ? params.lang : "zh";
  const t = dictionaries[lang];
  return { lang, t };
}

export function useLocalizedLinks() {
  const { lang } = useI18n();
  const pathname = usePathname();
  const rest = stripLocale(pathname);

  const links = locales
    .filter((l) => l !== lang)
    .map((l) => ({
      lang: l,
      href: localizedPath(l, rest),
    }));

  return { lang, links, pathname };
}

export { localizedPath };