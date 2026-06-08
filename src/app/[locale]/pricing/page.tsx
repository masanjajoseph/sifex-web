"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Calculator, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCMSData } from "@/components/layout/cms-provider";
import type { Service } from "@/types";
import { resolveIcon } from "@/config/icons";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CTASection } from "@/components/sections/cta-section";
import { Link } from "@/i18n/navigation";

const pricingServiceIds = ["air-cargo", "sea-freight", "express"];

export default function PricingPage() {
  const cms = useCMSData();
  const t = useTranslations("pricing");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const pricingServices = pricingServiceIds
    .map(id => cms.services.find(s => s.id === id))
    .filter(Boolean) as Service[];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <PageHero title={t("submittedTitle")} subtitle={t("submittedSubtitle")} />
        <section className="py-24">
          <div className="container max-w-xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-3xl font-bold font-heading text-dark-700 dark:text-white mb-4">{t("successTitle")}</h2>
              <p className="text-dark-500 dark:text-dark-200 mb-8">{t("successDesc")}</p>
              <Link href="/"><Button variant="outline">{t("backHome")}</Button></Link>
            </motion.div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&q=80"
      />

      {/* Service Selection */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pricingServices.map((service, index) => {
              const Icon = resolveIcon(service.icon);
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedService(service.title)}
                  className={`
                    cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 text-center
                    ${selectedService === service.title
                      ? "border-brand-500 bg-brand-50 dark:bg-brand-500/10 shadow-lg shadow-brand-500/10"
                      : "border-dark-200 dark:border-dark-600 bg-white dark:bg-dark-800 hover:border-brand-500/50"
                    }
                  `}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all ${
                    selectedService === service.title
                      ? "bg-brand-500 text-white"
                      : "bg-brand-50 dark:bg-brand-500/10 text-brand-500"
                  }`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-dark-700 dark:text-white mb-1">{service.title}</h3>
                  <p className="text-sm text-dark-500 dark:text-dark-200 mb-2">{service.description}</p>
                  <p className="text-brand-500 font-bold">{t(`service${index + 1}Price`)}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-16 bg-dark-50 dark:bg-dark-800/50">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-dark-800 rounded-3xl p-8 md:p-12 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center">
                <Calculator className="w-7 h-7 text-brand-500" />
              </div>
              <div>
                <h2 className="text-2xl font-bold font-heading text-dark-700 dark:text-white">{t("heading")}</h2>
                <p className="text-sm text-dark-500 dark:text-dark-200">{t("desc")}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">{t("formName")} *</Label>
                  <Input id="name" placeholder={t("formNamePH")} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{t("formPhone")} *</Label>
                  <Input id="phone" type="tel" placeholder={t("formPhonePH")} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t("formEmail")}</Label>
                  <Input id="email" type="email" placeholder={t("formEmailPH")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cargo-type">{t("formCargoType")} *</Label>
                  <Input id="cargo-type" placeholder={t("formCargoPH")} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">{t("formWeight")} *</Label>
                  <Input id="weight" type="number" placeholder={t("formWeightPH")} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="origin">{t("formOrigin")} *</Label>
                  <Select required>
                    <SelectTrigger><SelectValue placeholder={t("formSelectOrigin")} /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="guangzhou">{t("formChina")}</SelectItem>
                      <SelectItem value="dubai">{t("formDubai")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destination">{t("formDest")} *</Label>
                  <Select required>
                    <SelectTrigger><SelectValue placeholder={t("formSelectDest")} /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dar">{t("formDar")}</SelectItem>
                      <SelectItem value="zanzibar">{t("formZanzibar")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="method">{t("formMethod")} *</Label>
                  <Select required>
                    <SelectTrigger><SelectValue placeholder={t("formSelectMethod")} /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="air">{t("formAir")}</SelectItem>
                      <SelectItem value="sea">{t("formSea")}</SelectItem>
                      <SelectItem value="express">{t("formExpress")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">{t("formMessage")}</Label>
                <Textarea id="message" placeholder={t("formMessagePH")} />
              </div>
              <Button type="submit" size="xl" className="w-full group" disabled={loading}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {t("sending")}
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    {t("submit")}
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
