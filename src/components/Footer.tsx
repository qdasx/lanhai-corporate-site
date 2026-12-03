"use client";

import Link from "next/link";
import { site } from "@/data/site";
import { solutions } from "@/data/solutions";
import { useI18n, localizedPath } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function Footer() {
  const { lang, t } = useI18n();
  const L = (value: { zh: string; en: string }) => pick(value, lang as Locale);
  const brand = lang === "zh" ? site.nameCn : site.name;

  return (
    <footer className="hairline-t border-paper/[0.07] bg-ink">
      <div className="container-site py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:gap-10">
          <div>
            <Link href="#top" className="inline-flex items-baseline gap-2.5">
              <span className="font-display text-xl font-medium tracking-[0.08em] text-paper">
                {brand}
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-stone">
              {t.footer.about}
            </p>
            <p className="mt-8 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-smoke">
              {t.footer.location}
            </p>
          </div>

          <nav aria-label={t.footer.navSolutions}>
            <h3 className="eyebrow text-stone">{t.footer.navSolutions}</h3>
            <ul className="mt-6 flex flex-col gap-3.5">
              {solutions.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <Link
                    href={localizedPath(lang, `/solutions/${s.id}`)}
                    className="text-sm text-paper/70 transition-colors duration-300 hover:text-champagne"
                  >
                    {L(s.headline)}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href={localizedPath(lang, "/solutions")}
                  className="text-sm text-champagne/80 transition-colors duration-300 hover:text-champagne"
                >
                  {t.footer.allSolutions}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={t.footer.navCompany}>
            <h3 className="eyebrow text-stone">{t.footer.navCompany}</h3>
            <ul className="mt-6 flex flex-col gap-3.5">
              {t.footer.companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={localizedPath(lang, l.href)}
                    className="text-sm text-paper/70 transition-colors duration-300 hover:text-champagne"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow text-stone">{t.footer.navConnect}</h3>
            <ul className="mt-6 flex flex-col gap-3.5">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-sm text-paper/70 transition-colors duration-300 hover:text-champagne"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm text-paper/70 transition-colors duration-300 hover:text-champagne"
                >
                  {site.email}
                </a>
              </li>
              <li>
                {site.whatsapp ? (
                  <a
                    href={site.whatsapp}
                    className="text-sm text-paper/70 transition-colors duration-300 hover:text-champagne"
                  >
                    WhatsApp
                  </a>
                ) : (
                  <span className="text-sm text-paper/40">{t.footer.whatsappOnRequest}</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline-t mt-16 flex flex-col gap-5 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-smoke">
            © {new Date().getFullYear()} {brand}. {t.footer.rights}
          </p>
          <ul className="flex items-center gap-8">
            {t.footer.legal.map((l) => (
              <li key={l.href}>
                <Link
                  href={localizedPath(lang, l.href)}
                  className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-smoke transition-colors duration-300 hover:text-champagne"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}