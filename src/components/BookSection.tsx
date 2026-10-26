"use client";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function BookSection() {
  const { t } = useLanguage();

  return (
    <section className="relative w-full py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left: Book Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative w-full aspect-[4/5] max-w-[500px] mx-auto rounded-[2rem] overflow-hidden shadow-2xl shadow-black/10 group transform transition-transform duration-500 hover:scale-[1.02]">
              <Image
                src="/assets/images/sections/vive-tu-llamado.jpeg"
                alt="Vive tu Llamado"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            {/* Decorative background blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-[#244cab]/10 to-transparent rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Right: Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="flex items-center gap-2.5 text-[#244cab] text-xs sm:text-sm font-sans font-semibold tracking-[0.16em] uppercase mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-[#244cab] animate-pulse" />
              <span>{t("book_eyebrow", "NUESTRA GUÍA DE FORMACIÓN", "OUR TRAINING GUIDE")}</span>
            </div>
            <h2 className="font-sans text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-[#141d30] leading-[1.08] mb-4 sm:mb-6">
              Vive tu <br/>
              <span className="text-[#3b82f6]">Llamado</span>
            </h2>
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#555d66] leading-relaxed mb-8 sm:mb-10 max-w-lg font-light">
              {t(
                "book_desc",
                "Escrito por nuestros directores Fabián y Sindy Preciado, este libro resume el propósito de ayudar a crecer a las personas integralmente. Una lectura obligatoria para aquellos que han decidido responder al llamado.",
                "Written by our directors Fabián and Sindy Preciado, this book summarizes the purpose of helping people grow holistically. A must-read for those who have decided to answer the call."
              )}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                href="https://wa.me/573144787072"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 bg-[#244cab] text-white font-sans font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base transition-all hover:bg-[#1d3d8a] hover:scale-105 shadow-xl shadow-[#244cab]/20 w-full sm:w-auto overflow-hidden"
              >
                <div className="absolute inset-0 bg-[#1d3d8a] translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300 ease-out" />
                <span className="relative z-10">{t("book_btn", "Obtener Libro Completo", "Get Full Book")}</span>
                <svg className="relative z-10 transition-transform group-hover:translate-x-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              
              <a
                href="/assets/VIVE%20TU%20LLAMADO_%20LIBRO..pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="VIVE TU LLAMADO - LIBRO.pdf"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#202e48] border border-[#d5d4ca] font-sans font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base transition-all hover:bg-[#f5f3ec] w-full sm:w-auto shadow-sm"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {t("book_btn_2", "Descargar PDF", "Download PDF")}
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
