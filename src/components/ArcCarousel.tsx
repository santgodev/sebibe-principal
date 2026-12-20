"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface ArcCardItem {
  num: string;
  title: string;
  subtitle: string;
  subtitleEn?: string;
  desc: string;
  descEn?: string;
  btnText: string;
  btnTextEn?: string;
  link: string;
  bg: string;
  accent: string;
  tagBg: string;
}

const defaultArcCards: ArcCardItem[] = [
  {
    num: "01",
    title: "2008",
    subtitle: "AÑO DE FUNDACIÓN",
    subtitleEn: "FOUNDING YEAR",
    desc: "Nacidos con la visión de capacitar ministros, pastores y líderes fundamentados en la verdad inmutable de las Escrituras.",
    descEn:
      "Born with the vision of equipping ministers, pastors, and leaders grounded in the unchanging truth of Scripture.",
    btnText: "CONOCE MÁS",
    btnTextEn: "LEARN MORE",
    link: "#historia",
    bg: "linear-gradient(165deg, #ffffff 0%, #fbf7ee 30%, #f3e5d3 65%, #dec2a4 100%)",
    accent: "#785438",
    tagBg: "rgba(120, 84, 56, 0.12)",
  },
  {
    num: "02",
    title: "+100",
    subtitle: "LÍDERES FORMADOS",
    subtitleEn: "LEADERS EQUIPPED",
    desc: "Ministros, directores pastorales y plantadores de iglesias sirviendo activamente en Colombia y el mundo.",
    descEn:
      "Ministers, pastoral directors, and church planters actively serving in Colombia and around the world.",
    btnText: "CONOCE MÁS",
    btnTextEn: "LEARN MORE",
    link: "/estudiantes",
    bg: "linear-gradient(165deg, #ffffff 0%, #eff5ff 30%, #d8e5fd 65%, #abc8fa 100%)",
    accent: "#244cab",
    tagBg: "rgba(36, 76, 171, 0.12)",
  },
  {
    num: "03",
    title: "Campus",
    subtitle: "FUSAGASUGÁ (2012)",
    subtitleEn: "FUSAGASUGÁ (2012)",
    desc: "Sede campestre propia adquirida en 2012: capilla de adoración, biblioteca, aulas y espacios dedicados a la búsqueda de Dios.",
    descEn:
      "Countryside campus acquired in 2012: worship chapel, library, classrooms, and spaces dedicated to seeking God.",
    btnText: "CONOCE MÁS",
    btnTextEn: "LEARN MORE",
    link: "/#instalaciones",
    bg: "linear-gradient(165deg, #ffffff 0%, #f8f6f0 30%, #eee9dd 65%, #d9d0bf 100%)",
    accent: "#202e48",
    tagBg: "rgba(32, 46, 72, 0.10)",
  },
  {
    num: "04",
    title: "FETP",
    subtitle: "IGLESIA DE DIOS",
    subtitleEn: "CHURCH OF GOD",
    desc: "Acreditación y respaldo institucional de la Iglesia de Dios en Colombia a través de la Facultad de Educación Teológica Pentecostal.",
    descEn:
      "Institutional accreditation and backing from the Church of God in Colombia through the Faculty of Theological and Pastoral Studies.",
    btnText: "CONOCE MÁS",
    btnTextEn: "LEARN MORE",
    link: "https://wa.me/573144787072",
    bg: "linear-gradient(165deg, #ffffff 0%, #f3f6fa 30%, #dce5f2 65%, #b6cae2 100%)",
    accent: "#202e48",
    tagBg: "rgba(32, 46, 72, 0.10)",
  },
];

function StarburstIcon({ color = "#202e48" }: { color?: string }) {
  return (
    <svg
      className="w-8 h-8 drop-shadow-sm mb-2"
      style={{ color }}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <circle cx="12" cy="12" r="3.5" />
      <path
        d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ArcCarousel({
  cards = defaultArcCards,
}: {
  cards?: ArcCardItem[];
}) {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [activeIndex, setActiveIndex] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextCard = () => {
    setActiveIndex((prev) => (prev < cards.length - 1 ? prev + 1 : 0));
  };

  const prevCard = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : cards.length - 1));
  };

  const minSwipeDistance = 45;
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      nextCard();
    } else if (distance < -minSwipeDistance) {
      prevCard();
    }
  };

  const xOffset = isMobile ? 180 : 230;
  const yOffset = isMobile ? 18 : 22;
  const rotateOffset = isMobile ? 8 : 9;

  return (
    <div className="w-full relative flex flex-col items-center select-none py-6 sm:py-10">
      <div
        className="w-full relative h-[410px] sm:h-[460px] flex items-center justify-center overflow-hidden touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          {cards.map((card, index) => {
            const diff = index - activeIndex;
            const isVisible = Math.abs(diff) <= 2;
            if (!isVisible) return null;

            const x = diff * xOffset;
            const y = Math.abs(diff) * yOffset;
            const rotate = diff * rotateOffset;
            const scale = diff === 0 ? 1 : Math.max(0.85, 1 - Math.abs(diff) * 0.08);
            const zIndex = 30 - Math.abs(diff) * 10;
            const opacity = diff === 0 ? 1 : Math.max(0.55, 1 - Math.abs(diff) * 0.25);

            return (
              <motion.div
                key={index}
                className="absolute top-1/2 left-1/2 cursor-pointer"
                style={{
                  width: isMobile ? 240 : 280,
                  height: isMobile ? 350 : 390,
                  marginTop: isMobile ? -175 : -195,
                  marginLeft: isMobile ? -120 : -140,
                  zIndex,
                }}
                animate={{
                  x,
                  y,
                  rotate,
                  scale,
                  opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 32,
                  mass: 0.8,
                }}
                onClick={() => setActiveIndex(index)}
              >
                <div
                  className="w-full h-full rounded-[2rem] sm:rounded-[2.25rem] p-5 sm:p-7 flex flex-col items-center text-center justify-between shadow-2xl shadow-black/10 border relative overflow-hidden backdrop-blur-sm transition-colors duration-300"
                  style={{
                    background: card.bg,
                    borderColor: `${card.accent}30`,
                  }}
                >
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/50 to-transparent pointer-events-none" />

                  <div className="relative z-10 flex flex-col items-center">
                    <StarburstIcon color={card.accent} />
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#202e48] tracking-tight leading-tight">
                      {card.title}
                    </h3>
                    <span
                      className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] font-semibold mt-1.5 px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: card.tagBg,
                        color: card.accent,
                      }}
                    >
                      {isEn && card.subtitleEn ? card.subtitleEn : card.subtitle}
                    </span>
                  </div>

                  <p className="relative z-10 font-sans text-xs sm:text-sm text-[#4b5563] font-normal leading-relaxed max-w-[210px] my-auto py-2">
                    {isEn && card.descEn ? card.descEn : card.desc}
                  </p>

                  <div className="relative z-10 w-full pt-1">
                    <a
                      href={card.link}
                      onClick={(e) => {
                        if (diff !== 0) {
                          e.preventDefault();
                          setActiveIndex(index);
                        }
                      }}
                      style={{
                        borderColor: `${card.accent}25`,
                      }}
                      className="inline-flex items-center justify-center bg-white hover:bg-[#202e48] hover:text-white text-[#202e48] font-sans font-bold text-[11px] sm:text-xs uppercase tracking-wider py-2.5 sm:py-3 px-6 sm:px-7 rounded-full shadow-md shadow-black/10 border transition-all active:scale-95 hover:scale-105"
                    >
                      {isEn && card.btnTextEn ? card.btnTextEn : card.btnText}
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={prevCard}
          aria-label={isEn ? "Previous" : "Anterior"}
          className="absolute left-2 sm:left-4 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-[#202e48] hover:text-white text-[#202e48] shadow-lg border border-[#d5d4ca] flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={nextCard}
          aria-label={isEn ? "Next" : "Siguiente"}
          className="absolute right-2 sm:right-4 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-[#202e48] hover:text-white text-[#202e48] shadow-lg border border-[#d5d4ca] flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-2 mt-4 sm:mt-6 z-30">
        {cards.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={isEn ? `View card ${idx + 1}` : `Ver tarjeta ${idx + 1}`}
            onClick={() => setActiveIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              activeIndex === idx
                ? "w-8 bg-[#244cab]"
                : "w-2 bg-[#244cab]/25 hover:bg-[#244cab]/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
