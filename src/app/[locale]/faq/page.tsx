"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/shared/page-hero";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";
import { useCMSData } from "@/components/layout/cms-provider";

export default function FAQPage() {
  const cms = useCMSData();
  const t = useTranslations("faq");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = Array.from(new Set(cms.faqs.map((faq) => faq.category)));

  const filteredFAQs = cms.faqs.filter((faq) => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container max-w-4xl">
          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mb-8"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
            <Input
              placeholder={t("searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg"
            />
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {[t("all"), ...categories].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  activeCategory === category
                    ? "bg-brand-500 text-white shadow-lg shadow-brand-500/25"
                    : "bg-dark-50 dark:bg-dark-700 text-dark-600 dark:text-dark-200 hover:bg-dark-100 dark:hover:bg-dark-600"
                )}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  "rounded-2xl border transition-all duration-300 overflow-hidden",
                  activeId === faq.id
                    ? "border-brand-500 bg-brand-50 dark:bg-brand-500/5 dark:border-brand-500"
                    : "border-dark-200 dark:border-dark-600 bg-white dark:bg-dark-800 hover:border-dark-300 dark:hover:border-dark-500"
                )}
              >
                <button
                  onClick={() => setActiveId(activeId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-medium text-dark-700 dark:text-white pr-4">{faq.question}</span>
                  <ChevronDown className={cn(
                    "w-5 h-5 text-dark-400 shrink-0 transition-transform duration-300",
                    activeId === faq.id && "rotate-180"
                  )} />
                </button>
                <AnimatePresence>
                  {activeId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6">
                        <div className="w-12 h-0.5 bg-brand-500 mb-4" />
                        <p className="text-dark-500 dark:text-dark-200 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-16">
              <p className="text-dark-400">{t("noResults")}</p>
            </div>
          )}

          {/* Still have questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16 p-10 bg-dark-50 dark:bg-dark-800/50 rounded-3xl"
          >
            <h3 className="text-2xl font-bold font-heading text-dark-700 dark:text-white mb-3">{t("contactTitle")}</h3>
            <p className="text-dark-500 dark:text-dark-200 mb-6">{t("contactDesc")}</p>
            <a href="tel:+255688930963" className="text-brand-500 font-bold text-xl hover:underline">
              {t("contactPhone")}
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
