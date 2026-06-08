"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCMSData } from "@/components/layout/cms-provider";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const t = useTranslations("home");
  const cms = useCMSData();

  const next = () => setCurrent((prev) => (prev + 1) % cms.testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + cms.testimonials.length) % cms.testimonials.length);

  const testimonial = cms.testimonials[current];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">{t("testimonialsBadge")}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mt-4 mb-6">
            {t("testimonialsTitle")}
          </h2>
          <p className="text-dark-500 dark:text-dark-200 text-lg">
            {t("testimonialsDesc")}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <Quote className="w-16 h-16 text-brand-500/20 absolute -top-4 -left-4" />
              <div className="bg-white dark:bg-dark-800 rounded-3xl p-10 md:p-14 shadow-xl">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-5 h-5",
                        i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-dark-200"
                      )}
                    />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-dark-700 dark:text-dark-50 leading-relaxed mb-8 italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="font-bold text-dark-700 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-dark-500 dark:text-dark-300">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-dark-200 dark:border-dark-600 flex items-center justify-center hover:bg-dark-50 dark:hover:bg-dark-600 transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-dark-700 dark:text-dark-50" />
            </button>
            <div className="flex gap-2">
              {cms.testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={cn(
                    "w-2.5 h-2.5 rounded-full transition-all duration-300",
                    index === current ? "w-8 bg-brand-500" : "bg-dark-300 dark:bg-dark-500"
                  )}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-dark-200 dark:border-dark-600 flex items-center justify-center hover:bg-dark-50 dark:hover:bg-dark-600 transition-all"
            >
              <ChevronRight className="w-5 h-5 text-dark-700 dark:text-dark-50" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
