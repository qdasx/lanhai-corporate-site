"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/Button";
import { useI18n, localizedPath } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import type { CaseStudy } from "@/sanity/lib/client";

function CaseRow({ item, index }: { item: CaseStudy; index: number }) {
  const { lang, t } = useI18n();
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={localizedPath(lang, "/case-studies")}
      initial={{ opacity: 0, y: reduce ? 0 : 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="hairline-b group block py-10 md:py-14"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex items-baseline gap-8 md:gap-12">
          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-smoke">
            {item.order ?? index + 1}
          </span>
          <div>
            <p className="eyebrow text-smoke">
              {pick({ zh: item.industryZh ?? '', en: item.industryEn ?? '' }, lang as Locale)}
            </p>
            <h3 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-5xl">
              {pick({ zh: item.titleZh ?? '', en: item.titleEn ?? '' }, lang as Locale)}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-10 pl-[3.6rem] md:pl-0">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-smoke">
              {t.caseStudies.channelsLabel}
            </p>
            <p className="text-sm text-cocoa">
              {item.tags?.join(" · ") ?? ""}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-smoke">
              {t.caseStudies.resultsLabel}
            </p>
            <p className="text-sm text-champagne">
              {pick({ zh: item.resultsZh ?? '', en: item.resultsEn ?? '' }, lang as Locale)}
            </p>
          </div>
          <Arrow className="hidden h-4 w-4 shrink-0 text-cocoa opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:opacity-100 md:block" />
        </div>
      </div>
    </motion.a>
  );
}

interface CaseStudiesProps {
  caseStudies: CaseStudy[];
}

export function CaseStudies({ caseStudies }: CaseStudiesProps) {
  const { t } = useI18n();

  return (
    <section id="work" className="relative bg-paper py-32 text-ink md:py-44">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.caseStudies.eyebrow}
          title={t.caseStudies.title}
          description={t.caseStudies.description}
        />

        <div className="hairline-t mt-16 md:mt-24">
          {caseStudies.map((c, i) => (
            <CaseRow key={c._id ?? c.slug?.current ?? String(i)} item={c} index={i} />
          ))}
        </div>
        <p className="mt-10 max-w-xl text-sm leading-relaxed text-smoke">
          {t.caseStudies.note}
        </p>
      </div>
    </section>
  );
}