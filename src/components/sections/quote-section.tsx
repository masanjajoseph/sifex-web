"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslations } from "next-intl";

export function QuoteSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const t = useTranslations("home");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto text-center"
          >
            <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-3xl font-bold font-heading text-dark-700 dark:text-white mb-4">{t("quoteSuccessTitle")}</h3>
            <p className="text-dark-500 dark:text-dark-200">{t("quoteSuccessDesc")}</p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-dark-50 dark:bg-dark-800/50">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-12"
          >
            <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">{t("quoteBadge")}</span>
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-dark-700 dark:text-white mt-4 mb-6">
              {t("quoteTitle")}
            </h2>
            <p className="text-dark-500 dark:text-dark-200 text-lg">
              {t("quoteDesc")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-dark-800 rounded-3xl p-8 md:p-12 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">{t("quoteFormName")}</Label>
                <Input id="name" placeholder={t("quoteFormNamePH")} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">{t("quoteFormPhone")}</Label>
                <Input id="phone" type="tel" placeholder={t("quoteFormPhonePH")} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t("quoteFormEmail")}</Label>
                <Input id="email" type="email" placeholder={t("quoteFormEmailPH")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cargo-type">{t("quoteFormCargoType")}</Label>
                <Input id="cargo-type" placeholder={t("quoteFormCargoTypePH")} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">{t("quoteFormWeight")}</Label>
                <Input id="weight" type="number" placeholder={t("quoteFormWeightPH")} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="origin">{t("quoteFormOrigin")}</Label>
                <Select required>
                  <SelectTrigger><SelectValue placeholder={t("quoteFormSelectOrigin")} /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="china">{t("quoteFormChina")}</SelectItem>
                    <SelectItem value="dubai">{t("quoteFormDubai")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination">{t("quoteFormDest")}</Label>
                <Select required>
                  <SelectTrigger><SelectValue placeholder={t("quoteFormSelectDest")} /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dar">{t("quoteFormDar")}</SelectItem>
                    <SelectItem value="zanzibar">{t("quoteFormZanzibar")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="method">{t("quoteFormMethod")}</Label>
                <Select required>
                  <SelectTrigger><SelectValue placeholder={t("quoteFormSelectMethod")} /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="air">{t("quoteFormAir")}</SelectItem>
                    <SelectItem value="sea">{t("quoteFormSea")}</SelectItem>
                    <SelectItem value="express">{t("quoteFormExpress")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="message">{t("quoteFormMessage")}</Label>
                <Textarea id="message" placeholder={t("quoteFormMessagePH")} />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" size="xl" className="w-full group" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {t("quoteSending")}
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      {t("quoteSubmit")}
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
