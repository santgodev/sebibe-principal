"use client";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export default function LocationMap() {
    const { t } = useLanguage();
    return (
        <section className="relative w-full py-16 sm:py-24 md:py-32 bg-[#faf9f6]">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-6">
                
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[21/9] min-h-[440px] sm:min-h-0 rounded-2xl sm:rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl shadow-[#202e48]/10 group border border-[#d5d4ca]/50"
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3978.868779183615!2d-74.3986791!3d4.3409192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f055663748235%3A0x67a32403662283a0!2sSeminario%20B%C3%ADblico%20Internacional%20Berea!5e0!3m2!1ses!2sco!4v1715000000000!5m2!1ses!2sco"
                        className="w-full h-full grayscale-[20%] contrast-[1.1] transition-all duration-700 group-hover:grayscale-0"
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ubicación SEBIBE"
                    ></iframe>
                    
                    {/* Information Overlay Card */}
                    <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-10 sm:left-10 max-w-sm bg-white/95 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-[2rem] shadow-2xl transition-transform duration-500 hover:-translate-y-1 border border-white/60">
                        <div className="w-10 sm:w-12 h-[2px] bg-[#244cab] mb-4 sm:mb-6" />
                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#202e48] mb-3 sm:mb-4">
                            {t("map_title", "Visítanos", "Visit Us")}
                        </h3>
                        <p className="font-sans text-xs sm:text-base md:text-lg text-[#555d66] leading-relaxed mb-6 sm:mb-8 font-light">
                            Via Panamericana Vereda Bosachoque<br />
                            Fusagasugá – Silvania, Cundinamarca
                        </p>
                        <a
                            href="https://maps.app.goo.gl/LCFU3TjTaqVHEiGB6"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center justify-center gap-3 bg-[#244cab] text-white px-6 py-3.5 rounded-full font-sans font-medium text-sm sm:text-base transition-all hover:bg-[#1d3d8a] shadow-lg shadow-[#244cab]/20 w-full sm:w-auto"
                        >
                            <span>{t("map_link", "Cómo llegar", "Get Directions")}</span>
                            <svg className="transition-transform group-hover:translate-x-1 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                        </a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
