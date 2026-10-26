"use client";
import Dialog from "./Dialog";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";

export default function VideoSection() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const VIDEO_URL = "/assets/videos/about-us-video.mp4";

  return (
    <section className="relative w-full py-12 sm:py-20 md:py-28 bg-[#faf9f6] overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Widescreen YouTube 16:9 Immersive Video Card */}
        <motion.div 
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full aspect-video rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-[0_25px_60px_-15px_rgba(20,29,48,0.25)] group cursor-pointer transform-gpu border border-gray-200/60 bg-[#162035]"
          onClick={() => setOpen(true)}
        >
          {/* Background Image */}
          <Image
            src="/assets/images/sections/about-us-clean.jpg"
            alt="Nuestra Identidad - SEBIBE"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
            priority
          />
          
          {/* Multi-layered Vignette Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141d30]/95 via-[#141d30]/50 to-[#141d30]/30 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141d30]/90 via-[#141d30]/40 to-transparent" />

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-8 md:p-12 lg:p-16 z-10">
            <div className="max-w-2xl flex flex-col items-start gap-1.5 sm:gap-3.5 md:gap-5">
              
              {/* Subtle Pre-title with Pulse Dot */}
              <div className="flex items-center gap-2 sm:gap-2.5 text-white/90 text-[10px] sm:text-xs md:text-sm font-sans tracking-wide">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white animate-pulse" />
                <span className="font-normal uppercase tracking-wider text-white/90">
                  {t("vid_badge", "NUESTRO ADN", "OUR DNA")}
                </span>
              </div>
              
              {/* Clean Geometric Heading with Brand Blue Accent */}
              <h2 className="font-sans text-lg sm:text-3xl md:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-white m-0">
                {t("vid_title_1", "Conoce el", "Discover the")}{" "}
                <span className="text-[#3b82f6] font-semibold">
                  {t("vid_title_2", "Seminario.", "Seminary.")}
                </span>
              </h2>
              
              {/* Clean Body Description */}
              <p className="font-sans text-xs sm:text-sm md:text-base lg:text-lg text-white/80 font-normal leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-none">
                {t(
                  "vid_desc",
                  "Somos una comunidad vibrante dedicada a equipar a la próxima generación de líderes. Nuestra misión es la formación teológica profunda y el discipulado que trasciende el aula.",
                  "We are a vibrant community dedicated to equipping the next generation of leaders. Our mission is deep theological training and discipleship that transcends the classroom."
                )}
              </p>

              {/* White Pill Action Button */}
              <div className="pt-0.5 sm:pt-2">
                <span className="inline-flex items-center gap-1.5 sm:gap-2.5 bg-white text-[#141d30] group-hover:bg-white/90 font-sans font-medium px-3.5 sm:px-7 py-1.5 sm:py-3.5 rounded-full text-[11px] sm:text-sm md:text-base transition-all duration-200 group-hover:scale-[1.03] active:scale-95 shadow-lg shadow-black/25">
                  <Play className="w-3 h-3 sm:w-4 sm:h-4 fill-current text-[#141d30]" />
                  <span>{t("vid_watch_btn", "Ver Video Completo", "Watch Full Video")}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Premium Floating Play Trigger */}
          <div className="absolute top-4 right-4 sm:top-1/2 sm:-translate-y-1/2 sm:right-8 md:right-14 lg:right-20 z-20 pointer-events-none flex items-center justify-center">
            <div className="relative w-11 h-11 sm:w-20 sm:h-20 md:w-28 md:h-28 flex items-center justify-center rounded-full bg-white/15 backdrop-blur-2xl border border-white/30 transition-all duration-500 group-hover:scale-110 group-hover:bg-white/25 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
              
              {/* Soft Concentric Radar Ripple */}
              <div className="absolute inset-0 rounded-full border border-white/50 animate-[ping_3s_infinite] opacity-50" />
              
              {/* Inner Glowing Core Button */}
              <div className="w-7 h-7 sm:w-12 sm:h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-white text-[#141d30] shadow-2xl transition-all duration-300 group-hover:bg-[#3b82f6] group-hover:text-white group-hover:scale-105">
                <Play className="w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-6 md:h-6 fill-current ml-0.5" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-screen Video Modal */}
      <AnimatePresence>
        {open && (
          <Dialog
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141d30]/90 backdrop-blur-2xl p-4 md:p-8"
            label={t("vid_play", "Ver el video", "Watch video")}
            onClose={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-5xl flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Close Button */}
              <div className="w-full flex justify-end pb-3 md:absolute md:-top-14 md:right-0 md:pb-0 z-50">
                <button
                  type="button"
                  className="text-white/90 hover:text-white transition-all bg-white/15 hover:bg-white/25 p-2.5 rounded-full backdrop-blur-md group border border-white/25 active:scale-90 cursor-pointer"
                  aria-label={t("cerrar") || "Cerrar"}
                  onClick={() => setOpen(false)}
                >
                  <X className="w-5 h-5 transition-transform group-hover:scale-110" />
                </button>
              </div>
              
              {/* Video Player */}
              <div className="w-full aspect-video max-h-[85vh] rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl border border-white/15 relative bg-[#141d30]">
                <video
                  src={VIDEO_URL}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                  poster="/assets/images/sections/about-us-clean.jpg"
                >
                  <track kind="captions" label="Español" default />
                  {t(
                    "vid_unsupported",
                    "Tu navegador no soporta videos HTML5.",
                    "Your browser does not support HTML5 videos."
                  )}
                </video>
              </div>
            </motion.div>
          </Dialog>
        )}
      </AnimatePresence>
    </section>
  );
}
