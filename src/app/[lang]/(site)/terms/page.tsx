import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { LegalPage } from "@/components/LegalPage";

type LayoutParams<T extends string> = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: LayoutParams<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.meta.terms.title,
    description: t.meta.terms.description,
    alternates: { canonical: `/${lang}/terms` },
    robots: { index: false, follow: false },
  };
}

export async function generateStaticParams() {
  return [{ lang: "zh" }, { lang: "en" }];
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <LegalPage kind="terms" />;
}