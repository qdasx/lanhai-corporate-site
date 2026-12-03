import type { Metadata } from "next";
import { getSolution } from "@/data/solutions";
import { pick, isLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { SolutionDetail } from "@/components/SolutionDetail";

type LayoutParams<T extends string> = {
  params: Promise<{ lang: string; id: string }>
}

export async function generateMetadata({ params }: LayoutParams<"/[lang]/solutions/[id]">): Promise<Metadata> {
  const { lang, id } = await params;
  if (!isLocale(lang)) return {};
  const solution = getSolution(id);
  if (!solution) return {};
  const locale = lang as Locale;
  return {
    title: pick(solution.headline, locale),
    description: pick(solution.metaDescription, locale),
    alternates: { canonical: `/${lang}/solutions/${id}` },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string; id: string }> }) {
  const { id } = await params;
  return <SolutionDetail id={id} />;
}