"use client";

import { Reveal, Eyebrow } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { useI18n, localizedPath } from "@/i18n/client";

export function FinalCTA() {
  const { lang, t } = useI18n();

  return (
    <section
      id="contact"
      className="grain relative overflow-hidden bg-ink py-40 md:py-56"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />

      <div className="container-site relative">
        <Reveal>
          <Eyebrow>{t.finalCta.eyebrow}</Eyebrow>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="display-xl mt-12 text-paper">
            {t.finalCta.title[0]}
            <br />
            {t.finalCta.title[1].includes("?") ? (
              <>
                {t.finalCta.title[1].replace("?", "")}
                <span className="text-champagne">?</span>
              </>
            ) : (
              t.finalCta.title[1]
            )}
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-10 max-w-md text-base leading-relaxed text-stone md:text-lg">
            {t.finalCta.body}
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-14">
          <div className="flex flex-col items-start gap-5 md:flex-row md:items-center">
            <Button href={`mailto:${site.email}`}>{t.finalCta.cta}</Button>
            <Button href={localizedPath(lang, "/contact")} variant="outline" tone="on-ink">
              {t.finalCta.cta2}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.36}>
          <p className="mt-16 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-smoke">
            {site.email}
          </p>
        </Reveal>
      </div>
    </section>
  );
}