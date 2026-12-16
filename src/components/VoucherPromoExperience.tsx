"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { ViveTuLlamadoVoucherCard } from "./ViveTuLlamadoVoucherCard";

const FORM_URL = "https://virtual.sebibe.org/inscripcion-jovenes";
const STORAGE_KEY = "sebibe_vtl_promo_seen";

export function VoucherPromoModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(STORAGE_KEY);
      if (!seen) {
        const timer = window.setTimeout(() => {
          setIsOpen(true);
        }, 550);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Ver voucher del 75% para Vive tu llamado Fest"
          className="fixed bottom-5 right-5 z-40 rounded-full border border-[#d5d4ca] bg-[#f5f3ec]/95 px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#202e48] shadow-[0_10px_28px_rgba(23,37,84,0.14)] backdrop-blur-sm transition-colors hover:border-[#172554] hover:bg-[#172554] hover:text-[#f5f3ec]"
        >
          Bono 75% · Vive tu llamado
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#172554]/55 p-3 sm:p-6 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="voucher-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) handleClose();
          }}
        >
          <div className="relative my-auto w-full max-w-[760px] rounded-[20px] border border-[#d5d4ca] bg-[#f5f3ec] p-5 sm:p-7 text-[#202e48] shadow-[0_24px_64px_-16px_rgba(16,21,34,0.35)]">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Cerrar invitación"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#d5d4ca] bg-[#f5f3ec] text-[#555d66] transition-colors hover:border-[#202e48] hover:text-[#202e48]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <div className="mx-auto max-w-2xl px-8 sm:px-10 text-center">
              <p className="text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#555d66]">
                SEBIBE · VIVE TU LLAMADO FEST · 13 Y 14 DE FEBRERO
              </p>

              <h2
                id="voucher-modal-title"
                className="mt-2 font-serif text-[26px] sm:text-[32px] font-normal leading-[1.15] tracking-[-0.02em] text-[#202e48]"
              >
                Cursa <span className="italic text-[#1E3A8A]">Vive tu llamado</span> y asegura tu bono del 75%
              </h2>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#555d66]">
                Inscríbete hoy en el curso virtual, complétalo a tu ritmo y recibe este voucher oficial para pagar{" "}
                <strong className="font-semibold text-[#202e48]">$50.000</strong> en lugar de{" "}
                <span className="line-through opacity-75">$200.000</span>.
              </p>
            </div>

            <div className="mx-auto mt-5 w-full max-w-[660px] drop-shadow-[0_14px_30px_rgba(23,37,84,0.16)]">
              <ViveTuLlamadoVoucherCard />
            </div>

            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#172554] px-7 py-3 text-sm font-medium tracking-[0.02em] text-[#f5f3ec] transition-colors hover:bg-[#1E3A8A]"
              >
                Inscribirme en Vive tu llamado
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#d5d4ca] bg-transparent px-6 py-3 text-sm font-medium text-[#202e48] transition-colors hover:border-[#202e48]/40 hover:bg-[#eae7dc]"
              >
                Seguir en sebibe.org
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function VoucherPromoSection() {
  const steps = [
    {
      index: "01",
      title: "Inscríbete sin costo",
      description:
        "Diligencia el formulario de jóvenes para habilitar tu acceso al curso virtual Vive tu llamado.",
    },
    {
      index: "02",
      title: "Completa el curso",
      description:
        "Avanza a tu ritmo por las lecciones y actividades en la plataforma educativa SEBIBE.",
    },
    {
      index: "03",
      title: "Redime tu voucher",
      description:
        "Descarga tu bono personalizado y preséntalo para el campamento pagando $50.000.",
    },
  ];

  return (
    <section
      aria-labelledby="voucher-section-heading"
      className="border-y border-[#d5d4ca] bg-[#f5f3ec] py-20 md:py-28 text-[#202e48]"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#555d66]">
            CAMPAMENTO JUVENIL · 13 Y 14 DE FEBRERO
          </p>

          <h2
            id="voucher-section-heading"
            className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.12] tracking-[-0.02em] text-[#202e48]"
          >
            Vive tu llamado Fest, con{" "}
            <span className="italic text-[#1E3A8A]">75% de descuento</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#555d66]">
            Quienes culminan el curso virtual <strong className="font-medium text-[#202e48]">Vive tu llamado</strong> reciben
            automáticamente su voucher nominal de{" "}
            <strong className="font-medium text-[#202e48]">$50.000</strong>{" "}
            <span className="text-sm text-[#555d66]">(tarifa regular $200.000)</span>.
          </p>
        </div>

        <div className="mx-auto mt-10 w-full max-w-[780px] drop-shadow-[0_18px_40px_rgba(23,37,84,0.14)]">
          <ViveTuLlamadoVoucherCard />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#d5d4ca] pt-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.index} className="space-y-1.5">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#1E3A8A]">
                {step.index}
              </p>
              <h3 className="font-serif text-xl font-normal text-[#202e48]">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#555d66]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#172554] px-8 py-3.5 text-sm font-medium tracking-[0.02em] text-[#f5f3ec] transition-colors hover:bg-[#1E3A8A]"
          >
            Solicitar inscripción y bono
          </a>

          <span className="text-xs tracking-[0.14em] uppercase text-[#555d66]">
            1 redención oficial por estudiante
          </span>
        </div>
      </div>
    </section>
  );
}
