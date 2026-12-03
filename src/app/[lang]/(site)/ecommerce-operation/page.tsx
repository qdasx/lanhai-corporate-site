import type { Metadata } from "next";
import { getService } from "@/data/services";
import { pick, isLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { ServicePage } from "@/components/ServicePage";

type LayoutParams<T extends string> = {
  params: Promise<{ lang: string }>
}

const slug = "ecommerce-operation";

export async function generateMetadata({ params }: LayoutParams<"/[lang]/ecommerce-operation">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const service = getService(slug);
  if (!service) return {};
  const locale = lang as Locale;
  return {
    title: pick(service.name, locale),
    description: pick(service.metaDescription, locale),
    alternates: { canonical: `/${lang}${service.route}` },
  };
}

export default function Page() {
  return <ServicePage slug={slug} />;
}