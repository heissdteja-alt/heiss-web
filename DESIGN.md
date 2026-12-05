# DESIGN.md — Sistema de diseño HEISS Data Business Solutions

Fuente de verdad visual del sitio. No inventes colores, tamaños ni radios fuera de estos tokens. Si necesitas uno nuevo, agrégalo aquí primero.

## Colores
| Token | Valor | Uso |
|---|---|---|
| `--navy` | #1C2541 | Títulos, bloques oscuros, botones secundarios |
| `--navy-2` | #2B3550 | Bloques oscuros alternos |
| `--blue` | #1F4FE0 | Acento: botones principales, hero, enlaces |
| `--blue-soft` | #E8EEFC | Fondos de etiquetas y badges |
| `--blue-light` | #8FAAFF | Números y acentos sobre fondo oscuro |
| `--graphite` | #4A4E55 | Texto secundario, bloque de giro |
| `--graphite-dark` | #3A3E45 | Pie de página |
| `--gray-100` | #ECEEF1 | Fondos alternos y tarjetas claras |
| `--gray-200` | #DADDE3 | Divisores |
| `--muted` | #5E636B | Texto terciario |
| `--white` | #FFFFFF | Fondo base |
| `--on-dark` | #C8D0DF | Texto secundario sobre azul marino |
| `--danger` | #C2410C | Solo los ✕ de la sección de dolores |

Contraste mínimo AA (4.5:1 en texto normal). Blanco sobre `--blue` y sobre `--navy` cumple.

## Tipografía
- Títulos: **Montserrat** 800 (700 en subtítulos). Interletrado -0.02em en títulos grandes.
- Cuerpo: **Plus Jakarta Sans** 400/500/600/700.
- Escala (con `clamp` en pantallas chicas): H1 40–68 px · H2 30–46 px · H3 19–22 px · cuerpo 15–19 px · etiquetas 13–14 px (800, mayúsculas, color `--blue`).

## Espaciado
- Base 4 px. Pasos: 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 56 · 64 · 72.
- Separación entre secciones: 80–110 px arriba. Contenedor máx. 1200 px, padding lateral 32 px (20 px en móvil).

## Radios
- Bloques grandes (hero, CRM, CTA, diagnóstico): 32 px
- Tarjetas: 24 px · Tarjetas internas: 16–18 px · Chips/etiquetas y botones: 999 px (píldora)

## Botones
- **Principal:** fondo `--blue`, texto blanco, 800, alto mín. 54–56 px, padding 0 28–30 px.
- **Sobre azul:** fondo blanco, texto `--navy`.
- **Secundario oscuro:** fondo `--navy`, texto blanco.
- **Contorno sobre oscuro:** borde 1.5 px rgba(255,255,255,.5), texto blanco.
- Estados obligatorios: hover (oscurecer 8%), `focus-visible` (anillo 3 px `--blue-light`), active (escala 0.98), disabled (opacidad 0.5).

## Maquetas ilustrativas (celular del hero y vista de HEISS CRM)
Solo dentro de las maquetas; vienen del diseño aprobado.
- Marco del celular: radio 40 px, pantalla 28 px. Vista de la app: radio 20 px.
- Detalles internos (globos de chat, columnas, ítems, icono de solución): radio 10–14 px; globos con una esquina de 2 px.
- Texto de maqueta: 11–13 px.
- Sombra de dispositivo (solo celular y vista de app, para separarlos del fondo): `0 40px 80px -30px rgba(0,0,0,.6)` y `0 40px 80px -40px rgba(28,37,65,.45)`.
- Superficies: pantalla y columnas en `--gray-100`, globos entrantes en `--blue-soft`, puntos de ventana en `--gray-200`.

## Estados (derivados de los tokens, sin colores nuevos)
- Hover de fondo: `color-mix(in srgb, <token> 92%, #000)` (oscurecer 8 %).
- Focus-visible: anillo 3 px `--blue-light` con separación 2 px más un borde interior de 2 px `--navy`, para que se vea sobre fondos claros y oscuros.
- Velos sobre oscuro: blanco al 7–18 % (`rgba(255,255,255,.07/.14/.18)`).

## Motivos de marca
- Barras ascendentes con flecha (del logo) como decoración tenue (opacidad 0.12–0.16).
- Red de nodos (círculos unidos por líneas) tenue en el CTA final.
- Iconos de trazo (Lucide o SVG propio), 1.8 px de grosor. Sin emojis como iconos.

## Prohibido
- Degradados morados, sombras difusas sin propósito, fotos de stock de personas, tarjetas idénticas sin jerarquía, colores fuera de esta tabla.
