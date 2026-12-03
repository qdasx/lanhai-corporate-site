"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Reveal, SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/client";

function Node({
  phase,
  index,
}: {
  phase: { name: string; note: string };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const reduce = useReducedMotion();

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-[2.5rem_1fr] items-baseline gap-5 py-8 transition-colors duration-700 md:grid-cols-[4rem_14rem_1fr] md:gap-10 md:py-10",
        inView ? "text-ink" : "text-stone/45",
      )}
    >
      <span
        className={cn(
          "font-mono text-[0.68rem] tracking-[0.2em] transition-colors duration-700",
          inView ? "text-champagne" : "text-stone/45",
        )}
      >
        0{index + 1}
      </span>
      <h3
        className={cn(
          "font-display text-2xl font-medium tracking-tight transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:text-4xl",
          inView && !reduce ? "translate-x-3" : "translate-x-0",
        )}
      >
        {phase.name}
      </h3>
      <p
        className={cn(
          "col-start-2 max-w-sm text-sm leading-relaxed transition-opacity duration-700 md:col-start-3 md:justify-self-end md:text-right",
          inView ? "opacity-100 text-smoke" : "opacity-40",
        )}
      >
        {phase.note}
      </p>
    </div>
  );
}

export function GrowthSystem() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative bg-paper py-32 text-ink md:py-44">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.growthSystem.eyebrow}
          title={
            <>
              {t.growthSystem.title[0]}
              <br />
              {t.growthSystem.title[1]}
            </>
          }
          description={t.growthSystem.description}
        />

        <div ref={sectionRef} className="relative mt-20 md:mt-28">
          {!reduce ? (
            <div className="absolute bottom-0 left-[1.25rem] top-0 w-px bg-stone/20 md:left-[2rem]">
              <motion.div
                style={{ scaleY: lineScale }}
                className="h-full w-full origin-top bg-champagne/80"
              />
            </div>
          ) : null}

          <Reveal>
            <div className="border-l border-stone/20 pl-6 md:pl-10">
              {t.growthSystem.phases.map((p, i) => (
                <Node key={p.name} phase={p} index={i} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}