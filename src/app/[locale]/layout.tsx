import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { CMSProvider } from "@/components/layout/cms-provider";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { Toaster } from "@/components/ui/toaster";
import { fetchServices, fetchTestimonials, fetchFAQs, fetchCareers, fetchBranches, fetchStatistics, fetchPartners, fetchRoutes, fetchBlogPosts } from "@/lib/sanity-data";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return {
    title: {
      default: "SIFEX | International Shipping & Logistics",
      template: "%s | SIFEX",
    },
    description: "Sifex is an International Shipping Company that offers high quality air transport and sea freight services from Guangzhou China and Dubai to Dar es Salaam and Zanzibar in Tanzania.",
    keywords: ["shipping", "logistics", "air cargo", "sea freight", "China to Tanzania", "Dubai to Tanzania", "SIFEX", "cargo", "freight"],
    openGraph: {
      title: "SIFEX | International Shipping & Logistics",
      description: "Premium air cargo and sea freight services from China and Dubai to Tanzania.",
      type: "website",
      locale: locale === "ar" ? "ar_AE" : locale === "sw" ? "sw_TZ" : locale === "zh" ? "zh_CN" : "en_US",
      siteName: "SIFEX",
    },
    twitter: {
      card: "summary_large_image",
      title: "SIFEX | International Shipping & Logistics",
      description: "Premium air cargo and sea freight services from China and Dubai to Tanzania.",
    },
    robots: { index: true, follow: true },
    alternates: {
      canonical: "/",
      languages: {
        en: "/en",
        sw: "/sw",
        zh: "/zh",
        ar: "/ar",
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();
  const isRTL = locale === "ar";

  const [services, testimonials, faqs, careers, branches, statistics, partners, routes, blogPosts] = await Promise.all([
    fetchServices(),
    fetchTestimonials(),
    fetchFAQs(),
    fetchCareers(),
    fetchBranches(),
    fetchStatistics(),
    fetchPartners(),
    fetchRoutes(),
    fetchBlogPosts(),
  ]);

  return (
    <html lang={locale} dir={isRTL ? "rtl" : "ltr"} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-white dark:bg-dark-900 text-dark-700 dark:text-dark-50 antialiased">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <CMSProvider data={{ services, testimonials, faqs, careers, branches, statistics, partners, routes, blogPosts }}>
              <ScrollProgress />
              <Header />
              <main>{children}</main>
              <Footer />
              <WhatsAppButton />
              <Toaster />
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Organization",
                    name: "SIFEX",
                    url: process.env.NEXT_PUBLIC_SITE_URL || "https://sifex.co.tz",
                    logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://sifex.co.tz"}/logo.png`,
                    description: "International shipping and logistics company connecting China, Dubai, and Tanzania.",
                    address: [
                      { "@type": "PostalAddress", addressLocality: "Dar es Salaam", addressCountry: "TZ" },
                      { "@type": "PostalAddress", addressLocality: "Guangzhou", addressCountry: "CN" },
                      { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
                    ],
                    contactPoint: {
                      "@type": "ContactPoint",
                      telephone: "+255-688-930-963",
                      contactType: "customer service",
                      email: "info@sifex.co.tz",
                    },
                    sameAs: [
                      "https://wa.me/255688930963",
                    ],
                  }),
                }}
              />
            </CMSProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
