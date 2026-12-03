"use client";

import { useParams } from "next/navigation";
import { localizedPath } from "@/i18n/client";
import { dictionaries } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const lang = isLocale(params?.lang) ? params.lang : "zh";
  const t = dictionaries[lang];

  return (
    <section className="grain relative flex min-h-svh items-center bg-ink">
      <div className="container-site">
        <p className="font-mono text-[0.68rem] tracking-[0.3em] text-champagne">
          {t.notFound.code}
        </p>
        <h1 className="display-zh mt-8 max-w-2xl text-paper">
          {t.notFound.title}
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-stone">
          {t.notFound.sub}
        </p>
        <a
          href={localizedPath(lang, "/")}
          className="group mt-12 inline-flex items-center gap-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] text-champagne"
        >
          {t.notFound.home}
          <span aria-hidden="true" className="text-paper transition-transform duration-500 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}