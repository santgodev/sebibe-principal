"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export default function CTA() {
    const { t } = useLanguage();
    return (
        <section className="relative w-full py-20 sm:py-28 md:py-40 bg-[#244cab] overflow-hidden flex items-center justify-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
            
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] bg-white/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center">
                <motion.h2 
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[5rem] text-white leading-[1.12] mb-6 sm:mb-8 tracking-tight"
                >
                  {t("cta_title", "¿Listo para responder al llamado?", "Ready to answer the call?")}
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
                  className="font-sans text-base sm:text-xl md:text-2xl text-white/85 max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-12 font-light"
                >
                    {t("cta_subtitle", "Únete a una generación de líderes apasionados por Dios y su misión. Las matrículas para el periodo 2027-I están abiertas.", "Join a generation of leaders passionate about God and his mission. Enrollments for the 2027-I period are open.")}
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="w-full sm:w-auto flex justify-center"
                >
                  <Link 
                    href="https://wa.me/573144787072" 
                    className="group inline-flex items-center justify-center gap-3 bg-white text-[#244cab] px-7 sm:px-9 py-4 rounded-full font-sans font-semibold text-base sm:text-lg transition-all duration-300 hover:bg-[#fcfaf5] hover:scale-105 shadow-xl shadow-black/10 w-full sm:w-auto"
                  >
                      <span>{t("cta_button", "Inicia tu Proceso de Admisión", "Start Your Admission Process")}</span>
                      <svg className="transition-transform group-hover:translate-x-1 shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                  </Link>
                </motion.div>
            </div>
        </section>
    );
}
