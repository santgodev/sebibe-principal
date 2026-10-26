"use client";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

const features = [
  {
    title: "Teología",
    titleEn: "Theology",
    sub: "Profunda",
    subEn: "Deep",
    desc: "No estudiarás solo libros, estudiarás el corazón de Dios. Un rigor académico que desafía tu mente y enciende tu espíritu.",
    descEn:
      "You won't just study books, you'll study the heart of God. Academic rigor that challenges your mind and ignites your spirit.",
    img: "/assets/images/sections/features-classroom.jpg",
    link: "/#programas",
    position: "center",
  },
  {
    title: "Misiones",
    titleEn: "Missions",
    sub: "Globales",
    subEn: "Global",
    desc: "El mundo no necesita turistas, necesita mensajeros. Entrenamiento intercultural real en las fronteras de la fe.",
    descEn:
      "The world doesn't need tourists, it needs messengers. Real cross-cultural training on the frontiers of faith.",
    img: "/assets/images/sections/features-missions.jpg",
    link: "/#programas",
    position: "top",
  },
  {
    title: "Comunidad",
    titleEn: "Community",
    sub: "Vibrante",
    subEn: "Vibrant",
    desc: "Más que compañeros de clase, encontrarás hermanos de batalla. Una vida comunitaria que forja carácter para siempre.",
    descEn:
      "More than classmates, you will find brothers and sisters in battle. A community life that builds character forever.",
    img: "/assets/images/sections/features-community.jpeg",
    link: "/estudiantes",
    position: "center",
  },
];

export default function Features() {
  return (
    <section className="relative w-full py-16 sm:py-24 md:py-32 bg-white overflow-hidden" id="descubre">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col gap-16 sm:gap-24 md:gap-36">
          {features.map((feature, index) => (
            <FeatureRow key={index} feature={feature} index={index + 1} isEven={index % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureRow({
  feature,
  index,
  isEven,
}: {
  feature: (typeof features)[number];
  index: number;
  isEven: boolean;
}) {
  const { t } = useLanguage();
  const num = index < 10 ? `0${index}` : index;

  return (
    <div className={`flex flex-col ${isEven ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-8 sm:gap-12 lg:gap-24`}>
      
      {/* Image Side */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full lg:w-1/2 relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[4/5] rounded-2xl sm:rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl shadow-[#202e48]/10 group"
      >
        <Image
          src={feature.img}
          alt={t(`feature_title_${index}`, feature.title, feature.titleEn)}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          style={{ objectPosition: feature.position || "center" }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#202e48]/10 group-hover:bg-transparent transition-colors duration-500" />
      </motion.div>

      {/* Text Side */}
      <motion.div 
        initial={{ opacity: 0, x: isEven ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
        className="w-full lg:w-1/2 flex flex-col items-start"
      >
        <span className="font-serif text-[#d5d4ca]/60 text-6xl sm:text-8xl md:text-[10rem] leading-none mb-[-1.5rem] sm:mb-[-2.5rem] md:mb-[-3rem] select-none font-bold">
          {num}
        </span>
        
        <div className="relative z-10 w-full">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[4.5rem] text-[#202e48] leading-[1.1] mb-4 sm:mb-6 tracking-tight">
            {t(`feature_title_${index}`, feature.title, feature.titleEn)}{" "}
            <span className="italic text-[#244cab] block md:inline mt-1 md:mt-0">
              {t(`feature_sub_${index}`, feature.sub, feature.subEn)}
            </span>
          </h2>
          
          <p className="font-sans text-sm sm:text-base md:text-lg text-[#555d66] leading-relaxed mb-6 sm:mb-10 max-w-lg font-light">
            {t(`feature_desc_${index}`, feature.desc, feature.descEn)}
          </p>
          
          <Link 
            href={feature.link} 
            className="group inline-flex items-center gap-3.5 text-[#202e48] font-sans font-medium text-base sm:text-lg transition-colors hover:text-[#244cab] py-1"
          >
            <span className="relative overflow-hidden">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">{t("explore_story", "Explorar Historia", "Explore Story")}</span>
              <span className="absolute top-full left-0 block transition-transform duration-300 group-hover:-translate-y-full text-[#244cab]">{t("explore_story", "Explorar Historia", "Explore Story")}</span>
            </span>
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#d5d4ca] flex items-center justify-center transition-all group-hover:border-[#244cab] group-hover:bg-[#244cab] group-hover:text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
