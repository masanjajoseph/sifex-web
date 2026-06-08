"use client";

import { motion } from "framer-motion";
import { ClipboardList, Calendar, Package, FileCheck, Truck, DoorOpen } from "lucide-react";
import { PROCESS_STEPS } from "@/constants";
import { useTranslations } from "next-intl";

const iconMap: Record<string, React.ElementType> = {
  ClipboardList, Calendar, Package, FileCheck, Truck, DoorOpen,
};

export function ProcessSection() {
  const t = useTranslations("home");

  return (
    <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">{t("processBadge")}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mt-4 mb-6">
            {t("processTitle")}
          </h2>
          <p className="text-dark-500 dark:text-dark-200 text-lg">
            {t("processDesc")}
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand-500/20 via-brand-500 to-brand-500/20" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = iconMap[Object.keys(iconMap)[index]] || Package;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.1 }}
                  className="relative text-center group"
                >
                  <div className="relative z-10">
                    <div className="w-20 h-20 rounded-2xl bg-white dark:bg-dark-800 shadow-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500 transition-all duration-300 group-hover:scale-110 group-hover:shadow-brand-500/25">
                      <Icon className="w-8 h-8 text-brand-500 group-hover:text-white transition-colors" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand-500 text-white text-sm font-bold flex items-center justify-center shadow-lg">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold font-heading text-dark-700 dark:text-white mt-4 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-dark-500 dark:text-dark-200">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
