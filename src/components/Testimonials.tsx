"use client";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Familia Pastoral",
    role: "Graduados 2023",
    roleEn: "Graduates 2023",
    quote: "Una experiencia que transformó nuestra visión del reino de Dios.",
    quoteEn: "An experience that transformed our vision of God's kingdom.",
    image: "/assets/images/sections/testimonial-placeholder.jpg",
  },
  {
    name: "Juan Pérez",
    role: "Estudiante de Teología",
    roleEn: "Theology Student",
    quote: "Aquí encontré no solo conocimiento, sino una familia espiritual.",
    quoteEn: "Here I found not only knowledge, but a spiritual family.",
    image: "/assets/images/sections/features-community.jpeg",
  },
  {
    name: "María González",
    role: "Líder de Jóvenes",
    roleEn: "Youth Leader",
    quote:
      "Las herramientas de liderazgo han sido vitales para mi servicio en la iglesia local.",
    quoteEn:
      "The leadership tools have been vital for my service in the local church.",
    image: "/assets/images/sections/features-library.jpg",
  },
];

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="relative w-full py-16 sm:py-24 md:py-32 bg-white overflow-hidden" id="testimonios">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[500px] sm:w-[800px] h-[500px] sm:h-[800px] bg-[#244cab]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16 md:mb-24"
        >
          <span className="text-[#244cab] font-sans font-bold tracking-[0.18em] uppercase text-xs md:text-sm mb-3 sm:mb-4 block">
            {t("testi_eyebrow", "TESTIMONIOS", "TESTIMONIALS")}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-[#202e48] leading-tight tracking-tight mb-4 sm:mb-6">
            {t("testi_title", "Impacto Real", "Real Impact")}
          </h2>
          <p className="font-sans text-sm sm:text-base md:text-xl text-[#555d66] max-w-2xl mx-auto leading-relaxed font-light">
            {t(
              "testi_subtitle",
              "Historias de vidas transformadas por la palabra y el servicio.",
              "Stories of lives transformed by the Word and service."
            )}
          </p>
        </motion.div>

        {/* Mobile Horizontal Carousel / Desktop 3-col Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 no-scrollbar scroll-smooth">
          {testimonials.map((tItem, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="min-w-[85vw] sm:min-w-[360px] md:min-w-0 snap-center bg-[#fcfaf5] rounded-2xl sm:rounded-[2rem] p-6 sm:p-8 md:p-10 flex flex-col justify-between border border-[#d5d4ca]/60 hover:shadow-xl hover:shadow-[#202e48]/5 transition-all duration-500"
            >
              <div className="mb-6 sm:mb-8">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-[#244cab]/30 mb-4 sm:mb-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="font-sans text-base sm:text-lg md:text-xl text-[#202e48] leading-relaxed font-light">
                  &ldquo;{t(`testi_q_${index}`, tItem.quote, tItem.quoteEn)}&rdquo;
                </p>
              </div>
              
              <div className="flex items-center gap-3.5 sm:gap-4 mt-auto pt-4 border-t border-[#d5d4ca]/40">
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                  <Image
                    src={tItem.image}
                    alt={tItem.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-semibold text-[#202e48] text-sm sm:text-base">{tItem.name}</span>
                  <span className="font-sans text-xs sm:text-sm text-[#555d66]">
                    {t(`testi_r_${index}`, tItem.role, tItem.roleEn)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex md:hidden items-center justify-center gap-1.5 mt-4 text-[#555d66] text-xs">
          <span>{t("testi_swipe", "Desliza para ver más", "Swipe to see more")}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

      </div>
    </section>
  );
}
