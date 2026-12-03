"use client";

import { site } from "@/data/site";
import { useI18n } from "@/i18n/client";

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { t } = useI18n();
  const sections = kind === "privacy" ? t.legal.privacy : t.legal.terms;

  return (
    <section className="grain relative bg-ink pb-32 pt-40 md:pt-48">
      <div className="container-site max-w-3xl">
        <h1 className="display-lg text-paper">
          {kind === "privacy" ? t.legal.privacyTitle : t.legal.termsTitle}
        </h1>
        <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.25em] text-stone">
          {t.legal.lastUpdated}
        </p>

        <div className="mt-16 flex flex-col gap-10 text-sm leading-relaxed text-stone">
          {sections.map((item: { heading: string; body: string }, i: number) => (
            <div key={item.heading}>
              <h2 className="eyebrow text-champagne">{item.heading}</h2>
              <p className="mt-4">
                {item.body}
                {i === sections.length - 1 && (
                  <>
                    {" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="text-champagne underline-offset-4 hover:underline"
                    >
                      {site.email}
                    </a>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}