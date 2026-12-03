"use client";

import { site } from "@/data/site";
import { services } from "@/data/services";
import { Reveal, Eyebrow } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useI18n, localizedPath } from "@/i18n/client";
import { pick } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function ContactPage() {
  const { lang, t } = useI18n();

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pb-24 pt-40 md:pb-32 md:pt-48">
        <div className="container-site">
          <Reveal>
            <Eyebrow>{t.contactPage.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display-lg mt-10 max-w-4xl text-paper">
              {t.contactPage.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-stone">
              {t.contactPage.sub}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink pb-32 md:pb-44">
        <div className="container-site grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Reveal>
              <h2 className="eyebrow flex items-center gap-4 text-stone">
                <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />
                {t.contactPage.directLines}
              </h2>
            </Reveal>
            <div className="mt-10 flex flex-col gap-8">
              <Reveal delay={0.06}>
                <a
                  href={`mailto:${site.email}`}
                  className="group block border-b border-stone/20 pb-6"
                >
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-smoke">
                    {t.contactPage.email}
                  </p>
                  <p className="mt-3 font-display text-xl font-medium tracking-tight text-paper transition-colors duration-500 group-hover:text-champagne md:text-2xl">
                    {site.email}
                  </p>
                </a>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="block border-b border-stone/20 pb-6">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-smoke">
                    {t.contactPage.whatsapp}
                  </span>
                  <span className="mt-3 block font-display text-xl font-medium tracking-tight text-paper/60 md:text-2xl">
                    {t.contactPage.availableOnRequest}
                  </span>
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="block">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-smoke">
                    {t.contactPage.base}
                  </span>
                  <span className="mt-3 block font-display text-xl font-medium tracking-tight text-paper/60 md:text-2xl">
                    {t.contactPage.baseValue}
                  </span>
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="mt-16">
              <h2 className="eyebrow flex items-center gap-4 text-stone">
                <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />
                {t.contactPage.whatWeDo}
              </h2>
              <ul className="mt-8 flex flex-col">
                {services.slice(0, 6).map((s, i) => (
                  <li key={s.slug}>
                    <a
                      href={localizedPath(lang, s.route)}
                      className="hairline-b group flex items-baseline justify-between py-4"
                    >
                      <span className="text-sm text-paper/70 transition-colors duration-300 group-hover:text-champagne">
                        {pick(s.name, lang)}
                      </span>
                      <span className="font-mono text-[0.6rem] tracking-[0.2em] text-smoke">
                        0{i + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <form
                action={`mailto:${site.email}`}
                method="post"
                encType="text/plain"
                className="flex flex-col gap-8"
              >
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="eyebrow text-stone"
                    >
                      {t.contactPage.name}
                    </label>
                    <input
                      id="name"
                      name="Name"
                      type="text"
                      required
                      placeholder={t.contactPage.namePlaceholder}
                      className="border-b border-stone/25 bg-transparent pb-3 text-base text-paper placeholder:text-stone/40 focus:border-champagne focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="company"
                      className="eyebrow text-stone"
                    >
                      {t.contactPage.company}
                    </label>
                    <input
                      id="company"
                      name="Company"
                      type="text"
                      placeholder={t.contactPage.companyPlaceholder}
                      className="border-b border-stone/25 bg-transparent pb-3 text-base text-paper placeholder:text-stone/40 focus:border-champagne focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="eyebrow text-stone">
                    {t.contactPage.emailLabel}
                  </label>
                  <input
                    id="email"
                    name="Email"
                    type="email"
                    required
                    placeholder={t.contactPage.emailPlaceholder}
                    className="border-b border-stone/25 bg-transparent pb-3 text-base text-paper placeholder:text-stone/40 focus:border-champagne focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="eyebrow text-stone">
                    {t.contactPage.need}
                  </label>
                  <select
                    id="service"
                    name="Service"
                    className="border-b border-stone/25 bg-transparent pb-3 text-base text-paper focus:border-champagne focus:outline-none"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      {t.contactPage.needPlaceholder}
                    </option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.slug} className="bg-charcoal">
                        {pick(s.name, lang)}
                      </option>
                    ))}
                    <option value="Not sure yet" className="bg-charcoal">
                      {t.contactPage.notSure}
                    </option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="eyebrow text-stone">
                    {t.contactPage.message}
                  </label>
                  <textarea
                    id="message"
                    name="Message"
                    rows={5}
                    placeholder={t.contactPage.messagePlaceholder}
                    className="border-b border-stone/25 bg-transparent pb-3 text-base text-paper placeholder:text-stone/40 focus:border-champagne focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <Button type="submit">{t.contactPage.send}</Button>
                </div>
                <p className="text-xs leading-relaxed text-smoke">
                  {t.contactPage.note}
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
