"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/client";

function StageRow({
  index,
  stage,
}: {
  index: number;
  stage: { name: string; desc: string };
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="hairline-b group grid grid-cols-[3rem_1fr] items-baseline gap-4 py-7 md:grid-cols-[5rem_14rem_1fr] md:gap-10 md:py-9"
    >
      <span className="font-mono text-[0.68rem] tracking-[0.2em] text-champagne">
        0{index + 1}
      </span>
      <h3 className="font-display text-2xl font-medium tracking-tight text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-4xl">
        {stage.name}
      </h3>
      <p className="col-start-2 max-w-md text-sm leading-relaxed text-smoke md:col-start-3 md:justify-self-end md:text-right">
        {stage.desc}
      </p>
    </motion.div>
  );
}

export function Differentiation() {
  const { t } = useI18n();

  return (
    <section className="relative bg-paper py-32 text-ink md:py-44">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.differentiation.eyebrow}
          title={
            <>
              {t.differentiation.title[0]}
              <br />
              {t.differentiation.title[1]}
            </>
          }
          description={t.differentiation.description}
        />

        <Reveal delay={0.1} className="mt-20 md:mt-32">
          <div className="hairline-t">
            {t.differentiation.stages.map((s, i) => (
              <StageRow key={s.name} index={i} stage={s} />
            ))}
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-smoke">
            {t.differentiation.stages.map((s, i) => (
              <span key={s.name} className="flex items-center gap-4">
                {i > 0 && (
                  <span className="text-champagne" aria-hidden="true">
                    ↓
                  </span>
                )}
                <span aria-hidden="true">{s.name}</span>
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}