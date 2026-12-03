import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { SolutionsIndexPage } from "@/components/SolutionsIndexPage";

type LayoutParams<T extends string> = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: LayoutParams<"/[lang]/solutions">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.meta.solutions.title,
    description: t.meta.solutions.description,
    alternates: { canonical: `/${lang}/solutions` },
  };
}

export async function generateStaticParams() {
  return [{ lang: "zh" }, { lang: "en" }];
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <SolutionsIndexPage />;
}