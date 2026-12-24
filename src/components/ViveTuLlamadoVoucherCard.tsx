"use client";

import { useLanguage } from "@/context/LanguageContext";

export function ViveTuLlamadoVoucherCard() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const fontScript = 'var(--font-voucher-script), "Brush Script MT", cursive';
  const fontDisplay = 'var(--font-voucher-display), system-ui, sans-serif';
  const fontSerif = 'var(--font-voucher-serif), Georgia, serif';

  return (
    <svg
      viewBox="0 0 1200 460"
      className="block h-auto w-full shrink-0 select-none"
      role="img"
      aria-label={
        isEn
          ? "Promotional voucher Vive tu llamado Fest - 75% off, from $200,000 to $50,000, camp on February 13 & 14"
          : "Voucher promocional Vive tu llamado Fest - 75% de descuento, de $200.000 a $50.000, campamento 13 y 14 de febrero"
      }
    >
      <defs>
        <linearGradient id="sebibe-promo-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#172554" />
          <stop offset="55%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#132046" />
        </linearGradient>

        <linearGradient id="sebibe-promo-stub" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#0B1120" />
        </linearGradient>

        <mask id="sebibe-voucher-cutout">
          <rect x="0" y="0" width="1200" height="460" rx="22" fill="#FFFFFF" />
          <circle cx="210" cy="0" r="14" fill="#000000" />
          <circle cx="210" cy="460" r="14" fill="#000000" />
        </mask>
      </defs>

      <g mask="url(#sebibe-voucher-cutout)">
        {/* Main ticket body */}
        <rect x="0" y="0" width="1200" height="460" fill="url(#sebibe-promo-bg)" />

        {/* Subtle editorial grain highlight */}
        <rect
          x="1"
          y="1"
          width="1198"
          height="458"
          rx="21"
          fill="none"
          stroke="rgba(223, 193, 120, 0.28)"
          strokeWidth="1.5"
        />

        {/* Giant subtle watermark 75% */}
        <text
          x="590"
          y="355"
          fontFamily={fontDisplay}
          fontWeight="900"
          fontSize="320"
          fill="#FFFFFF"
          opacity="0.04"
          textAnchor="middle"
        >
          75%
        </text>

        {/* Left stub */}
        <rect x="0" y="0" width="210" height="460" fill="url(#sebibe-promo-stub)" />

        {/* Subtle stub top rule */}
        <line
          x1="36"
          y1="26"
          x2="174"
          y2="26"
          stroke="rgba(223, 193, 120, 0.35)"
          strokeWidth="1"
        />

        {/* Tilted Bono / Bonus script in stub */}
        <g transform="rotate(-6 105 66)">
          <text
            x="105"
            y="72"
            fontFamily={fontScript}
            fontSize="36"
            fill="#FFFFFF"
            textAnchor="middle"
          >
            {isEn ? "Bonus" : "Bono"}
          </text>
        </g>

        <text
          x="105"
          y="96"
          fontFamily={fontDisplay}
          fontWeight="700"
          fontSize="10.5"
          letterSpacing="3.5"
          fill="rgba(255,255,255,0.82)"
          textAnchor="middle"
        >
          VOUCHER
        </text>

        <text
          x="105"
          y="120"
          fontFamily={fontSerif}
          fontStyle="italic"
          fontSize="12.5"
          fill="#DFC178"
          textAnchor="middle"
        >
          Vive tu llamado
        </text>

        {/* 75% OFF stack in stub */}
        <text
          x="90"
          y="168"
          fontFamily={fontDisplay}
          fontWeight="900"
          fontSize="40"
          fill="#FFFFFF"
          textAnchor="middle"
        >
          75%
        </text>
        <text
          x="148"
          y="157"
          fontFamily={fontDisplay}
          fontWeight="800"
          fontSize="13"
          fill="#DFC178"
          textAnchor="middle"
        >
          OFF
        </text>

        {/* Antes $200.000 struck through */}
        <text
          x="105"
          y="196"
          fontFamily={fontDisplay}
          fontWeight="500"
          fontSize="11.5"
          fill="rgba(255,255,255,0.52)"
          textAnchor="middle"
        >
          {isEn ? "Was $200.000" : "Antes $200.000"}
        </text>
        <line
          x1="56"
          y1="192"
          x2="154"
          y2="192"
          stroke="rgba(223, 193, 120, 0.72)"
          strokeWidth="1.2"
        />

        {/* Crisp white pill PAGAS $50.000 */}
        <rect x="28" y="210" width="154" height="30" rx="15" fill="#FFFFFF" />
        <text
          x="105"
          y="229"
          fontFamily={fontDisplay}
          fontWeight="800"
          fontSize="11.5"
          letterSpacing="0.7"
          fill="#0F172A"
          textAnchor="middle"
        >
          {isEn ? "PAY $50.000" : "PAGAS $50.000"}
        </text>

        {/* Crisp white rounded emblem card for SEBIBE logo */}
        <rect x="33" y="256" width="144" height="148" rx="16" fill="#FFFFFF" />
        <image
          href="/assets/images/brand/logo-main.png"
          x="45"
          y="268"
          width="120"
          height="124"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Stub footer date */}
        <text
          x="105"
          y="432"
          fontFamily={fontDisplay}
          fontWeight="700"
          fontSize="10"
          letterSpacing="2.2"
          fill="#DFC178"
          textAnchor="middle"
        >
          {isEn ? "FEBRUARY 13 & 14" : "13 Y 14 DE FEBRERO"}
        </text>

        {/* Perforation dashed line */}
        <line
          x1="210"
          y1="20"
          x2="210"
          y2="440"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />

        {/* Main body editorial top tag */}
        <text
          x="266"
          y="64"
          fontFamily={fontDisplay}
          fontWeight="600"
          fontSize="11"
          letterSpacing="3.4"
          fill="rgba(223, 193, 120, 0.88)"
        >
          {isEn
            ? "OFFICIAL INVITATION · VIRTUAL COURSE"
            : "INVITACIÓN OFICIAL · CURSO VIRTUAL"}
        </text>

        {/* Calligraphic tilted Bono script + matte print-foil swashes */}
        <g transform="rotate(-8 418 240)">
          <text
            x="418"
            y="272"
            fontFamily={fontScript}
            fontSize="118"
            fill="#FFFFFF"
            textAnchor="middle"
          >
            {isEn ? "Bonus" : "Bono"}
          </text>
        </g>
        <path
          d="M 272 248 Q 316 206 376 218"
          fill="none"
          stroke="#DFC178"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 382 162 Q 466 112 558 112"
          fill="none"
          stroke="#DFC178"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Right-center offer stack */}
        <g>
          {/* Antes $200.000 */}
          <text
            x="616"
            y="128"
            fontFamily={fontDisplay}
            fontWeight="600"
            fontSize="20"
            letterSpacing="1.6"
            fill="rgba(255,255,255,0.68)"
          >
            {isEn ? "WAS $200.000" : "ANTES $200.000"}
          </text>
          <line
            x1="612"
            y1="121"
            x2={isEn ? "780" : "808"}
            y2="121"
            stroke="#DFC178"
            strokeWidth="2.4"
          />

          {/* Matte champagne-foil $50.000 */}
          <text
            x="612"
            y="206"
            fontFamily={fontDisplay}
            fontWeight="900"
            fontSize="82"
            letterSpacing="-1.5"
            fill="#E8C97A"
          >
            $50.000
          </text>

          {/* White badge: VIVE TU LLAMADO FEST */}
          <rect x="616" y="226" width="322" height="36" rx="18" fill="#FFFFFF" />
          <text
            x="777"
            y="249"
            fontFamily={fontDisplay}
            fontWeight="800"
            fontSize="13.5"
            letterSpacing="2.2"
            fill="#172554"
            textAnchor="middle"
          >
            VIVE TU LLAMADO FEST
          </text>

          {/* VOUCHER title */}
          <text
            x="618"
            y="304"
            fontFamily={fontDisplay}
            fontWeight="800"
            fontSize="30"
            letterSpacing="9.5"
            fill="#FFFFFF"
          >
            VOUCHER
          </text>

          {/* Hairline horizontal divider */}
          <line
            x1="618"
            y1="322"
            x2="964"
            y2="322"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
          />

          {/* Editorial subtitle */}
          <text
            x="618"
            y="354"
            fontFamily={fontSerif}
            fontStyle="italic"
            fontSize="17"
            fill="rgba(255,255,255,0.88)"
          >
            {isEn
              ? "Camp · February 13 & 14 · 75% discount"
              : "Campamento · 13 y 14 de febrero · 75% de descuento"}
          </text>
        </g>

        {/* Subtle hairline footer inside main body */}
        <line
          x1="266"
          y1="406"
          x2="1044"
          y2="406"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <text
          x="266"
          y="428"
          fontFamily={fontDisplay}
          fontWeight="600"
          fontSize="10.5"
          letterSpacing={isEn ? "1.6" : "2.2"}
          fill="rgba(255,255,255,0.62)"
        >
          {isEn
            ? "COMPLETE THE VIVE TU LLAMADO COURSE · SINGLE REDEMPTION"
            : "COMPLETA EL CURSO VIVE TU LLAMADO · REDIME UNA VEZ"}
        </text>

        {/* Right vertical rule & brand stamp */}
        <line
          x1="1086"
          y1="44"
          x2="1086"
          y2="416"
          stroke="rgba(223, 193, 120, 0.4)"
          strokeWidth="1.2"
        />
        <g transform="rotate(-90 1132 230)">
          <text
            x="1132"
            y="224"
            fontFamily={fontDisplay}
            fontWeight="800"
            fontSize="14"
            letterSpacing="5.5"
            fill="#E8C97A"
            textAnchor="middle"
          >
            SEBIBE
          </text>
          <text
            x="1132"
            y="246"
            fontFamily={fontDisplay}
            fontWeight="600"
            fontSize="9.5"
            letterSpacing="2.6"
            fill="rgba(255,255,255,0.58)"
            textAnchor="middle"
          >
            {isEn ? "CAMP · FEBRUARY 13–14" : "CAMPAMENTO 13–14 DE FEBRERO"}
          </text>
        </g>
      </g>
    </svg>
  );
}
