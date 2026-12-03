"use client";

import { industries } from "@/data/industries";
import { Reveal, Eyebrow } from "@/components/ui/SectionHeading";
import { IndustryArt } from "@/components/IndustryArt";
import { Arrow } from "@/components/ui/Button";
import { FinalCTA } from "@/components/FinalCTA";
import { useI18n, localizedPath } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function IndustriesPage() {
  const { lang, t } = useI18n();

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pb-20 pt-40 md:pb-28 md:pt-48">
        <div className="container-site">
          <Reveal>
            <Eyebrow>{t.industriesPage.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display-lg mt-10 max-w-4xl text-paper">
              {t.industriesPage.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-stone">
              {t.industriesPage.sub}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink pb-32 md:pb-44">
        <div className="container-site grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.id} delay={(i % 3) * 0.06}>
              <article className="group relative overflow-hidden bg-charcoal">
                <div className="aspect-[4/3] overflow-hidden">
                  <IndustryArt
                    variant={ind.art}
                    accent={ind.accent}
                    className="h-full w-full opacity-75 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <p className="eyebrow flex items-center justify-between text-stone">
                    <span>{pick(ind.name, lang as Locale)}</span>
                    <span className="text-champagne">0{i + 1}</span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-stone">
                    {pick(ind.note, lang as Locale)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="container-site mt-20 flex flex-col items-start gap-5 md:mt-28">
          <Reveal>
            <p className="max-w-lg text-lg leading-relaxed text-paper">
              {t.industriesPage.discuss}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={localizedPath(lang, "/contact")}
              className="group inline-flex items-center gap-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] text-champagne"
            >
              {t.industriesPage.discussCta}
              <Arrow className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
