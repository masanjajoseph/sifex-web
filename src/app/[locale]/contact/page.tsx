"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageSquare } from "lucide-react";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CONTACT } from "@/constants";
import { CTASection } from "@/components/sections/cta-section";

const offices = [
  { city: "Dar es Salaam", country: "Tanzania", address: CONTACT.tanzania.address, phone: CONTACT.tanzania.phone, email: CONTACT.tanzania.email, hours: "Mon-Sat: 8:00 AM - 6:00 PM" },
  { city: "Guangzhou", country: "China", address: "Guangzhou, China", phone: CONTACT.china.phone, email: "china@sifex.co.tz", hours: "Mon-Fri: 9:00 AM - 6:00 PM" },
  { city: "Dubai", country: "UAE", address: "Dubai, UAE", phone: CONTACT.dubai.phone, email: "dubai@sifex.co.tz", hours: "Mon-Fri: 9:00 AM - 7:00 PM" },
];

export default function ContactPage() {
  const t = useTranslations("contact");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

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
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold font-heading text-dark-700 dark:text-white mb-4">{t("successTitle")}</h2>
              <p className="text-dark-500 dark:text-dark-200">{t("successDesc")}</p>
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
        backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Office Cards */}
            <div className="lg:col-span-1 space-y-6">
              {offices.map((office, index) => (
                <motion.div
                  key={office.city}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold font-heading text-dark-700 dark:text-white mb-1">{office.city}</h3>
                      <p className="text-sm text-brand-500 mb-4">{office.country}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" />
                          <span className="text-dark-500 dark:text-dark-200">{office.address}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-brand-500 shrink-0" />
                          <a href={`tel:${office.phone}`} className="text-dark-500 dark:text-dark-200 hover:text-brand-500">{office.phone}</a>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-brand-500 shrink-0" />
                          <a href={`mailto:${office.email}`} className="text-dark-500 dark:text-dark-200 hover:text-brand-500">{office.email}</a>
                        </div>
                        <div className="flex items-start gap-3">
                          <Clock className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" />
                          <span className="text-dark-500 dark:text-dark-200">{office.hours}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              {/* WhatsApp Card */}
              <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <MessageSquare className="w-8 h-8 text-green-600" />
                    <div>
                      <p className="font-bold text-green-800 dark:text-green-200">{t("whatsapp")}</p>
                      <a href={`https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">
                        {CONTACT.whatsapp}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card>
                  <CardContent className="p-8 md:p-12">
                    <h2 className="text-2xl font-bold font-heading text-dark-700 dark:text-white mb-2">{t("formTitle")}</h2>
                    <p className="text-dark-500 dark:text-dark-200 mb-8">{t("formDesc")}</p>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">{t("formName")} *</Label>
                          <Input id="name" placeholder={t("formNamePH")} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">{t("formEmail")} *</Label>
                          <Input id="email" type="email" placeholder={t("formEmailPH")} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">{t("formPhone")}</Label>
                          <Input id="phone" type="tel" placeholder={t("formPhonePH")} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject">{t("formSubject")}</Label>
                          <Input id="subject" placeholder={t("formSubjectPH")} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">{t("formMessage")} *</Label>
                        <Textarea id="message" placeholder={t("formMessagePH")} required />
                      </div>
                      <Button type="submit" size="lg" className="w-full md:w-auto group" disabled={loading}>
                        {loading ? (
                          <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {t("sending")}</span>
                        ) : (
                          <span className="flex items-center gap-2">{t("submit")} <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
