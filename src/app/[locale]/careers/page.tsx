"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Briefcase, Building2, ArrowRight, CheckCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCMSData } from "@/components/layout/cms-provider";
import { CTASection } from "@/components/sections/cta-section";

export default function CareersPage() {
  const cms = useCMSData();
  const t = useTranslations("careers");
  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mb-6">{t("heading")}</h2>
            <p className="text-lg text-dark-500 dark:text-dark-200">{t("desc")}</p>
          </motion.div>

          <div className="space-y-6">
            {cms.careers.map((career, index) => (
              <motion.div
                key={career.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:border-brand-500/50 transition-all">
                  <CardContent className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold font-heading text-dark-700 dark:text-white">{career.title}</h3>
                          <Badge variant="default">{career.type}</Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-dark-500 dark:text-dark-300 mb-4">
                          <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-brand-500" /> {career.location}</span>
                          <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4 text-brand-500" /> {career.department}</span>
                        </div>
                        <p className="text-dark-500 dark:text-dark-200 mb-4">{career.description}</p>
                        <div>
                          <p className="text-sm font-medium text-dark-700 dark:text-white mb-2">{t("requirements")}:</p>
                          <ul className="space-y-1.5">
                            {career.requirements.map((req: string) => (
                              <li key={req} className="flex items-center gap-2 text-sm text-dark-500 dark:text-dark-300">
                                <CheckCircle className="w-4 h-4 text-brand-500 shrink-0" /> {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="shrink-0">
                        <Button variant="outline" className="group">
                          {t("apply")} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Why Join Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-dark-50 dark:bg-dark-800/50 rounded-3xl p-10 md:p-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-dark-700 dark:text-white mb-8 text-center">{t("whyTitle")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: t("why1Title"), desc: t("why1Desc") },
                { title: t("why2Title"), desc: t("why2Desc") },
                { title: t("why3Title"), desc: t("why3Desc") },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl mb-3">✨</div>
                  <h3 className="text-lg font-bold font-heading text-dark-700 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-dark-500 dark:text-dark-200">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
