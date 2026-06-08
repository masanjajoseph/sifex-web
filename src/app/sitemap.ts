import type { MetadataRoute } from "next";

const locales = ["en", "sw", "zh", "ar"] as const;
const staticRoutes = [
  "", "/about", "/services", "/services/air-cargo", "/services/sea-freight",
  "/services/china-shipping", "/services/dubai-shipping", "/services/zanzibar-delivery",
  "/tracking", "/pricing", "/faq", "/blog", "/contact", "/branches",
  "/testimonials", "/careers", "/terms", "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    for (const locale of locales) {
      entries.push({
        url: `https://sifex.co.tz/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" ? "daily" : "weekly",
        priority: route === "" ? 1.0 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `https://sifex.co.tz/${l}${route}`])
          ),
        },
      });
    }
  }

  return entries;
}
