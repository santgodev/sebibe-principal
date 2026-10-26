"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

/** Retain old inbound URLs while directing visitors to existing, real content. */
export default function LegacyRedirect({ href }: { href: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(href);
  }, [href, router]);
  return (
    <main id="main-content" className="container section">
      <Link href={href}>Continuar / Continue →</Link>
    </main>
  );
}
