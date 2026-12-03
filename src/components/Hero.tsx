"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GlobalNetwork } from "@/components/GlobalNetwork";
import { Button, Arrow } from "@/components/ui/Button";
import { useI18n } from "@/i18n/client";

const EASE = [0.16, 1, 0.3, 1] as const;

function HeroLine({
  text,
  delay,
}: {
  text: string;
  delay: number;
}) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
      <motion.span
        initial={{ y: reduce ? 0 : "110%", opacity: reduce ? 0 : 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay, ease: EASE }}
        className="block"
      >
        {text}
      </motion.span>
    </span>
  );
}

interface HeroProps {
  data?: {
    titleZh?: string;
    titleEn?: string;
    subtitleZh?: string;
    subtitleEn?: string;
    ctaTextZh?: string;
    ctaTextEn?: string;
    ctaLink?: string;
    backgroundImage?: { asset?: { _ref?: string } };
  };
}

export function Hero({ data }: HeroProps) {
  const { lang } = useI18n();
  const reduce = useReducedMotion();

  const title = lang === 'zh' ? data?.titleZh : data?.titleEn;
  const subtitle = lang === 'zh' ? data?.subtitleZh : data?.subtitleEn;
  const ctaText = lang === 'zh' ? data?.ctaTextZh : data?.ctaTextEn;
  const ctaLink = data?.ctaLink || '/contact';

  const lines = title?.split('\n') || [];

  return (
    <section
      id="top"
      className="grain relative flex min-h-svh flex-col justify-end overflow-hidden bg-ink"
      aria-label="Introduction"
    >
      {/* Background visual */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
        className="absolute inset-0"
      >
        <GlobalNetwork />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 50% 100%, rgba(11,11,10,0) 30%, rgba(11,11,10,0.72) 100%), linear-gradient(to bottom, rgba(11,11,10,0.62) 0%, rgba(11,11,10,0.15) 35%, rgba(11,11,10,0.62) 100%)",
          }}
        />
      </motion.div>

      <div className="container-site relative z-10 flex min-h-svh flex-col justify-end pb-24 pt-36 md:pb-28">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.18, ease: EASE }}
          className="mb-8 flex items-center justify-between md:mb-14"
        >
          <p className="eyebrow flex items-center gap-3 text-stone">
            <span className="h-1 w-1 rounded-full bg-champagne" aria-hidden="true" />
            {subtitle}
          </p>
        </motion.div>

        <h1 className="display-hero text-paper">
          {lines.map((line, i) => (
            <HeroLine key={line} text={line} delay={reduce ? 0 : 0.42 + i * 0.14} />
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: reduce ? 0 : 1.05, ease: EASE }}
          className="mt-12 flex flex-col gap-8 md:mt-16 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p className="font-display text-lg leading-snug text-paper md:text-xl">
              {subtitle}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <Button href={ctaLink}>{ctaText || 'Contact Us'}</Button>
            <a
              href="#partnership"
              className="group inline-flex items-center gap-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.22em] text-stone transition-colors duration-300 hover:text-paper"
            >
              Explore
              <Arrow className="rotate-90 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-ink/80" />
    </section>
  );
}