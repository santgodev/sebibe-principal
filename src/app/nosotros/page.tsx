import type { Metadata } from "next";
import NosotrosClient from "./NosotrosClient";

export const metadata: Metadata = {
  title: "Nosotros | Seminario Bíblico Internacional Berea (SEBIBE)",
  description:
    "Breve historia, visión, misión y valores del Seminario Bíblico Berea (SEBIBE). Formando líderes para la misión global con excelencia y fuego pentecostal.",
  keywords: [
    "SEBIBE nosotros",
    "historia SEBIBE",
    "mision y vision sebibe",
    "seminario biblico berea fusagasuga",
    "Wayne Wozniak",
    "Fabian Preciado",
    "Facultad de Estudios Teologicos y Pastorales FETP",
    "Iglesia de Dios en Colombia",
    "Church of God",
  ],
  openGraph: {
    title: "Nosotros | Seminario Bíblico Internacional Berea (SEBIBE)",
    description:
      "Formando líderes para la misión global. Conoce nuestra historia, misión, visión y los valores que nos fundamentan.",
    url: "https://sebibe.org/nosotros",
    siteName: "SEBIBE",
    images: [
      {
        url: "/assets/images/sections/nosotros.png",
        width: 1200,
        height: 1200,
        alt: "Liderazgo y Familia SEBIBE - Nosotros",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
};

export default function NosotrosPage() {
  return <NosotrosClient />;
}
