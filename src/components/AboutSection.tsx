"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/client";

export function AboutSection() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative bg-paper py-32 text-ink md:py-44">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.aboutSection.eyebrow}
          title={
            <>
              {t.aboutSection.title[0]}
              <br />
              {t.aboutSection.title[1]}
            </>
          }
        />

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="max-w-md text-lg leading-relaxed text-cocoa md:text-xl">
              {t.aboutSection.body}
            </p>
          </Reveal>

          <div className="hairline-t">
            {t.aboutSection.principles.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="hairline-b grid grid-cols-[2.5rem_1fr] items-baseline gap-5 py-5 md:grid-cols-[3rem_12rem_1fr] md:py-6"
              >
                <span className="font-mono text-[0.65rem] tracking-[0.2em] text-champagne">
                  0{i + 1}
                </span>
                <h3 className="font-display text-lg font-medium tracking-tight text-ink md:text-xl">
                  {p.name}
                </h3>
                <p className="col-start-2 text-sm leading-relaxed text-smoke md:col-start-3">
                  {p.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}