<p align="center">
  <img src="./docs/banner.svg" alt="LaloLab Web — Página Personal, QR y vCard" width="100%" />
</p>

<p align="center">
  <a href="./README.md">English</a> &nbsp;·&nbsp; <strong>Español</strong>
</p>

<p align="center">
  <a href="https://www.lalolab.dev" target="_blank">
    <img src="https://img.shields.io/badge/Sitio_en_Vivo-www.lalolab.dev-D4E6DC?style=flat-square&labelColor=23272D&logo=cloudflare&logoColor=FAF8F5" alt="En vivo: www.lalolab.dev" />
  </a>
  <img src="https://img.shields.io/badge/Runtime-Node.js_18%2B-D5E6F3?style=flat-square&labelColor=23272D&logo=nodedotjs&logoColor=FAF8F5" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/Proceso-PM2-DCDCF4?style=flat-square&labelColor=23272D&logo=pm2&logoColor=FAF8F5" alt="PM2" />
  <img src="https://img.shields.io/badge/Licencia-MIT-F4E9CA?style=flat-square&labelColor=23272D" alt="Licencia MIT" />
</p>

<p align="center">
  <strong>LaloLab Web</strong> (<code>PaginaWeb</code>) es el hub personal y directorio oficial de enlaces detrás de <a href="https://www.lalolab.dev" target="_blank">www.lalolab.dev</a> — desarrollado en Node.js con configuración en vivo sin reinicios, código QR SVG dinámico y tarjeta vCard descargable.
</p>

<p align="center">
  <img src="./docs/section-divider.svg" alt="" width="100%" />
</p>

## Características principales

- **Configuración única sin reinicios:** Toda la identidad, biografía, stack, enlaces y proyectos en producción viven en `data/profile.json` y se reflejan al recargar el navegador sin reiniciar PM2.
- **Identidad editorial pastel y doble tema:** Modos **Alabastro Cálido** (claro, predeterminado) y **Grafito Cálido** (oscuro) en `public/`, integrados con banners SVG minimalistas pastel (`public/assets/`).
- **Detección automática de idioma por ubicación (`ES / EN`):** Detecta el idioma del visitante mediante el encabezado `CF-IPCountry` de Cloudflare (con respaldo `Accept-Language`) para adaptar textos, banners SVG y tarjetas `.vcf`, además de un selector manual `ES / EN`.
- **Generador dinámico de QR SVG:** Generación vectorial en tiempo real mediante `/api/qr` con `qrcode`.
- **Tarjeta digital vCard:** Descarga directa de tarjeta de contacto `.vcf` desde `/vcard.vcf`.
- **Despliegue propio en producción:** Operado en Linux bajo **PM2** (`lalolab`) y túnel **Cloudflare** (`cf-tunnel-lalolab`) sin puertos públicos expuestos.

<p align="center">
  <img src="./docs/section-divider.svg" alt="" width="100%" />
</p>

## Endpoints

| Método | Ruta | Descripción |
| :---: | :--- | :--- |
| `GET` | `/` | Página principal y directorio de enlaces |
| `GET` | `/api/profile` | JSON activo del perfil (`data/profile.json`) + `_locale` detectado |
| `GET` | `/api/locale` | Idioma y país detectados (`{ lang, country, source }`) vía `CF-IPCountry` / `Accept-Language` |
| `GET` | `/api/qr` | Generador dinámico de código QR en formato SVG |
| `GET` | `/vcard.vcf` | Descarga directa de tarjeta de contacto (soporta `?lang=es|en`) |
| `GET` | `/health` | Estado del servicio |

<p align="center">
  <img src="./docs/section-divider.svg" alt="" width="100%" />
</p>

## Instalación y ejecución local

### Requisitos previos
- [Node.js](https://nodejs.org/) **18.0.0 o superior**

### Pasos

```bash
git clone https://github.com/Eduardomqz21/PaginaWeb.git
cd PaginaWeb
npm install
npm start
```

El servidor escucha por defecto en el puerto `3003` (`http://localhost:3003`).

### Servicios en producción (PM2 + Cloudflare)
- **App web en PM2:** `lalolab` (`http://localhost:3003`)
- **Túnel Cloudflare:** `cf-tunnel-lalolab` → `https://www.lalolab.dev`

<p align="center">
  <img src="./docs/section-divider.svg" alt="" width="100%" />
</p>

## Estructura del proyecto

```text
PaginaWeb/
├── app.js              # Servidor Node.js ligero (puerto 3003 por defecto)
├── package.json        # Dependencias y metadatos
├── data/
│   └── profile.json    # Archivo único de identidad, enlaces y proyectos
├── public/             # Interfaz HTML, CSS (Obsidian + Porcelain) y JS
├── docs/               # Banners SVG del proyecto
└── LICENSE             # Licencia MIT
```

## Licencia

Distribuido bajo la **Licencia MIT** — consulta [LICENSE](./LICENSE).

---

<p align="center">
  <sub>Desarrollado y operado por <strong>Eduardo Parra Márquez</strong> (<a href="https://github.com/Eduardomqz21">@Eduardomqz21</a>) · <a href="https://www.lalolab.dev">www.lalolab.dev</a> · <a href="https://www.linkedin.com/in/eduardo-isaias-parra-m%C3%A1rquez-532667456">LinkedIn</a> · <a href="mailto:edy21_@outlook.com">edy21_@outlook.com</a></sub>
</p>
