import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { IndustriesPage } from "@/components/IndustriesPage";

type LayoutParams<T extends string> = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: LayoutParams<"/[lang]/industries">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.meta.industries.title,
    description: t.meta.industries.description,
    alternates: { canonical: `/${lang}/industries` },
  };
}

export async function generateStaticParams() {
  return [{ lang: "zh" }, { lang: "en" }];
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <IndustriesPage />;
}