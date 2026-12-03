"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "solid" | "outline" | "ghost";
  tone?: "on-ink" | "on-paper";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const base =
  "group inline-flex items-center justify-center gap-3 px-8 h-[3.4rem] " +
  "font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] " +
  "transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] " +
  "select-none whitespace-nowrap";

const variants: Record<string, Record<string, string>> = {
  solid: {
    "on-ink":
      "bg-paper text-ink hover:bg-champagne hover:text-ink",
    "on-paper":
      "bg-ink text-paper hover:bg-cocoa hover:text-paper",
  },
  outline: {
    "on-ink":
      "border border-paper/25 text-paper hover:border-champagne/60 hover:text-champagne",
    "on-paper":
      "border border-ink/25 text-ink hover:border-champagne hover:text-cocoa",
  },
  ghost: {
    "on-ink": "text-paper hover:text-champagne",
    "on-paper": "text-ink hover:text-cocoa",
  },
};

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn("h-3 w-3", className)}
    >
      <path
        d="M2 8h11M9 3.5 13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Button({
  children,
  href,
  variant = "solid",
  tone = "on-ink",
  className,
  onClick,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 16, mass: 0.4 });
  const [hovered, setHovered] = useState(false);

  const inner = (
    <>
      <span>{children}</span>
      <Arrow
        className={cn(
          "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          hovered && "translate-x-1.5",
        )}
      />
    </>
  );

  const classes = cn(base, variants[variant][tone], className);

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.22);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.22);
  };

  const handleLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      className="inline-block"
    >
      {href ? (
        <a href={href} className={classes} aria-label={ariaLabel}>
          {inner}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={classes}
          aria-label={ariaLabel}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
