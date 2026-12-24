# PROJECT_CONTEXT — sebibe-principal

> Índice ligero compartido en Git. Estados: VERIFICADO / ACORDADO / PENDIENTE. No agregar secretos.

## Proyecto
- Nombre: `sebibe` (`sebibe-principal`) (VERIFICADO)
- Tipo: Web estática (Next.js App Router con `output: "export"`) (VERIFICADO)
- Propósito y usuarios: Sitio web público oficial del Seminario Bíblico Internacional Berea (SEBIBE) en `https://sebibe.org`, dirigido a aspirantes, estudiantes, iglesias y visitantes (bilingüe ES / EN) (VERIFICADO)

## Stack y estructura
- Tecnologías y versiones principales: Next.js `16.1.6` (Turbopack), React `19.2.3`, TypeScript `5`, Tailwind CSS `4.3.3`, Framer Motion `14`, Lucide React `1.52`, ESLint `9` (`eslint-config-next 16.1.6`) (VERIFICADO)
- Gestor de paquetes / monorepo: `npm` con `package-lock.json` (repositorio único) (VERIFICADO)
- Raíz de aplicaciones y módulos (ruta → función):
  - `src/app/layout.tsx` → layout raíz, fuentes Google, `LanguageProvider`, `Navbar`, `Footer` y bloqueo `notranslate` (VERIFICADO)
  - `src/app/page.tsx` → página de inicio (Hero, VoucherPromo, Video, Instalaciones, Programas, Libro, Features, Testimonios, Galería, CTA, Mapa) (VERIFICADO)
  - `src/app/nosotros/` → historia, credenciales, visión/misión, valores FORMACIÓN SEBIBE (VERIFICADO)
  - `src/app/iglesias/impacto-river/` + `src/components/iglesias/ImpactoRiverClient.tsx` → página de Iglesia (Impacto River) (VERIFICADO)
  - `src/app/vive-tu-llamado/` → página Vive tu Llamado (videos, voucher 75 %, libro PDF y malla curricular) (VERIFICADO)
  - `src/app/estudiantes/` + `src/components/PremiumTestimonials.tsx` → historias/perfiles de estudiantes y donaciones (VERIFICADO)
  - `src/app/[...legacy]/page.tsx` → redirecciones estáticas legacy (VERIFICADO)
  - `src/context/LanguageContext.tsx` → contexto de idioma ES / EN (VERIFICADO)
  - `public/` → activos estáticos (`assets/`, `favicon.ico`, `.htaccess`) (VERIFICADO)
- Módulos sensibles / dependencias que conviene revisar: `next.config.ts` (`output: "export"`, `trailingSlash: true`, `images.unoptimized: true`), `public/.htaccess` (Apache/Hostinger), `src/context/LanguageContext.tsx` (VERIFICADO)

## Diseño
- Fuente de reglas: `.devflow/DESIGN_SYSTEM.md` (ACORDADO)
- Rutas a componentes y tokens reales: `src/app/globals.css`, `src/app/layout.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/CTA.tsx`, `src/components/Dialog.tsx` (VERIFICADO)

## Git y publicación
- Rama / estrategia de integración: `main` en `origin` (`https://github.com/santgodev/sebibe-principal.git`) (VERIFICADO)
- Comando o procedimiento seguro de sincronización: `git pull --ff-only origin main` (PENDIENTE confirmar política de ramas por integrante)
- Reglas de commit y push / aprobación: commit y push solo con autorización explícita; al pedir subir a GitHub NO ejecutar `npm run build` ni generar `out/` ni `.zip` salvo solicitud explícita (ACORDADO)
- Destino de despliegue y rama de producción: exportación estática manual (`npm run build` → `out/`) subida a `public_html` en Hostinger (`sebibe.org`, sin borrar carpetas ajenas como `cursos` o `.well-known`); `virtual.sebibe.org` es proyecto aparte en Vercel (VERIFICADO)

## Trello
- Tablero: `Sebibe - desarrollo` (`https://trello.com/b/22B8eA80/sebibe-desarrollo`) (VERIFICADO)
- Listas: `Por hacer` → `En progreso` → `En revisión y pruebas` → `hecho` (VERIFICADO)
- Selección: pedir nombre primero y listar tareas asignadas a esa persona; máximo 3 a la vez (ACORDADO)
- Permisos DEV FLOW: consultar; mover `Por hacer → En progreso` al elegir tarea (1/4) y `En progreso → En revisión y pruebas` al pasar pruebas (3/4); mover a `hecho` es exclusivo de personas (ACORDADO)

## Validaciones acordadas
> Misma secuencia: consultar → ejecutar → comprobar → permitir o bloquear entrega.
> No agregar comandos imaginarios. Si no existen tests: «No configurados».

| Validación | Comando real | Directorio | Cuándo aplica | Obligatoria | Estado |
|---|---|---|---|---|---|
| Build | `npm run build` | `.` | Cuando se requiera verificar build o generar `out/` (requiere red para Google Fonts) | PENDIENTE (no automático en `git push`) | VERIFICADO |
| Lint / tipos | `npx eslint <archivos>` y `npx tsc --noEmit` | `.` | Cambios de código TS/TSX | Sí (ACORDADO) | VERIFICADO |
| Tests existentes | No configurados | `.` | — | No | VERIFICADO |
| Revisión visual/manual | Sin comando (`npm run dev`) | `.` | Cambios UI | Sí | VERIFICADO |

- Fuente de scripts verificados (ruta a manifiestos / CI): `package.json` (`dev`, `build`, `start`, `lint`) (VERIFICADO)
- Si cambia configuración de tests o scripts, volver a revisar esta tabla (ACORDADO)
- Entrega bloqueada ante validación obligatoria fallida/no ejecutada, salvo excepción humana explícita (ACORDADO)

## Reglas especiales del proyecto
- Al pedir subir cambios a GitHub (`git push`), no correr `npm run build`, no tocar `out/` ni crear `.zip` a menos que el usuario lo pida explícitamente (ACORDADO).
- Mantener el nombre propio **Vive tu Llamado** sin traducir en ES/EN y conservar `notranslate` en `src/app/layout.tsx` para evitar interferencia del traductor automático de Chrome (VERIFICADO).

## Pendientes de confirmar
- Política formal de ramas por integrante (¿trabajar directo en `main` o ramas por tarea?).
- Criterio de obligatoriedad de `npm run build` en validación de tareas UI cuando el build para Hostinger se ejecuta manualmente.
