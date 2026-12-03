import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { solutions } from "@/data/solutions";
import { locales } from "@/i18n/config";
import { site } from "@/data/site";

const base = site.domain;

interface Route {
  path: string;
  zh: string;
  en: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}

const routes: Route[] = [
  { path: "", zh: "/", en: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/solutions", zh: "/solutions", en: "/solutions", changeFrequency: "monthly", priority: 0.8 },
  { path: "/industries", zh: "/industries", en: "/industries", changeFrequency: "monthly", priority: 0.7 },
  { path: "/case-studies", zh: "/case-studies", en: "/case-studies", changeFrequency: "monthly", priority: 0.7 },
  { path: "/insights", zh: "/insights", en: "/insights", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", zh: "/contact", en: "/contact", changeFrequency: "monthly", priority: 0.6 },
  ...services.map<Route>((s) => ({
    path: s.route,
    zh: s.route,
    en: s.route,
    changeFrequency: "monthly",
    priority: 0.8,
  })),
  ...industries.map<Route>((i) => ({
    path: `/industries#${i.id}`,
    zh: `/industries#${i.id}`,
    en: `/industries#${i.id}`,
    changeFrequency: "monthly",
    priority: 0.4,
  })),
  ...solutions.map<Route>((s) => ({
    path: `/solutions/${s.id}`,
    zh: `/solutions/${s.id}`,
    en: `/solutions/${s.id}`,
    changeFrequency: "monthly",
    priority: 0.8,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap<MetadataRoute.Sitemap[number]>((route) =>
    locales.map((lang) => ({
      url: `${base}/${lang}${route.path}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          "zh-CN": `${base}/zh${route[lang]}`,
          en: `${base}/en${route[lang]}`,
          "x-default": `${base}/zh${route[lang]}`,
        },
      },
    })),
  );
}