"use client";

import Link from "next/link";
import { solutions, architecture } from "@/data/solutions";
import { Reveal, Eyebrow } from "@/components/ui/SectionHeading";
import { IndustryArt } from "@/components/IndustryArt";
import { Arrow } from "@/components/ui/Button";
import { FinalCTA } from "@/components/FinalCTA";
import { useI18n, localizedPath } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function SolutionsIndexPage() {
  const { lang, t } = useI18n();

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pb-20 pt-40 md:pb-28 md:pt-48">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(180,154,114,0.14),transparent_65%)]" />
          <div className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(42,33,27,0.8),transparent_65%)]" />
        </div>
        <div className="container-site relative">
          <Reveal>
            <Eyebrow>{t.solutionsIndex.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display-lg mt-10 max-w-4xl text-paper">
              {t.solutionsIndex.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-stone">
              {t.solutionsIndex.sub}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-site grid gap-x-10 gap-y-14 pb-24 md:grid-cols-2 lg:grid-cols-3 md:pb-32">
        {solutions.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 0.06}>
            <Link href={localizedPath(lang, `/solutions/${s.id}`)} className="group block">
              <article className="relative overflow-hidden bg-charcoal">
                <div className="aspect-[4/3] overflow-hidden">
                  <IndustryArt
                    variant={s.art}
                    accent={s.accent}
                    className="h-full w-full opacity-75 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <p className="eyebrow flex items-center justify-between text-stone">
                    <span>{pick(s.headline, lang === "zh" ? "en" : "zh" as Locale)}</span>
                    <span className="text-champagne">{s.num}</span>
                  </p>
                  <h2 className="display-zh mt-4 text-paper">{pick(s.headline, lang)}</h2>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-stone">
                    {pick(s.tagline, lang)}
                  </p>
                </div>
              </article>
            </Link>
          </Reveal>
        ))}
      </section>

      <section className="hairline-t bg-charcoal/40 pb-32 md:pb-44">
        <div className="container-site">
          <div className="pt-16 md:pt-24">
            <Reveal>
              <Eyebrow>{t.solutionsIndex.architectureEyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-zh mt-8 max-w-3xl text-paper">
                {t.solutionsIndex.architectureTitle}
              </h2>
            </Reveal>
          </div>
          <div className="hairline-t mt-14">
            {architecture.map((a, i) => (
              <Reveal key={pick(a.name, lang)} delay={i * 0.04}>
                <div className="hairline-b flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:gap-12">
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] text-champagne">
                    0{i + 1}
                  </span>
                  <span className="w-44 shrink-0 font-display text-xl font-medium tracking-tight text-paper md:text-2xl">
                    {pick(a.name, lang)}
                  </span>
                  <span className="w-16 shrink-0 text-sm text-smoke">
                    {pick(a.name, lang === "zh" ? "en" : "zh" as Locale)}
                  </span>
                  <span className="text-sm leading-relaxed text-stone">{pick(a.note, lang)}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink pb-32 md:pb-44">
        <div className="container-site flex flex-col items-start gap-5">
          <Reveal>
            <p className="max-w-lg text-lg leading-relaxed text-paper">
              {t.solutionsIndex.talk}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href={localizedPath(lang, "/contact")}
              className="group inline-flex items-center gap-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] text-champagne"
            >
              {t.solutionsIndex.talkCta}
              <Arrow className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}