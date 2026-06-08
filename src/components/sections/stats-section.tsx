"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Package, CheckCircle, Building2, Users, Clock, Heart } from "lucide-react";
import { useCMSData } from "@/components/layout/cms-provider";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { useTranslations } from "next-intl";

const iconMap: Record<string, React.ElementType> = {
  Package, CheckCircle, Building2, Users, Clock, Heart,
};

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const t = useTranslations("home");
  const cms = useCMSData();

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-500 to-brand-700" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0xaDEyek0zNiAyNHY0SDI0di00aDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

      <div ref={ref} className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">
            {t("statsTitle")}
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            {t("statsDesc")}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {cms.statistics.map((stat, index) => {
            const Icon = iconMap[stat.icon] || Package;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold font-heading text-white mb-1">
                  <AnimatedCounter from={0} to={stat.value} isInView={isInView} />
                  {stat.suffix}
                </div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
