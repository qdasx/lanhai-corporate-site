"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/client";

export function Results() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  return (
    <section className="relative bg-ink py-32 md:py-44">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.results.eyebrow}
          title={
            <>
              {t.results.title[0]}
              <br />
              {t.results.title[1]}
            </>
          }
          description={t.results.description}
        />

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-24 md:grid-cols-4">
          {t.results.metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="hairline-t pt-6"
            >
              <p className="font-display text-4xl font-medium tracking-tight text-paper md:text-5xl">
                <span className="text-stone/40">—</span>
                {m.unit}
              </p>
              <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.25em] text-stone">
                {m.label}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-16 max-w-xl text-sm leading-relaxed text-smoke">
          {t.results.note}
        </p>
      </div>
    </section>
  );
}