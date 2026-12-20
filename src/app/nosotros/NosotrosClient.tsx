"use client";

import { motion } from "framer-motion";
import ArcCarousel from "@/components/ArcCarousel";
import VideoSection from "@/components/VideoSection";
import CTA from "@/components/CTA";
import { useLanguage } from "@/context/LanguageContext";

const timelineItems = [
  {
    period: "2008 – 2009",
    periodEn: "2008 – 2009",
    title: "Nacimiento y Mentoría Estratégica",
    titleEn: "Birth and Strategic Mentorship",
    content:
      "EL SEBIBE nació entre los años 2008 y 2009 bajo el liderazgo de los pastores y misioneros educadores Wayne y Phyllys Wozniak, hasta la fecha ellos siguen siendo los mentores y gestores estratégicos en el desarrollo del seminario.",
    contentEn:
      "SEBIBE was born between 2008 and 2009 under the leadership of missionary educators and pastors Wayne and Phyllys Wozniak; to this day they remain mentors and strategic leaders in the seminary's development.",
  },
  {
    period: "2012",
    periodEn: "2012",
    title: "Campus Propio en Fusagasugá",
    titleEn: "Own Campus in Fusagasugá",
    content:
      "El seminario inicio en varios lugares arrendados, el campus actual se compró en el año 2012, para ese momento era una finca de galpones de pollos y desde entonces se empezó a transformar y construir pabellones, aulas, biblioteca, etc.",
    contentEn:
      "The seminary began in several rented locations. The current campus was purchased in 2012—at the time it was a poultry farm—and since then it has been transformed to build dormitories, classrooms, a library, and more.",
  },
  {
    period: "2019 – 2022",
    periodEn: "2019 – 2022",
    title: "Continuidad y Consolidación Pastoral",
    titleEn: "Continuity and Pastoral Consolidation",
    content:
      "Los pastores Wozniak estuvieron en Colombia hasta el año 2019, luego de esto entre los años 2019 y 2022 el seminario estuvo bajo la dirección de los pastores Samuel y Adriana Rojas.",
    contentEn:
      "Pastors Wozniak served in Colombia until 2019; afterward, from 2019 to 2022, the seminary was led by Pastors Samuel and Adriana Rojas.",
  },
  {
    period: "Junio 2022 – A la fecha",
    periodEn: "June 2022 – Present",
    title: "Nueva Generación de Directores Egresados",
    titleEn: "New Generation of Alumni Directors",
    content:
      "Desde junio del 2022 a la fecha inicio la dirección del pastor Fabián y Sindy Preciado. Quienes son egresados del seminario (promoción 2015 y 2016)",
    contentEn:
      "From June 2022 to the present, leadership passed to Pastors Fabián and Sindy Preciado, who are graduates of the seminary (classes of 2015 and 2016).",
  },
  {
    period: "Impacto Ministerial",
    periodEn: "Ministry Impact",
    title: "Multiplicación y Crecimiento Integral",
    titleEn: "Multiplication and Holistic Growth",
    content:
      "Durante estos años se han capacitado más de 100 estudiantes de los cuales la mayoría hoy sirven como pastores y líderes en iglesias y el seminario hoy se encuentra revitalizado y con una proyección de crecimiento integral.",
    contentEn:
      "Over these years, more than 100 students have been trained—most of whom now serve as pastors and church leaders—and today the seminary stands revitalized with a vision for holistic growth.",
  },
  {
    period: "Identidad & Doctrina",
    periodEn: "Identity & Doctrine",
    title: "Iglesia de Dios en Colombia & FETP",
    titleEn: "Church of God in Colombia & FETP",
    content:
      "EL SEBIBE es parte de la denominación Iglesia de Dios en Colombia, y en el aspecto educativo somos parte de la Facultad de Estudios Teológicos y Pastorales de la Iglesia de Dios en Colombia (FETP) Nuestra línea teológica – doctrinal es evangélica pentecostal, somos fundamentalistas y resumimos nuestras creencias en la declaración de fe de 14 puntos de la Church Of God. (Cleveland, Tennessee)",
    contentEn:
      "SEBIBE is part of the Church of God in Colombia denomination, and academically we belong to the Faculty of Theological and Pastoral Studies of the Church of God in Colombia (FETP). Our theological and doctrinal stance is evangelical Pentecostal, and we summarize our beliefs in the 14-point Declaration of Faith of the Church of God (Cleveland, Tennessee).",
  },
];

const formacionList = [
  {
    letter: "F",
    value: "Fe",
    valueEn: "Faith (Fe)",
    desc: "Certeza viva en las promesas y providencia de Dios; el fundamento inconmovible de todo llamado ministerial.",
    descEn:
      "Living assurance in God's promises and providence; the unshakable foundation of every ministry calling.",
  },
  {
    letter: "O",
    value: "Obediencia",
    valueEn: "Obedience",
    desc: "Sumisión fiel y gozosa a las Sagradas Escrituras y a la voz directriz del Espíritu Santo.",
    descEn:
      "Faithful and joyful submission to Holy Scripture and to the guiding voice of the Holy Spirit.",
  },
  {
    letter: "R",
    value: "Responsabilidad",
    valueEn: "Responsibility",
    desc: "Mayordomía diligente del tiempo, los dones, los recursos del Reino y las almas confiadas a nuestro cuidado.",
    descEn:
      "Diligent stewardship of time, gifts, Kingdom resources, and the souls entrusted to our care.",
  },
  {
    letter: "M",
    value: "Madurez",
    valueEn: "Maturity",
    desc: "Carácter templado por la gracia, sabiduría espiritual y templanza en medio de los desafíos contemporáneos.",
    descEn:
      "Character shaped by grace, spiritual wisdom, and self-control amid contemporary challenges.",
  },
  {
    letter: "A",
    value: "Amor",
    valueEn: "Love (Amor)",
    desc: "El vínculo supremo y el motor de toda labor pastoral; servir con el corazón compasivo de Jesucristo.",
    descEn:
      "The supreme bond and driving force of all pastoral work; serving with the compassionate heart of Jesus Christ.",
  },
  {
    letter: "C",
    value: "Compañerismo",
    valueEn: "Fellowship (Compañerismo)",
    desc: "Unidad fraternal, apoyo mutuo y trabajo en equipo ministerial en una auténtica vida comunitaria.",
    descEn:
      "Brotherly unity, mutual support, and ministry teamwork in authentic community life.",
  },
  {
    letter: "I",
    value: "Integridad",
    valueEn: "Integrity",
    desc: "Rectitud moral, transparencia y coherencia absoluta entre lo que predicamos en público y vivimos en lo secreto.",
    descEn:
      "Moral uprightness, transparency, and complete coherence between what we preach publicly and live privately.",
  },
  {
    letter: "O",
    value: "Orden",
    valueEn: "Order",
    desc: "Estructura, disciplina y armonía en la administración ministerial y en el desarrollo de la vida académica.",
    descEn:
      "Structure, discipline, and harmony in ministry administration and academic life.",
  },
  {
    letter: "N",
    value: "Nobleza",
    valueEn: "Nobility",
    desc: "El espíritu de Berea: recibir la Palabra con solicitud y examinar cada día las Escrituras con reverencia.",
    descEn:
      "The spirit of Berea: receiving the Word with eagerness and examining the Scriptures daily with reverence.",
  },
];

const sebibeList = [
  {
    letter: "S",
    value: "Servicio.",
    valueEn: "Service.",
    desc: "Liderazgo de servicio siguiendo el ejemplo de Jesús; dispuestos a dar la vida por el bienestar del prójimo.",
    descEn:
      "Servant leadership following the example of Jesus; willing to lay down our lives for the well-being of others.",
  },
  {
    letter: "E",
    value: "Espiritualidad.",
    valueEn: "Spirituality.",
    desc: "Vida devocional ferviente, comunión continua con el Espíritu Santo y pasión por la presencia de Dios.",
    descEn:
      "Fervent devotional life, continual communion with the Holy Spirit, and passion for God's presence.",
  },
  {
    letter: "B",
    value: "Bondad.",
    valueEn: "Kindness (Bondad).",
    desc: "Misericordia activa, benignidad y gracia manifestadas en cada relación humana y ministerial.",
    descEn:
      "Active mercy, kindness, and grace manifested in every human and ministry relationship.",
  },
  {
    letter: "I",
    value: "Innovación.",
    valueEn: "Innovation.",
    desc: "Creatividad y métodos vanguardistas para proclamar el Evangelio eterno a las nuevas generaciones.",
    descEn:
      "Creativity and forward-thinking methods to proclaim the eternal Gospel to new generations.",
  },
  {
    letter: "B",
    value: "Benevolencia",
    valueEn: "Benevolence",
    desc: "Disposición desinteresada de hacer el bien y sembrar bendición en la iglesia y en la sociedad.",
    descEn:
      "Selfless readiness to do good and sow blessing in the church and in society.",
  },
  {
    letter: "E",
    value: "Excelencia.",
    valueEn: "Excellence.",
    desc: "Entregar lo más selecto para la gloria de Dios en lo académico, lo doctrinal y la práctica ministerial.",
    descEn:
      "Giving our very best for the glory of God in academics, doctrine, and ministry practice.",
  },
];

export default function NosotrosClient() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <main
      id="main-content"
      className="bg-[#f5f3ec] text-[#202e48] overflow-x-hidden"
    >
      {/* ─────────────────────────────────────────────────────────
          1. HERO
      ───────────────────────────────────────────────────────── */}
      <section className="relative w-full pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-20 border-b border-[#d5d4ca]/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-5xl mb-10 sm:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2.5 text-[#244cab] text-xs sm:text-sm font-sans font-semibold tracking-[0.2em] uppercase mb-4 sm:mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#244cab] animate-pulse" />
              <span>
                {isEn
                  ? "OUR HOME · DISCOVER SEBIBE"
                  : "NUESTRA CASA · CONOCE EL SEBIBE"}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[5.2rem] font-normal tracking-[-0.03em] leading-[1.08] text-[#202e48] mb-5 sm:mb-8"
            >
              {isEn ? (
                <>
                  Training leaders for the{" "}
                  <span className="italic text-[#244cab]">global mission.</span>
                </>
              ) : (
                <>
                  Formando líderes para la{" "}
                  <span className="italic text-[#244cab]">misión global.</span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-base sm:text-xl md:text-2xl text-[#555d66] font-light leading-relaxed max-w-3xl"
            >
              {isEn
                ? "Since 2008, Berea International Biblical Seminary has prepared ministers, pastors, and holistic leaders grounded in the truth of Scripture, with Pentecostal identity and missionary passion."
                : "Desde 2008, el Seminario Bíblico Internacional Berea prepara ministros, pastores y líderes integrales fundamentados en la verdad de las Escrituras, con identidad pentecostal y pasión misionera."}
            </motion.p>
          </div>

          {/* Photography Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-6 mb-12 sm:mb-16 md:mb-20">
            <div className="lg:col-span-7 w-full">
              <div className="nosotros-hero-main-img shadow-xl sm:shadow-2xl shadow-black/15 border border-[#d5d4ca]/80 group bg-[#eae7dc]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/gallery/capilla/adoracion-2.jpeg"
                  alt={
                    isEn
                      ? "Worship at the SEBIBE Chapel"
                      : "Adoración y Búsqueda en la Capilla SEBIBE"
                  }
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
            </div>

            <div className="lg:col-span-5 w-full grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 lg:gap-6">
              <div className="nosotros-hero-sub-img shadow-md sm:shadow-xl shadow-black/10 border border-[#d5d4ca]/80 group bg-[#eae7dc]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/gallery/capilla/capilla-11.jpeg"
                  alt={
                    isEn
                      ? "Praise and Worship in the Chapel"
                      : "Alabanza y Adoración en la Capilla"
                  }
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none opacity-50" />
              </div>

              <div className="nosotros-hero-sub-img shadow-md sm:shadow-xl shadow-black/10 border border-[#d5d4ca]/80 group bg-[#eae7dc]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/gallery/capilla/capilla-12.jpeg"
                  alt={
                    isEn
                      ? "Spiritual Fellowship and Fire of God"
                      : "Comunión Espiritual y Fuego de Dios"
                  }
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none opacity-50" />
              </div>
            </div>
          </div>

          {/* Arc Carousel */}
          <div className="pt-4 sm:pt-8">
            <div className="text-center max-w-xl mx-auto mb-2 sm:mb-4">
              <span className="text-[#244cab] font-sans font-bold tracking-[0.2em] uppercase text-xs sm:text-sm mb-1.5 block">
                {isEn
                  ? "INSTITUTIONAL CREDENTIALS"
                  : "CREDENCIALES INSTITUCIONALES"}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#202e48] font-normal tracking-tight">
                {isEn
                  ? "Pillars of our journey."
                  : "Pilares de nuestra trayectoria."}
              </h2>
            </div>
            <ArcCarousel />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. BREVE HISTORIA DEL SEBIBE
      ───────────────────────────────────────────────────────── */}
      <section
        id="historia"
        className="relative w-full py-16 sm:py-24 md:py-32 bg-white overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="mb-10 sm:mb-16">
            <span className="text-[#244cab] font-sans font-bold tracking-[0.2em] uppercase text-xs sm:text-sm mb-2.5 block">
              {isEn
                ? "HISTORICAL LEGACY & JOURNEY"
                : "LEGADO HISTÓRICO Y TRAYECTORIA"}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight">
              {isEn ? "Brief History of SEBIBE." : "Breve historia del SEBIBE."}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32 w-full">
              <div className="nosotros-history-frame shadow-xl sm:shadow-2xl shadow-black/10 group bg-[#141d30]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/sections/nosotros.png"
                  alt={
                    isEn
                      ? "Pastors Wayne and Phyllys Wozniak with Fabián and Sindy Preciado and family"
                      : "Pastores Wayne y Phyllys Wozniak junto a Fabián y Sindy Preciado y familia"
                  }
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b111e]/95 via-[#0b111e]/80 to-transparent pt-20 sm:pt-28 pb-5 sm:pb-7 px-4 sm:px-8 pointer-events-none">
                  <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#3b82f6]" />
                    <span className="text-[11px] sm:text-sm font-sans font-bold uppercase tracking-[0.18em] text-[#60a5fa] drop-shadow">
                      {isEn
                        ? "Generational Continuity"
                        : "Continuidad Generacional"}
                    </span>
                  </div>
                  <p className="font-serif text-base sm:text-xl lg:text-2xl font-medium leading-snug text-white drop-shadow-md">
                    {isEn
                      ? "Pastors Wayne and Phyllys Wozniak with Fabián and Sindy Preciado and family."
                      : "Pastores Wayne y Phyllys Wozniak con Fabián y Sindy Preciado y familia."}
                  </p>
                </div>
              </div>

              <p className="font-sans text-xs sm:text-base text-[#374151] font-normal leading-relaxed mt-3 sm:mt-4 px-1 sm:px-2">
                {isEn
                  ? "From the founding missionaries to pastoral leadership by alumni of the seminary itself (classes of 2015 and 2016)."
                  : "De los misioneros fundadores a la dirección pastoral de ministros egresados del mismo seminario (promociones 2015 y 2016)."}
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col space-y-8 sm:space-y-12 lg:space-y-16 pl-0 lg:pl-4">
              {timelineItems.map((item, index) => (
                <motion.article
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="relative pl-5 sm:pl-8 border-l-2 border-[#244cab]/30 hover:border-[#244cab] transition-colors"
                >
                  <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-[#244cab]" />

                  <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#244cab] mb-1.5 block">
                    {isEn ? item.periodEn : item.period}
                  </span>

                  <h3 className="font-serif text-lg sm:text-2xl md:text-3xl font-normal text-[#202e48] tracking-tight mb-2 sm:mb-3">
                    {isEn ? item.titleEn : item.title}
                  </h3>

                  <p className="font-sans text-sm sm:text-lg text-[#555d66] leading-relaxed font-light">
                    {isEn ? item.contentEn : item.content}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          3. VISIÓN Y MISIÓN
      ───────────────────────────────────────────────────────── */}
      <section className="relative w-full py-16 sm:py-24 md:py-36 bg-[#f5f3ec] border-t border-[#d5d4ca]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="mb-10 sm:mb-16">
            <span className="text-[#244cab] font-sans font-bold tracking-[0.2em] uppercase text-xs sm:text-sm mb-2.5 block">
              {isEn
                ? "ETERNAL PURPOSE & CALLING"
                : "PROPÓSITO Y VOCACIÓN ETERNA"}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight">
              {isEn ? "Vision & Mission." : "Visión y Misión."}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            {/* Visión */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-4 sm:space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl sm:text-4xl text-[#244cab] font-normal">
                  01
                </span>
                <span className="h-px bg-[#d5d4ca] flex-1" />
                <span className="text-[11px] sm:text-xs uppercase tracking-widest font-mono text-[#555d66]">
                  {isEn ? "THE HORIZON" : "EL HORIZONTE"}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-3xl text-[#202e48] font-normal">
                {isEn ? "Vision." : "Visión."}
              </h3>

              <blockquote className="font-serif text-lg sm:text-2xl md:text-3xl text-[#202e48] font-light leading-relaxed italic border-l-2 border-[#244cab] pl-4 sm:pl-6 py-1 sm:py-2">
                {isEn
                  ? "“We are a Biblical Seminary that serves the church by training equipped, committed, and holistic leaders who respond to God's calling and mission.”"
                  : "“Somos un Seminario Bíblico que sirve a la iglesia formando líderes capacitados, comprometidos e integrales que respondan al llamado de Dios y su misión.”"}
              </blockquote>

              <p className="font-sans text-sm sm:text-base text-[#555d66] font-light leading-relaxed">
                {isEn
                  ? "Our gaze reaches beyond the classroom: we train with a sense of global impact, equipping leaders to serve with relevance and passion in the Lord's work."
                  : "Nuestra mirada trasciende las aulas: formamos con un sentido de trascendencia global, equipando a líderes para servir con relevancia y pasión en la obra del Señor."}
              </p>
            </motion.div>

            {/* Misión */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="space-y-4 sm:space-y-6 lg:border-l lg:border-[#d5d4ca] lg:pl-16 pt-8 lg:pt-0 border-t border-[#d5d4ca] lg:border-t-0"
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl sm:text-4xl text-[#785438] font-normal">
                  02
                </span>
                <span className="h-px bg-[#d5d4ca] flex-1" />
                <span className="text-[11px] sm:text-xs uppercase tracking-widest font-mono text-[#555d66]">
                  {isEn ? "OUR REASON FOR BEING" : "LA RAZÓN DE SER"}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-3xl text-[#202e48] font-normal">
                {isEn ? "Mission." : "Misión."}
              </h3>

              <blockquote className="font-serif text-lg sm:text-2xl md:text-3xl text-[#202e48] font-light leading-relaxed italic border-l-2 border-[#785438] pl-4 sm:pl-6 py-1 sm:py-2">
                {isEn
                  ? "“To train highly prepared, creative, and innovative ministers and holistic leaders through biblical and theological processes, with Pentecostal identity that generate holistic transformation.”"
                  : "“Formar ministros y líderes integrales altamente preparados, creativos e innovadores a través de procesos bíblicos y teológicos, con identidad pentecostal que generen procesos de transformación integral.”"}
              </blockquote>

              <p className="font-sans text-sm sm:text-base text-[#555d66] font-light leading-relaxed">
                {isEn
                  ? "Academic rigor and Pentecostal anointing combined to unleash the potential of every minister called to transform communities and families."
                  : "Rigor académico y unción pentecostal combinados para desatar el potencial de cada ministro llamado a transformar comunidades y familias."}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          4. ESLOGAN Y VERSÍCULO LEMA
      ───────────────────────────────────────────────────────── */}
      <section className="relative w-full py-16 sm:py-28 md:py-36 bg-[#162035] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#244cab]/15 rounded-full blur-[140px]" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <span className="font-sans text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#60a5fa] mb-2 sm:mb-3 block">
                {isEn ? "SLOGAN." : "ESLOGAN."}
              </span>

              <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal leading-[1.1] mb-4 sm:mb-6">
                {isEn ? (
                  <>
                    Training leaders for the{" "}
                    <span className="italic text-[#60a5fa]">
                      global mission.
                    </span>
                  </>
                ) : (
                  <>
                    Formando líderes para la{" "}
                    <span className="italic text-[#60a5fa]">misión global.</span>
                  </>
                )}
              </h3>

              <p className="font-sans text-sm sm:text-lg text-white/70 font-light leading-relaxed">
                {isEn
                  ? "A calling that challenges geographic and cultural boundaries, carrying the transforming message of Christ to every corner of the world."
                  : "Un llamado que desafía los límites geográficos y culturales, llevando el mensaje transformador de Cristo a cada rincón del mundo."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-16 pt-8 lg:pt-0 border-t border-white/15 lg:border-t-0"
            >
              <span className="font-sans text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#60a5fa] mb-2 block">
                {isEn ? "THEME VERSE." : "VERSÍCULO LEMA."}
              </span>

              <span className="font-serif text-lg sm:text-2xl text-white font-normal block mb-3 sm:mb-4">
                {isEn ? "Acts 17:11" : "Hechos 17:11"}
              </span>

              <blockquote className="font-serif text-lg sm:text-2xl md:text-3xl text-white/95 font-light leading-relaxed italic mb-4 sm:mb-6">
                {isEn
                  ? "“Now the Berean Jews were of more noble character than those in Thessalonica, for they received the message with great eagerness and examined the Scriptures every day to see if what Paul said was true.”"
                  : "“Y estos eran más nobles que los que estaban en Tesalónica, pues recibieron la palabra con toda solicitud, escudriñando cada día las Escrituras para ver si estas cosas eran así.”"}
              </blockquote>

              <p className="font-sans text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                {isEn
                  ? "The spirit of Berea: rigorous passion for Scripture, nobility of heart, and unwavering doctrinal faithfulness."
                  : "El espíritu de Berea: pasión rigurosa por las Escrituras, nobleza de corazón y fidelidad doctrinal innegociable."}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          5. VALORES
      ───────────────────────────────────────────────────────── */}
      <section className="relative w-full py-12 sm:py-20 md:py-28 bg-white overflow-hidden border-t border-[#d5d4ca]/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="max-w-3xl mb-8 sm:mb-14">
            <span className="text-[#244cab] font-sans font-bold tracking-[0.2em] uppercase text-xs sm:text-sm mb-2 block">
              {isEn ? "INSTITUTIONAL PRINCIPLES" : "PRINCIPIOS INSTITUCIONALES"}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#202e48] font-normal tracking-tight mb-2 sm:mb-3">
              {isEn ? "Values." : "Valores."}
            </h2>
            <p className="font-sans text-sm sm:text-lg text-[#555d66] font-light leading-relaxed">
              {isEn ? (
                <>
                  We summarize our values in an acrostic built from the words{" "}
                  <span className="font-serif font-normal text-[#202e48] underline decoration-[#244cab] decoration-2 underline-offset-4">
                    FORMACIÓN SEBIBE
                  </span>
                  .
                </>
              ) : (
                <>
                  Resumimos nuestros valores en un acróstico que se desprende de
                  la palabra{" "}
                  <span className="font-serif font-normal text-[#202e48] underline decoration-[#244cab] decoration-2 underline-offset-4">
                    FORMACIÓN SEBIBE
                  </span>
                  .
                </>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
            {/* FORMACIÓN */}
            <div className="border border-[#d5d4ca]/80 rounded-2xl sm:rounded-3xl p-4 sm:p-7 md:p-8 bg-[#faf9f6]/70">
              <div className="flex items-baseline justify-between pb-3 sm:pb-4 border-b border-[#244cab]/25 mb-4 sm:mb-5">
                <span className="font-serif text-xl sm:text-3xl text-[#202e48] font-normal tracking-tight">
                  FORMACIÓN
                </span>
                <span className="text-[11px] sm:text-xs uppercase font-mono tracking-wider text-[#244cab] font-semibold bg-[#244cab]/10 px-2.5 py-0.5 rounded-full">
                  {isEn ? "09 Principles" : "09 Principios"}
                </span>
              </div>

              <div className="divide-y divide-[#d5d4ca]/50">
                {formacionList.map((item, index) => (
                  <div
                    key={index}
                    className="py-2.5 sm:py-3.5 flex items-start gap-2.5 sm:gap-3.5 group first:pt-0 last:pb-0"
                  >
                    <span className="font-serif text-lg sm:text-2xl text-[#244cab] font-semibold w-5 sm:w-6 shrink-0 leading-tight">
                      {item.letter}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-sm sm:text-lg text-[#202e48] font-medium group-hover:text-[#244cab] transition-colors leading-snug mb-0.5 sm:mb-1">
                        {isEn ? item.valueEn : item.value}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#555d66] font-light leading-relaxed">
                        {isEn ? item.descEn : item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SEBIBE */}
            <div className="border border-[#d5d4ca]/80 rounded-2xl sm:rounded-3xl p-4 sm:p-7 md:p-8 bg-[#faf9f6]/70">
              <div className="flex items-baseline justify-between pb-3 sm:pb-4 border-b border-[#785438]/25 mb-4 sm:mb-5">
                <span className="font-serif text-xl sm:text-3xl text-[#785438] font-normal tracking-tight">
                  SEBIBE
                </span>
                <span className="text-[11px] sm:text-xs uppercase font-mono tracking-wider text-[#785438] font-semibold bg-[#785438]/10 px-2.5 py-0.5 rounded-full">
                  {isEn ? "06 Pillars" : "06 Pilares"}
                </span>
              </div>

              <div className="divide-y divide-[#d5d4ca]/50">
                {sebibeList.map((item, index) => (
                  <div
                    key={index}
                    className="py-2.5 sm:py-3.5 flex items-start gap-2.5 sm:gap-3.5 group first:pt-0 last:pb-0"
                  >
                    <span className="font-serif text-lg sm:text-2xl text-[#785438] font-semibold w-5 sm:w-6 shrink-0 leading-tight">
                      {item.letter}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-sm sm:text-lg text-[#202e48] font-medium group-hover:text-[#785438] transition-colors leading-snug mb-0.5 sm:mb-1">
                        {isEn ? item.valueEn : item.value}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#555d66] font-light leading-relaxed">
                        {isEn ? item.descEn : item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoSection />
      <CTA />
    </main>
  );
}
