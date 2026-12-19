"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  MapPin,
  Globe,
  Clock,
  ArrowRight,
  Flame,
  BookOpen,
  Users,
  HeartHandshake,
  Compass,
  ExternalLink,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/573144787072?text=" +
  encodeURIComponent(
    "Hola, quiero conocer más sobre las reuniones, grupos y programas de Impacto River."
  );

const campuses = [
  {
    name: "Campus SEBIBE",
    type: "Sede Presencial",
    detail: "Campus del Seminario Bíblico Internacional Berea, Vereda Bosachoque.",
    isVirtual: false,
  },
  {
    name: "Fusagasugá",
    type: "Sede Presencial",
    detail: "Presencia física y comunidad activa en la región del Sumapaz.",
    isVirtual: false,
  },
  {
    name: "Silvania",
    type: "Sede Presencial",
    detail: "Carrera 6 # 9 - 11, diagonal a la Alcaldía de Silvania.",
    isVirtual: false,
  },
  {
    name: "Ibagué",
    type: "Sede Presencial",
    detail: "Reuniones presenciales, discipulado y extensión del Reino en el Tolima.",
    isVirtual: false,
  },
  {
    name: "Comunidad Virtual",
    type: "Conexión Online",
    detail:
      "Una comunidad digital de la cual puedes hacer parte desde el lugar donde te encuentres.",
    isVirtual: true,
  },
];

const valuesImpacto = [
  {
    letter: "I",
    title: "Influencia",
    description:
      "Somos llamados a ser luz del mundo y sal de la tierra. Vivimos de manera que nuestras acciones reflejen a Cristo e inspiren a otros a seguirle.",
  },
  {
    letter: "M",
    title: "Multiplicación",
    description:
      "Creemos en el crecimiento integral y en la formación de discípulos que hacen discípulos. Todo creyente está llamado a reproducir su fe en otros.",
  },
  {
    letter: "P",
    title: "Predicación",
    description:
      "Anunciamos el Evangelio con pasión, convicción y poder, creyendo que el mensaje de Cristo transforma vidas.",
  },
  {
    letter: "A",
    title: "Amor",
    description:
      "Amamos a Dios sobre todas las cosas y servimos a las personas con gracia, compasión y generosidad.",
  },
  {
    letter: "C",
    title: "Compañerismo",
    description:
      "Somos una familia espiritual que crece en comunión, apoyo mutuo, discipulado y relaciones saludables.",
  },
  {
    letter: "T",
    title: "Trabajo",
    description:
      "Servimos con excelencia, responsabilidad y compromiso, entendiendo que toda labor realizada para Dios tiene valor eterno.",
  },
  {
    letter: "O",
    title: "Obediencia",
    description:
      "Vivimos sometidos a la voluntad de Dios, comprometidos con Su Palabra y con el cumplimiento de la Gran Comisión.",
  },
];

const ministryFocuses = [
  {
    number: "01",
    title: "Adoración",
    description: "Honramos a Dios con toda nuestra vida.",
    Icon: Flame,
  },
  {
    number: "02",
    title: "Discipulado",
    description: "Formamos creyentes maduros y comprometidos.",
    Icon: BookOpen,
  },
  {
    number: "03",
    title: "Comunidad",
    description: "Construimos relaciones saludables y significativas.",
    Icon: Users,
  },
  {
    number: "04",
    title: "Servicio",
    description: "Utilizamos nuestros dones para bendecir a otros.",
    Icon: HeartHandshake,
  },
  {
    number: "05",
    title: "Evangelismo",
    description: "Compartimos el mensaje de Jesús con nuestra generación.",
    Icon: Compass,
  },
];

const processSteps = [
  { number: "01", label: "Conectar" },
  { number: "02", label: "Crecer" },
  { number: "03", label: "Servir" },
  { number: "04", label: "Multiplicar" },
  { number: "05", label: "Liderar" },
];

const faithPoints = [
  "En la inspiración verbal de la Biblia.",
  "En un Dios que existe eternamente en tres personas, a saber: el Padre, el Hijo y el Espíritu Santo.",
  "Que Jesucristo es el unigénito del Padre, concebido del Espíritu Santo y nacido de la virgen María. Que fue crucificado, sepultado y resucitó de entre los muertos. Que ascendió al cielo y está hoy a la diestra del Padre como nuestro Intercesor.",
  "Que todos han pecado y han sido destituidos de la gloria de Dios, y que el arrepentimiento es ordenado por Dios para todos y necesario para el perdón de los pecados.",
  "Que la justificación, la regeneración y el nuevo nacimiento se efectúan por fe en la sangre de Jesucristo.",
  "En la santificación, siguiente al nuevo nacimiento, por fe en la sangre de Jesucristo, por medio de la Palabra y por el Espíritu Santo.",
  "Que la santidad es la norma de vida, de Dios, para su pueblo.",
  "En el bautismo con el Espíritu Santo, subsecuente a la limpieza del corazón.",
  "En hablar en otras lenguas, como el Espíritu dirija a la persona, lo cual es la evidencia inicial del bautismo en el Espíritu Santo.",
  "En el bautismo en agua por inmersión, y que todos los que se arrepienten deben ser bautizados en el nombre del Padre, del Hijo y del Espíritu Santo.",
  "Que la sanidad divina es provista para todos en la expiación.",
  "En la cena del Señor y el lavatorio de los pies de los santos.",
  "En la segunda venida de Jesús antes del milenio. Primero, a resucitar a los justos muertos y arrebatar a los santos vivos hacia Él en el aire. Segundo, a reinar en la tierra por mil años.",
  "En la resurrección corporal; vida eterna para los justos y castigo eterno para los inicuos.",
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

export default function ImpactoRiverClient() {
  return (
    <main
      id="main-content"
      className="bg-[#f5f3ec] text-[#202e48] overflow-x-hidden"
    >
      {/* ─────────────────────────────────────────────────────────
          1. HERO EDITORIAL — IMPACTO RIVER
      ───────────────────────────────────────────────────────── */}
      <section className="relative w-full pt-28 sm:pt-36 md:pt-44 pb-14 sm:pb-20 border-b border-[#d5d4ca]/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-5xl mb-10 sm:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2.5 text-[#244cab] text-xs sm:text-sm font-sans font-semibold tracking-[0.2em] uppercase mb-4 sm:mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#244cab] animate-pulse" />
              <span>IGLESIA</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[5.2rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#202e48] mb-5 sm:mb-6"
            >
              Impacto <span className="italic text-[#244cab]">River.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#785438] leading-snug mb-6 sm:mb-8"
            >
              &ldquo;Impactando vidas, formando discípulos y transformando
              generaciones.&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-base sm:text-lg md:text-xl text-[#555d66] font-light leading-relaxed max-w-4xl mb-8"
            >
              Es el sueño de Dios puesto en el corazón de jóvenes que colocan en
              práctica los conocimientos aprendidos en las aulas en ambientes
              reales; como iglesia existimos para glorificar a Dios formando
              discípulos de Jesucristo que vivan bajo el poder del Espíritu
              Santo, impacten su generación con el Evangelio, sirvan con amor,
              crezcan en comunidad y cumplan la Gran Comisión mediante la
              multiplicación de líderes, ministerios y nuevas iglesias.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#1ea952] hover:bg-[#178f44] text-white hover:text-white font-sans font-medium text-sm sm:text-base px-6 py-3.5 rounded-full shadow-lg shadow-[#1ea952]/25 transition-all hover:scale-[1.02]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Escríbenos por WhatsApp</span>
              </a>

              <a
                href="#sedes"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#eae7dc] text-[#202e48] hover:text-[#202e48] border border-[#d5d4ca] font-sans font-medium text-sm sm:text-base px-6 py-3.5 rounded-full transition-all"
              >
                <span>Conoce nuestras sedes</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#declaracion-de-fe"
                className="inline-flex items-center gap-2 text-[#244cab] hover:text-[#1d3d8a] font-sans font-medium text-sm sm:text-base px-3 py-2 transition-colors"
              >
                <span>Declaración de Fe</span>
              </a>
            </motion.div>
          </div>

          {/* Editorial Photo Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-6">
            <div className="lg:col-span-7 w-full">
              <div className="nosotros-hero-main-img shadow-xl sm:shadow-2xl shadow-black/15 border border-[#d5d4ca]/80 group bg-[#eae7dc]">
                <Image
                  src="/assets/images/gallery/community.jpg"
                  alt="Comunidad joven de Impacto River"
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
                  alt="Oración y adoración en Impacto River"
                  fill
                  sizes="(max-width: 1024px) 50vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none opacity-50" />
              </div>

              <div className="nosotros-hero-sub-img shadow-md sm:shadow-xl shadow-black/10 border border-[#d5d4ca]/80 group bg-[#eae7dc]">
                <Image
                  src="/assets/images/gallery/capilla/adoracion-4.jpeg"
                  alt="Alabanza y presencia del Espíritu Santo"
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
          2. VISIÓN Y PROPÓSITO
      ───────────────────────────────────────────────────────── */}
      <section className="relative w-full py-16 sm:py-24 md:py-32 bg-white border-b border-[#d5d4ca]/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="mb-10 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight">
              Nuestra Visión y Propósito.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            {/* Visión */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="space-y-4 sm:space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl sm:text-4xl text-[#244cab] font-normal">
                  01
                </span>
                <span className="h-px bg-[#d5d4ca] flex-1" />
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#202e48] font-normal">
                Nuestra Visión.
              </h3>

              <blockquote className="font-serif text-lg sm:text-2xl text-[#202e48] font-light leading-relaxed italic border-l-2 border-[#244cab] pl-4 sm:pl-6 py-1 sm:py-2">
                &ldquo;Ser una iglesia saludable, influyente y multiplicadora
                que transforme familias, forme líderes íntegros y extienda el
                Reino de Dios en la región del Sumapaz y en nuestro país,
                reflejando el carácter de Cristo y el poder del
                Evangelio.&rdquo;
              </blockquote>
            </motion.div>

            {/* Propósito */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="space-y-4 sm:space-y-6 lg:border-l lg:border-[#d5d4ca] lg:pl-16 pt-8 lg:pt-0 border-t border-[#d5d4ca] lg:border-t-0"
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl sm:text-4xl text-[#785438] font-normal">
                  02
                </span>
                <span className="h-px bg-[#d5d4ca] flex-1" />
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#202e48] font-normal">
                Nuestro Propósito.
              </h3>

              <blockquote className="font-serif text-lg sm:text-2xl text-[#202e48] font-light leading-relaxed italic border-l-2 border-[#785438] pl-4 sm:pl-6 py-1 sm:py-2">
                &ldquo;Conectar a las personas con Dios, formar discípulos
                comprometidos y desarrollar una comunidad que viva para adorar,
                servir, crecer y alcanzar a otros para Cristo.&rdquo;
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          3. SEDES MULTICAMPUS + BOTÓN DE WHATSAPP
      ───────────────────────────────────────────────────────── */}
      <section
        id="sedes"
        className="relative w-full py-16 sm:py-24 md:py-28 bg-[#f5f3ec] border-b border-[#d5d4ca]/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-3xl mb-10 sm:mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight mb-4">
              Nuestras Sedes.
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#555d66] font-light leading-relaxed">
              Somos una iglesia multicampus con presencia física en el campus
              del SEBIBE, Fusagasugá, Silvania e Ibagué; también tenemos una
              comunidad virtual de la cual puedes hacer parte desde el lugar
              donde te encuentres.
            </p>
          </div>

          {/* Grid de Sedes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 mb-10 sm:mb-12">
            {campuses.map((campus, index) => (
              <motion.div
                key={campus.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={`rounded-2xl p-6 border transition-all ${
                  campus.isVirtual
                    ? "bg-[#162035] text-white border-[#244cab]/40 shadow-lg"
                    : "bg-white text-[#202e48] border-[#d5d4ca]/80 hover:border-[#244cab]/50 shadow-sm"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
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
                  {campus.type}
                </span>

                <h3
                  className={`font-serif text-xl sm:text-2xl font-normal mb-2 ${
                    campus.isVirtual ? "text-white" : "text-[#202e48]"
                  }`}
                >
                  {campus.name}
                </h3>

                <p
                  className={`font-sans text-sm font-light leading-relaxed mb-0 ${
                    campus.isVirtual ? "text-white/75" : "text-[#555d66]"
                  }`}
                >
                  {campus.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA WhatsApp destacado (del documento) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-white border border-[#d5d4ca] p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          >
            <div className="max-w-2xl">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#202e48] font-normal leading-snug mb-2">
                Escríbenos y conoce más de nuestras reuniones, grupos y
                programas.
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#555d66] font-light mb-0">
                Te ayudamos a encontrar la sede o comunidad virtual más cercana
                a ti.
              </p>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-3 bg-[#1ea952] hover:bg-[#178f44] text-white hover:text-white font-sans font-semibold text-base px-7 py-4 rounded-full shadow-lg shadow-[#1ea952]/25 transition-all hover:scale-[1.03]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Hablar por WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          4. PLANIFICA TU VISITA (Video + Horarios + Ubicación Silvania)
      ───────────────────────────────────────────────────────── */}
      <section
        id="visita"
        className="relative w-full py-16 sm:py-24 bg-[#eae7dc] border-b border-[#d5d4ca]/70"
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
                  className="block w-full max-h-[540px] object-contain bg-black"
                />
                <div className="px-6 py-4 text-white">
                  <span className="font-serif text-lg sm:text-xl">
                    Cómo llegar · Sede Silvania
                  </span>
                </div>
              </div>
            </div>

            {/* Horarios y dirección */}
            <div className="lg:col-span-6">
              <span className="text-[#244cab] font-sans font-bold tracking-[0.2em] uppercase text-xs sm:text-sm mb-2.5 block">
                PLANIFICA TU VISITA
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#202e48] font-normal tracking-tight mb-8">
                Te esperamos este fin de semana.
              </h2>

              <div className="divide-y divide-[#c7c6bb]">
                <div className="py-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#244cab] flex items-center justify-center shrink-0 border border-[#d5d4ca]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#785438] block mb-1.5">
                      Horarios
                    </span>
                    <p className="font-sans text-sm sm:text-base text-[#555d66] leading-relaxed mb-0">
                      <strong className="text-[#202e48] font-semibold">
                        Servicio Dominical:
                      </strong>{" "}
                      Domingos, 10:00 AM - 12:00 PM
                      <br />
                      <strong className="text-[#202e48] font-semibold">
                        Reunión de Jóvenes:
                      </strong>{" "}
                      Sábados, 4:30 PM - 6:00 PM
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#244cab] flex items-center justify-center shrink-0 border border-[#d5d4ca]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#785438] block mb-1.5">
                      Ubicación · Sede Silvania
                    </span>
                    <p className="font-sans text-sm sm:text-base text-[#555d66] leading-relaxed mb-4">
                      Carrera 6 # 9 - 11
                      <br />
                      Diagonal a la Alcaldía de Silvania
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Carrera+6+%23+9+-+11,+Silvania,+Cundinamarca"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#202e48] hover:bg-[#244cab] text-white hover:text-white font-sans text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
                    >
                      <span>Abrir en Google Maps</span>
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
          5. NUESTROS VALORES — ACRÓSTICO I·M·P·A·C·T·O
      ───────────────────────────────────────────────────────── */}
      <section
        id="valores"
        className="relative w-full py-16 sm:py-24 md:py-28 bg-white border-b border-[#d5d4ca]/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight mb-3">
                Nuestros Valores.
              </h2>
              <p className="font-sans text-sm sm:text-lg text-[#555d66] font-light leading-relaxed mb-0">
                Siete convicciones que reflejan quiénes somos y cómo vivimos el
                Evangelio cada día.
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {valuesImpacto.map((item) => (
                <span
                  key={item.letter}
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#f5f3ec] border border-[#d5d4ca] font-serif text-lg sm:text-xl text-[#244cab] font-semibold flex items-center justify-center"
                >
                  {item.letter}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {valuesImpacto.map((item, index) => (
              <motion.article
                key={item.letter}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-[#d5d4ca]/80 bg-[#faf9f6] hover:border-[#244cab]/50 transition-all group ${
                  index === valuesImpacto.length - 1
                    ? "md:col-span-2 lg:col-span-3 lg:max-w-xl"
                    : ""
                }`}
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className="w-12 h-12 rounded-2xl bg-[#244cab] text-white font-serif text-2xl font-semibold flex items-center justify-center shrink-0 shadow-sm">
                    {item.letter}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#202e48] group-hover:text-[#244cab] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="font-sans text-sm sm:text-base text-[#555d66] font-light leading-relaxed mb-0">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          6. NUESTROS CINCO ENFOQUES MINISTERIALES
      ───────────────────────────────────────────────────────── */}
      <section
        id="enfoques"
        className="relative w-full py-16 sm:py-24 md:py-28 bg-[#f5f3ec] border-b border-[#d5d4ca]/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-3xl mb-10 sm:mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight">
              Nuestros Cinco Enfoques Ministeriales.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {ministryFocuses.map((focus, index) => {
              const Icon = focus.Icon;
              return (
                <motion.div
                  key={focus.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="rounded-2xl bg-white border border-[#d5d4ca]/80 p-6 flex flex-col justify-between hover:border-[#244cab]/50 hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#244cab]/10 text-[#244cab] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-serif text-2xl text-[#d5d4ca] font-normal">
                        {focus.number}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl text-[#202e48] font-normal mb-2">
                      {focus.title}
                    </h3>

                    <p className="font-sans text-sm sm:text-base text-[#555d66] font-light leading-relaxed mb-0">
                      {focus.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          7. NUESTRO PROCESO (Deep Signature Navy Band)
      ───────────────────────────────────────────────────────── */}
      <section
        id="proceso"
        className="relative w-full py-16 sm:py-24 md:py-32 bg-[#162035] text-white overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[560px] h-[560px] bg-[#244cab]/20 rounded-full blur-[140px]" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight">
              Nuestro Proceso.
            </h2>
          </div>

          {/* Flujo de 5 pasos */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16">
            {processSteps.map((step, index) => (
              <div
                key={step.label}
                className="flex flex-col lg:flex-row items-center gap-3 sm:gap-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="w-full lg:w-auto min-w-[170px] rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-6 py-5 text-center hover:bg-white/15 transition-colors"
                >
                  <span className="font-mono text-xs tracking-widest text-[#93c5fd] block mb-1">
                    PASO {step.number}
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-white font-normal">
                    {step.label}
                  </span>
                </motion.div>

                {index < processSteps.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-[#60a5fa] rotate-90 lg:rotate-0 shrink-0" />
                )}
              </div>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center font-serif italic text-xl sm:text-2xl md:text-3xl text-white/95 font-light max-w-3xl mx-auto"
          >
            &ldquo;Discípulos que hacen discípulos y transforman
            generaciones.&rdquo;
          </motion.blockquote>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          8. NUESTRA DECLARACIÓN DE FE PRÁCTICA (14 Puntos)
      ───────────────────────────────────────────────────────── */}
      <section
        id="declaracion-de-fe"
        className="relative w-full py-16 sm:py-24 md:py-32 bg-white"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-4xl mb-12 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight mb-5">
              Nuestra Declaración de Fe Práctica.
            </h2>
            <p className="font-sans text-base sm:text-lg md:text-xl text-[#555d66] font-light leading-relaxed mb-0">
              Somos una iglesia centrada en Cristo, fundamentada en la Biblia y
              guiada por el Espíritu Santo. Creemos en la salvación por gracia
              mediante la fe en Jesucristo, en la transformación del creyente,
              en el poder de la oración, en la importancia de la comunidad
              cristiana y en el llamado de la iglesia a llevar esperanza al
              mundo.
            </p>
          </div>

          {/* Subtítulo Creemos */}
          <div className="flex items-center gap-4 mb-8 sm:mb-10">
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.22em] uppercase text-[#202e48]">
              Creemos
            </span>
            <span className="h-px bg-[#d5d4ca] flex-1" />
          </div>

          {/* Lista de los 14 puntos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {faithPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
                className="rounded-2xl border border-[#d5d4ca]/80 bg-[#faf9f6] p-5 sm:p-6 flex items-start gap-4 hover:border-[#244cab]/40 transition-colors"
              >
                <span className="font-serif text-lg sm:text-xl font-semibold text-[#244cab] bg-[#244cab]/10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="font-sans text-sm sm:text-base text-[#202e48]/90 font-normal leading-relaxed mb-0 pt-1">
                  {point}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
