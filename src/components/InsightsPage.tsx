"use client";

import { insights } from "@/data/insights";
import { Reveal, Eyebrow } from "@/components/ui/SectionHeading";
import { FinalCTA } from "@/components/FinalCTA";
import { useI18n } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function InsightsPage() {
  const { lang, t } = useI18n();
  const featured = insights.find((i) => i.featured) ?? insights[0];
  const rest = insights.filter((i) => i !== featured);

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pb-20 pt-40 md:pb-28 md:pt-48">
        <div className="container-site">
          <Reveal>
            <Eyebrow>{t.insightsPage.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display-lg mt-10 text-paper">
              {t.insightsPage.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-stone">
              {t.insightsPage.sub}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink pb-32 md:pb-44">
        <div className="container-site">
          <Reveal>
            <article className="group block border-t border-stone/20 py-14 md:py-20">
              <p className="eyebrow flex items-center gap-4 text-champagne">
                {t.insightsPage.featured}
                <span className="h-px flex-1 bg-stone/20" aria-hidden="true" />
              </p>
              <p className="mt-8 font-mono text-[0.62rem] uppercase tracking-[0.25em] text-stone">
                {pick(featured.category, lang as Locale)} —{" "}
                {pick(featured.readTime, lang as Locale)}
              </p>
              <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4.5vw,3.8rem)] font-medium leading-[1.05] tracking-tight text-paper transition-colors duration-500 group-hover:text-champagne">
                {pick(featured.title, lang as Locale)}
              </h2>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-stone">
                {pick(featured.excerpt, lang as Locale)}
              </p>
              <span className="mt-10 inline-flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-stone">
                {t.insightsSection.fullArticle}
              </span>
            </article>
          </Reveal>

          <div className="grid gap-px bg-stone/10">
            {rest.map((insight, i) => (
              <Reveal key={insight.slug} delay={i * 0.04}>
                <article className="group flex flex-col gap-6 bg-ink p-10 transition-colors duration-500 hover:bg-charcoal md:flex-row md:items-start md:justify-between md:p-12">
                  <div className="max-w-2xl">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-stone">
                      {pick(insight.category, lang as Locale)} —{" "}
                      {pick(insight.readTime, lang as Locale)}
                    </p>
                    <h2 className="mt-4 font-display text-2xl font-medium leading-snug tracking-tight text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 md:text-3xl">
                      {pick(insight.title, lang as Locale)}
                    </h2>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone">
                      {pick(insight.excerpt, lang as Locale)}
                    </p>
                  </div>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-smoke md:mt-2">
                    {t.insightsSection.forthcoming}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}