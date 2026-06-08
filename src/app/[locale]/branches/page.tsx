"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Building2, Globe } from "lucide-react";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { useCMSData } from "@/components/layout/cms-provider";

export default function BranchesPage() {
  const cms = useCMSData();
  const t = useTranslations("branches");
  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cms.branches.map((branch, index) => (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                    <Building2 className="w-16 h-16 text-white/40" />
                  </div>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold font-heading text-dark-700 dark:text-white mb-1">{branch.city}</h3>
                    <p className="text-brand-500 font-medium text-sm mb-6">{branch.country}</p>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-dark-700 dark:text-white">{t("address")}</p>
                          <p className="text-sm text-dark-500 dark:text-dark-200">{branch.address}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-dark-700 dark:text-white">{t("phone")}</p>
                          <a href={`tel:${branch.phone}`} className="text-sm text-brand-500 hover:underline">{branch.phone}</a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Mail className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-dark-700 dark:text-white">{t("email")}</p>
                          <a href={`mailto:${branch.email}`} className="text-sm text-brand-500 hover:underline">{branch.email}</a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-dark-700 dark:text-white">{t("hours")}</p>
                          <p className="text-sm text-dark-500 dark:text-dark-200">{branch.hours}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence Map Placeholder */}
      <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mb-6">{t("presence")}</h2>
            <p className="text-lg text-dark-500 dark:text-dark-200">{t("desc")}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-[2/1] rounded-3xl bg-gradient-to-br from-dark-700 to-dark-900 overflow-hidden relative"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white/60">
                <Globe className="w-24 h-24 mx-auto mb-4 text-brand-500/50" />
                <p className="text-lg font-medium">{t("mapLabel")}</p>
                <p className="text-sm text-white/40">{t("mapSubtitle")}</p>
              </div>
            </div>
            {/* Dots for office locations */}
            <div className="absolute top-1/3 left-1/4 w-4 h-4 rounded-full bg-brand-500 shadow-lg shadow-brand-500/50 animate-pulse" />
            <div className="absolute top-2/5 left-3/5 w-4 h-4 rounded-full bg-brand-500 shadow-lg shadow-brand-500/50 animate-pulse" />
            <div className="absolute top-2/3 left-1/2 w-4 h-4 rounded-full bg-brand-500 shadow-lg shadow-brand-500/50 animate-pulse" />
          </motion.div>
        </div>
      </section>
    </>
  );
}
