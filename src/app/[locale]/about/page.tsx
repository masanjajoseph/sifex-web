"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart, Shield, Users, Globe, Award, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { CTASection } from "@/components/sections/cta-section";
import { COMPANY } from "@/constants";
import { useTranslations } from "next-intl";

const values = [
  { icon: Shield },
  { icon: Users },
  { icon: Globe },
  { icon: Award },
];

const timeline = [
  { year: "2018" },
  { year: "2019" },
  { year: "2020" },
  { year: "2021" },
  { year: "2023" },
  { year: "2025" },
];

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-brand-500" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-dark-700 dark:text-white mb-4">{t("mission")}</h2>
              <p className="text-lg text-dark-500 dark:text-dark-200 leading-relaxed">
                {t("missionDesc")}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-brand-500" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-dark-700 dark:text-white mb-4">{t("vision")}</h2>
              <p className="text-lg text-dark-500 dark:text-dark-200 leading-relaxed">
                {t("visionDesc")}
              </p>
            </motion.div>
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
            <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">{t("valuesBadge")}</span>
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mt-4 mb-6">
              {t("valuesTitle")}
            </h2>
            <p className="text-lg text-dark-500 dark:text-dark-200">
              {t("valuesDesc")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="w-20 h-20 rounded-2xl bg-white dark:bg-dark-800 shadow-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-500 transition-all duration-300 group-hover:scale-110">
                    <Icon className="w-9 h-9 text-brand-500 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-dark-700 dark:text-white mb-3">{t(`value${index + 1}Title`)}</h3>
                  <p className="text-sm text-dark-500 dark:text-dark-200">{t(`value${index + 1}Desc`)}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">{t("journeyBadge")}</span>
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mt-4 mb-6">
              {t("journeyTitle")}
            </h2>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-dark-200 dark:bg-dark-600 hidden md:block" />
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-0 md:pl-20 pb-12 last:pb-0"
              >
                <div className="hidden md:flex absolute left-4 top-1 w-8 h-8 rounded-full bg-brand-500 text-white items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg border border-dark-100 dark:border-dark-700">
                  <span className="text-brand-500 font-bold text-lg">{item.year}</span>
                  <h3 className="text-xl font-bold font-heading text-dark-700 dark:text-white mt-1 mb-2">{t(`journey${index + 1}Title`)}</h3>
                  <p className="text-dark-500 dark:text-dark-200">{t(`journey${index + 1}Desc`)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-dark-800 rounded-3xl p-10 md:p-16 shadow-xl"
            >
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-dark-700 dark:text-white mb-6">
                {t("storyTitle")}
              </h2>
              <p className="text-lg text-dark-500 dark:text-dark-200 leading-relaxed mb-6">
                {COMPANY.description}
              </p>
              <p className="text-lg text-dark-500 dark:text-dark-200 leading-relaxed mb-8">
                {t("storyDesc")}
              </p>
              <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-brand-500">{COMPANY.offices}</div>
                  <div className="text-sm text-dark-400">{t("offices")}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-brand-500">{COMPANY.employees}</div>
                  <div className="text-sm text-dark-400">{t("team")}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-brand-500">{new Date().getFullYear() - 2018}+</div>
                  <div className="text-sm text-dark-400">{t("experience")}</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
