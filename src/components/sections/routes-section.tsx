"use client";

import { motion } from "framer-motion";
import { Plane, Ship, ArrowRight, Globe } from "lucide-react";
import { useCMSData } from "@/components/layout/cms-provider";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";

export function RoutesSection() {
  const t = useTranslations("home");
  const cms = useCMSData();

  return (
    <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">{t("routesBadge")}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mt-4 mb-6">
            {t("routesTitle")}
          </h2>
          <p className="text-dark-500 dark:text-dark-200 text-lg">
            {t("routesDesc")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cms.routes.map((route, index) => (
            <motion.div
              key={`${route.origin}-${route.destination}-${route.method}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group border border-dark-100 dark:border-dark-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold",
                  route.method === "air"
                    ? "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400"
                    : "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                )}>
                  {route.method === "air" ? <Plane className="w-3 h-3" /> : <Ship className="w-3 h-3" />}
                  {route.method === "air" ? t("routesAir") : t("routesSea")}
                </div>
                <span className="text-sm text-dark-400">{route.duration}</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 text-center">
                  <p className="text-sm font-medium text-dark-700 dark:text-dark-50 truncate">{route.origin.split(",")[0]}</p>
                  <p className="text-xs text-dark-400">{route.origin.split(",")[1]}</p>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="flex-1 text-center">
                  <p className="text-sm font-medium text-dark-700 dark:text-dark-50 truncate">{route.destination.split(",")[0]}</p>
                  <p className="text-xs text-dark-400">{route.destination.split(",")[1]}</p>
                </div>
              </div>

              <p className="text-sm text-dark-500 dark:text-dark-300 mb-4">{route.description}</p>
              <div className="flex items-center justify-between text-xs text-dark-400">
                <span>{t("routesFrequency")} {route.frequency}</span>
                <Globe className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
