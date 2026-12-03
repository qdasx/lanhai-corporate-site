"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/Button";
import { useI18n, localizedPath } from "@/i18n/client";

interface Solution {
  _id?: string;
  num?: string;
  verbZh?: string;
  verbEn?: string;
  titleZh?: string;
  titleEn?: string;
  itemsZh?: string[];
  itemsEn?: string[];
  href?: string;
  order?: number;
}

interface CapabilitiesProps {
  solutions?: Solution[];
}

function CapabilityRow({
  cap,
  index,
  lang,
}: {
  cap: Solution;
  index: number;
  lang: 'zh' | 'en';
}) {
  const reduce = useReducedMotion();
  const verb = lang === 'zh' ? cap.verbZh : cap.verbEn;
  const title = lang === 'zh' ? cap.titleZh : cap.titleEn;
  const items = lang === 'zh' ? cap.itemsZh : cap.itemsEn;
  const href = cap.href || '/solutions';

  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: reduce ? 0 : 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="hairline-b group relative block transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-charcoal"
    >
      <div className="grid grid-cols-2 items-baseline gap-6 py-10 md:grid-cols-[5rem_10rem_1fr_auto] md:gap-10 md:py-14">
        <span className="font-mono text-[0.68rem] tracking-[0.2em] text-stone">
          {cap.num || String(index + 1)}
        </span>
        <span className="flex items-baseline gap-4 md:col-start-2">
          <span className="font-display text-2xl font-medium tracking-tight text-champagne md:text-3xl">
            {verb}
          </span>
          <span className="hidden font-display text-2xl font-medium tracking-tight text-paper md:block md:text-3xl">
            {title}
          </span>
        </span>
        <span className="col-span-2 col-start-1 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-stone md:col-span-1 md:col-start-3 md:justify-self-end md:text-right">
          {items?.map((item) => (
            <span key={item} className="whitespace-nowrap">
              {item}
              <span className="ml-3 text-smoke/60" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </span>
        <span className="col-start-2 hidden items-center justify-end md:col-start-4 md:flex">
          <Arrow className="h-4 w-4 text-stone opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:opacity-100 group-hover:text-champagne" />
        </span>
      </div>
    </motion.a>
  );
}

interface CapabilitiesProps {
  solutions?: Solution[];
}

export function Capabilities({ solutions = [] }: CapabilitiesProps) {
  const { lang } = useI18n();

  return (
    <section id="capabilities" className="relative bg-ink py-32 md:py-44">
      <div className="container-site">
        <SectionHeading
          eyebrow="Core Capabilities"
          title={
            <>
              Empowering <br />
              Your Growth
            </>
          }
          description="End-to-end capabilities spanning strategy, creative, technology, and operations across all major Chinese platforms."
        />

        <div className="hairline-t mt-16 md:mt-24">
          {solutions.map((c, i) => (
            <CapabilityRow
              key={c._id || String(i)}
              cap={{
                num: c.num,
                verbZh: c.verbZh,
                verbEn: c.verbEn,
                titleZh: c.titleZh,
                titleEn: c.titleEn,
                itemsZh: c.itemsZh,
                itemsEn: c.itemsEn,
                href: c.href || '/solutions',
              }}
              index={i}
              lang={lang}
            />
          ))}
        </div>

        <div className="mt-14">
          <a
            href="/solutions"
            className="group inline-flex items-center gap-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] text-champagne"
          >
            Explore All Solutions
            <Arrow className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}