# LaloLab — Página Personal & Hub de Enlaces

Aplicación web personal de alto nivel diseñada para centralizar tu biografía, canales oficiales, proyectos en producción, tarjeta digital (vCard) y código QR.

## Estructura
- `app.js` — Servidor Node.js ligero (puerto `3003` por defecto).
- `data/profile.json` — **Único archivo de configuración** con tu nombre, foto, biografía, enlaces, stack, proyectos y contacto. Los cambios se reflejan de inmediato al recargar el navegador, sin necesidad de reiniciar PM2.
- `public/` — Interfaz HTML, CSS (modo oscuro Obsidian + modo claro Porcelain) y JavaScript.

## Endpoints
- `/` — Página principal.
- `/api/profile` — JSON activo del perfil (`data/profile.json`).
- `/api/qr` — Generador dinámico de código QR en formato SVG.
- `/vcard.vcf` — Descarga directa de tarjeta de contacto.
- `/health` — Estado del servicio.

## Servicios en PM2
- App web: `lalolab` (`http://localhost:3003`)
- Túnel Cloudflare: `cf-tunnel-lalolab`
