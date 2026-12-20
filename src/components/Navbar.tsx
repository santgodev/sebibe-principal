"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t("inicio") || "Inicio", href: "/" },
    { name: t("nosotros") || "Nosotros", href: "/nosotros" },
    { name: t("iglesia", "Iglesia", "Church"), href: "/iglesias/impacto-river" },
    { name: t("vive_tu_llamado") || "Vive tu Llamado", href: "/vive-tu-llamado" },
    { name: t("testimonios") || "Testimonios", href: "/estudiantes" },
  ];

  const isDarkHeroPage = pathname === "/" || pathname === "";
  const isSolidHeader = isScrolled || isMobileMenuOpen || !isDarkHeroPage;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isSolidHeader
          ? "bg-[#fcfaf5]/98 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-4 md:py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-3 group"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Image
            src="/assets/images/brand/logo-main.png"
            alt="SEBIBE"
            width={48}
            height={48}
            className="w-10 h-10 md:w-12 md:h-12 object-contain group-hover:scale-105 transition-transform"
            style={{ filter: isSolidHeader ? "none" : "brightness(0) invert(1)" }}
            priority
          />
          <span className={`font-sans font-bold text-lg md:text-xl tracking-tight flex flex-col leading-none transition-colors ${
            isSolidHeader ? "text-[#202e48]" : "text-white"
          }`}>
            SEBIBE
            <span className={`font-normal text-[0.65rem] md:text-xs tracking-widest uppercase mt-1 transition-colors ${
              isSolidHeader ? "text-[#555d66]" : "text-white/80"
            }`}>{t("nav_subtitle", "Seminario Bíblico", "Biblical Seminary")}</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
          {navLinks.map((link) => {
            const isActive = pathname.replace(/\/$/, "") === link.href.replace(/\/$/, "");
            return (
              <Link
                key={link.name}
                href={link.href}
                translate={link.href === "/vive-tu-llamado" ? "no" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isSolidHeader 
                    ? isActive ? "text-[#244cab] font-semibold" : "text-[#555d66] hover:text-[#202e48]"
                    : isActive ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>

        {/* Actions Desktop */}
        <div className="hidden lg:flex items-center gap-4">
          <div className={`flex items-center gap-1 text-xs font-medium p-1 rounded-full transition-colors ${isSolidHeader ? "bg-[#ebe8dd]" : "bg-white/20"}`}>
            <button
              className={`px-3 py-1.5 rounded-full transition-all ${
                language === "es" 
                  ? isSolidHeader ? "bg-white shadow-sm text-[#202e48]" : "bg-white text-[#202e48]" 
                  : isSolidHeader ? "text-[#555d66] hover:text-[#202e48]" : "text-white hover:text-white/80"
              }`}
              onClick={() => setLanguage("es")}
            >ES</button>
            <button
              className={`px-3 py-1.5 rounded-full transition-all ${
                language === "en" 
                  ? isSolidHeader ? "bg-white shadow-sm text-[#202e48]" : "bg-white text-[#202e48]" 
                  : isSolidHeader ? "text-[#555d66] hover:text-[#202e48]" : "text-white hover:text-white/80"
              }`}
              onClick={() => setLanguage("en")}
            >EN</button>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              href="https://virtual.sebibe.org" 
              target="_blank"
              className={`flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-full transition-all hover:scale-105 border ${
                isSolidHeader ? "border-gray-200 text-[#202e48] hover:bg-gray-50" : "border-white/20 text-white hover:bg-white/10"
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              {t("campus_virtual", "Campus Virtual", "Virtual Campus")}
            </Link>

            <Link 
              href="https://wa.me/573144787072" 
              className={`text-sm font-medium px-6 py-2.5 rounded-full transition-all hover:scale-105 shadow-md ${
                isSolidHeader ? "bg-[#244cab] text-white hover:bg-[#1d3d8a]" : "bg-white text-[#244cab] hover:bg-gray-100"
              }`}
            >
              {t("matriculate") || "Matricúlate"}
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`lg:hidden p-2.5 rounded-xl transition-all active:scale-95 flex items-center justify-center ${
            isSolidHeader 
              ? "text-[#202e48] hover:bg-gray-100" 
              : "text-white hover:bg-white/10"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {isMobileMenuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-[#fcfaf5] border-t border-[#d5d4ca]/50 overflow-hidden absolute top-full left-0 w-full shadow-2xl max-h-[calc(100vh-72px)] overflow-y-auto"
          >
            <div className="flex flex-col px-6 py-6 gap-3">
              {navLinks.map((link) => {
                const isActive = pathname.replace(/\/$/, "") === link.href.replace(/\/$/, "");
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    translate={link.href === "/vive-tu-llamado" ? "no" : undefined}
                    className={`text-lg font-medium py-2.5 px-3 rounded-xl transition-colors flex items-center justify-between ${
                      isActive 
                        ? "text-[#244cab] bg-[#244cab]/10 font-semibold" 
                        : "text-[#202e48] hover:bg-white active:bg-white"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#244cab]" />}
                  </Link>
                );
              })}

              <hr className="border-[#d5d4ca]/50 my-2" />
              
              <Link 
                href="https://virtual.sebibe.org" 
                target="_blank"
                className="flex items-center gap-3 text-base font-medium text-[#244cab] py-2 px-3 rounded-xl hover:bg-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <div className="w-9 h-9 rounded-full bg-[#244cab]/10 flex items-center justify-center text-[#244cab]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <span>{t("entrar_campus_virtual", "Entrar al Campus Virtual", "Enter Virtual Campus")}</span>
              </Link>

              <div className="flex flex-col gap-4 mt-3">
                {/* Language Switcher */}
                <div className="flex items-center justify-between bg-[#eae7dc] p-1.5 rounded-full w-full max-w-[180px]">
                  <button
                    className={`flex-1 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                      language === "es" ? "bg-white shadow-sm text-[#202e48]" : "text-[#555d66]"
                    }`}
                    onClick={() => setLanguage("es")}
                  >ESPAÑOL</button>
                  <button
                    className={`flex-1 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                      language === "en" ? "bg-white shadow-sm text-[#202e48]" : "text-[#555d66]"
                    }`}
                    onClick={() => setLanguage("en")}
                  >ENGLISH</button>
                </div>

                {/* Primary Mobile CTA */}
                <Link
                  href="https://wa.me/573144787072"
                  className="bg-[#244cab] hover:bg-[#1d3d8a] text-white px-6 py-4 rounded-full font-medium text-center text-base shadow-xl shadow-[#244cab]/25 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>{t("matriculate_ahora") || "Matricúlate Ahora"}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
