"use client";

import Link from "next/link";
import { useI18n, useLocalizedLinks } from "@/i18n/client";
import { cn } from "@/lib/utils";

const NAMES = { zh: "中文", en: "EN" } as const;

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, t } = useI18n();
  const { links } = useLocalizedLinks();

  return (
    <span
      className={cn(
        "group relative inline-flex items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.22em]",
        className,
      )}
      role="group"
      aria-label={t.nav.switchLanguage}
    >
      <span
        className={cn(
          "cursor-default transition-colors duration-300",
          lang === "zh" ? "text-paper" : "text-stone/70",
        )}
      >
        {NAMES.zh}
      </span>
      <span aria-hidden="true" className="text-stone/40">
        /
      </span>
      {links.find((l) => l.lang === "en") ? (
        <Link
          href={links.find((l) => l.lang === "en")!.href}
          lang="en"
          className={cn(
            "transition-colors duration-300 hover:text-champagne",
            lang === "en" ? "pointer-events-none text-paper" : "text-stone/70",
          )}
        >
          {NAMES.en}
        </Link>
      ) : (
        <span
          className={cn(
            "pointer-events-none transition-colors duration-300",
            lang === "en" ? "text-paper" : "text-stone/70",
          )}
        >
          {NAMES.en}
        </span>
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap border border-paper/10 bg-charcoal px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-paper opacity-0 transition-all duration-300 group-hover:-translate-y-0 group-hover:opacity-100"
      >
        {t.nav.switchLanguage}
      </span>
    </span>
  );
}