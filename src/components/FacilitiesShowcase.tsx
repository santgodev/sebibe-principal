"use client";
import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight } from "lucide-react";

const facilities = [
  { id: "paz", es: "Ambientes de Paz", en: "Peaceful Environments", time: 0 },
  { id: "capilla", es: "Nuestra Capilla", en: "Our Chapel", time: 21.47 },
  { id: "comedor", es: "Nuestro Comedor", en: "Our Dining Hall", time: 30.0 },
  { id: "salones", es: "Nuestros Salones", en: "Our Classrooms", time: 36.17 },
  { id: "biblioteca", es: "Nuestra Biblioteca", en: "Our Library", time: 39.5 },
];

const INVITE_TIME = 43.4;

export default function FacilitiesShowcase() {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showInvite, setShowInvite] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }

    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        if (entry.isIntersecting) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const currentTime = videoRef.current.currentTime;

    // Detectar momento del cierre/invitación (segundo 43.4)
    if (currentTime >= INVITE_TIME) {
      if (!showInvite) setShowInvite(true);
    } else {
      if (showInvite) setShowInvite(false);
    }

    // Calcular espacio activo
    let newIndex = 0;
    for (let i = facilities.length - 1; i >= 0; i--) {
      if (currentTime >= facilities[i].time) {
        newIndex = i;
        break;
      }
    }
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  };

  const jumpToTime = (index: number) => {
    if (videoRef.current) {
      setShowInvite(false);
      videoRef.current.currentTime = facilities[index].time;
      videoRef.current.play().catch(() => {});
      setActiveIndex(index);
    }
  };

  const jumpToInvite = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = INVITE_TIME;
      videoRef.current.play().catch(() => {});
      setShowInvite(true);
    }
  };

  const replayTour = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (videoRef.current) {
      setShowInvite(false);
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setActiveIndex(0);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="instalaciones"
      className="relative w-full py-16 sm:py-24 md:py-32 bg-[#faf9f6] overflow-hidden"
    >
      {/* Decorative Blurs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#244cab]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#4a9eff]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-6 flex flex-col items-center text-center">
        {/* Top: Header */}
        <div className="w-full max-w-3xl mb-8 sm:mb-12">
          <span className="inline-block text-[#244cab] font-sans font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-3 sm:mb-4">
            {language === "en" ? "OUR HOME" : "NUESTRA CASA"}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#202e48] leading-[1.1] tracking-tight mb-4 sm:mb-6">
            {language === "en" ? "Designed for your " : "Diseñado para tu "}
            <br className="hidden md:block" />
            <span className="italic text-[#244cab]">
              {language === "en" ? "transformation" : "transformación"}
            </span>
          </h2>
          <p className="font-sans text-sm sm:text-base md:text-lg text-[#555d66] leading-relaxed max-w-2xl mx-auto font-light">
            {language === "en"
              ? "A campus designed for encounter, deep study, and community life. Select a space to explore it."
              : "Un campus pensado para el encuentro, el estudio profundo y la vida en comunidad. Selecciona un espacio para explorarlo."}
          </p>
        </div>

        {/* Center: Video Player Container */}
        <div
          className="w-full max-w-5xl relative aspect-[16/10] sm:aspect-video rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_-15px_rgba(36,76,171,0.15)] bg-[#202e48] mb-8 sm:mb-10 border border-gray-200/60 cursor-pointer group select-none"
          onClick={() => {
            if (videoRef.current) {
              if (videoRef.current.paused) videoRef.current.play();
              else videoRef.current.pause();
            }
          }}
        >
          <video
            ref={videoRef}
            src="/assets/videos/espacios-nuevo.mp4"
            poster="/assets/images/sections/installations.jpg"
            autoPlay
            muted
            playsInline
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => {
              // Mantener al final en el mensaje sutil sin reiniciar de golpe
              setShowInvite(true);
            }}
            className="w-full h-full object-cover"
          />

          {/* Current Space Label (Discreet Pill) */}
          <div
            className={`absolute top-3 sm:top-5 left-3 sm:left-5 z-20 pointer-events-none transition-opacity duration-500 ${
              showInvite ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/15 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-white text-xs sm:text-sm font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4a9eff]" />
              <span>
                {language === "en"
                  ? facilities[activeIndex]?.en
                  : facilities[activeIndex]?.es}
              </span>
            </div>
          </div>

          {/* TIPOGRAFÍA CINEMATOGRÁFICA SUTIL (Sin popups ni cajas) */}
          <AnimatePresence>
            {showInvite && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-0 z-20 flex flex-col justify-end items-center text-center px-6 pb-8 sm:pb-12 pt-20 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-auto"
              >
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="max-w-2xl mx-auto"
                >
                  <p className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#8dc5ff] font-semibold mb-2 drop-shadow">
                    {language === "en" ? "YOUR JOURNEY STARTS HERE" : "TU HISTORIA COMIENZA AQUÍ"}
                  </p>

                  <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl text-white font-normal leading-tight tracking-tight mb-2 sm:mb-3 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
                    {language === "en"
                      ? "Our campus doors are open for you"
                      : "Las puertas de nuestro campus están abiertas"}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm md:text-base text-white/85 max-w-lg mx-auto font-light leading-relaxed mb-5 sm:mb-6 drop-shadow-md">
                    {language === "en"
                      ? "Come walk through these spaces and experience life in community at SEBIBE."
                      : "Ven a caminar por estos espacios y conoce de cerca la comunidad del SEBIBE."}
                  </p>

                  {/* Discrete Minimalist Actions */}
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href="https://wa.me/573144787072?text=Hola!%20Me%20encantar%C3%ADa%20agendar%20una%20visita%20para%20conocer%20el%20campus%20de%20SEBIBE"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-[#202e48] hover:bg-gray-100 font-sans font-semibold text-xs sm:text-sm px-5 py-2.5 sm:px-6 sm:py-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl"
                    >
                      <span>{language === "en" ? "Schedule a Visit" : "Agendar visita"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={replayTour}
                      className="inline-flex items-center gap-1.5 bg-black/40 hover:bg-black/60 text-white/90 hover:text-white border border-white/25 backdrop-blur-sm font-sans font-medium text-xs sm:text-sm px-4 py-2.5 sm:px-5 sm:py-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{language === "en" ? "Replay" : "Volver a ver"}</span>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom: Interactive Pills (2-Cols Grid on Mobile, Wrapped Row on Desktop) */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 max-w-4xl mx-auto w-full px-1 sm:px-0 py-2">
          {facilities.map((fac, idx) => {
            const isActive = !showInvite && activeIndex === idx;
            return (
              <button
                key={fac.id}
                onClick={() => jumpToTime(idx)}
                className={`w-full sm:w-auto text-center flex items-center justify-center px-3 py-2.5 sm:px-6 sm:py-3 rounded-full font-sans text-xs sm:text-sm md:text-base font-medium transition-all duration-300 focus:outline-none shadow-sm active:scale-95 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#244cab] text-white shadow-[0_8px_20px_rgba(36,76,171,0.3)] scale-[1.02]"
                    : "bg-white text-[#555d66] hover:text-[#202e48] hover:bg-gray-50 border border-gray-200/80 hover:border-[#244cab]/30 hover:shadow-md"
                }`}
              >
                {language === "en" ? fac.en : fac.es}
              </button>
            );
          })}

          {/* Clean Visit Pill */}
          <button
            type="button"
            onClick={jumpToInvite}
            className={`w-full sm:w-auto text-center flex items-center justify-center gap-2 px-3 py-2.5 sm:px-5 sm:py-3 rounded-full font-sans text-xs sm:text-sm md:text-base font-medium transition-all duration-300 focus:outline-none shadow-sm active:scale-95 cursor-pointer whitespace-nowrap ${
              showInvite
                ? "bg-[#244cab] text-white shadow-[0_8px_20px_rgba(36,76,171,0.3)] scale-[1.02]"
                : "bg-white text-[#244cab] border border-[#244cab]/30 hover:border-[#244cab] hover:bg-blue-50/40 hover:shadow-md"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{language === "en" ? "Visit Us" : "Visítanos"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
