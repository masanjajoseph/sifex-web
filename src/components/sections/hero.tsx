"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plane, Ship, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";

const slideKeys = [
  {
    key: "slide1",
    icon: Plane,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80",
  },
  {
    key: "slide2",
    icon: Plane,
    image: "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1920&q=80",
  },
  {
    key: "slide3",
    icon: Ship,
    image: "https://images.unsplash.com/photo-1527264935190-1401c51b5bbc?w=1920&q=80",
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const t = useTranslations("home");

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % slideKeys.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => (prev + newDirection + slideKeys.length) % slideKeys.length);
  }, []);

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d < 0 ? "100%" : "-100%", opacity: 0 }),
  };

  const slide = slideKeys[current];

  return (
    <section
      className="relative h-screen min-h-[680px] max-h-[960px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Image */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center scale-110"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900/85 via-dark-900/60 to-dark-900/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 via-transparent to-dark-900/10" />

      {/* Subtle brand accent glow */}
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-brand-500/5 blur-[120px]" />

      {/* Content */}
      <div className="relative container h-full flex items-center">
        <div className="w-full max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 mb-5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
                <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
                  <slide.icon className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-brand-300 text-xs font-semibold uppercase tracking-wider">
                  {t(`${slide.key}.subtitle`)}
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-heading text-white leading-[1.1] mb-5 max-w-4xl">
                {t(`${slide.key}.title`)}
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mb-8">
                {t(`${slide.key}.desc`)}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <Link href="/pricing">
                  <Button size="xl" className="group text-base shadow-lg shadow-brand-500/25">
                    {t("ctaQuote")}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/tracking">
                  <Button
                    variant="outline"
                    size="xl"
                    className="text-white border-white/30 hover:bg-white/10 hover:text-white text-base"
                  >
                    {t("ctaTrack")}
                  </Button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all hidden md:flex"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => paginate(1)}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all hidden md:flex"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2.5">
        {slideKeys.map((_, index) => (
          <button
            key={index}
            onClick={() => { setDirection(index > current ? 1 : -1); setCurrent(index); }}
            className={cn(
              "rounded-full transition-all duration-500",
              index === current
                ? "w-10 h-2.5 bg-brand-500 shadow-lg shadow-brand-500/40"
                : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
