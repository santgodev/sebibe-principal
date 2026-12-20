"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Play,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  MessageCircle,
  X,
  ExternalLink,
} from "lucide-react";
import Dialog from "@/components/Dialog";
import CTA from "@/components/CTA";
import { VoucherPromoSection } from "@/components/VoucherPromoExperience";
import { useLanguage } from "@/context/LanguageContext";

const youtubeVideos = [
  {
    id: "v1",
    youtubeId: "01ulVGQM0aE",
    title: "La Misión En Venezuela | Conversaciones en Berea",
    titleEn: "Mission In Venezuela | Conversations at Berea",
  },
  {
    id: "v2",
    youtubeId: "YAkyLtHGwr8",
    title: "¿Cómo finalizar bien en el ministerio?",
    titleEn: "How to finish well in the ministry?",
  },
  {
    id: "v3",
    youtubeId: "KNjCev1MrVA",
    title: "Xpan GLOBAL | Conversaciones en Berea",
    titleEn: "Xpan GLOBAL | Conversations at Berea",
  },
];

export default function ViveTuLlamadoPage() {
  const { t, language } = useLanguage();
  const isEn = language === "en";
  const videosRef = useRef<HTMLDivElement>(null);
  const [selectedVideo, setSelectedVideo] = useState<{
    youtubeId: string;
    title: string;
  } | null>(null);

  const scrollVideos = (direction: number) => {
    const el = videosRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.round(el.clientWidth * 0.84),
      behavior: "smooth",
    });
  };

  const whatsappGuideUrl =
    "https://wa.me/573144787072?text=" +
    encodeURIComponent(
      isEn
        ? "Hello, I would like more information about Vive tu Llamado and the SEBIBE admissions process."
        : "Hola, quiero recibir más información sobre Vive tu Llamado y el proceso de admisión en SEBIBE."
    );

  return (
    <main
      id="main-content"
      className="bg-[#f5f3ec] text-[#202e48] overflow-x-hidden"
    >
      {/* ─────────────────────────────────────────────────────────
          1. HERO EDITORIAL — VIVE TU LLAMADO
      ───────────────────────────────────────────────────────── */}
      <section className="relative w-full pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-24 border-b border-[#d5d4ca]/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Texto principal */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="flex items-center gap-2.5 text-[#244cab] text-xs sm:text-sm font-sans font-semibold tracking-[0.2em] uppercase mb-4 sm:mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-[#244cab] animate-pulse" />
                <span translate="no">
                  {t("vivel_hero_eyebrow", "VIVE TU LLAMADO", "VIVE TU LLAMADO")}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.8rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#202e48] mb-5 sm:mb-6"
              >
                {t("vivel_hero_title", "Tu futuro empieza", "Your future begins")}
                <br />
                <span className="italic text-[#244cab]">
                  {t("vivel_hero_title_2", "con un SÍ", "with a YES")}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="font-sans text-base sm:text-lg md:text-xl text-[#555d66] font-light leading-relaxed max-w-xl mb-8"
              >
                {t(
                  "vivel_hero_desc",
                  "No es solo un seminario, es el lugar donde tu propósito se encuentra con la preparación. Únete a la próxima generación de líderes globales.",
                  "It's not just a seminary, it's the place where your purpose meets preparation. Join the next generation of global leaders."
                )}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <a
                  href="https://virtual.sebibe.org/inscripcion-jovenes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#244cab] hover:bg-[#1d3d8a] text-white hover:text-white font-sans font-medium text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg shadow-[#244cab]/25 transition-all hover:scale-[1.02]"
                >
                  <span>
                    {t(
                      "vivel_hero_cta",
                      "Inscribirme al curso virtual",
                      "Enroll in the virtual course"
                    )}
                  </span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="#conversaciones"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#eae7dc] text-[#202e48] hover:text-[#202e48] border border-[#d5d4ca] font-sans font-medium text-sm sm:text-base px-6 py-3.5 rounded-full transition-all"
                >
                  <span>
                    {t(
                      "vivel_hero_videos",
                      "Ver experiencias",
                      "Watch experiences"
                    )}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </div>

            {/* Fotografía protagonista */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] w-full rounded-3xl overflow-hidden shadow-2xl shadow-black/15 border border-[#d5d4ca]/80 bg-[#eae7dc] group">
                <Image
                  src="/assets/images/sections/hero-vive-tu-llamado.jpeg"
                  alt="Vive tu Llamado en SEBIBE"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#162035]/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. EXPERIENCIAS REALES — CONVERSACIONES EN BEREA
      ───────────────────────────────────────────────────────── */}
      <section
        id="conversaciones"
        className="relative w-full py-12 sm:py-24 md:py-28 bg-white border-b border-[#d5d4ca]/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-3xl mb-6 sm:mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight mb-2 sm:mb-3">
              {t(
                "vivel_vid_section_title",
                "Experiencias Reales",
                "Real Experiences"
              )}
              .
            </h2>
            <p className="font-sans text-sm sm:text-lg text-[#555d66] font-light leading-relaxed mb-0">
              {t(
                "vivel_vid_section_desc",
                "Conversaciones en Berea sobre misión, vocación y fidelidad en el ministerio.",
                "Conversations at Berea about mission, calling, and faithfulness in ministry."
              )}
            </p>
          </div>

          {/* Indicador horizontal en móvil */}
          <div className="flex items-center justify-between gap-3 mb-4 md:hidden">
            <span className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-[#244cab]">
              <span>{isEn ? "Swipe sideways" : "Desliza hacia los lados"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollVideos(-1)}
                aria-label={isEn ? "Previous video" : "Video anterior"}
                className="w-8 h-8 rounded-full border border-[#d5d4ca] bg-white text-[#202e48] hover:border-[#244cab] flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollVideos(1)}
                aria-label={isEn ? "Next video" : "Siguiente video"}
                className="w-8 h-8 rounded-full border border-[#d5d4ca] bg-white text-[#202e48] hover:border-[#244cab] flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={videosRef}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-2 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:mx-0 md:px-0 md:pb-0"
          >
            {youtubeVideos.map((video, index) => {
              const videoTitle = language === "en" ? video.titleEn : video.title;
              return (
                <motion.button
                  type="button"
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  onClick={() =>
                    setSelectedVideo({
                      youtubeId: video.youtubeId,
                      title: videoTitle,
                    })
                  }
                  className="w-[82vw] sm:w-[340px] md:w-auto shrink-0 snap-center group text-left rounded-3xl overflow-hidden bg-[#faf9f6] border border-[#d5d4ca]/80 hover:border-[#244cab]/50 shadow-sm hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#162035]">
                    <Image
                      src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                      alt={videoTitle}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-[#162035]/25 group-hover:bg-[#162035]/15 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-white/95 text-[#244cab] shadow-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#244cab] group-hover:text-white">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <h3 className="font-serif text-xl sm:text-2xl text-[#202e48] group-hover:text-[#244cab] transition-colors leading-snug mb-3">
                      {videoTitle}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-sans font-medium text-[#244cab]">
                      <span>
                        {t("vivel_watch_video", "Ver video", "Watch video")}
                      </span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          3. VIVE TU LLAMADO FEST — BONO 75%
      ───────────────────────────────────────────────────────── */}
      <VoucherPromoSection />

      {/* ─────────────────────────────────────────────────────────
          4. NUESTRA GUÍA DE FORMACIÓN (LIBRO + MALLA 2026)
      ───────────────────────────────────────────────────────── */}
      <section
        id="guia"
        className="relative w-full py-16 sm:py-24 md:py-28 bg-white"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Portada del libro */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/5] max-w-[460px] mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-black/15 border border-[#d5d4ca]/80 bg-[#eae7dc] group">
                <Image
                  src="/assets/images/sections/vive-tu-llamado.jpeg"
                  alt="Libro Vive tu Llamado - SEBIBE"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Contenido y descargas */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight mb-5">
                {t(
                  "vivel_book_section_title",
                  "Nuestra Guía de Formación",
                  "Our Training Guide"
                )}
                .
              </h2>

              <p className="font-sans text-base sm:text-lg text-[#555d66] font-light leading-relaxed max-w-2xl mb-8">
                {t(
                  "vivel_book_desc",
                  "Descubre el corazón de nuestra propuesta académica y espiritual a través del libro oficial de SEBIBE. Una hoja de ruta para aquellos que han decidido responder al llamado.",
                  "Discover the heart of our academic and spiritual proposal through the official SEBIBE book. A roadmap for those who have decided to answer the call."
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
                <Link
                  href={whatsappGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#244cab] hover:bg-[#1d3d8a] text-white hover:text-white font-sans font-medium text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg shadow-[#244cab]/20 transition-all hover:scale-[1.02]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>
                    {t(
                      "vivel_book_btn_label",
                      "Obtener mi Guía",
                      "Get my Guide"
                    )}
                  </span>
                </Link>

                <a
                  href="/assets/VIVE%20TU%20LLAMADO_%20LIBRO..pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="VIVE TU LLAMADO - LIBRO.pdf"
                  className="inline-flex items-center gap-2.5 bg-[#f5f3ec] hover:bg-[#eae7dc] text-[#202e48] hover:text-[#202e48] border border-[#d5d4ca] font-sans font-medium text-sm sm:text-base px-6 py-3.5 rounded-full transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {t(
                      "vivel_download_book",
                      "Descargar Libro (PDF)",
                      "Download Book (PDF)"
                    )}
                  </span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#d5d4ca]/80">
                <Link
                  href="/assets/INFORMACIÓN%20SEBIBE_%202%20Semestre%202026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm sm:text-base font-sans font-medium text-[#202e48] hover:text-[#244cab] transition-colors group"
                >
                  <FileText className="w-5 h-5 text-[#244cab]" />
                  <span className="border-b border-[#202e48]/30 group-hover:border-[#244cab] pb-0.5">
                    {t(
                      "vivel_curriculum_btn",
                      "Ver Malla Curricular 2026",
                      "View 2026 Curriculum"
                    )}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          5. CTA FINAL
      ───────────────────────────────────────────────────────── */}
      <CTA />

      {/* ─────────────────────────────────────────────────────────
          MODAL DE VIDEO YOUTUBE
      ───────────────────────────────────────────────────────── */}
      {selectedVideo && (
        <Dialog
          className="inset-0 bg-[#162035]/90 backdrop-blur-sm z-[9999] items-center justify-center p-4 sm:p-8"
          label={selectedVideo.title}
          onClose={() => setSelectedVideo(null)}
        >
          <div
            className="w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-3 text-white">
              <p className="font-serif text-lg sm:text-xl text-white mb-0 truncate">
                {selectedVideo.title}
              </p>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                aria-label={t("cerrar", "Cerrar", "Close")}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white px-4 py-2 text-sm font-sans transition-colors shrink-0"
              >
                <span>{t("cerrar", "Cerrar", "Close")}</span>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/15">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                title={selectedVideo.title}
                className="block w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </Dialog>
      )}
    </main>
  );
}
