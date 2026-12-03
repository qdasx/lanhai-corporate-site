"use client";

import { cases } from "@/data/cases";
import { Reveal, Eyebrow } from "@/components/ui/SectionHeading";
import { FinalCTA } from "@/components/FinalCTA";
import { useI18n } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function CaseStudiesPage() {
  const { lang, t } = useI18n();

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pb-20 pt-40 md:pb-28 md:pt-48">
        <div className="container-site">
          <Reveal>
            <Eyebrow>{t.caseStudiesPage.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display-lg mt-10 max-w-4xl text-paper">
              {t.caseStudiesPage.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-stone">
              {t.caseStudiesPage.sub}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink pb-32 md:pb-44">
        <div className="container-site">
          {cases.map((c, i) => (
            <Reveal key={c.index} delay={i * 0.06}>
              <article className="hairline-b py-14 md:py-20">
                <p className="eyebrow flex items-center gap-6 text-stone">
                  <span className="text-champagne">{c.index}</span>
                  <span className="h-px w-10 bg-stone/30" aria-hidden="true" />
                  {pick(c.industry, lang as Locale)}
                </p>
                <h2 className="mt-8 font-display text-3xl font-medium tracking-tight text-paper md:text-5xl">
                  {pick(c.title, lang as Locale)}
                </h2>

                <dl className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                  <div className="hairline-t pt-6">
                    <dt className="eyebrow text-stone">
                      {t.caseStudiesPage.fields[0]}
                    </dt>
                    <dd className="mt-4 text-sm leading-relaxed text-paper/75">
                      {pick(c.challenge, lang as Locale)}
                    </dd>
                  </div>
                  <div className="hairline-t pt-6">
                    <dt className="eyebrow text-stone">
                      {t.caseStudiesPage.fields[1]}
                    </dt>
                    <dd className="mt-4 text-sm leading-relaxed text-paper/75">
                      {pick(c.strategy, lang as Locale)}
                    </dd>
                  </div>
                  <div className="hairline-t pt-6">
                    <dt className="eyebrow text-stone">
                      {t.caseStudiesPage.fields[2]}
                    </dt>
                    <dd className="mt-4 text-sm leading-relaxed text-paper/75">
                      {pick(c.execution, lang as Locale)}
                    </dd>
                  </div>
                  <div className="hairline-t pt-6">
                    <dt className="eyebrow text-stone">
                      {t.caseStudiesPage.fields[3]}
                    </dt>
                    <dd className="mt-4 flex flex-wrap gap-2">
                      {c.channels.map((ch) => (
                        <span
                          key={ch}
                          className="border border-paper/15 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-stone"
                        >
                          {ch}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                <div className="mt-10 inline-flex items-center gap-4 border border-paper/15 px-6 py-4">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-smoke">
                    {t.caseStudiesPage.fields[4]}
                  </span>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-champagne">
                    {pick(c.results, lang as Locale)}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
