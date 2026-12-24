"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  MapPin,
  Globe,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  BookOpen,
  Users,
  HeartHandshake,
  Compass,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const campuses = [
  {
    name: "Campus SEBIBE",
    nameEn: "SEBIBE Campus",
    type: "Sede Presencial",
    typeEn: "In-Person Campus",
    detail: "Vereda Bosachoque, Km 57 Panamericana.",
    detailEn: "Vereda Bosachoque, Km 57 Panamericana.",
    isVirtual: false,
  },
  {
    name: "Fusagasugá",
    nameEn: "Fusagasugá",
    type: "Sede Presencial",
    typeEn: "In-Person Campus",
    detail: "Carrera 3 # 18B - 04, Barrio El Mirador.",
    detailEn: "Carrera 3 # 18B - 04, El Mirador neighborhood.",
    isVirtual: false,
  },
  {
    name: "Silvania",
    nameEn: "Silvania",
    type: "Sede Presencial",
    typeEn: "In-Person Campus",
    detail: "Carrera 6 # 9 - 11, diagonal a la Alcaldía de Silvania.",
    detailEn: "Carrera 6 # 9 - 11, diagonally across from Silvania City Hall.",
    isVirtual: false,
  },
  {
    name: "Ibagué",
    nameEn: "Ibagué",
    type: "Sede Presencial",
    typeEn: "In-Person Campus",
    detail:
      "Barrio Ciudadela Simón Bolívar, Calle 85B # 3 Sur, Mz. 32 Casa #15, Etapa 1.",
    detailEn:
      "Ciudadela Simón Bolívar neighborhood, Calle 85B # 3 Sur, Block 32 House #15, Stage 1.",
    isVirtual: false,
  },
  {
    name: "Comunidad Virtual",
    nameEn: "Virtual Community",
    type: "Conexión Online",
    typeEn: "Online Connection",
    detail:
      "Una comunidad digital de la cual puedes hacer parte desde el lugar donde te encuentres.",
    detailEn:
      "A digital community you can be part of from wherever you are.",
    isVirtual: true,
  },
];

const valuesImpacto = [
  {
    letter: "I",
    title: "Influencia",
    titleEn: "Influence",
    description:
      "Somos llamados a ser luz del mundo y sal de la tierra. Vivimos de manera que nuestras acciones reflejen a Cristo e inspiren a otros a seguirle.",
    descriptionEn:
      "We are called to be the light of the world and the salt of the earth. We live so that our actions reflect Christ and inspire others to follow Him.",
  },
  {
    letter: "M",
    title: "Multiplicación",
    titleEn: "Multiplication",
    description:
      "Creemos en el crecimiento integral y en la formación de discípulos que hacen discípulos. Todo creyente está llamado a reproducir su fe en otros.",
    descriptionEn:
      "We believe in holistic growth and in forming disciples who make disciples. Every believer is called to reproduce their faith in others.",
  },
  {
    letter: "P",
    title: "Predicación",
    titleEn: "Preaching",
    description:
      "Anunciamos el Evangelio con pasión, convicción y poder, creyendo que el mensaje de Cristo transforma vidas.",
    descriptionEn:
      "We proclaim the Gospel with passion, conviction, and power, believing that the message of Christ transforms lives.",
  },
  {
    letter: "A",
    title: "Amor",
    titleEn: "Love (Amor)",
    description:
      "Amamos a Dios sobre todas las cosas y servimos a las personas con gracia, compasión y generosidad.",
    descriptionEn:
      "We love God above all things and serve people with grace, compassion, and generosity.",
  },
  {
    letter: "C",
    title: "Compañerismo",
    titleEn: "Fellowship (Compañerismo)",
    description:
      "Somos una familia espiritual que crece en comunión, apoyo mutuo, discipulado y relaciones saludables.",
    descriptionEn:
      "We are a spiritual family growing in communion, mutual support, discipleship, and healthy relationships.",
  },
  {
    letter: "T",
    title: "Trabajo",
    titleEn: "Work (Trabajo)",
    description:
      "Servimos con excelencia, responsabilidad y compromiso, entendiendo que toda labor realizada para Dios tiene valor eterno.",
    descriptionEn:
      "We serve with excellence, responsibility, and commitment, understanding that every work done for God has eternal value.",
  },
  {
    letter: "O",
    title: "Obediencia",
    titleEn: "Obedience",
    description:
      "Vivimos sometidos a la voluntad de Dios, comprometidos con Su Palabra y con el cumplimiento de la Gran Comisión.",
    descriptionEn:
      "We live submitted to the will of God, committed to His Word and to fulfilling the Great Commission.",
  },
];

const ministryFocuses = [
  {
    number: "01",
    title: "Adoración",
    titleEn: "Worship",
    description: "Honramos a Dios con toda nuestra vida.",
    descriptionEn: "We honor God with our whole lives.",
    Icon: Flame,
  },
  {
    number: "02",
    title: "Discipulado",
    titleEn: "Discipleship",
    description: "Formamos creyentes maduros y comprometidos.",
    descriptionEn: "We form mature and committed believers.",
    Icon: BookOpen,
  },
  {
    number: "03",
    title: "Comunidad",
    titleEn: "Community",
    description: "Construimos relaciones saludables y significativas.",
    descriptionEn: "We build healthy and meaningful relationships.",
    Icon: Users,
  },
  {
    number: "04",
    title: "Servicio",
    titleEn: "Service",
    description: "Utilizamos nuestros dones para bendecir a otros.",
    descriptionEn: "We use our gifts to bless others.",
    Icon: HeartHandshake,
  },
  {
    number: "05",
    title: "Evangelismo",
    titleEn: "Evangelism",
    description: "Compartimos el mensaje de Jesús con nuestra generación.",
    descriptionEn: "We share the message of Jesus with our generation.",
    Icon: Compass,
  },
];

const processSteps = [
  { number: "01", label: "Conectar", labelEn: "Connect" },
  { number: "02", label: "Crecer", labelEn: "Grow" },
  { number: "03", label: "Servir", labelEn: "Serve" },
  { number: "04", label: "Multiplicar", labelEn: "Multiply" },
  { number: "05", label: "Liderar", labelEn: "Lead" },
];

const faithPoints = [
  {
    es: "En la inspiración verbal de la Biblia.",
    en: "In the verbal inspiration of the Bible.",
  },
  {
    es: "En un Dios que existe eternamente en tres personas, a saber: el Padre, el Hijo y el Espíritu Santo.",
    en: "In one God eternally existing in three persons; namely, the Father, Son, and Holy Ghost.",
  },
  {
    es: "Que Jesucristo es el unigénito del Padre, concebido del Espíritu Santo y nacido de la virgen María. Que fue crucificado, sepultado y resucitó de entre los muertos. Que ascendió al cielo y está hoy a la diestra del Padre como nuestro Intercesor.",
    en: "That Jesus Christ is the only begotten Son of the Father, conceived of the Holy Ghost, and born of the Virgin Mary. That Jesus was crucified, buried, and raised from the dead. That He ascended to heaven and is today at the right hand of the Father as the Intercessor.",
  },
  {
    es: "Que todos han pecado y han sido destituidos de la gloria de Dios, y que el arrepentimiento es ordenado por Dios para todos y necesario para el perdón de los pecados.",
    en: "That all have sinned and come short of the glory of God and that repentance is commanded of God for all and necessary for forgiveness of sins.",
  },
  {
    es: "Que la justificación, la regeneración y el nuevo nacimiento se efectúan por fe en la sangre de Jesucristo.",
    en: "That justification, regeneration, and the new birth are wrought by faith in the blood of Jesus Christ.",
  },
  {
    es: "En la santificación, siguiente al nuevo nacimiento, por fe en la sangre de Jesucristo, por medio de la Palabra y por el Espíritu Santo.",
    en: "In sanctification subsequent to the new birth, through faith in the blood of Christ; through the Word, and by the Holy Ghost.",
  },
  {
    es: "Que la santidad es la norma de vida, de Dios, para su pueblo.",
    en: "Holiness to be God's standard of living for His people.",
  },
  {
    es: "En el bautismo con el Espíritu Santo, subsecuente a la limpieza del corazón.",
    en: "In the baptism with the Holy Ghost subsequent to a clean heart.",
  },
  {
    es: "En hablar en otras lenguas, como el Espíritu dirija a la persona, lo cual es la evidencia inicial del bautismo en el Espíritu Santo.",
    en: "In speaking with other tongues as the Spirit gives utterance and that it is the initial evidence of the baptism in the Holy Ghost.",
  },
  {
    es: "En el bautismo en agua por inmersión, y que todos los que se arrepienten deben ser bautizados en el nombre del Padre, del Hijo y del Espíritu Santo.",
    en: "In water baptism by immersion, and all who repent should be baptized in the name of the Father, and of the Son, and of the Holy Ghost.",
  },
  {
    es: "Que la sanidad divina es provista para todos en la expiación.",
    en: "Divine healing is provided for all in the atonement.",
  },
  {
    es: "En la cena del Señor y el lavatorio de los pies de los santos.",
    en: "In the Lord's Supper and washing of the saints' feet.",
  },
  {
    es: "En la segunda venida de Jesús antes del milenio. Primero, a resucitar a los justos muertos y arrebatar a los santos vivos hacia Él en el aire. Segundo, a reinar en la tierra por mil años.",
    en: "In the premillennial second coming of Jesus. First, to resurrect the righteous dead and to catch away the living saints to Him in the air. Second, to reign on the earth a thousand years.",
  },
  {
    es: "En la resurrección corporal; vida eterna para los justos y castigo eterno para los inicuos.",
    en: "In the bodily resurrection; eternal life for the righteous, and eternal punishment for the wicked.",
  },
];

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.46 0 .08 5.38.08 11.98c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.63a11.95 11.95 0 005.86 1.5h.01c6.6 0 11.98-5.38 11.98-11.98 0-3.2-1.25-6.21-3.53-8.41zm-8.46 18.37h-.01a9.94 9.94 0 01-5.07-1.39l-.36-.22-3.68.97.98-3.59-.24-.37a9.92 9.92 0 01-1.53-5.29c0-5.49 4.47-9.96 9.96-9.96 2.66 0 5.16 1.04 7.04 2.92a9.9 9.9 0 012.92 7.04c0 5.49-4.47 9.96-9.96 9.96zm5.46-7.46c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

function SwipeHint({
  isEn,
  dark = false,
  onPrev,
  onNext,
  hideAbove = "lg:hidden",
}: {
  isEn: boolean;
  dark?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  hideAbove?: string;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 mb-4 ${hideAbove}`}
    >
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-sans font-medium ${
          dark ? "text-[#93c5fd]" : "text-[#244cab]"
        }`}
      >
        <span>{isEn ? "Swipe sideways" : "Desliza hacia los lados"}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </span>

      {onPrev && onNext && (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPrev}
            aria-label={isEn ? "Previous" : "Anterior"}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
              dark
                ? "border-white/20 text-white hover:bg-white/10"
                : "border-[#d5d4ca] bg-white text-[#202e48] hover:border-[#244cab]"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label={isEn ? "Next" : "Siguiente"}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
              dark
                ? "border-white/20 text-white hover:bg-white/10"
                : "border-[#d5d4ca] bg-white text-[#202e48] hover:border-[#244cab]"
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function ImpactoRiverClient() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [activeValueIndex, setActiveValueIndex] = useState<number | null>(null);

  const visionRef = useRef<HTMLDivElement>(null);
  const campusesRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const focusesRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const faithRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: number
  ) => {
    const el = ref.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.82);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollToValue = (index: number) => {
    setActiveValueIndex(index);
    const el = valuesRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (card && el.scrollWidth > el.clientWidth) {
      const targetLeft =
        card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
      el.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  };

  const whatsappUrl =
    "https://wa.me/573144787072?text=" +
    encodeURIComponent(
      isEn
        ? "Hello, I would like to learn more about Impacto River's gatherings, groups, and programs."
        : "Hola, quiero conocer más sobre las reuniones, grupos y programas de Impacto River."
    );

  return (
    <main
      id="main-content"
      className="bg-[#f5f3ec] text-[#202e48] overflow-x-hidden"
    >
      {/* ─────────────────────────────────────────────────────────
          1. HERO EDITORIAL — IMPACTO RIVER
      ───────────────────────────────────────────────────────── */}
      <section className="relative w-full pt-24 sm:pt-36 md:pt-44 pb-10 sm:pb-20 border-b border-[#d5d4ca]/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-5xl mb-8 sm:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2.5 text-[#244cab] text-xs sm:text-sm font-sans font-semibold tracking-[0.2em] uppercase mb-3 sm:mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#244cab] animate-pulse" />
              <span>{isEn ? "CHURCH" : "IGLESIA"}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[5.2rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#202e48] mb-4 sm:mb-6"
            >
              Impacto <span className="italic text-[#244cab]">River.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="font-serif italic text-lg sm:text-2xl md:text-3xl text-[#785438] leading-snug mb-4 sm:mb-8"
            >
              {isEn
                ? "“Impacting lives, making disciples, and transforming generations.”"
                : "“Impactando vidas, formando discípulos y transformando generaciones.”"}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-sm sm:text-lg md:text-xl text-[#555d66] font-light leading-relaxed max-w-4xl mb-6 sm:mb-8 space-y-3"
            >
              <p className="mb-0">
                {isEn
                  ? "It is God's dream placed in the hearts of young people who put into practice in real-world environments what they learn in the classroom."
                  : "Es el sueño de Dios puesto en el corazón de jóvenes que colocan en práctica los conocimientos aprendidos en las aulas en ambientes reales."}
              </p>
              <p className="mb-0">
                {isEn
                  ? "As a church, we exist to glorify God by forming disciples of Jesus Christ who live under the power of the Holy Spirit, impact their generation with the Gospel, serve with love, grow in community, and fulfill the Great Commission through the multiplication of leaders, ministries, and new churches."
                  : "Como iglesia existimos para glorificar a Dios formando discípulos de Jesucristo que vivan bajo el poder del Espíritu Santo, impacten su generación con el Evangelio, sirvan con amor, crezcan en comunidad y cumplan la Gran Comisión mediante la multiplicación de líderes, ministerios y nuevas iglesias."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#1ea952] hover:bg-[#178f44] text-white hover:text-white font-sans font-medium text-sm sm:text-base px-6 py-3 rounded-full shadow-lg shadow-[#1ea952]/25 transition-all hover:scale-[1.02]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>
                  {isEn ? "Message us on WhatsApp" : "Escríbenos por WhatsApp"}
                </span>
              </a>

              <a
                href="#sedes"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#eae7dc] text-[#202e48] hover:text-[#202e48] border border-[#d5d4ca] font-sans font-medium text-sm sm:text-base px-5 py-3 rounded-full transition-all"
              >
                <span>
                  {isEn ? "Explore our campuses" : "Conoce nuestras sedes"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#declaracion-de-fe"
                className="inline-flex items-center gap-2 text-[#244cab] hover:text-[#1d3d8a] font-sans font-medium text-sm sm:text-base px-3 py-2 transition-colors"
              >
                <span>
                  {isEn ? "Statement of Faith" : "Declaración de Fe"}
                </span>
              </a>
            </motion.div>
          </div>

          {/* Editorial Photo Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-6">
            <div className="lg:col-span-7 w-full">
              <div className="nosotros-hero-main-img shadow-xl sm:shadow-2xl shadow-black/15 border border-[#d5d4ca]/80 group bg-[#eae7dc]">
                <Image
                  src="/assets/images/gallery/community.jpg"
                  alt={
                    isEn
                      ? "Impacto River youth community"
                      : "Comunidad joven de Impacto River"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
            </div>

            <div className="lg:col-span-5 w-full grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 lg:gap-6">
              <div className="nosotros-hero-sub-img shadow-md sm:shadow-xl shadow-black/10 border border-[#d5d4ca]/80 group bg-[#eae7dc]">
                <Image
                  src="/assets/images/gallery/capilla/adoracion-5.jpeg"
                  alt={
                    isEn
                      ? "Prayer and worship at Impacto River"
                      : "Oración y adoración en Impacto River"
                  }
                  fill
                  sizes="(max-width: 1024px) 50vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none opacity-50" />
              </div>

              <div className="nosotros-hero-sub-img shadow-md sm:shadow-xl shadow-black/10 border border-[#d5d4ca]/80 group bg-[#eae7dc]">
                <Image
                  src="/assets/images/gallery/capilla/adoracion-4.jpeg"
                  alt={
                    isEn
                      ? "Praise and presence of the Holy Spirit"
                      : "Alabanza y presencia del Espíritu Santo"
                  }
                  fill
                  sizes="(max-width: 1024px) 50vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. VISIÓN Y PROPÓSITO (Carrusel horizontal en móvil)
      ───────────────────────────────────────────────────────── */}
      <section className="relative w-full py-12 sm:py-24 md:py-32 bg-white border-b border-[#d5d4ca]/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="mb-6 sm:mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight">
              {isEn ? "Our Vision & Purpose." : "Nuestra Visión y Propósito."}
            </h2>
          </div>

          <SwipeHint
            isEn={isEn}
            onPrev={() => scrollSlider(visionRef, -1)}
            onNext={() => scrollSlider(visionRef, 1)}
          />

          <div
            ref={visionRef}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-2 lg:grid lg:grid-cols-2 lg:gap-20 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0 items-stretch lg:items-start"
          >
            {/* Visión */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="w-[86vw] sm:w-[440px] lg:w-auto shrink-0 snap-center rounded-2xl lg:rounded-none border lg:border-0 border-[#d5d4ca]/80 bg-[#faf9f6] lg:bg-transparent p-5 sm:p-6 lg:p-0 space-y-4 sm:space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl sm:text-4xl text-[#244cab] font-normal">
                  01
                </span>
                <span className="h-px bg-[#d5d4ca] flex-1" />
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#202e48] font-normal">
                {isEn ? "Our Vision." : "Nuestra Visión."}
              </h3>

              <blockquote className="font-serif text-base sm:text-2xl text-[#202e48] font-light leading-relaxed italic border-l-2 border-[#244cab] pl-4 sm:pl-6 py-1 sm:py-2">
                {isEn
                  ? "“To be a healthy, influential, and multiplying church that transforms families, forms leaders of integrity, and extends the Kingdom of God in the Sumapaz region and across our nation, reflecting the character of Christ and the power of the Gospel.”"
                  : "“Ser una iglesia saludable, influyente y multiplicadora que transforme familias, forme líderes íntegros y extienda el Reino de Dios en la región del Sumapaz y en nuestro país, reflejando el carácter de Cristo y el poder del Evangelio.”"}
              </blockquote>
            </motion.div>

            {/* Propósito */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="w-[86vw] sm:w-[440px] lg:w-auto shrink-0 snap-center rounded-2xl lg:rounded-none border lg:border-0 border-[#d5d4ca]/80 bg-[#faf9f6] lg:bg-transparent p-5 sm:p-6 lg:p-0 space-y-4 sm:space-y-6 lg:border-l lg:border-[#d5d4ca] lg:pl-16"
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl sm:text-4xl text-[#785438] font-normal">
                  02
                </span>
                <span className="h-px bg-[#d5d4ca] flex-1" />
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#202e48] font-normal">
                {isEn ? "Our Purpose." : "Nuestro Propósito."}
              </h3>

              <blockquote className="font-serif text-base sm:text-2xl text-[#202e48] font-light leading-relaxed italic border-l-2 border-[#785438] pl-4 sm:pl-6 py-1 sm:py-2">
                {isEn
                  ? "“To connect people with God, form committed disciples, and build a community that lives to worship, serve, grow, and reach others for Christ.”"
                  : "“Conectar a las personas con Dios, formar discípulos comprometidos y desarrollar una comunidad que viva para adorar, servir, crecer y alcanzar a otros para Cristo.”"}
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          3. SEDES MULTICAMPUS + BOTÓN DE WHATSAPP (Horizontal en móvil)
      ───────────────────────────────────────────────────────── */}
      <section
        id="sedes"
        className="relative w-full py-12 sm:py-24 md:py-28 bg-[#f5f3ec] border-b border-[#d5d4ca]/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-3xl mb-6 sm:mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight mb-3 sm:mb-4">
              {isEn ? "Our Campuses." : "Nuestras Sedes."}
            </h2>
            <p className="font-sans text-sm sm:text-lg text-[#555d66] font-light leading-relaxed mb-0">
              {isEn
                ? "We are a multi-campus church with a physical presence at the SEBIBE campus, Fusagasugá, Silvania, and Ibagué; we also have a virtual community you can be part of from wherever you are."
                : "Somos una iglesia multicampus con presencia física en el campus del SEBIBE, Fusagasugá, Silvania e Ibagué; también tenemos una comunidad virtual de la cual puedes hacer parte desde el lugar donde te encuentres."}
            </p>
          </div>

          <SwipeHint
            isEn={isEn}
            onPrev={() => scrollSlider(campusesRef, -1)}
            onNext={() => scrollSlider(campusesRef, 1)}
          />

          {/* Carrusel horizontal en móvil / Grid 5 columnas en desktop */}
          <div
            ref={campusesRef}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-2 mb-8 sm:mb-12 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0"
          >
            {campuses.map((campus, index) => (
              <motion.div
                key={campus.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={`w-[74vw] sm:w-[270px] lg:w-auto shrink-0 snap-center rounded-2xl p-5 sm:p-6 border transition-all ${
                  campus.isVirtual
                    ? "bg-[#162035] text-white border-[#244cab]/40 shadow-lg"
                    : "bg-white text-[#202e48] border-[#d5d4ca]/80 hover:border-[#244cab]/50 shadow-sm"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 sm:mb-4 ${
                    campus.isVirtual
                      ? "bg-[#244cab]/30 text-[#93c5fd]"
                      : "bg-[#244cab]/10 text-[#244cab]"
                  }`}
                >
                  {campus.isVirtual ? (
                    <Globe className="w-5 h-5" />
                  ) : (
                    <MapPin className="w-5 h-5" />
                  )}
                </div>

                <span
                  className={`text-[11px] font-sans font-semibold uppercase tracking-[0.14em] block mb-1.5 ${
                    campus.isVirtual ? "text-[#93c5fd]" : "text-[#785438]"
                  }`}
                >
                  {isEn ? campus.typeEn : campus.type}
                </span>

                <h3
                  className={`font-serif text-xl sm:text-2xl font-normal mb-2 ${
                    campus.isVirtual ? "text-white" : "text-[#202e48]"
                  }`}
                >
                  {isEn ? campus.nameEn : campus.name}
                </h3>

                <p
                  className={`font-sans text-sm font-light leading-relaxed mb-0 ${
                    campus.isVirtual ? "text-white/75" : "text-[#555d66]"
                  }`}
                >
                  {isEn ? campus.detailEn : campus.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA WhatsApp destacado */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-white border border-[#d5d4ca] p-5 sm:p-8 lg:p-10 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-6"
          >
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl sm:text-3xl text-[#202e48] font-normal leading-snug mb-2">
                {isEn
                  ? "Write to us and learn more about our gatherings, groups, and programs."
                  : "Escríbenos y conoce más de nuestras reuniones, grupos y programas."}
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#555d66] font-light mb-0">
                {isEn
                  ? "We will help you find the campus or virtual community closest to you."
                  : "Te ayudamos a encontrar la sede o comunidad virtual más cercana a ti."}
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-3 bg-[#1ea952] hover:bg-[#178f44] text-white hover:text-white font-sans font-semibold text-sm sm:text-base px-6 sm:px-7 py-3.5 sm:py-4 rounded-full shadow-lg shadow-[#1ea952]/25 transition-all hover:scale-[1.03]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>
                {isEn ? "Chat on WhatsApp" : "Hablar por WhatsApp"}
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          4. PLANIFICA TU VISITA (Video + Horarios + Ubicación Silvania)
      ───────────────────────────────────────────────────────── */}
      <section
        id="visita"
        className="relative w-full py-12 sm:py-24 bg-[#eae7dc] border-b border-[#d5d4ca]/70"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Video Cómo llegar */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden bg-[#162035] shadow-xl border border-[#d5d4ca]/60">
                <video
                  src="/assets/videos/impacto-river/impacto-river-ubi.mp4"
                  preload="metadata"
                  loop
                  muted
                  playsInline
                  controls
                  className="block w-full max-h-[420px] sm:max-h-[540px] object-contain bg-black"
                />
                <div className="px-5 sm:px-6 py-3.5 sm:py-4 text-white">
                  <span className="font-serif text-base sm:text-xl">
                    {isEn
                      ? "How to get here · Silvania Campus"
                      : "Cómo llegar · Sede Silvania"}
                  </span>
                </div>
              </div>
            </div>

            {/* Horarios y dirección */}
            <div className="lg:col-span-6">
              <span className="text-[#244cab] font-sans font-bold tracking-[0.2em] uppercase text-xs sm:text-sm mb-2 block">
                {isEn ? "PLAN YOUR VISIT" : "PLANIFICA TU VISITA"}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#202e48] font-normal tracking-tight mb-6 sm:mb-8">
                {isEn
                  ? "We'll see you this weekend."
                  : "Te esperamos este fin de semana."}
              </h2>

              <div className="divide-y divide-[#c7c6bb]">
                <div className="py-4 sm:py-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#244cab] flex items-center justify-center shrink-0 border border-[#d5d4ca]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#785438] block mb-1">
                      {isEn ? "Service Times" : "Horarios"}
                    </span>
                    <p className="font-sans text-sm sm:text-base text-[#555d66] leading-relaxed mb-0">
                      <strong className="text-[#202e48] font-semibold">
                        {isEn ? "Sunday Service:" : "Servicio Dominical:"}
                      </strong>{" "}
                      {isEn
                        ? "Sundays, 10:00 AM - 12:00 PM"
                        : "Domingos, 10:00 AM - 12:00 PM"}
                      <br />
                      <strong className="text-[#202e48] font-semibold">
                        {isEn ? "Youth Gathering:" : "Reunión de Jóvenes:"}
                      </strong>{" "}
                      {isEn
                        ? "Saturdays, 4:30 PM - 6:00 PM"
                        : "Sábados, 4:30 PM - 6:00 PM"}
                    </p>
                  </div>
                </div>

                <div className="py-4 sm:py-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#244cab] flex items-center justify-center shrink-0 border border-[#d5d4ca]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#785438] block mb-1">
                      {isEn
                        ? "Location · Silvania Campus"
                        : "Ubicación · Sede Silvania"}
                    </span>
                    <p className="font-sans text-sm sm:text-base text-[#555d66] leading-relaxed mb-4">
                      Carrera 6 # 9 - 11
                      <br />
                      {isEn
                        ? "Diagonally across from Silvania City Hall"
                        : "Diagonal a la Alcaldía de Silvania"}
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Carrera+6+%23+9+-+11,+Silvania,+Cundinamarca"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#202e48] hover:bg-[#244cab] text-white hover:text-white font-sans text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
                    >
                      <span>
                        {isEn ? "Open in Google Maps" : "Abrir en Google Maps"}
                      </span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          5. NUESTROS VALORES — ACRÓSTICO I·M·P·A·C·T·O (Horizontal en móvil)
      ───────────────────────────────────────────────────────── */}
      <section
        id="valores"
        className="relative w-full py-12 sm:py-24 md:py-28 bg-white border-b border-[#d5d4ca]/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 sm:mb-12">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight mb-2 sm:mb-3">
                {isEn ? "Our Values." : "Nuestros Valores."}
              </h2>
              <p className="font-sans text-sm sm:text-lg text-[#555d66] font-light leading-relaxed mb-0">
                {isEn
                  ? "Seven convictions that reflect who we are and how we live out the Gospel every day."
                  : "Siete convicciones que reflejan quiénes somos y cómo vivimos el Evangelio cada día."}
              </p>
            </div>

            {/* Letras clicables para saltar directo a cada valor */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {valuesImpacto.map((item, idx) => (
                <button
                  type="button"
                  key={item.letter}
                  onClick={() => scrollToValue(idx)}
                  aria-label={isEn ? item.titleEn : item.title}
                  aria-pressed={activeValueIndex === idx}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl border font-serif text-lg sm:text-xl font-semibold flex items-center justify-center transition-colors ${
                    activeValueIndex === idx
                      ? "bg-[#244cab] text-white border-[#244cab] shadow-sm"
                      : "bg-[#f5f3ec] hover:bg-[#244cab] hover:text-white border-[#d5d4ca] text-[#244cab]"
                  }`}
                >
                  {item.letter}
                </button>
              ))}
            </div>
          </div>

          <SwipeHint
            isEn={isEn}
            onPrev={() => scrollSlider(valuesRef, -1)}
            onNext={() => scrollSlider(valuesRef, 1)}
          />

          <div
            ref={valuesRef}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-2 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0"
          >
            {valuesImpacto.map((item, index) => (
              <motion.article
                key={item.letter}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`w-[82vw] sm:w-[340px] lg:w-auto shrink-0 snap-center rounded-2xl sm:rounded-3xl p-5 sm:p-7 border bg-[#faf9f6] transition-all group ${
                  activeValueIndex === index
                    ? "border-[#244cab] ring-2 ring-[#244cab]/20"
                    : "border-[#d5d4ca]/80 hover:border-[#244cab]/50"
                } ${
                  index === valuesImpacto.length - 1
                    ? "lg:col-span-3 lg:max-w-xl lg:mx-auto"
                    : ""
                }`}
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#244cab] text-white font-serif text-xl sm:text-2xl font-semibold flex items-center justify-center shrink-0 shadow-sm">
                    {item.letter}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#202e48] group-hover:text-[#244cab] transition-colors">
                    {isEn ? item.titleEn : item.title}
                  </h3>
                </div>
                <p className="font-sans text-sm sm:text-base text-[#555d66] font-light leading-relaxed mb-0">
                  {isEn ? item.descriptionEn : item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          6. NUESTROS CINCO ENFOQUES MINISTERIALES (Horizontal en móvil)
      ───────────────────────────────────────────────────────── */}
      <section
        id="enfoques"
        className="relative w-full py-12 sm:py-24 md:py-28 bg-[#f5f3ec] border-b border-[#d5d4ca]/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-3xl mb-6 sm:mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight">
              {isEn
                ? "Our Five Ministry Focuses."
                : "Nuestros Cinco Enfoques Ministeriales."}
            </h2>
          </div>

          <SwipeHint
            isEn={isEn}
            onPrev={() => scrollSlider(focusesRef, -1)}
            onNext={() => scrollSlider(focusesRef, 1)}
          />

          <div
            ref={focusesRef}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-2 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0"
          >
            {ministryFocuses.map((focus, index) => {
              const Icon = focus.Icon;
              return (
                <motion.div
                  key={focus.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="w-[72vw] sm:w-[260px] lg:w-auto shrink-0 snap-center rounded-2xl bg-white border border-[#d5d4ca]/80 p-5 sm:p-6 flex flex-col justify-between hover:border-[#244cab]/50 hover:shadow-md transition-all"
                >
                  <div>
                    <div className="mb-4 sm:mb-5">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#244cab]/10 text-[#244cab] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl text-[#202e48] font-normal mb-2">
                      {isEn ? focus.titleEn : focus.title}
                    </h3>

                    <p className="font-sans text-sm sm:text-base text-[#555d66] font-light leading-relaxed mb-0">
                      {isEn ? focus.descriptionEn : focus.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          7. NUESTRO PROCESO (Flujo horizontal en móvil y desktop)
      ───────────────────────────────────────────────────────── */}
      <section
        id="proceso"
        className="relative w-full py-12 sm:py-24 md:py-32 bg-[#162035] text-white overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[560px] h-[560px] bg-[#244cab]/20 rounded-full blur-[140px]" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="text-left lg:text-center max-w-3xl lg:mx-auto mb-6 sm:mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight">
              {isEn ? "Our Process." : "Nuestro Proceso."}
            </h2>
          </div>

          <SwipeHint
            isEn={isEn}
            dark
            onPrev={() => scrollSlider(processRef, -1)}
            onNext={() => scrollSlider(processRef, 1)}
          />

          {/* Flujo horizontal deslizable en móvil / centrado en desktop */}
          <div
            ref={processRef}
            className="flex flex-row items-center overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 sm:gap-4 -mx-4 px-4 pb-2 lg:mx-0 lg:px-0 lg:pb-0 lg:justify-center lg:overflow-visible mb-8 sm:mb-14"
          >
            {processSteps.map((step, index) => (
              <div
                key={step.label}
                className="flex flex-row items-center gap-3 sm:gap-4 shrink-0 snap-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="min-w-[155px] sm:min-w-[170px] rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-5 sm:px-6 py-4 sm:py-5 text-center hover:bg-white/15 transition-colors"
                >
                  <span className="font-mono text-xs tracking-widest text-[#93c5fd] block mb-1">
                    {isEn ? `STEP ${step.number}` : `PASO ${step.number}`}
                  </span>
                  <span className="font-serif text-xl sm:text-3xl text-white font-normal">
                    {isEn ? step.labelEn : step.label}
                  </span>
                </motion.div>

                {index < processSteps.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-[#60a5fa] shrink-0" />
                )}
              </div>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-left lg:text-center font-serif italic text-lg sm:text-2xl md:text-3xl text-white/95 font-light max-w-3xl lg:mx-auto"
          >
            {isEn
              ? "“Disciples who make disciples and transform generations.”"
              : "“Discípulos que hacen discípulos y transforman generaciones.”"}
          </motion.blockquote>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          8. NUESTRA DECLARACIÓN DE FE PRÁCTICA (Carrusel horizontal en móvil)
      ───────────────────────────────────────────────────────── */}
      <section
        id="declaracion-de-fe"
        className="relative w-full py-12 sm:py-24 md:py-32 bg-white"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-4xl mb-8 sm:mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight mb-4 sm:mb-5">
              {isEn
                ? "Our Practical Statement of Faith."
                : "Nuestra Declaración de Fe Práctica."}
            </h2>
            <p className="font-sans text-sm sm:text-lg md:text-xl text-[#555d66] font-light leading-relaxed mb-0">
              {isEn
                ? "We are a Christ-centered church, grounded in the Bible and led by the Holy Spirit. We believe in salvation by grace through faith in Jesus Christ, in the transformation of the believer, in the power of prayer, in the importance of Christian community, and in the church's calling to bring hope to the world."
                : "Somos una iglesia centrada en Cristo, fundamentada en la Biblia y guiada por el Espíritu Santo. Creemos en la salvación por gracia mediante la fe en Jesucristo, en la transformación del creyente, en el poder de la oración, en la importancia de la comunidad cristiana y en el llamado de la iglesia a llevar esperanza al mundo."}
            </p>
          </div>

          {/* Subtítulo Creemos */}
          <div className="flex items-center gap-4 mb-5 sm:mb-10">
            <span className="font-serif text-xl sm:text-3xl tracking-[0.22em] uppercase text-[#202e48]">
              {isEn ? "We Believe" : "Creemos"}
            </span>
            <span className="h-px bg-[#d5d4ca] flex-1" />
          </div>

          <SwipeHint
            isEn={isEn}
            hideAbove="md:hidden"
            onPrev={() => scrollSlider(faithRef, -1)}
            onNext={() => scrollSlider(faithRef, 1)}
          />

          {/* Carrusel horizontal en móvil (1 tarjeta de alto en vez de 14 apiladas) / Grid 2 col en md+ */}
          <div
            ref={faithRef}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-2 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:mx-0 md:px-0 md:pb-0"
          >
            {faithPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
                className="w-[84vw] sm:w-[380px] md:w-auto shrink-0 snap-center rounded-2xl border border-[#d5d4ca]/80 bg-[#faf9f6] p-5 sm:p-6 flex flex-col justify-between gap-3 md:flex-row md:items-start md:gap-4 hover:border-[#244cab]/40 transition-colors"
              >
                <span className="font-serif text-lg sm:text-xl font-semibold text-[#244cab] bg-[#244cab]/10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="font-sans text-sm sm:text-base text-[#202e48]/90 font-normal leading-relaxed mb-0 md:pt-1 flex-1">
                  {isEn ? point.en : point.es}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
