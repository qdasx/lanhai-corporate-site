"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";
import { Arrow } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useI18n, localizedPath } from "@/i18n/client";
import type { Locale } from "@/i18n/config";

interface NavItem {
  label: string;
  href: string;
}

function buildNav(t: ReturnType<typeof useI18n>["t"], lang: Locale): NavItem[] {
  return [
    { label: t.nav.solutions, href: localizedPath(lang, "/solutions") },
    { label: t.nav.industries, href: localizedPath(lang, "/industries") },
    { label: t.nav.work, href: localizedPath(lang, "/case-studies") },
    { label: t.nav.insights, href: localizedPath(lang, "/insights") },
    { label: t.nav.about, href: localizedPath(lang, "/#about") },
  ];
}

export function Navbar() {
  const { lang, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  const links = buildNav(t, lang);
  const brand = lang === "zh" ? site.nameCn : site.name;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled || open
          ? "border-b border-paper/[0.07] bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="container-site flex h-[4.5rem] items-center justify-between"
      >
        <a
          href="#top"
          className="group flex items-baseline gap-2.5"
          aria-label={brand}
        >
          <span className="font-display text-[1.05rem] font-medium tracking-[0.08em] text-paper">
            {brand}
          </span>
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.22em] text-stone transition-colors duration-300 hover:text-paper"
            >
              {l.label}
            </a>
          ))}
          <LanguageSwitcher />
        </div>

        <div className="hidden lg:block">
          <a
            href={localizedPath(lang, "/contact")}
            className="group inline-flex items-center gap-2.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.22em] text-paper"
          >
            {t.nav.startProject}
            <Arrow className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-champagne" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          className="relative flex h-11 w-11 items-center justify-center lg:hidden"
        >
          <span
            className={cn(
              "absolute h-px w-6 bg-paper transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              open ? "rotate-45" : "-translate-y-[4px]",
            )}
          />
          <span
            className={cn(
              "absolute h-px w-6 bg-paper transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              open ? "-rotate-45" : "translate-y-[4px]",
            )}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-[4.5rem] z-40 flex flex-col justify-between bg-ink px-7 pb-10 pt-6 lg:hidden"
          >
            <div className="flex flex-col">
              <div className="flex justify-end pb-4">
                <LanguageSwitcher />
              </div>
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.08 + i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="hairline-b flex items-baseline justify-between py-5 text-paper"
                >
                  <span className="font-display text-3xl font-medium tracking-tight">
                    {l.label}
                  </span>
                  <span className="font-mono text-[0.6rem] tracking-[0.3em] text-stone">
                    0{i + 1}
                  </span>
                </motion.a>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              <a
                href={localizedPath(lang, "/contact")}
                onClick={() => setOpen(false)}
                className="inline-flex h-14 items-center justify-between bg-paper px-7 font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink"
              >
                {t.nav.startProject} <Arrow />
              </a>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-stone">
                {site.email}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}