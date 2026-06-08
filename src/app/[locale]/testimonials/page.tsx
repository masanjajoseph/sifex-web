"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { useCMSData } from "@/components/layout/cms-provider";
import { cn } from "@/lib/cn";
import { CTASection } from "@/components/sections/cta-section";

export default function TestimonialsPage() {
  const cms = useCMSData();
  const t = useTranslations("testimonials");
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cms.testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full">
                  <CardContent className="p-8">
                    <Quote className="w-8 h-8 text-brand-500/30 mb-4" />
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={cn("w-4 h-4", i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-dark-200")} />
                      ))}
                    </div>
                    <p className="text-dark-600 dark:text-dark-200 leading-relaxed mb-6">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold">
                        {testimonial.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <h4 className="font-bold text-dark-700 dark:text-white text-sm">{testimonial.name}</h4>
                        <p className="text-xs text-dark-500 dark:text-dark-300">{testimonial.role}, {testimonial.company}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-dark-700 dark:text-white mb-4">{t("ctaTitle")}</h2>
            <p className="text-dark-500 dark:text-dark-200 mb-8 max-w-xl mx-auto">{t("ctaDesc")}</p>
            <Link href="/contact"><Button size="lg">{t("ctaButton")}</Button></Link>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
