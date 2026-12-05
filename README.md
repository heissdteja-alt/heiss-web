# heiss-web

Sitio estático de **HEISS Data Business Solutions** (https://heissdata.com). HTML + CSS + JS vanilla, sin frameworks ni build. Español e inglés.

## Estructura

```
index.html                 Página principal (textos en español en el HTML)
aviso-de-privacidad.html   Aviso de privacidad (LFPDPPP) ES + EN
css/styles.css             Estilos (réplica del diseño aprobado)
js/main.js                 Traducciones al inglés, selector ES/EN, menú móvil, calculadora, animaciones
assets/                    Logo, favicon, imagen Open Graph
_headers                   Cabeceras de seguridad para Cloudflare Pages
robots.txt, sitemap.xml
publicar.ps1               Prepara dist/ con los archivos públicos y despliega

Documentos internos (no se publican):
CLAUDE.md                  Reglas del proyecto para Claude Code
BRIEF_SITIO.md             Brief del sitio
DESIGN.md                  Tokens de diseño
diseno-referencia.html     Diseño aprobado de referencia
```

## Ver en local

Abre `index.html` en el navegador, o sirve la carpeta (por ejemplo `npx serve .`) para probar rutas como `/aviso-de-privacidad`.

## Idiomas

- El español vive en el HTML. El inglés está en el objeto `EN` de `js/main.js`, con la misma clave que el atributo `data-i18n` (texto), `data-i18n-html` (con etiquetas) o `data-i18n-attr="atributo:clave"`.
- Para un texto nuevo: ponle `data-i18n="seccion.clave"` en el HTML y agrega `'seccion.clave': 'English text'` en `EN`.
- La primera visita usa el idioma del navegador; la elección se guarda en `localStorage`. `?lang=en` o `?lang=es` la fuerzan.

## Mensajes de WhatsApp por sección

Cada botón de WhatsApp lleva `data-wa="<sección>"` (nav, hero, calc, diag, ind, crm, cta) y abre `wa.me/524794566009` con un mensaje distinto, para saber de dónde viene cada cliente. El mensaje en español está en el `href` del HTML (codificado en URL); el inglés, en las claves `wa.<sección>` del objeto `EN` de `js/main.js`.

## Calculadora de ahorro

La barra (1–40 horas/semana, valor inicial 10) calcula horas al mes (×4) y días de 8 h al año (×52÷8). La lógica está en `updateCalc()` de `js/main.js`.

## Contenido

Nada inventado: ni clientes, ni testimonios, ni métricas, ni logos de terceros. Los chats y tableros son ejemplos ilustrativos genéricos. Correo de contacto: contact@heissdata.com.

## Enlaces pendientes

El enlace de Upwork del pie está oculto hasta que se llene en el objeto `LINKS` al inicio de `js/main.js`. LinkedIn y "Fundada por Pablo Teja" apuntan a https://www.linkedin.com/in/pablo-teja.

## Publicar (Cloudflare Pages)

Primera vez:

```powershell
npx wrangler login
npx wrangler pages project create heiss-web --production-branch main
```

Cada vez que cambies algo:

```powershell
git add -A
git commit -m "feat: describe el cambio"
git push
.\publicar.ps1
```

`publicar.ps1` borra y vuelve a crear `dist/`. Copia ahí solo los archivos públicos (`index.html`, `aviso-de-privacidad.html`, `404.html`, `_headers`, `robots.txt`, `sitemap.xml`, `css/`, `js/` y `assets/`) y ejecuta `npx wrangler pages deploy dist --project-name heiss-web`. Los documentos internos (`README.md`, `CLAUDE.md`, `BRIEF_SITIO.md`, `DESIGN.md`, `diseno-referencia.html`) no se suben. `dist/` está en `.gitignore`.

- Para revisar qué se subiría sin desplegar: `.\publicar.ps1 -SoloPreparar`
- Si agregas una página o archivo público nuevo, súmalo a la lista `$publicos` del script.
- Si PowerShell bloquea el script por la política de ejecución, ejecútalo así: `powershell -ExecutionPolicy Bypass -File .\publicar.ps1`
- Wrangler toma la rama de git actual. Despliega desde `main` para publicar en producción; desde otra rama se crea una vista previa.

## Dominio

`heissdata.com` y `www.heissdata.com` se conectan en el panel de Cloudflare: Workers & Pages → heiss-web → Custom domains → Set up a custom domain. No toques los registros de correo (MX, SPF, DKIM `zmail._domainkey`, DMARC `_dmarc`, `zoho-verification`), que son de Zoho Mail.
