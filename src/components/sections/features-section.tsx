"use client";

import { motion } from "framer-motion";
import { Shield, Clock, Globe, Headphones, FileText, TrendingUp } from "lucide-react";
import { SERVICES_FEATURES } from "@/constants";
import { useTranslations } from "next-intl";

const iconMap: Record<string, React.ElementType> = {
  Shield, Clock, Globe, HeadphonesIcon: Headphones, FileText, TrendingUp,
};

export function FeaturesSection() {
  const t = useTranslations("home");

  return (
    <section className="py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">{t("featuresBadge")}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mt-4 mb-6">
            {t("featuresTitle")}
          </h2>
          <p className="text-dark-500 dark:text-dark-200 text-lg">
            {t("featuresDesc")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Shield;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-5 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center shrink-0 group-hover:bg-brand-500 transition-all duration-300">
                  <Icon className="w-7 h-7 text-brand-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-heading text-dark-700 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-dark-500 dark:text-dark-200 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
