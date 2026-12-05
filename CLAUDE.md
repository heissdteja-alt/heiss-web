# CLAUDE.md — heiss-web

Sitio estático de HEISS Data Business Solutions (heissdata.com). Lee `BRIEF_SITIO.md` (qué construir), `DESIGN.md` (tokens visuales) y abre `diseno-referencia.html` (diseño aprobado) antes de cualquier cambio.

## Flujo de diseño: nunca diseñes "a ciegas"

### Skills y herramientas (instálalas si faltan; requieren Node.js 20+)
| Herramienta | Para qué | Instalación |
|---|---|---|
| Taste Skill (`design-taste-frontend`) | Criterio estético; evita el look genérico de IA | `npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend` |
| Web Design Guidelines (Vercel) | Auditar la UI contra estándares de interfaz | `npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines` |
| Playwright CLI | Abrir el sitio en un navegador real, interactuar y tomar capturas | `npm install -g @playwright/cli@latest` y luego `playwright-cli install --skills` |
| Image to Code (opcional) | Recrear secciones a partir de capturas | `npx skills add https://github.com/Leonxlnx/imagegen-skills --skill image-to-code` |

El sistema de diseño ya está definido en `DESIGN.md` (no hace falta elegir una referencia de awesome-design-md).

### Reglas obligatorias
- **Fidelidad:** replica `diseno-referencia.html` (estructura, proporciones, jerarquía, textos). Si algo choca con una skill, manda el diseño aprobado.
- **Tokens:** solo colores, tamaños, espaciados y radios de `DESIGN.md`. Nada arbitrario.
- **Estados completos:** todo elemento interactivo con hover, focus-visible, active y disabled.
- **Stack:** HTML + CSS + JS vanilla, sin frameworks ni Tailwind (aunque una skill sugiera otra cosa).

### Para cada cambio visual
1. **Auditar primero** con `web-design-guidelines`: lista fallos concretos (alineación, densidad, contraste, responsividad, jerarquía).
2. **Implementar** con los tokens de `DESIGN.md` y el criterio de `design-taste-frontend`.
3. **Verificar en navegador** con `playwright-cli`:
   - Levanta un servidor local: `npx serve . -l 4173`
   - Abre `http://localhost:4173`, toma capturas en escritorio (1440 px) y móvil (375 px), en español e inglés.
   - Prueba la calculadora, el selector ES/EN, el menú móvil y que cada botón de WhatsApp abra `wa.me/524794566009` con su mensaje.
   - Compara contra `diseno-referencia.html` y corrige diferencias antes de dar la tarea por terminada.
4. **Lighthouse (móvil):** 90+ en Performance, Accessibility, Best Practices y SEO.

## Reglas del proyecto
- WhatsApp: 479 456 6009. Correo: contact@heissdata.com. El nombre del fundador (Pablo Teja) va solo en el pie, debajo del copyright: "Fundada por Pablo Teja" / "Founded by Pablo Teja", con enlace a su LinkedIn (https://www.linkedin.com/in/pablo-teja, pestaña nueva, rel="noopener"). Sin foto del fundador. Sin sección de proyectos.
- Nada inventado (clientes, testimonios, métricas, logos de terceros).
- Sin cookies; el sitio queda listo para activar Cloudflare Web Analytics desde el panel.
- No toques los registros DNS de correo (MX, SPF, DKIM, DMARC, zoho-verification).
- Antes de `git push` o `wrangler pages deploy`, pide confirmación al usuario.
- Despliega solo con `.\publicar.ps1` (sube `dist/`), nunca con `wrangler pages deploy .`: publicaría los documentos internos. Si agregas un archivo público, súmalo a `$publicos` en el script.
