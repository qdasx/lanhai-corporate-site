"use client";

import { notFound } from "next/navigation";
import { getService, services } from "@/data/services";
import { site } from "@/data/site";
import { Reveal, Eyebrow } from "@/components/ui/SectionHeading";
import { Button, Arrow } from "@/components/ui/Button";
import { FinalCTA } from "@/components/FinalCTA";
import { useI18n, localizedPath } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

interface ServicePageProps {
  slug: string;
}

export function ServicePage({ slug }: ServicePageProps) {
  const { lang, t } = useI18n();
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pb-24 pt-40 md:pb-32 md:pt-48">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(180,154,114,0.14),transparent_65%)]" />
          <div className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(42,33,27,0.8),transparent_65%)]" />
        </div>

        <div className="container-site relative">
          <Reveal>
            <Eyebrow>{t.servicePage.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-10 font-mono text-[0.68rem] uppercase tracking-[0.3em] text-champagne">
              {pick(service.verb, lang)}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="display-lg mt-6 max-w-4xl text-paper">
              {pick(service.name, lang)}
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">
              {pick(service.headline, lang)}
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-smoke">
              {pick(service.summary, lang)}
            </p>
          </Reveal>

          <Reveal delay={0.3} className="mt-12">
            <div className="flex flex-wrap gap-2.5">
              {service.channels.map((c) => (
                <span
                  key={c}
                  className="border border-paper/15 px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-stone"
                >
                  {c}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.34} className="mt-14">
            <Button href={`mailto:${site.email}?subject=Project%20Enquiry%20—%20${encodeURIComponent(pick(service.name, lang))}`}>
              {t.finalCta.cta}
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink pb-32 md:pb-44">
        <div className="container-site">
          <div className="hairline-t grid gap-10 pt-16 md:grid-cols-[1fr_1.4fr] md:gap-24">
            <Reveal>
              <h2 className="eyebrow flex items-center gap-4 text-stone">
                <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />
                {t.servicePage.inside}
              </h2>
            </Reveal>
            <ul className="flex flex-col">
              {service.deliverables.map((d, i) => (
                <Reveal key={pick(d, lang)} delay={i * 0.05}>
                  <li className="hairline-b flex items-baseline gap-8 py-5">
                    <span className="font-mono text-[0.65rem] tracking-[0.2em] text-champagne">
                      0{i + 1}
                    </span>
                    <span className="text-base text-paper">{pick(d, lang)}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="mt-24 md:mt-32">
            <Reveal>
              <h2 className="eyebrow flex items-center gap-4 text-stone">
                <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />
                {t.servicePage.related}
              </h2>
            </Reveal>
            <div className="hairline-t mt-10">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.05}>
                  <a
                    href={localizedPath(lang, r.route)}
                    className="hairline-b group flex items-center justify-between py-7 transition-colors duration-500 hover:bg-charcoal"
                  >
                    <span className="flex items-baseline gap-8">
                      <span className="font-mono text-[0.65rem] tracking-[0.2em] text-smoke">
                        0{i + 1}
                      </span>
                      <span className="font-display text-2xl font-medium tracking-tight text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-3xl">
                        {pick(r.name, lang)}
                      </span>
                    </span>
                    <Arrow className="h-4 w-4 text-stone transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-champagne" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}