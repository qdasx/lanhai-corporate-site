"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { channels } from "@/data/channels";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

function ChannelName({ name }: { name: string }) {
  return (
    <span className="px-8 md:px-12">
      <span className="block whitespace-nowrap font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium leading-none tracking-tight text-stone transition-colors duration-500 hover:text-champagne">
        {name}
      </span>
    </span>
  );
}

export function ChannelShowcase() {
  const { lang, t } = useI18n();
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = channels[active];

  return (
    <section id="channels" className="relative overflow-hidden bg-ink py-32 md:py-44">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.channels.eyebrow}
          title={t.channels.title}
          description={t.channels.description}
        />
      </div>

      <div className="marquee-hover-pause mt-16 md:mt-24">
        <div
          className="animate-marquee flex w-max items-center py-6"
          style={{ "--marquee-duration": "52s" } as React.CSSProperties}
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {channels.map((c, i) => (
                <button
                  key={`${copy}-${pick(c.name, lang as Locale)}`}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group cursor-pointer"
                  aria-label={`${pick(c.name, lang as Locale)}: ${c.services.join(", ")}`}
                >
                  <ChannelName name={pick(c.name, lang as Locale)} />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container-site mt-4 md:mt-10">
        <div className="hairline-t flex flex-col gap-6 pt-8 md:flex-row md:items-end md:justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={pick(current.name, lang as Locale) + lang}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-3"
            >
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-champagne">
                {pick(current.name, lang as Locale)}
              </p>
              <p className="text-sm text-stone">
                {pick(current.tagline, lang as Locale)}
              </p>
            </motion.div>
          </AnimatePresence>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-smoke">
            {t.channels.hover}
          </p>
        </div>
      </div>
    </section>
  );
}