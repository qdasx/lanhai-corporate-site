import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { CaseStudiesPage } from "@/components/CaseStudiesPage";

type LayoutParams<T extends string> = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: LayoutParams<"/[lang]/case-studies">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.meta.caseStudies.title,
    description: t.meta.caseStudies.description,
    alternates: { canonical: `/${lang}/case-studies` },
  };
}

export async function generateStaticParams() {
  return [{ lang: "zh" }, { lang: "en" }];
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <CaseStudiesPage />;
}