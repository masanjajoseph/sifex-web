"use client";

import { motion } from "framer-motion";
import { Plane, Ship, Zap, Truck, Package, Globe, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCMSData } from "@/components/layout/cms-provider";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";

const iconMap: Record<string, React.ElementType> = { Plane, Ship, Zap, Truck, Package, Globe };

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ServicesSection() {
  const t = useTranslations("home");
  const cms = useCMSData();

  return (
    <section className="py-24 relative">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">{t("servicesBadge")}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mt-4 mb-6">
            {t("servicesTitle")}
          </h2>
          <p className="text-dark-500 dark:text-dark-200 text-lg">
            {t("servicesDesc")}
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {cms.services.map((service) => {
            const Icon = iconMap[service.icon] || Package;
            return (
              <motion.div key={service.id} variants={itemVariants}>
                <Link href={service.href}>
                  <Card className="group h-full hover:border-brand-500/50 cursor-pointer overflow-hidden">
                    <CardContent className="p-8">
                      <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                        <Icon className="w-7 h-7 text-brand-500 group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-xl font-bold font-heading text-dark-700 dark:text-white mb-3">
                        {service.title}
                      </h3>
                      <p className="text-dark-500 dark:text-dark-200 text-sm leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {service.features.slice(0, 4).map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-dark-500 dark:text-dark-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500 group-hover:gap-3 transition-all">
                        {t("servicesLearn")} <ArrowRight className="w-4 h-4" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
