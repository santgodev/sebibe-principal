# DESIGN_SYSTEM — sebibe-principal

> Fuente compartida de normas visuales. Mantener breve, no duplicar código. VERIFICADO / ACORDADO / PENDIENTE.

## Principios universales — ACORDADO
1. Minimalismo: una pantalla, un objetivo principal; eliminar ruido y repeticiones.
2. Preferir **máximo 3 acciones principales visibles por sección**. Es una guía, no un límite absoluto; agrupar secundarias cuando resulte más claro.
3. Menos clics, sin eliminar confirmaciones necesarias para operaciones delicadas.
4. Reutilizar componentes antes de crear nuevos; un solo sistema visual.
5. Consistencia en colores, tipografía, espaciado, botones, formularios, tablas y diálogos.
6. Responsive y accesible: contraste, teclado, etiquetas, legibilidad y tamaños táctiles.
7. Estados visibles: carga, vacío, éxito y error.
8. No rediseñar pantallas o módulos fuera del alcance de la tarea.
9. Priorizar experiencia real del usuario sobre efectos decorativos.
10. Excepciones permitidas si mejoran usabilidad y se registran aquí.

## Identidad visual existente — VERIFICADO
- Colores y tokens (`src/app/globals.css`):
  - Fondo marfil cálido `--background: #f5f3ec`, superficie `--surface: #eae7dc`, borde `--border: #d5d4ca`
  - Texto principal `--foreground: #202e48`, secundario `--text-secondary: #555d66`
  - Acento principal `--accent-gold: #244cab` (azul SEBIBE), acento bronce `--accent-bronze: #785438`, banda oscura `#162035`
  - Botón WhatsApp en Iglesia: `#1ea952` (hover `#178f44`)
- Tipografías (`src/app/layout.tsx`, `src/app/globals.css`):
  - Serif titulares: `Playfair Display` (`--font-serif`)
  - Sans cuerpo/UI: `Inter` (`--font-sans`)
  - Fuentes especiales del voucher: `Pacifico`, `Montserrat`, `Lora`
- Componentes reutilizables:
  - `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/CTA.tsx`, `src/components/Dialog.tsx`, `src/components/VoucherPromoExperience.tsx`, `src/components/ViveTuLlamadoVoucherCard.tsx`, `src/components/ArcCarousel.tsx`
- Espaciado, bordes, iconos:
  - Contenedor amplio `max-w-[1400px]` con padding responsivo `px-4 sm:px-8 lg:px-16`; tarjetas editoriales `rounded-2xl` / `rounded-3xl` con bordes `border-[#d5d4ca]/80`
  - Iconografía: `lucide-react` y SVG puntual de WhatsApp
- Referencias de pantallas/patrones:
  - `src/app/nosotros/NosotrosClient.tsx` (editorial)
  - `src/components/iglesias/ImpactoRiverClient.tsx` (editorial + carruseles horizontales `snap-x` en móvil sin etiquetas redundantes)
  - `src/app/vive-tu-llamado/page.tsx` (editorial + modal YouTube + carrusel móvil)

## Patrones de interacción — ACORDADO / VERIFICADO
- Acción principal y secundarias: ACORDADO — priorizar una acción principal por sección, evitar etiquetas/eyebrows redundantes que repitan el título.
- Móvil: listas largas de tarjetas se presentan como carruseles horizontales deslizables (`overflow-x-auto snap-x snap-mandatory no-scrollbar`) con controles rápidos `<` `>` para evitar scroll vertical excesivo (VERIFICADO).
- Bilingüe ES / EN: toda nueva vista o texto visible debe soportar `useLanguage()` (`src/context/LanguageContext.tsx`), respetando `notranslate` en `src/app/layout.tsx` y manteniendo el nombre propio `Vive tu Llamado` (VERIFICADO).
- Revisión visual de cambios UI: revisión manual del usuario en desktop y vista móvil (`npm run dev`) antes de entrega (ACORDADO).

## Excepciones particulares — VERIFICADO
- `src/components/PremiumTestimonials.tsx` y `src/components/PremiumTestimonials.module.css` mantienen su propia grilla con CSS Modules y tarjetas expansibles con fondo pastel por columna.
