"use client";

import { motion } from "framer-motion";
import { Plane, ArrowRight, CheckCircle } from "lucide-react";
import { useCMSData } from "@/components/layout/cms-provider";
import type { ServiceBenefit, ServiceProcessStep } from "@/types";
import { resolveIcon } from "@/config/icons";
import { useIsRTL } from "@/hooks/use-direction";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { CTASection } from "@/components/sections/cta-section";
import { useTranslations } from "next-intl";

const pageSlug = "air-cargo";

export default function AirCargoPage() {
  const cms = useCMSData();
  const t = useTranslations("airCargo");
  const isRTL = useIsRTL();
  const service = cms.services.find(s => s.href.includes(pageSlug));

  const benefits: ServiceBenefit[] = service?.benefits?.length
    ? service.benefits
    : [{ icon: "Clock", title: "", description: "" }, { icon: "Shield", title: "", description: "" }, { icon: "Globe", title: "", description: "" }, { icon: "Package", title: "", description: "" }];

  const processSteps: ServiceProcessStep[] = service?.processSteps?.length
    ? service.processSteps
    : Array.from({ length: 6 }, (_, i) => ({ step: i + 1, title: "", description: "" }));

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80"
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
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                  <Plane className="w-32 h-32 text-white/30" />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-xl">
                <div className="text-3xl font-bold text-brand-500">2-5</div>
                <div className="text-sm text-dark-500">{t("days")}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mb-6">
              {t("benefitsTitle")}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = resolveIcon(benefit.icon);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-dark-800 rounded-2xl p-8 shadow-lg text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-8 h-8 text-brand-500" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-dark-700 dark:text-white mb-3">
                    {benefit.title || t(`benefit${index + 1}Title`)}
                  </h3>
                  <p className="text-sm text-dark-500 dark:text-dark-200">
                    {benefit.description || t(`benefit${index + 1}Desc`)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mb-6">
              {t("processTitle")}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative flex gap-5"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-lg shrink-0">
                    {item.step}
                  </div>
                  {index < processSteps.length - 1 && <div className="w-0.5 flex-1 bg-dark-200 dark:bg-dark-600 mt-2" />}
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-bold font-heading text-dark-700 dark:text-white mb-2">
                    {item.title || t(`step${item.step}Title`)}
                  </h3>
                  <p className="text-sm text-dark-500 dark:text-dark-200">
                    {item.description || t(`step${item.step}Desc`)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="overflow-hidden">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold font-heading text-dark-700 dark:text-white mb-4">{t("routeChinaTitle")}</h3>
                <ul className="space-y-3 mb-6">
                  {[t("routeChina1"), t("routeChina2"), t("routeChina3"), t("routeChina4"), t("routeChina5")].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-dark-500 dark:text-dark-200">
                      <CheckCircle className="w-4 h-4 text-brand-500 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <Link href="/pricing"><Button variant="outline">{t("routeChinaCta")}</Button></Link>
              </CardContent>
            </Card>
            <Card className="overflow-hidden">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold font-heading text-dark-700 dark:text-white mb-4">{t("routeDubaiTitle")}</h3>
                <ul className="space-y-3 mb-6">
                  {[t("routeDubai1"), t("routeDubai2"), t("routeDubai3"), t("routeDubai4"), t("routeDubai5")].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-dark-500 dark:text-dark-200">
                      <CheckCircle className="w-4 h-4 text-brand-500 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <Link href="/pricing"><Button variant="outline">{t("routeDubaiCta")}</Button></Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
