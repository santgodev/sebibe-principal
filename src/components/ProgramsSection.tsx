"use client";
import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Area {
  number: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  highlights: string[];
  highlightsEn?: string[];
  tag: string;
  tagEn?: string;
}

const areas: Area[] = [
  {
    number: "01",
    name: "Biblia e Idiomas Originales",
    nameEn: "Bible & Original Languages",
    description:
      "Sumérgete en la revelación de Dios. Conoce el contexto histórico, aprende los idiomas originales y desarrolla herramientas de exégesis para una interpretación fiel de la Palabra.",
    descriptionEn:
      "Dive into God's revelation. Know the historical context, learn original languages, and develop exegetical tools for faithful interpretation of the Word.",
    highlights: [
      "Introducción a la Biblia",
      "Griego y Hebreo Bíblico",
      "Pentateuco y Libros Históricos",
      "Sapienciales y Profetas",
      "Hermenéutica y Exégesis",
      "Sinópticos y Paulinas",
    ],
    highlightsEn: [
      "Introduction to the Bible",
      "Biblical Greek and Hebrew",
      "Pentateuch and Historical Books",
      "Wisdom Literature and Prophets",
      "Hermeneutics and Exegesis",
      "Synoptics and Pauline Letters",
    ],
    tag: "FUNDAMENTO",
    tagEn: "FOUNDATION",
  },
  {
    number: "02",
    name: "Ministerio y Práctica",
    nameEn: "Ministry & Practice",
    description:
      "De la teoría a la acción. Te preparamos integralmente para liderar iglesias, comunicar el evangelio de forma relevante y pastorear con excelencia y ética.",
    descriptionEn:
      "From theory to action. We prepare you comprehensively to lead churches, communicate the gospel relevantly, and pastor with excellence and ethics.",
    highlights: [
      "Ética y Cuidado Pastoral",
      "Exposición de la Palabra y Liturgia",
      "Plantación de Iglesias",
      "Misión Integral y Apologética",
      "Ministerio con Niños y Jóvenes",
      "Administración Eclesiástica",
    ],
    highlightsEn: [
      "Ethics and Pastoral Care",
      "Exposition of the Word and Liturgy",
      "Church Planting",
      "Integral Mission and Apologetics",
      "Ministry with Children and Youth",
      "Church Administration",
    ],
    tag: "ACCIÓN",
    tagEn: "ACTION",
  },
  {
    number: "03",
    name: "Teología e Historia",
    nameEn: "Theology & History",
    description:
      "Conoce el desarrollo del pensamiento cristiano a través de los siglos. Profundiza en nuestra identidad pentecostal y comprende la teología en el contexto de América Latina.",
    descriptionEn:
      "Know the development of Christian thought through the centuries. Deepen in our Pentecostal identity and understand theology in the context of Latin America.",
    highlights: [
      "Teología Sistemática I y II",
      "Teología Pentecostal",
      "Historia de la Iglesia (Antigua a Moderna)",
      "Teología Latinoamericana",
      "Historia del Pensamiento Cristiano",
      "Evangelismo y Discipulado",
    ],
    highlightsEn: [
      "Systematic Theology I & II",
      "Pentecostal Theology",
      "Church History (Ancient to Modern)",
      "Latin American Theology",
      "History of Christian Thought",
      "Evangelism and Discipleship",
    ],
    tag: "IDENTIDAD",
    tagEn: "IDENTITY",
  },
  {
    number: "04",
    name: "Formación Humanística",
    nameEn: "Humanistic Formation",
    description:
      "El ministerio trata con personas. Por eso, integramos disciplinas fundamentales que potencian tu capacidad de relacionarte, investigar y entender el comportamiento humano.",
    descriptionEn:
      "Ministry deals with people. Therefore, we integrate fundamental disciplines that enhance your ability to relate, investigate, and understand human behavior.",
    highlights: [
      "Introducción a la Filosofía",
      "Psicología y Antropología",
      "Relaciones Humanas",
      "Metodología de la Investigación",
      "Gramática y Redacción",
    ],
    highlightsEn: [
      "Introduction to Philosophy",
      "Psychology and Anthropology",
      "Human Relations",
      "Research Methodology",
      "Grammar and Writing",
    ],
    tag: "INTEGRAL",
    tagEn: "INTEGRAL",
  },
];

export default function ProgramsSection() {
  const [active, setActive] = useState(0);
  const { t } = useLanguage();

  return (
    <section id="programas" className="relative w-full py-24 md:py-32 bg-white text-[#202e48] overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#244cab]/5 to-transparent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 sm:mb-16 md:mb-24 flex flex-col md:flex-row items-center md:items-end justify-between gap-6 md:gap-8 text-center md:text-left"
        >
          <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-auto">
            <span className="text-[#244cab] font-sans font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-2.5 sm:mb-4 block">
              {t("prog_eyebrow", "CURRÍCULO INTEGRAL", "COMPREHENSIVE CURRICULUM")}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight leading-tight mb-0 text-[#202e48]">
              {t("prog_title", "Plan de", "Study")}{" "}
              <span className="italic text-[#244cab]">{t("prog_title_2", "estudios", "plan")}</span>
            </h2>
          </div>
          
          <a
            href="/assets/INFORMACIÓN%20SEBIBE_%202%20Semestre%202026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 bg-[#244cab] text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-sans font-medium text-sm transition-all hover:bg-[#1d3d8a] hover:scale-105 shadow-xl shadow-[#244cab]/20 text-center w-full sm:w-auto max-w-sm"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {t("prog_download", "Descargar Malla Curricular", "Download Curriculum")}
          </a>
        </motion.header>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 min-h-[500px]">
          
          {/* Left: Program Tabs - Full width, clean vertical list on mobile and desktop */}
          <nav
            className="w-full lg:w-5/12 flex flex-col gap-2.5 sm:gap-3"
            role="tablist"
            aria-label="Áreas curriculares"
          >
            {areas.map((p, i) => {
              const isActive = active === i;
              return (
                <button
                  key={i}
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${i}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`group relative text-left w-full rounded-xl sm:rounded-2xl md:rounded-[2rem] p-4 sm:p-6 transition-all duration-300 overflow-hidden ${
                    isActive 
                      ? "bg-gradient-to-r from-[#244cab]/10 via-[#244cab]/5 to-white text-[#202e48] border-2 border-[#244cab] shadow-lg shadow-[#244cab]/10 scale-[1.01] sm:scale-[1.02]" 
                      : "bg-[#faf9f6] hover:bg-white text-[#202e48] border border-[#d5d4ca]/70 hover:border-[#244cab]/40 hover:shadow-md"
                  }`}
                  onClick={() => setActive(i)}
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-3 sm:gap-6">
                      <span className={`font-serif text-xl sm:text-2xl md:text-3xl transition-colors ${
                        isActive 
                          ? "text-[#244cab] font-bold" 
                          : "text-[#202e48]/30 group-hover:text-[#244cab]"
                      }`}>
                        {p.number}
                      </span>
                      <div className="flex flex-col">
                        <span className={`text-[0.65rem] sm:text-xs font-bold tracking-[0.15em] mb-0.5 sm:mb-1 uppercase transition-colors ${
                          isActive 
                            ? "text-[#244cab]" 
                            : "text-[#555d66] group-hover:text-[#244cab]"
                        }`}>
                          {t(`area_tag_${i}`, p.tag, p.tagEn)}
                        </span>
                        <span className={`font-sans text-sm sm:text-base md:text-xl font-medium transition-colors ${
                          isActive 
                            ? "text-[#202e48] font-semibold" 
                            : "text-[#202e48]/85 group-hover:text-[#202e48]"
                        }`}>
                          {t(`area_name_${i}`, p.name, p.nameEn)}
                        </span>
                      </div>
                    </div>
                    <motion.div 
                      animate={{ x: isActive ? 0 : -8, opacity: isActive ? 1 : 0 }}
                      className={`flex w-7 h-7 sm:w-10 sm:h-10 rounded-full items-center justify-center transition-all shrink-0 ml-2 ${
                        isActive 
                          ? "bg-[#244cab] text-white shadow-md shadow-[#244cab]/30" 
                          : "bg-transparent text-[#244cab]"
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </motion.div>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Right: Program Detail */}
          <div className="w-full lg:w-7/12 relative rounded-2xl sm:rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-white border border-[#d5d4ca]/70 shadow-[0_10px_40px_-15px_rgba(36,76,171,0.08)]">
            <Image
              src="/assets/images/sections/features-classroom.jpg"
              alt="Fondo de programa"
              fill
              className="object-cover opacity-[0.03] mix-blend-multiply"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/90 to-[#244cab]/5" />
            
            <div className="relative z-10 p-5 sm:p-8 md:p-12 h-full flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col h-full"
                >
                  <div className="text-[#244cab] font-sans font-bold tracking-[0.15em] text-xs md:text-sm mb-3 sm:mb-4">
                    {t(`area_tag_${active}`, areas[active].tag, areas[active].tagEn)}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-5xl text-[#202e48] mb-4 sm:mb-6">
                    {t(`area_name_${active}`, areas[active].name, areas[active].nameEn)}
                  </h3>
                  <p className="font-sans text-sm sm:text-base md:text-lg text-[#555d66] leading-relaxed mb-6 sm:mb-10 max-w-lg font-light">
                    {t(`area_desc_${active}`, areas[active].description, areas[active].descriptionEn)}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-6 mb-auto">
                    {areas[active].highlights.map((h, i) => {
                      const hEn = areas[active].highlightsEn ? areas[active].highlightsEn[i] : h;
                      return (
                        <div key={i} className="flex items-start gap-2.5 sm:gap-3">
                          <span className="text-[#244cab] mt-0.5 text-xs sm:text-sm">✦</span>
                          <span className="font-sans text-[#202e48]/90 text-xs sm:text-sm">{t(`area_hilite_${active}_${i}`, h, hEn)}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-8 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-[#d5d4ca]/60">
                    <div className="flex flex-col">
                      <span className="text-[#555d66] text-[0.6rem] sm:text-[0.65rem] tracking-widest uppercase mb-1">
                        Créditos
                      </span>
                      <span className="text-[#202e48] text-lg sm:text-xl font-medium font-sans">
                        120
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#555d66] text-[0.6rem] sm:text-[0.65rem] tracking-widest uppercase mb-1">
                        Duración
                      </span>
                      <span className="text-[#202e48] text-lg sm:text-xl font-medium font-sans">
                        2 Años <span className="text-xs sm:text-sm font-light text-[#555d66]">+ prácticas</span>
                      </span>
                    </div>
                    <div className="flex flex-col col-span-2 sm:col-span-1">
                      <span className="text-[#555d66] text-[0.6rem] sm:text-[0.65rem] tracking-widest uppercase mb-1">
                        Horario
                      </span>
                      <span className="text-[#202e48] text-sm sm:text-base font-medium font-sans">
                        Lunes a Viernes<br/>
                        <span className="text-xs sm:text-sm font-light text-[#555d66]">8:00 am - 1:00 pm</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
