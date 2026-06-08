"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/shared/page-hero";

const sections = Array.from({ length: 12 }, (_, i) => i + 1);

export default function PrivacyPage() {
  const t = useTranslations("privacy");

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="py-24">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-dark-500 dark:text-dark-200 mb-8">
              {t("lastUpdated")}
            </p>

            <div className="space-y-8">
              {sections.map((num, index) => (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <h3 className="text-xl font-bold font-heading text-dark-700 dark:text-white mb-3">{t(`section${num}Title`)}</h3>
                  <p className="text-dark-500 dark:text-dark-200 leading-relaxed">{t(`section${num}Desc`)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
