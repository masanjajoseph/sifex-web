"use client";

import { motion } from "framer-motion";
import { Plane, Ship, Zap, Truck, Package, Globe, ArrowRight, Shield, Clock, Headphones, FileText, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { useCMSData } from "@/components/layout/cms-provider";
import { SERVICES_FEATURES } from "@/constants";
import { CTASection } from "@/components/sections/cta-section";
import { useTranslations } from "next-intl";

const iconMap: Record<string, React.ElementType> = { Plane, Ship, Zap, Truck, Package, Globe };

const featuresIcons: Record<string, React.ElementType> = { Shield, Clock, Globe, HeadphonesIcon: Headphones, FileText, TrendingUp };

export default function ServicesPage() {
  const cms = useCMSData();
  const t = useTranslations("services");

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mb-6">
              {t("offerTitle")}
            </h2>
            <p className="text-lg text-dark-500 dark:text-dark-200">
              {t("offerDesc")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cms.services.map((service, index) => {
              const Icon = iconMap[service.icon] || Package;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={service.href}>
                    <Card className="group h-full hover:border-brand-500/50 transition-all cursor-pointer overflow-hidden">
                      <CardContent className="p-8">
                        <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center mb-6 group-hover:bg-brand-500 transition-all duration-300 group-hover:scale-110">
                          <Icon className="w-8 h-8 text-brand-500 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-2xl font-bold font-heading text-dark-700 dark:text-white mb-4">{service.title}</h3>
                        <p className="text-dark-500 dark:text-dark-200 mb-6">{service.description}</p>
                        <ul className="space-y-3 mb-8">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3 text-sm text-dark-500 dark:text-dark-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500 group-hover:gap-3 transition-all">
                          {t("learnMore")} <ArrowRight className="w-4 h-4" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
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
              {t("whyTitle")}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_FEATURES.map((feature, index) => {
              const Icon = featuresIcons[feature.icon] || Shield;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-brand-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark-700 dark:text-white mb-1">{feature.title}</h3>
                    <p className="text-sm text-dark-500 dark:text-dark-200">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
