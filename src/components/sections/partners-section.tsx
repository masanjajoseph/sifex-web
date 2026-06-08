"use client";

import { motion } from "framer-motion";
import { useCMSData } from "@/components/layout/cms-provider";
import { useTranslations } from "next-intl";

export function PartnersSection() {
  const t = useTranslations("home");
  const cms = useCMSData();

  return (
    <section className="py-16 border-y border-dark-100 dark:border-dark-700">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-sm text-dark-400 dark:text-dark-300 uppercase tracking-wider font-medium">
            {t("partnersTitle")}
          </p>
        </motion.div>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
          {cms.partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300"
            >
              <div className="h-12 flex items-center">
                <span className="text-lg font-bold text-dark-400 dark:text-dark-300 hover:text-dark-600 dark:hover:text-dark-100 transition-colors">
                  {partner.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
