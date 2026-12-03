"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { industries } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IndustryArt } from "@/components/IndustryArt";
import { Arrow } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function IndustryExplorer() {
  const { lang, t } = useI18n();
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = industries[active];

  return (
    <section id="industries" className="relative bg-ink py-32 md:py-44">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.industryExplorer.eyebrow}
          title={
            <>
              {t.industryExplorer.title[0]}
              <br />
              {t.industryExplorer.title[1]}
            </>
          }
          description={t.industryExplorer.description}
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="hairline-t">
            {industries.map((ind, i) => (
              <button
                key={ind.id}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cn(
                  "hairline-b group block w-full cursor-pointer py-7 text-left transition-colors duration-500 md:py-9",
                  i === active ? "text-paper" : "text-stone",
                )}
                aria-pressed={i === active}
              >
                <span className="flex items-baseline gap-6 md:gap-10">
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] opacity-60">
                    0{i + 1}
                  </span>
                  <span className="flex items-center justify-between gap-6">
                    <span
                      className={cn(
                        "font-display text-[clamp(1.6rem,3vw,2.6rem)] font-medium tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        i === active && !reduce && "translate-x-3",
                      )}
                    >
                      {pick(ind.name, lang as Locale)}
                    </span>
                    <Arrow
                      className={cn(
                        "h-4 w-4 shrink-0 text-champagne transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        i === active
                          ? "translate-x-1 opacity-100"
                          : "opacity-0",
                      )}
                    />
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id + lang}
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 1.01 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative aspect-[4/5] overflow-hidden bg-charcoal"
                >
                  <IndustryArt
                    variant={current.art}
                    accent={current.accent}
                    className="absolute inset-0 scale-[1.02] opacity-80 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-7">
                    <div>
                      <p className="eyebrow text-champagne">
                        {pick(current.name, lang as Locale)}
                      </p>
                      <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone">
                        {pick(current.note, lang as Locale)}
                      </p>
                    </div>
                    <span className="font-mono text-[0.62rem] tracking-[0.25em] text-stone/70">
                      0{active + 1}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:hidden">
          <div className="aspect-[4/3] overflow-hidden bg-charcoal">
            <IndustryArt
              variant={current.art}
              accent={current.accent}
              className="h-full w-full opacity-80"
            />
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">
            {pick(current.note, lang as Locale)}
          </p>
        </div>
      </div>
    </section>
  );
}