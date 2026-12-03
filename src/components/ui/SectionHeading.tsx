"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-64px" }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  tone?: "on-ink" | "on-paper";
}

export function Eyebrow({ children, className, tone = "on-ink" }: EyebrowProps) {
  return (
    <div
      className={cn(
        "eyebrow flex items-center gap-4",
        tone === "on-ink" ? "text-stone" : "text-smoke",
        className,
      )}
    >
      <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "on-ink" | "on-paper";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "on-ink",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className="max-w-4xl">
        <Reveal>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            className={cn(
              "display-lg mt-8",
              tone === "on-ink" ? "text-paper" : "text-ink",
            )}
          >
            {title}
          </h2>
        </Reveal>
      </div>
      {description ? (
        <Reveal delay={0.16} className="max-w-sm shrink-0">
          <p
            className={cn(
              "text-[0.9375rem] leading-relaxed",
              tone === "on-ink" ? "text-stone" : "text-smoke",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
