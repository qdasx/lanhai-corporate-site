import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { getDictionary } from "@/i18n/dictionaries";
import { htmlLang, isLocale, locales } from "@/i18n/config";
import { site } from "@/data/site";
import "../globals.css";

type LayoutParams<T extends string> = {
  params: Promise<{ lang: string }>
}

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutParams<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  const brand = lang === "zh" ? site.nameCn : site.name;
  return {
    metadataBase: new URL(site.domain),
    title: {
      default: t.meta.defaultTitle,
      template: `%s | ${brand}`,
    },
    description: t.meta.defaultDescription,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        "zh-CN": `${site.domain}/zh`,
        en: `${site.domain}/en`,
        "x-default": `${site.domain}/zh`,
      },
    },
    openGraph: {
      type: "website",
      locale: lang === "zh" ? "zh_CN" : "en_US",
      siteName: brand,
      title: t.meta.ogTitle,
      description: t.meta.ogDescription,
      url: `${site.domain}/${lang}`,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: t.meta.ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.ogTitle,
      description: t.meta.ogDescription,
      images: ["/og.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0B0B0A",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
  params,
}: LayoutParams<"/[lang]"> & { children: React.ReactNode }) {
  const { lang } = await params;
  const locale: "zh" | "en" = isLocale(lang) ? lang : "zh";
  const t = getDictionary(locale);
  const brand = locale === "zh" ? site.nameCn : site.name;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand,
    alternateName: locale === "zh" ? site.name : site.nameCn,
    url: `${site.domain}/${locale}`,
    description:
      locale === "zh"
        ? "澜海纵横是中国企业的全球增长伙伴——B2B 网站建设、海外客户获取、跨境电商运营与国际营销。"
        : "Global growth partner for Chinese businesses — B2B websites, overseas customer acquisition, cross-border e-commerce operations and global marketing.",
    areaServed: "Worldwide",
  };

  return (
    <html lang={htmlLang[locale]} className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body 
        className="bg-ink text-paper font-sans antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}