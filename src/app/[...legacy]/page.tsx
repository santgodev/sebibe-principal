import LegacyRedirect from "@/components/LegacyRedirect";

const destinations: Record<string, string> = {
  biblioteca: "/#biblioteca",
  programas: "/#programas",
  admisiones: "/vive-tu-llamado",
  blog: "/vive-tu-llamado#conversaciones",
  "programas/bachillerato": "/#programas",
  "programas/liderazgo": "/#programas",
  "programas/teologia": "/#programas",
  "programas/misiones": "/#programas",
  "vida-comunitaria": "/estudiantes",
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(destinations).map((path) => ({ legacy: path.split("/") }));
}
export default async function LegacyPage({
  params,
}: {
  params: Promise<{ legacy: string[] }>;
}) {
  const { legacy } = await params;
  return <LegacyRedirect href={destinations[legacy.join("/")]} />;
}
