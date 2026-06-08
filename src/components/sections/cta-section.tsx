"use client";

import { motion } from "framer-motion";
import { ArrowRight, Plane, Ship } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

export function CTASection() {
  const t = useTranslations("home");

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-brand-800" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 animate-float">
          <Plane className="w-24 h-24 text-white" />
        </div>
        <div className="absolute bottom-10 right-10 animate-float-delayed">
          <Ship className="w-24 h-24 text-white" />
        </div>
      </div>

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-heading text-white mb-6">
            {t("ctaTitle")}
          </h2>
          <p className="text-xl text-white/80 mb-10">
            {t("ctaDesc")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/pricing">
              <Button size="xl" variant="white" className="group">
                {t("ctaQuote")}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/20">
                {t("ctaContact")}
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
