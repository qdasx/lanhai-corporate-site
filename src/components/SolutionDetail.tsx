"use client";

import { notFound } from "next/navigation";
import { getSolution, solutions } from "@/data/solutions";
import { site } from "@/data/site";
import { Reveal, Eyebrow } from "@/components/ui/SectionHeading";
import { Button, Arrow } from "@/components/ui/Button";
import { IndustryArt } from "@/components/IndustryArt";
import { FinalCTA } from "@/components/FinalCTA";
import { useI18n, localizedPath } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

interface SolutionDetailProps {
  id: string;
}

export function SolutionDetail({ id }: SolutionDetailProps) {
  const { lang, t } = useI18n();
  const solution = getSolution(id);
  if (!solution) notFound();

  const related = solutions.filter((s) => s.id !== id);
  const other = (lang === "zh" ? "en" : "zh") as Locale;

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pb-16 pt-40 md:pb-24 md:pt-48">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(180,154,114,0.14),transparent_65%)]" />
          <div className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(42,33,27,0.8),transparent_65%)]" />
        </div>

        <div className="container-site relative">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <Reveal>
                <Eyebrow>
                  {solution.num} — {pick(solution.headline, lang)}
                </Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="display-zh mt-10 text-paper">
                  {pick(solution.headline, lang)}
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-8 max-w-xl text-base leading-relaxed text-stone">
                  {pick(solution.tagline, lang)}
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-smoke">
                  {pick(solution.intro, lang)}
                </p>
              </Reveal>
              {solution.channels.length > 0 ? (
                <Reveal delay={0.26} className="mt-10">
                  <div className="flex flex-wrap gap-2.5">
                    {solution.channels.map((c) => (
                      <span
                        key={pick(c, lang)}
                        className="border border-paper/15 px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-stone"
                      >
                        {pick(c, lang)}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ) : null}
            </div>
            <Reveal delay={0.15} className="hidden lg:block">
              <div className="overflow-hidden">
                <IndustryArt
                  variant={solution.art}
                  accent={solution.accent}
                  className="h-full w-full opacity-80"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink pb-24 md:pb-32">
        <div className="container-site">
          <div className="hairline-t grid gap-10 pt-16 md:grid-cols-[1fr_1.4fr] md:gap-24">
            <Reveal>
              <h2 className="eyebrow flex items-center gap-4 text-stone">
                <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />
                {t.solutionDetail.challenge}
              </h2>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-lg leading-relaxed text-paper">
                {pick(solution.challenge, lang)}
              </p>
            </Reveal>
          </div>

          <div className="hairline-t mt-16 grid gap-10 pt-16 md:grid-cols-[1fr_1.4fr] md:gap-24">
            <Reveal>
              <h2 className="eyebrow flex items-center gap-4 text-stone">
                <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />
                {t.solutionDetail.approach}
              </h2>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-lg leading-relaxed text-stone">
                {pick(solution.approach, lang)}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="hairline-t bg-charcoal/40 pb-24 md:pb-32">
        <div className="container-site">
          <Reveal className="pt-16 md:pt-24">
            <Eyebrow>{t.solutionDetail.inside}</Eyebrow>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden bg-paper/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {solution.groups.map((g, i) => (
              <div key={pick(g.label, lang)} className="bg-ink p-8">
                <p className="flex items-baseline justify-between">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-champagne">
                    {pick(g.label, lang)}
                  </span>
                  <span className="font-mono text-[0.62rem] tracking-[0.2em] text-smoke">
                    0{i + 1}
                  </span>
                </p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {g.items.map((item) => (
                    <li key={`${pick(g.label, lang)}-${pick(item, lang)}`} className="text-[0.9375rem] leading-relaxed text-paper/85">
                      {pick(item, lang)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink pb-24 md:pb-32">
        <div className="container-site">
          <div className="hairline-t grid gap-10 pt-16 md:grid-cols-[1fr_1.4fr] md:gap-24">
            <Reveal>
              <h2 className="eyebrow flex items-center gap-4 text-stone">
                <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />
                {t.solutionDetail.process}
              </h2>
            </Reveal>
            <ul className="flex flex-col">
              {solution.process.map((p, i) => (
                <Reveal key={pick(p.name, lang)} delay={i * 0.05}>
                  <li className="hairline-b flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:gap-8">
                    <span className="font-mono text-[0.65rem] tracking-[0.2em] text-champagne">
                      0{i + 1}
                    </span>
                    <span className="w-44 shrink-0 font-display text-xl font-medium tracking-tight text-paper">
                      {pick(p.name, lang)}
                    </span>
                    <span className="text-sm leading-relaxed text-stone">{pick(p.note, lang)}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="hairline-t bg-charcoal/40 pb-24 md:pb-32">
        <div className="container-site">
          <Reveal className="pt-16 md:pt-24">
            <Eyebrow>{t.solutionDetail.measure}</Eyebrow>
          </Reveal>
          <div className="hairline-t mt-12 flex flex-wrap gap-x-12 gap-y-5">
            {solution.measurement.map((m, i) => (
              <Reveal key={pick(m, lang)} delay={i * 0.05}>
                <p className="flex items-baseline gap-4">
                  <span className="font-mono text-[0.62rem] tracking-[0.2em] text-champagne">
                    0{i + 1}
                  </span>
                  <span className="text-base text-paper">{pick(m, lang)}</span>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink pb-24 pt-2 md:pb-32">
        <div className="container-site">
          <Reveal>
            <h2 className="eyebrow flex items-center gap-4 text-stone">
              <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />
              {t.solutionDetail.allSolutions}
            </h2>
          </Reveal>
          <div className="mt-10">
            {related.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.04}>
                <a
                  href={localizedPath(lang, `/solutions/${r.id}`)}
                  className="hairline-b group flex flex-col justify-between gap-3 py-7 transition-all duration-500 hover:bg-charcoal md:flex-row md:items-center"
                >
                  <span className="flex items-baseline gap-6">
                    <span className="font-mono text-[0.62rem] tracking-[0.2em] text-smoke">
                      {r.num}
                    </span>
                    <span className="font-display text-xl font-medium tracking-tight text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-2xl">
                      {pick(r.headline, lang)}
                    </span>
                  </span>
                  <span className="flex items-center gap-4 pl-12 md:pl-0">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-stone">
                      {pick(r.headline, other)}
                    </span>
                    <Arrow className="h-4 w-4 text-stone transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-champagne" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}