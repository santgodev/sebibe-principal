"use client";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Maximize2, GraduationCap, Church, Users } from "lucide-react";

interface GalleryPhoto {
  src: string;
  alt: string;
  altEn: string;
  span?: string; // CSS grid column/row span for visual rhythm
}

const galleryCategories = [
  {
    id: "docentes",
    labelEs: "Nuestros Maestros",
    labelEn: "Our Faculty",
    icon: GraduationCap,
    descEs: "Mentores dedicados a la formación integral y ministerial.",
    descEn: "Mentors dedicated to holistic and ministerial training.",
    photos: [
      { src: "/assets/images/gallery/docentes/docente-1.jpeg", alt: "Cuerpo Docente SEBIBE", altEn: "SEBIBE Faculty", span: "col-span-1 sm:col-span-2 row-span-2" },
      { src: "/assets/images/gallery/docentes/docente-2.jpeg", alt: "Maestro en Clase", altEn: "Teacher in Class", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-3.jpeg", alt: "Enseñanza Teológica", altEn: "Theological Teaching", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-4.jpeg", alt: "Mentoría Pastoral", altEn: "Pastoral Mentoring", span: "col-span-1 row-span-2" },
      { src: "/assets/images/gallery/docentes/docente-5.jpeg", alt: "Formación de Líderes", altEn: "Leadership Training", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-6.jpeg", alt: "Clase Magistral", altEn: "Lecture Session", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-7.jpeg", alt: "Orientación y Diálogo", altEn: "Guidance & Dialogue", span: "col-span-1 sm:col-span-2 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-8.jpeg", alt: "Estudio Bíblico Profundo", altEn: "Deep Bible Study", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-9.jpeg", alt: "Vocación Docente", altEn: "Teaching Vocation", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-10.jpeg", alt: "Acompañamiento Espiritual", altEn: "Spiritual Mentorship", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-11.jpeg", alt: "Encuentro Académico", altEn: "Academic Gathering", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-12.jpeg", alt: "Enseñanza y Vida", altEn: "Teaching and Life", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/docentes/docente-13.jpeg", alt: "Equipo de Profesores", altEn: "Faculty Team", span: "col-span-1 sm:col-span-2 row-span-1" },
    ],
  },
  {
    id: "capilla",
    labelEs: "Capilla & Adoración",
    labelEn: "Chapel & Worship",
    icon: Church,
    descEs: "Momentos de oración, búsqueda profunda y presencia de Dios.",
    descEn: "Moments of prayer, seeking God's presence, and worship.",
    photos: [
      { src: "/assets/images/gallery/capilla/capilla-11.jpeg", alt: "Adoración en la Capilla", altEn: "Worship in the Chapel", span: "col-span-1 sm:col-span-2 row-span-2" },
      { src: "/assets/images/gallery/capilla/capilla-2.jpg", alt: "Oración Comunitaria", altEn: "Community Prayer", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-3.jpg", alt: "Búsqueda Espiritual", altEn: "Spiritual Seeking", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-4.jpg", alt: "Ministración", altEn: "Ministry Time", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-12.jpeg", alt: "Tiempo de Alabanza", altEn: "Praise Time", span: "col-span-1 row-span-2" },
      { src: "/assets/images/gallery/capilla/capilla-5.jpg", alt: "Comunión en el Altar", altEn: "Communion at the Altar", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-1.jpeg", alt: "Servicio de Capilla", altEn: "Chapel Service", span: "col-span-1 sm:col-span-2 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-13.jpg", alt: "Encuentro con Dios", altEn: "Encounter with God", span: "col-span-1 sm:col-span-2 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-6.jpg", alt: "Corazones Dispuestos", altEn: "Willing Hearts", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-7.jpeg", alt: "Clamor y Fe", altEn: "Prayer & Faith", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-8.jpeg", alt: "Unidad Espiritual", altEn: "Spiritual Unity", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-9.jpeg", alt: "Gratitud y Rendición", altEn: "Gratitude & Surrender", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/capilla/capilla-10.jpeg", alt: "Fuego en el Altar", altEn: "Altar Fire", span: "col-span-1 sm:col-span-2 row-span-1" },
    ],
  },
  {
    id: "amigos",
    labelEs: "Vida en Comunidad",
    labelEn: "Community Life",
    icon: Users,
    descEs: "Amistad sincera, risas y la vida compartida en el campus.",
    descEn: "Genuine friendship, shared laughter, and campus brotherhood.",
    photos: [
      { src: "/assets/images/gallery/amigos/amigo-5.jpeg", alt: "Amistad en el Campus", altEn: "Friendship on Campus", span: "col-span-1 sm:col-span-2 row-span-2" },
      { src: "/assets/images/gallery/amigos/amigo-1.jpeg", alt: "Compañerismo", altEn: "Fellowship", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/amigos/amigo-2.jpeg", alt: "Momentos Reales", altEn: "Real Moments", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/amigos/amigo-3.jpeg", alt: "Risas y Convivencia", altEn: "Laughter & Togetherness", span: "col-span-1 row-span-2" },
      { src: "/assets/images/gallery/amigos/amigo-4.jpeg", alt: "Caminando Juntos", altEn: "Walking Together", span: "col-span-1 row-span-1" },
      { src: "/assets/images/gallery/amigos/amigo-8.jpeg", alt: "Hermanos en la Fe", altEn: "Brothers in Faith", span: "col-span-1 sm:col-span-2 row-span-1" },
      { src: "/assets/images/gallery/amigos/amigo-6.jpeg", alt: "Fraternidad Cristiana", altEn: "Christian Fellowship", span: "col-span-1 row-span-1" },
    ],
  },
];

export default function Gallery() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("docentes");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentCategory = galleryCategories.find((c) => c.id === activeTab) || galleryCategories[0];
  const currentPhotos = currentCategory.photos;

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((prev) => (prev !== null ? (prev + 1) % currentPhotos.length : null));
      if (e.key === "ArrowLeft") setLightboxIndex((prev) => (prev !== null ? (prev - 1 + currentPhotos.length) % currentPhotos.length : null));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, currentPhotos.length]);

  return (
    <section id="galeria" className="relative w-full py-16 sm:py-24 md:py-32 bg-[#faf9f6] overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 sm:mb-14 gap-6">
          <div className="max-w-2xl">
            {/* Minimalist dot + Eyebrow (Hero style) */}
            <div className="flex items-center gap-2.5 text-[#244cab] text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-[#244cab] animate-pulse" />
              <span>VIDA SEBIBE</span>
            </div>

            <h2 className="font-sans text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-[#141d30] leading-[1.08] m-0">
              Momentos{" "}
              <span className="text-[#3b82f6] font-semibold">Reales.</span>
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-base md:text-lg text-[#555d66] max-w-md leading-relaxed font-normal">
            {language === "en"
              ? "Instants that capture our true essence. No filters, no poses. Just authentic shared life."
              : "Instantes que capturan nuestra esencia. Sin filtros, sin poses. Solo vida compartida."}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8 sm:mb-12">
          {galleryCategories.map((cat) => {
            const isActive = activeTab === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-sans text-xs sm:text-sm md:text-base font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#141d30] text-white shadow-[0_8px_20px_rgba(20,29,48,0.25)] scale-[1.02]"
                    : "bg-white text-[#555d66] hover:text-[#141d30] hover:bg-gray-50 border border-gray-200/80 hover:border-gray-300"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#3b82f6]" : "text-gray-400"}`} />
                <span>{language === "en" ? cat.labelEn : cat.labelEs}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                    isActive ? "bg-white/15 text-white" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {cat.photos.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Gallery Bento Grid with Animated Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 grid-flow-dense gallery-bento-grid gap-3 sm:gap-4 md:gap-5"
          >
            {currentPhotos.map((photo, idx) => (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: idx * 0.03 }}
                onClick={() => setLightboxIndex(idx)}
                className={`gallery-card-item relative rounded-2xl md:rounded-[1.75rem] overflow-hidden group cursor-pointer border border-gray-200/80 shadow-sm bg-gray-100 ${
                  photo.span || "col-span-1 row-span-1"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={language === "en" ? photo.altEn : photo.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Subtle cinematic overlay on hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Hover Zoom Icon */}
                <div className="absolute inset-0 p-4 sm:p-6 flex justify-end items-start opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 transition-transform duration-300 group-hover:scale-105">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full-screen Lightbox Viewer */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[99999] bg-[#101622]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 select-none"
          >
            {/* Top Bar with Counter and Close */}
            <div className="absolute top-4 sm:top-6 left-5 right-5 sm:left-8 sm:right-8 flex items-center justify-between z-50">
              <span className="text-white/70 font-mono text-xs sm:text-sm tracking-wider">
                {language === "en" ? "Photo" : "Foto"} {lightboxIndex + 1} / {currentPhotos.length}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(null);
                }}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/20 active:scale-95"
                aria-label="Cerrar visor"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Lightbox Image */}
            <div
              className="relative w-full max-w-5xl h-[75vh] sm:h-[82vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={currentPhotos[lightboxIndex].src}
                alt={language === "en" ? currentPhotos[lightboxIndex].altEn : currentPhotos[lightboxIndex].alt}
                fill
                unoptimized
                className="object-contain"
                priority
              />
            </div>

            {/* Navigation Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev !== null ? (prev - 1 + currentPhotos.length) % currentPhotos.length : null));
              }}
              className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all cursor-pointer border border-white/20 active:scale-95"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev !== null ? (prev + 1) % currentPhotos.length : null));
              }}
              className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all cursor-pointer border border-white/20 active:scale-95"
              aria-label="Siguiente foto"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
