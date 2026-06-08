"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ChevronRight, Send, ArrowUp } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COMPANY, CONTACT, SERVICES, NAV_ITEMS } from "@/constants";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";

const socialLinks = [
  { name: "Facebook", href: "#", icon: "facebook" },
  { name: "Instagram", href: "#", icon: "instagram" },
  { name: "LinkedIn", href: "#", icon: "linkedin" },
  { name: "WhatsApp", href: `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`, icon: "whatsapp" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const t = useTranslations("footer");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-dark-800 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container relative pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <span className="text-xl font-bold text-white">{COMPANY.name}</span>
            </Link>
            <p className="text-dark-200 text-sm leading-relaxed mb-6">
              {t("description")}
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" />
                <span className="text-sm text-dark-200">{CONTACT.tanzania.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-500 shrink-0" />
                <a href={`tel:${CONTACT.tanzania.phone}`} className="text-sm text-dark-200 hover:text-brand-500 transition-colors">{CONTACT.tanzania.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-500 shrink-0" />
                <a href={`mailto:${CONTACT.email}`} className="text-sm text-dark-200 hover:text-brand-500 transition-colors">{CONTACT.email}</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-500 mb-6">{t("quickLinks")}</h3>
            <ul className="space-y-3">
              {NAV_ITEMS.filter(item => !item.children || item.label === "Home").map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex items-center gap-2 text-sm text-dark-200 hover:text-white transition-colors group">
                    <ChevronRight className="w-3 h-3 text-brand-500 group-hover:translate-x-1 transition-transform" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-500 mb-6">{t("services")}</h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link href={service.href} className="flex items-center gap-2 text-sm text-dark-200 hover:text-white transition-colors group">
                    <ChevronRight className="w-3 h-3 text-brand-500 group-hover:translate-x-1 transition-transform" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-500 mb-6">{t("newsletter")}</h3>
            <p className="text-dark-200 text-sm mb-4">
              {t("newsletterDesc")}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <Input
                  type="email"
                   placeholder={t("newsletterPH")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-dark-700/50 border-dark-600 text-white placeholder:text-dark-400 pr-12"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 rounded-lg bg-brand-500 hover:bg-brand-600 transition-colors flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
            {subscribed && (
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-green-400 mt-2">
                {t("newsletterSuccess")}
              </motion.p>
            )}
            <div className="mt-6">
              <h4 className="text-xs uppercase tracking-wider text-dark-400 mb-4">{t("followUs")}</h4>
              <div className="flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-dark-700/50 flex items-center justify-center text-dark-300 hover:bg-brand-500 hover:text-white transition-all"
                    aria-label={social.name}
                  >
                    <span className="text-xs font-bold">{social.name[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-400">
            © {new Date().getFullYear()} {COMPANY.name}. {t("rights")}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="text-sm text-dark-400 hover:text-white transition-colors">{t("terms")}</Link>
            <Link href="/privacy" className="text-sm text-dark-400 hover:text-white transition-colors">{t("privacy")}</Link>
            <Link href="/faq" className="text-sm text-dark-400 hover:text-white transition-colors">{t("faq")}</Link>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center hover:bg-brand-600 transition-all hover:scale-110"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
