<p align="center">
  <img src="./docs/banner.svg" alt="LaloLab Web — Personal Hub, QR &amp; vCard" width="100%" />
</p>

<p align="center">
  <strong>English</strong> &nbsp;·&nbsp; <a href="./README.es.md">Español</a>
</p>

<p align="center">
  <a href="https://www.lalolab.dev" target="_blank">
    <img src="https://img.shields.io/badge/Live_Site-www.lalolab.dev-D4E6DC?style=flat-square&labelColor=23272D&logo=cloudflare&logoColor=FAF8F5" alt="Live: www.lalolab.dev" />
  </a>
  <img src="https://img.shields.io/badge/Runtime-Node.js_18%2B-D5E6F3?style=flat-square&labelColor=23272D&logo=nodedotjs&logoColor=FAF8F5" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/Process-PM2-DCDCF4?style=flat-square&labelColor=23272D&logo=pm2&logoColor=FAF8F5" alt="PM2" />
  <img src="https://img.shields.io/badge/License-MIT-F4E9CA?style=flat-square&labelColor=23272D" alt="MIT License" />
</p>

<p align="center">
  <strong>LaloLab Web</strong> (<code>PaginaWeb</code>) is a lightweight Node.js personal engineering hub and link directory powering <a href="https://www.lalolab.dev" target="_blank">www.lalolab.dev</a> — featuring zero-restart JSON configuration, dynamic SVG QR codes, and instant vCard downloads.
</p>

<p align="center">
  <img src="./docs/section-divider.svg" alt="" width="100%" />
</p>

## Key Features

- **Single-File Live Configuration:** All identity details, bio, stack, links, and live project cards live in `data/profile.json` and update immediately on browser refresh without restarting PM2.
- **Dual Editorial Themes & Pastel Identity:** Built-in **Warm Alabaster** (light, default) and **Warm Graphite** (dark) modes in `public/`, paired with custom minimalist pastel SVG banners (`public/assets/`).
- **Geo-Based Auto Language (`ES / EN`):** Automatically detects visitor language via Cloudflare's `CF-IPCountry` header (or `Accept-Language` fallback) and serves localized UI, SVG banners, and `.vcf` cards, plus a manual `ES / EN` navbar toggle.
- **Dynamic SVG QR Generator:** Real-time crisp vector QR code generation via `/api/qr` using `qrcode`.
- **Downloadable Digital Contact Card:** One-click `.vcf` contact card export via `/vcard.vcf`.
- **Production Self-Hosted Setup:** Runs cleanly on Linux behind **PM2** (`lalolab`) and a **Cloudflare Tunnel** (`cf-tunnel-lalolab`) with zero exposed host ports.

<p align="center">
  <img src="./docs/section-divider.svg" alt="" width="100%" />
</p>

## Endpoints

| Method | Route | Description |
| :---: | :--- | :--- |
| `GET` | `/` | Main personal hub and link directory |
| `GET` | `/api/profile` | Active JSON payload served from `data/profile.json` + detected `_locale` |
| `GET` | `/api/locale` | Detected `{ lang, country, source }` from Cloudflare `CF-IPCountry` / `Accept-Language` |
| `GET` | `/api/qr` | Dynamic SVG QR code generator |
| `GET` | `/vcard.vcf` | Direct digital contact card download (supports `?lang=es|en`) |
| `GET` | `/health` | Service health check endpoint |

<p align="center">
  <img src="./docs/section-divider.svg" alt="" width="100%" />
</p>

## Installation & Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) **18.0.0+**

### Setup

```bash
git clone https://github.com/Eduardomqz21/PaginaWeb.git
cd PaginaWeb
npm install
npm start
```

The server listens on port `3003` by default (`http://localhost:3003`).

### Production Deployment (PM2 + Cloudflare)
- **PM2 Process:** `lalolab` (`http://localhost:3003`)
- **Cloudflare Tunnel:** `cf-tunnel-lalolab` → `https://www.lalolab.dev`

<p align="center">
  <img src="./docs/section-divider.svg" alt="" width="100%" />
</p>

## Project Structure

```text
PaginaWeb/
├── app.js              # Lightweight Node.js HTTP server (default port 3003)
├── package.json        # Dependencies and metadata
├── data/
│   └── profile.json    # Single source of truth for identity, links & projects
├── public/             # Frontend assets (HTML, CSS Obsidian/Porcelain themes, JS)
├── docs/               # Project SVG banners
└── LICENSE             # MIT License
```

## License

Distributed under the **MIT License** — see [LICENSE](./LICENSE).

---

<p align="center">
  <sub>Built and operated by <strong>Eduardo Parra Márquez</strong> (<a href="https://github.com/Eduardomqz21">@Eduardomqz21</a>) · <a href="https://www.lalolab.dev">www.lalolab.dev</a> · <a href="https://www.linkedin.com/in/eduardo-isaias-parra-m%C3%A1rquez-532667456">LinkedIn</a> · <a href="mailto:edy21_@outlook.com">edy21_@outlook.com</a></sub>
</p>
