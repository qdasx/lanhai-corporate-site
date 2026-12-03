"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/Button";
import { useI18n, localizedPath } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import type { Insight } from "@/sanity/lib/client";

interface InsightsSectionProps {
  insights: Insight[];
}

export function InsightsSection({ insights }: InsightsSectionProps) {
  const { lang, t } = useI18n();
  const reduce = useReducedMotion();
  const featured = insights.find((i) => i.featured) ?? insights[0] ?? {
    categoryZh: '',
    categoryEn: '',
    readTimeZh: '',
    readTimeEn: '',
    titleZh: '',
    titleEn: '',
    excerptZh: '',
    excerptEn: '',
  };
  const rest = insights.filter((i) => i !== featured);

  return (
    <section id="insights" className="relative bg-ink py-32 md:py-44">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.insightsSection.eyebrow}
          title={t.insightsSection.title}
          description={t.insightsSection.description}
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <motion.a
            href={localizedPath(lang, "/insights")}
            initial={{ opacity: 0, y: reduce ? 0 : 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between border-t border-stone/20 pt-8"
          >
            <div>
              <p className="eyebrow flex items-center gap-4 text-champagne">
                {t.insightsSection.featured}
                <span className="h-px flex-1 bg-stone/20" aria-hidden="true" />
              </p>
              <p className="mt-8 font-mono text-[0.62rem] uppercase tracking-[0.25em] text-stone">
                {pick({ zh: featured.categoryZh ?? '', en: featured.categoryEn ?? '' }, lang as Locale)} —{" "}
                {pick({ zh: featured.readTimeZh ?? '', en: featured.readTimeEn ?? '' }, lang as Locale)}
              </p>
              <h3 className="mt-6 max-w-xl font-display text-[clamp(1.7rem,3.4vw,2.9rem)] font-medium leading-tight tracking-tight text-paper transition-colors duration-500 group-hover:text-champagne">
                {pick({ zh: featured.titleZh ?? '', en: featured.titleEn ?? '' }, lang as Locale)}
              </h3>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-stone">
                {pick({ zh: featured.excerptZh ?? '', en: featured.excerptEn ?? '' }, lang as Locale)}
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-paper">
              {t.insightsSection.readInsight}
              <Arrow className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-champagne" />
            </span>
          </motion.a>

          <div className="flex flex-col">
            {rest.map((insight, i) => (
              <motion.a
                key={insight.slug?.current ?? insight._id ?? String(i)}
                href={localizedPath(lang, "/insights")}
                initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="hairline-b group flex items-baseline justify-between gap-8 py-6 first:pt-0"
              >
                <span>
                  <span className="block font-mono text-[0.6rem] uppercase tracking-[0.25em] text-stone">
                    {pick({ zh: insight.categoryZh ?? '', en: insight.categoryEn ?? '' }, lang as Locale)} —{" "}
                    {pick({ zh: insight.readTimeZh ?? '', en: insight.readTimeEn ?? '' }, lang as Locale)}
                  </span>
                  <span className="mt-2.5 block font-display text-xl font-medium leading-snug tracking-tight text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 md:text-2xl">
                    {pick({ zh: insight.titleZh ?? '', en: insight.titleEn ?? '' }, lang as Locale)}
                  </span>
                </span>
                <Arrow className="hidden h-4 w-4 shrink-0 text-stone opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 group-hover:text-champagne md:block" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}