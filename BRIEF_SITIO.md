# BRIEF — Sitio web HEISS Data Business Solutions (versión final)

Instrucciones para Claude Code. Lee todo antes de empezar.

**Archivos en esta carpeta:**
- `BRIEF_SITIO.md` — este documento.
- `diseno-referencia.html` — **diseño aprobado**. Ábrelo en el navegador y **replícalo fielmente** (estructura, textos, colores, tipografías, espaciados, calculadora). Si este brief y el diseño difieren, **manda el diseño**.
- `CLAUDE.md` — flujo de trabajo de diseño (skills, auditoría y verificación en navegador). Síguelo.
- `DESIGN.md` — tokens del sistema de diseño (colores, tipografía, espaciado, radios, botones).
- `assets/logo.png` o `assets/logo.svg` — logo real (el usuario lo copiará; si no está, usa el logo SVG simplificado del diseño y deja un TODO).

## 1. Objetivo
Sitio estático en **heissdata.com** para **HEISS Data Business Solutions**:
1. Atraer y convencer a dueños de **micro y pequeñas empresas** (León, Gto. y cualquier lugar) para que pidan su **diagnóstico gratis** por WhatsApp.
2. Cumplir el requisito de "sitio web funcional de la empresa" para programas de startups (AWS Activate, Claude for Startups, Google for Startups Cloud, Microsoft for Startups, Cloudflare for Startups): que se vea como **startup que construye un producto de software con IA (HEISS CRM)**.
3. Enlazarse desde perfiles de Upwork/Workana (por eso la versión en inglés).

## 2. Identidad visual (ya aplicada en el diseño)
- Colores: azul marino **#1C2541**, azul eléctrico **#1F4FE0**, grafito **#4A4E55 / #3A3E45**, gris claro **#ECEEF1**, blanco.
- Títulos **Montserrat 800**; cuerpo **Plus Jakarta Sans**.
- Estilo cercano: bloques redondeados (radio 24–32 px), botones en píldora, motivos del logo (barras ascendentes con flecha y red de nodos tenue).
- Animaciones sutiles al hacer scroll (fade-in), respetando `prefers-reduced-motion`. Sin emojis, sin fotos de stock.

## 3. Estructura (en este orden, igual que el diseño)
1. Navegación fija: logo · Soluciones · Diagnóstico gratis · HEISS CRM · Preguntas · ES/EN · botón WhatsApp con el número.
2. Hero azul: "Mientras tú atiendes el negocio, la inteligencia artificial atiende a tus clientes." + celular con chat de WhatsApp + botones.
3. Agitación: "Cada mensaje sin contestar es un cliente que se va con la competencia." + 3 dolores.
4. **Calculadora de ahorro** (funcional): barra de 1–40 horas/semana → horas al mes (×4) y días de 8 h al año (×52÷8). Valor inicial 10.
5. **Diagnóstico gratis**: bloque azul marino con 3 pasos y botón "Agendar mi diagnóstico".
6. Soluciones (6 tarjetas): Asistente de IA para WhatsApp (etiqueta destacada), Tableros y reportes, Automatización de procesos, CRM a tu medida, Tus datos en orden, Inteligencia de mercado.
7. Para tu giro: calzado y curtiduría, comercios y tiendas, servicios, restaurantes + bloque "¿Tu giro no está aquí? También es para ti".
8. HEISS CRM (acceso anticipado) con la vista de la app.
9. 3 pasos: Nos cuentas → Lo construimos → Tú vendes más.
10. Preguntas frecuentes (¿Es caro? ¿Necesito saber de tecnología? ¿Mis datos están seguros? ¿Cuánto tarda?).
11. CTA final con la cita del equipo + botones.
12. Pie: © año actual, "Startup de software e IA · León, Gto., México"; debajo, "Fundada por Pablo Teja" / "Founded by Pablo Teja" con el nombre enlazado a https://www.linkedin.com/in/pablo-teja (pestaña nueva, rel="noopener"); enlaces LinkedIn (https://www.linkedin.com/in/pablo-teja), Upwork, Aviso de privacidad.

**No incluir:** sección de proyectos/portafolio ni foto del fundador. Su nombre aparece solo en el pie, con su LinkedIn.

## 4. Datos
- WhatsApp: **479 456 6009** → enlace `https://wa.me/524794566009`
- Correo: **contact@heissdata.com**
- Sede: León, Guanajuato, México
- LinkedIn: https://www.linkedin.com/in/pablo-teja
- TODO (marcar y listar al final): enlace de Upwork.

## 4b. Botones de WhatsApp con mensaje según la sección
Cada botón abre `https://wa.me/524794566009?text=...` (texto codificado en URL) con un mensaje distinto, para saber de dónde viene cada cliente:
- Navegación: "Hola, vi su página y quiero información."
- Hero: "Hola, vengo de la web y quiero mi diagnóstico gratis."
- Calculadora: "Hola, calculé mi ahorro en su página y quiero recuperar ese tiempo."
- Diagnóstico: "Hola, quiero agendar mi diagnóstico gratis."
- Para tu giro: "Hola, quiero contarles de mi negocio."
- HEISS CRM: "Hola, quiero apartar mi lugar en HEISS CRM."
- CTA final: "Hola, quiero pedir mi diagnóstico gratis."
En la versión en inglés, los mismos mensajes en inglés.

## 5. Idiomas
- Español principal + **inglés completo**. Textos con `data-i18n` o un objeto JS.
- El selector ES/EN debe funcionar: detecta el idioma del navegador la primera vez, guarda la elección en localStorage (dentro de try/catch) y permite forzarla con `?lang=en`.

## 6. Reglas de contenido
- **Nada inventado:** ni clientes, ni testimonios, ni métricas, ni logos de AWS/Anthropic/Google/Microsoft, ni "powered by" de tecnologías que el producto no use.
- Los chats y tableros del diseño son ejemplos ilustrativos: mantenlos genéricos.

## 7. Páginas adicionales
- `aviso-de-privacidad.html` conforme a la LFPDPPP (México); datos recabados solo por correo/WhatsApp. TODO: nombre del responsable y domicilio; nota de que debe revisarlo un abogado. Enlázalo en el pie.

## 8. Requisitos técnicos
- HTML + CSS + JS vanilla, sin frameworks ni build. Responsive (primero móvil), carga rápida.
- Accesibilidad AA: contraste, textos alternativos, navegación con teclado, `label` en la calculadora.
- SEO: title y meta description (ES/EN), Open Graph con imagen (`assets/og-image.png`), favicon desde el logo, `robots.txt`, `sitemap.xml`.

```
heiss-web/
  index.html
  aviso-de-privacidad.html
  assets/ (logo, favicon, og-image)
  css/styles.css
  js/main.js
  robots.txt
  sitemap.xml
  README.md
```

## 9. Repositorio y publicación (todo por comandos; no asumas nada instalado)
1. Verifica `git`, `node`/`npx` y `gh`. Si falta algo, explica paso a paso cómo instalarlo en Windows.
2. `git init`, primer commit y `gh repo create heissdteja-alt/heiss-web --public --source=. --push`.
3. Cloudflare Pages con Wrangler:
   - `npx wrangler login`
   - `npx wrangler pages project create heiss-web --production-branch main`
   - `npx wrangler pages deploy . --project-name heiss-web`
4. Conecta **heissdata.com** y **www.heissdata.com** como dominios personalizados. Si no se puede por CLI, da los pasos exactos del panel.
5. README.md: cómo editar textos y volver a publicar.

## 10. Al terminar
- Revisa en móvil y escritorio, en español e inglés, y compáralo con `diseno-referencia.html`.
- Entrega la lista de TODO pendientes.
- **No toques los registros DNS de correo** (MX, SPF, DKIM `zmail._domainkey`, DMARC `_dmarc`, `zoho-verification`): ya están configurados para Zoho Mail.
