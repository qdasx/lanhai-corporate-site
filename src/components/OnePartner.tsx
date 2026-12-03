"use client";

import { Reveal, Eyebrow } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/client";

export function OnePartner() {
  const { t } = useI18n();

  return (
    <section
      id="partnership"
      className="relative bg-paper py-32 text-ink md:py-48"
    >
      <div className="container-site">
        <Reveal>
          <Eyebrow tone="on-paper">{t.onePartner.eyebrow}</Eyebrow>
        </Reveal>

        <div className="mt-14 max-w-5xl">
          <Reveal delay={0.08}>
            <h2 className="display-xl">
              {t.onePartner.title[0]}
              <br />
              {t.onePartner.title[1]}
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-10 md:mt-24 md:flex-row md:justify-between">
          <Reveal delay={0.14} className="max-w-2xl">
            <p className="text-lg leading-relaxed text-cocoa md:text-xl">
              {t.onePartner.body}
            </p>
          </Reveal>
          <Reveal delay={0.2} className="max-w-xs">
            <p className="text-sm leading-relaxed text-smoke">
              {t.onePartner.sub}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-28 md:mt-40">
          <div className="hairline-t flex flex-col gap-3 pt-8 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-smoke md:flex-row md:items-center md:justify-between">
            {t.onePartner.line.map((item, i) => (
              <span key={item} className="flex items-center gap-3">
                {i > 0 && <span className="hidden text-champagne md:block">—</span>}
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}