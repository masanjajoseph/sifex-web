"use client";

import { motion } from "framer-motion";
import { Plane, Ship, ArrowRight, MapPin, Sun, Anchor } from "lucide-react";
import { useIsRTL } from "@/hooks/use-direction";
import type { ServiceBenefit } from "@/types";
import { resolveIcon } from "@/config/icons";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { CTASection } from "@/components/sections/cta-section";
import { useCMSData } from "@/components/layout/cms-provider";
import { useTranslations } from "next-intl";

const pageSlug = "zanzibar-delivery";

const coverage = [
  "Stone Town", "Mkunazini", "Kisimamajongoo", "Mlandege",
  "Michenzani", "Kwaalimsha", "Kilimani", "Amani",
  "Mpendae", "Muembetanga", "Fuoni", "Mombasa",
  "Mkunguni", "Kiembe Samaki", "Mtoni", "Bububu",
  "Manga", "Mazizini", "Kisimamajongoo", "Kikwajuni",
];

export default function ZanzibarDeliveryPage() {
  const cms = useCMSData();
  const t = useTranslations("zanzibar");
  const isRTL = useIsRTL();
  const service = cms.services.find(s => s.href.includes(pageSlug));

  const benefits: ServiceBenefit[] = service?.benefits?.length
    ? service.benefits
    : [{ icon: "Ship", title: "", description: "" }, { icon: "Clock", title: "", description: "" }, { icon: "Shield", title: "", description: "" }, { icon: "Globe", title: "", description: "" }];

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: isRTL ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">{t("badge")}</span>
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mt-4 mb-6">
                {t("heading")}
              </h2>
              <p className="text-lg text-dark-500 dark:text-dark-200 leading-relaxed mb-6">
                {t("desc1")}
              </p>
              <p className="text-lg text-dark-500 dark:text-dark-200 leading-relaxed mb-8">
                {t("desc2")}
              </p>
              <Link href="/pricing">
                <Button size="lg" className="group">
                  {t("cta")} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: isRTL ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-gradient-to-br from-teal-500 to-teal-700 rounded-3xl p-10 text-white">
                <Sun className="w-12 h-12 mb-6 text-white/60" />
                <h3 className="text-2xl font-bold mb-2">{t("officeTitle")}</h3>
                <p className="text-white/80 mb-4">{t("officeDesc")}</p>
                <div className="flex items-center gap-4 text-lg">
                  <Anchor className="w-5 h-5" />
                  <span>{t("doorToDoor")}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mb-6">{t("routesTitle")}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cms.routes.filter(r => r.destination.includes("Zanzibar")).map((route, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      {route.method === "air" ? <Plane className="w-5 h-5 text-brand-500" /> : <Ship className="w-5 h-5 text-blue-500" />}
                      <Badge variant={route.method === "air" ? "default" : "secondary"}>{route.method === "air" ? "Air Freight" : "Sea Freight"}</Badge>
                    </div>
                    <h3 className="text-xl font-bold font-heading text-dark-700 dark:text-white mb-3">{route.origin} → {route.destination}</h3>
                    <p className="text-dark-500 dark:text-dark-200 mb-4">{route.description}</p>
                    <div className="flex items-center justify-between text-sm text-dark-400">
                      <span>⏱ {route.duration}</span>
                      <span>📅 {route.frequency}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mb-6">{t("benefitsTitle")}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((item, index) => {
              const Icon = resolveIcon(item.icon);
              return (
                <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-8 h-8 text-brand-500" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-dark-700 dark:text-white mb-3">{item.title || t(`benefit${index + 1}Title`)}</h3>
                  <p className="text-sm text-dark-500 dark:text-dark-200">{item.description || t(`benefit${index + 1}Desc`)}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mb-6">{t("coverageTitle")}</h2>
            <p className="text-lg text-dark-500 dark:text-dark-200">{t("coverageDesc")}</p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            {coverage.map((area) => (
              <span key={area} className="px-4 py-2 rounded-full bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-600 text-sm text-dark-600 dark:text-dark-200 shadow-sm">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
