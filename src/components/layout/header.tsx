"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Globe, Sun, Moon, Search, Monitor } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useScrollNavbar } from "@/lib/hooks";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { Logo } from "@/components/shared/logo";
import { NAV_ITEMS as NAV_ITEMS_EN } from "@/constants";
import type { NavItem } from "@/types";

const locales = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "sw", label: "Kiswahili", dir: "ltr" },
  { code: "zh", label: "中文", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
];

const themeOptions = [
  { key: "light", icon: Sun, label: "Light" },
  { key: "dark", icon: Moon, label: "Dark" },
  { key: "system", icon: Monitor, label: "System" },
] as const;

function useTranslatedNavItems(): NavItem[] {
  const t = useTranslations("nav");
  return useMemo(() =>
    NAV_ITEMS_EN.map((item) => ({
      ...item,
      label: t(item.label === "Home" ? "home" :
             item.label === "About Us" ? "about" :
             item.label === "Services" ? "services" :
             item.label === "Tracking" ? "tracking" :
             item.label === "Pricing" ? "pricing" :
             item.label === "Blog" ? "blog" :
             item.label === "FAQ" ? "faq" :
             item.label === "Contact" ? "contact" : item.label.toLowerCase()),
      children: item.children?.map((child) => ({
        ...child,
        label: t(child.label === "Air Cargo" ? "airCargo" :
                 child.label === "Sea Freight" ? "seaFreight" :
                 child.label === "China Shipping" ? "chinaShipping" :
                 child.label === "Dubai Shipping" ? "dubaiShipping" :
                 child.label === "Zanzibar Delivery" ? "zanzibarDelivery" : child.label.toLowerCase()),
      })),
    })),
  [t]);
}

export function Header() {
  const isScrolled = useScrollNavbar(30);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const t = useTranslations("nav");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const navItems = useTranslatedNavItems();

  const handleMouseEnter = (href: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(href);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const textColor = isScrolled
    ? "text-dark-600 dark:text-dark-200"
    : "text-white/85 hover:text-white";

  const iconColor = isScrolled
    ? "text-dark-500 dark:text-dark-200"
    : "text-white/70 hover:text-white";

  const hoverBg = isScrolled
    ? "hover:bg-dark-50 dark:hover:bg-dark-700"
    : "hover:bg-white/10";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-white/90 dark:bg-dark-800/95 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-dark-100/50 dark:border-dark-600/30"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto">
        <div className={cn(
          "flex items-center justify-between transition-all duration-500",
          isScrolled ? "h-16" : "h-20"
        )}>
          {/* Logo */}
          <div className={cn(
            "relative transition-all duration-500",
            !isScrolled && "brightness-0 invert drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
          )}>
            <Logo href="/" width={120} height={49} />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.href)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1",
                    pathname === item.href
                      ? "text-brand-500 bg-brand-500/10"
                      : textColor,
                    pathname !== item.href && hoverBg
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className={cn(
                      "w-3 h-3 transition-transform duration-200",
                      activeDropdown === item.href && "rotate-180"
                    )} />
                  )}
                </Link>
                {item.children && (
                  <AnimatePresence>
                    {activeDropdown === item.href && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        onMouseEnter={() => handleMouseEnter(item.href)}
                        onMouseLeave={handleMouseLeave}
                        className="absolute top-full left-0 mt-1 w-56 rounded-xl bg-white dark:bg-dark-800 border border-dark-100 dark:border-dark-600 shadow-2xl shadow-black/10 p-1.5"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={cn(
                              "block px-4 py-2.5 rounded-lg text-sm transition-all duration-200",
                              pathname === child.href
                                ? "text-brand-500 bg-brand-50 dark:bg-brand-500/10 font-medium"
                                : "text-dark-600 dark:text-dark-200 hover:text-brand-500 hover:bg-dark-50 dark:hover:bg-dark-700"
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5">
            {/* Theme Toggle */}
            <div className="relative">
              <button
                onClick={() => setIsThemeOpen(!isThemeOpen)}
                className={cn("w-9 h-9 rounded-xl flex items-center justify-center transition-all", iconColor, hoverBg)}
                aria-label="Toggle theme"
              >
                {!mounted ? (
                  <Sun className="w-4 h-4" />
                ) : resolvedTheme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
              <AnimatePresence>
                {isThemeOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-1 w-32 rounded-xl bg-white dark:bg-dark-800 border border-dark-100 dark:border-dark-600 shadow-2xl shadow-black/10 p-1 z-50"
                  >
                    {themeOptions.map((option) => (
                      <button
                        key={option.key}
                        onClick={() => { setTheme(option.key); setIsThemeOpen(false); }}
                        className={cn(
                          "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                          theme === option.key
                            ? "text-brand-500 bg-brand-50 dark:bg-brand-500/10"
                            : "text-dark-600 dark:text-dark-200 hover:bg-dark-50 dark:hover:bg-dark-700"
                        )}
                      >
                        <option.icon className="w-4 h-4" />
                        {option.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Language Switcher */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className={cn("w-9 h-9 rounded-xl flex items-center justify-center transition-all", iconColor, hoverBg)}
              >
                <Globe className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-1 w-36 rounded-xl bg-white dark:bg-dark-800 border border-dark-100 dark:border-dark-600 shadow-2xl shadow-black/10 p-1 z-50"
                  >
                    {locales.map((locale) => (
                      <Link
                        key={locale.code}
                        href={pathname}
                        locale={locale.code as any}
                        className="block w-full text-left px-3 py-2 rounded-lg text-sm text-dark-600 dark:text-dark-200 hover:bg-dark-50 dark:hover:bg-dark-700 transition-colors"
                        onClick={() => setIsLangOpen(false)}
                      >
                        {locale.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-1.5 ml-1">
              <Link href="/tracking">
                <Button
                  variant={isScrolled ? "outline" : "ghost"}
                  size="sm"
                  className={cn(
                    "hidden lg:inline-flex",
                    !isScrolled && "text-white border-white/30 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Search className="w-3.5 h-3.5" />
                  {t("trackShipment")}
                </Button>
              </Link>
              <Link href="/pricing">
                <Button
                  size="sm"
                  className={cn(
                    !isScrolled && "bg-white text-brand-700 hover:bg-white/90 hover:text-brand-700"
                  )}
                >
                  {t("getQuote")}
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileOpen(true)}
              className={cn("lg:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-all", iconColor, hoverBg)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-white dark:bg-dark-800 shadow-2xl z-50 lg:hidden flex flex-col"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between shrink-0 px-4 h-16 border-b border-dark-100 dark:border-dark-600">
              <Logo href="/" width={100} height={41} onClick={() => setIsMobileOpen(false)} />
              <button
                onClick={() => setIsMobileOpen(false)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-dark-500 dark:text-dark-200 hover:bg-dark-50 dark:hover:bg-dark-700 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Navigation */}
            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
              {navItems.map((item) => (
                <div key={item.href}>
                  {item.children ? (
                    <MobileDropdownItem
                      item={item}
                      pathname={pathname}
                      onNavigate={() => setIsMobileOpen(false)}
                    />
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center px-4 h-11 rounded-xl text-sm font-medium transition-all",
                        pathname === item.href
                          ? "text-brand-500 bg-brand-50 dark:bg-brand-500/10"
                          : "text-dark-600 dark:text-dark-200 hover:bg-dark-50 dark:hover:bg-dark-700"
                      )}
                      onClick={() => setIsMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Drawer Footer */}
            <div className="shrink-0 px-3 py-4 border-t border-dark-100 dark:border-dark-600 space-y-2">
              <div className="flex gap-1.5">
                {locales.map((locale) => (
                  <Link
                    key={locale.code}
                    href={pathname}
                    locale={locale.code as any}
                    className="flex-1 text-center px-2 py-2 rounded-lg text-xs font-medium bg-dark-50 dark:bg-dark-700 text-dark-600 dark:text-dark-200 hover:bg-dark-100 dark:hover:bg-dark-600 transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {locale.label}
                  </Link>
                ))}
              </div>
              <div className="flex gap-1.5">
                {themeOptions.map((option) => (
                  <button
                    key={option.key}
                    onClick={() => setTheme(option.key)}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg text-xs font-medium transition-colors",
                      theme === option.key
                        ? "bg-brand-500 text-white"
                        : "bg-dark-50 dark:bg-dark-700 text-dark-600 dark:text-dark-200 hover:bg-dark-100 dark:hover:bg-dark-600"
                    )}
                  >
                    <option.icon className="w-3.5 h-3.5" />
                    {option.label}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 pt-1">
                <Link href="/tracking" className="flex-1" onClick={() => setIsMobileOpen(false)}>
                  <Button variant="outline" className="w-full justify-start h-10 text-sm">
                    <Search className="w-4 h-4" />
                    {t("trackShipment")}
                  </Button>
                </Link>
                <Link href="/pricing" className="flex-1" onClick={() => setIsMobileOpen(false)}>
                  <Button className="w-full justify-start h-10 text-sm">
                    {t("getQuote")}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileDropdownItem({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center justify-between w-full px-4 h-11 rounded-xl text-sm font-medium transition-all",
          pathname.startsWith(item.href) && item.href !== "/"
            ? "text-brand-500 bg-brand-50 dark:bg-brand-500/10"
            : "text-dark-600 dark:text-dark-200 hover:bg-dark-50 dark:hover:bg-dark-700"
        )}
      >
        {item.label}
        <ChevronDown className={cn("w-4 h-4 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="ml-3 pl-3 border-l-2 border-dark-100 dark:border-dark-600 mt-0.5 space-y-0.5 pb-1">
              {item.children!.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    "block px-4 py-2.5 rounded-lg text-sm transition-all",
                    pathname === child.href
                      ? "text-brand-500 bg-brand-50 dark:bg-brand-500/10 font-medium"
                      : "text-dark-500 dark:text-dark-300 hover:bg-dark-50 dark:hover:bg-dark-700"
                  )}
                  onClick={onNavigate}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
