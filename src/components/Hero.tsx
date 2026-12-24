"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

const heroImages = [
  "/assets/images/hero/hero-slide-1.jpg",
  "/assets/images/hero/hero-slide-2.jpg",
];

export default function Hero() {
  const { t } = useLanguage();
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % heroImages.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-[92vh] sm:min-h-screen flex items-center pt-[110px] sm:pt-[130px] md:pt-[140px] pb-14 sm:pb-20 px-6 sm:px-10 md:px-16 lg:px-24 text-white overflow-hidden bg-[#162035]">
      
      {/* Background Slideshow with Slow Gentle Motion */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.12 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.8, ease: "easeInOut" },
              scale: { duration: 9, ease: "easeOut" },
            }}
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('${heroImages[currentIdx]}')`,
            }}
          />
        </AnimatePresence>

        {/* Clean Vignette & Gradient Overlays - No Tacky Filters */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141d30]/95 via-[#141d30]/50 to-[#141d30]/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141d30]/90 via-[#141d30]/40 to-transparent z-10" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-12 lg:gap-16 min-h-[50vh] sm:min-h-[55vh] md:min-h-[60vh] mt-6 sm:mt-12 md:mt-20">
        
        {/* Left: Main Content (Like Reference Image) */}
        <div className="w-full max-w-3xl">
          
          {/* Subtle Dot + Pre-title (Exact reference style: no clunky boxes) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2.5 text-white/90 text-xs sm:text-sm font-sans tracking-wide mb-5 sm:mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="font-normal text-white/90">
              {t("hero_subtitle_top", "Inscripciones Abiertas 2026", "Enrollment Open 2026")}
            </span>
          </motion.div>

          {/* Clean Modern Typography (Geometric Sans, Tight & Bold) */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-sans text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-semibold tracking-[-0.03em] leading-[1.08] sm:leading-[1.04] text-white text-left mb-5 sm:mb-6"
          >
            {t("hero_title_1") || "Formando líderes para la"}{" "}
            <br className="hidden sm:inline" />
            <span className="text-[#3b82f6] font-semibold">
              {t("hero_title_2") || "Misión Global."}
            </span>
          </motion.h1>
          
          {/* Subtitle / Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-sans text-sm sm:text-base md:text-lg text-white/80 font-normal leading-relaxed max-w-xl mb-8 sm:mb-10 text-left"
          >
            {t("hero_desc") ||
              "Una experiencia inmersiva de discipulado, teología y comunidad. No es solo estudiar, es ser transformado para impactar una generación."}
          </motion.p>

          {/* Clean Pill Button & Slide Indicators */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-5 sm:gap-6"
          >
            <Link
              href="https://wa.me/573144787072"
              className="inline-flex items-center justify-center bg-white text-[#141d30] hover:bg-white/90 font-sans font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base transition-all duration-200 hover:scale-[1.02] active:scale-95 shadow-lg shadow-black/20"
            >
              <span>{t("hero_btn_1") || "Responder al Llamado"}</span>
            </Link>

            {/* Subtle Minimal Slide Dots */}
            <div className="flex items-center gap-2">
              {heroImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Foto ${idx + 1}`}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIdx === idx ? "w-6 bg-white" : "w-2 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Side Stats / Info (Matching Reference Layout Style) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="hidden sm:flex flex-row lg:flex-col gap-8 lg:gap-10 pb-2 text-left"
        >
          {/* Item 1 */}
          <div className="space-y-1">
            <div className="text-white/40 text-xs tracking-wider uppercase font-mono">
              :: Campus
            </div>
            <div className="text-white font-medium text-base sm:text-lg tracking-tight">
              Fusagasugá
            </div>
            <div className="text-white/60 text-xs sm:text-sm font-light">
              {t("hero_stat_campus_sub", "Vida en Comunidad", "Community Life")}
            </div>
          </div>

          {/* Item 2 */}
          <div className="space-y-1">
            <div className="text-white/40 text-xs tracking-wider uppercase font-mono">
              {t("hero_stat_form_label", ":: Formación", ":: Training")}
            </div>
            <div className="text-white font-medium text-base sm:text-lg tracking-tight">
              {t("hero_stat_form_title", "Liderazgo & Misión", "Leadership & Mission")}
            </div>
            <div className="text-white/60 text-xs sm:text-sm font-light">
              {t("hero_stat_form_sub", "Programa Integral", "Holistic Program")}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
