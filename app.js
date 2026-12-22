const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const QRCode = require('qrcode');

const PORT = Number(process.env.PORT || 3003);
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const PROFILE_PATH = path.join(__dirname, 'data', 'profile.json');

function computeAssetVersion() {
  try {
    const mtimes = ['styles.css', 'app.js', 'index.html', 'favicon.svg'].map((file) => {
      const full = path.join(PUBLIC_DIR, file);
      return fs.existsSync(full) ? Math.floor(fs.statSync(full).mtimeMs) : 0;
    });
    const maxMtime = Math.max(...mtimes, 0);
    return maxMtime > 0 ? maxMtime.toString(36) : Date.now().toString(36);
  } catch {
    return Date.now().toString(36);
  }
}

const ASSET_VERSION = computeAssetVersion();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.vcf': 'text/vcard; charset=utf-8'
};

function setSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
}

function readProfile() {
  const raw = fs.readFileSync(PROFILE_PATH, 'utf8');
  return JSON.parse(raw);
}

const SPANISH_COUNTRIES = new Set([
  'MX', 'ES', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU',
  'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'GQ'
]);

function pickLangText(val, lang) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object') {
    return val[lang] || val.es || val.en || '';
  }
  return String(val);
}

function detectRequestLocale(req, parsedUrl) {
  const rawCountry =
    req.headers['cf-ipcountry'] ||
    req.headers['x-country-code'] ||
    req.headers['x-vercel-ip-country'] ||
    '';
  const country = String(rawCountry).trim().toUpperCase();
  const validCountry = /^[A-Z]{2}$/.test(country) && country !== 'XX' && country !== 'T1' ? country : null;

  const queryLang = parsedUrl && parsedUrl.searchParams ? parsedUrl.searchParams.get('lang') : null;
  if (queryLang === 'es' || queryLang === 'en') {
    return { lang: queryLang, country: validCountry, source: 'query' };
  }

  if (validCountry) {
    return {
      lang: SPANISH_COUNTRIES.has(validCountry) ? 'es' : 'en',
      country: validCountry,
      source: 'geo'
    };
  }

  const acceptLang = String(req.headers['accept-language'] || '').toLowerCase();
  if (acceptLang) {
    const primary = acceptLang.split(',')[0].trim();
    if (primary.startsWith('es')) {
      return { lang: 'es', country: null, source: 'accept-language' };
    }
    if (primary) {
      return { lang: 'en', country: null, source: 'accept-language' };
    }
  }

  return { lang: 'es', country: null, source: 'default' };
}

function escapeVCard(val) {
  return String(val || '')
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function buildVCard(profile, lang = 'es') {
  const id = profile.identity || {};
  const contact = profile.contact || {};
  const brand = profile.brand || {};
  const linkedinLink = (profile.links || []).find(
    (item) => item && item.id === 'linkedin' && item.visible !== false && item.url
  );
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCard(id.fullName || brand.name || 'LaloLab')}`,
    `ORG:${escapeVCard(brand.name || 'LaloLab')}`,
    `TITLE:${escapeVCard(pickLangText(id.role, lang))}`,
    contact.email ? `EMAIL;TYPE=INTERNET,WORK:${escapeVCard(contact.email)}` : null,
    contact.phone ? `TEL;TYPE=CELL:${escapeVCard(contact.phone)}` : null,
    brand.url ? `URL:${escapeVCard(brand.url)}` : null,
    linkedinLink ? `URL;TYPE=LinkedIn:${escapeVCard(linkedinLink.url)}` : null,
    linkedinLink ? `X-SOCIALPROFILE;TYPE=linkedin:${escapeVCard(linkedinLink.url)}` : null,
    id.location ? `ADR;TYPE=WORK:;;${escapeVCard(pickLangText(id.location, lang))};;;;` : null,
    id.headline ? `NOTE:${escapeVCard(pickLangText(id.headline, lang))}` : null,
    'END:VCARD'
  ].filter(Boolean);
  return lines.join('\r\n') + '\r\n';
}

function sendCompressed(req, res, statusCode, contentType, bodyBuffer, cacheControl) {
  setSecurityHeaders(res);
  res.setHeader('Content-Type', contentType);
  if (cacheControl) {
    res.setHeader('Cache-Control', cacheControl);
  }
  if (req.method === 'HEAD') {
    res.writeHead(statusCode);
    res.end();
    return;
  }
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (acceptEncoding.includes('gzip') && bodyBuffer.length > 1024) {
    zlib.gzip(bodyBuffer, (err, compressed) => {
      if (err) {
        res.writeHead(statusCode);
        res.end(bodyBuffer);
        return;
      }
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
      res.writeHead(statusCode);
      res.end(compressed);
    });
    return;
  }
  res.writeHead(statusCode);
  res.end(bodyBuffer);
}

function isAllowedQrTarget(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'lalolab.dev' ||
      host.endsWith('.lalolab.dev') ||
      host === 'localhost' ||
      host === '127.0.0.1'
    ) {
      return true;
    }
    if (host === 'github.com' && parsed.pathname.toLowerCase().startsWith('/eduardomqz21')) {
      return true;
    }
    if (host === 'www.linkedin.com' && parsed.pathname.toLowerCase().startsWith('/in/eduardo-isaias-parra-m')) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let pathname;
  try {
    pathname = decodeURIComponent(parsedUrl.pathname);
  } catch {
    sendCompressed(
      req,
      res,
      400,
      'application/json; charset=utf-8',
      Buffer.from(JSON.stringify({ error: 'Bad Request' })),
      'no-cache'
    );
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendCompressed(
      req,
      res,
      405,
      'application/json; charset=utf-8',
      Buffer.from(JSON.stringify({ error: 'Method Not Allowed' })),
      'no-cache'
    );
    return;
  }

  if (pathname === '/health') {
    const payload = Buffer.from(
      JSON.stringify({
        status: 'ok',
        service: 'lalolab',
        port: PORT,
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString()
      })
    );
    sendCompressed(req, res, 200, 'application/json; charset=utf-8', payload, 'no-cache');
    return;
  }

  if (pathname === '/api/locale') {
    const locale = detectRequestLocale(req, parsedUrl);
    res.setHeader('Vary', 'CF-IPCountry, Accept-Language');
    sendCompressed(req, res, 200, 'application/json; charset=utf-8', Buffer.from(JSON.stringify(locale)), 'no-cache');
    return;
  }

  if (pathname === '/api/profile') {
    try {
      const profile = readProfile();
      profile._locale = detectRequestLocale(req, parsedUrl);
      const payload = Buffer.from(JSON.stringify(profile));
      res.setHeader('Vary', 'CF-IPCountry, Accept-Language');
      sendCompressed(req, res, 200, 'application/json; charset=utf-8', payload, 'no-cache');
    } catch (err) {
      const payload = Buffer.from(JSON.stringify({ error: 'No se pudo cargar profile.json', detail: err.message }));
      sendCompressed(req, res, 500, 'application/json; charset=utf-8', payload, 'no-cache');
    }
    return;
  }

  if (pathname === '/api/qr') {
    try {
      const profile = readProfile();
      const requested = parsedUrl.searchParams.get('url');
      const fallbackUrl =
        profile.brand?.url ||
        `${req.headers['x-forwarded-proto'] || 'http'}://${req.headers.host || 'localhost'}`;
      let targetUrl = fallbackUrl;
      if (requested && requested.length <= 300 && isAllowedQrTarget(requested)) {
        targetUrl = requested;
      }
      QRCode.toString(targetUrl, {
        type: 'svg',
        margin: 1,
        width: 240,
        errorCorrectionLevel: 'M',
        color: { dark: '#0b0e14', light: '#ffffff' }
      })
        .then((svg) => {
          sendCompressed(req, res, 200, 'image/svg+xml; charset=utf-8', Buffer.from(svg, 'utf8'), 'public, max-age=300');
        })
        .catch(() => {
          sendCompressed(req, res, 500, 'text/plain; charset=utf-8', Buffer.from('Error generando QR'), 'no-cache');
        });
    } catch (err) {
      sendCompressed(req, res, 500, 'text/plain; charset=utf-8', Buffer.from('Error generando QR'), 'no-cache');
    }
    return;
  }

  if (pathname === '/vcard.vcf') {
    try {
      const profile = readProfile();
      const locale = detectRequestLocale(req, parsedUrl);
      const vcf = buildVCard(profile, locale.lang);
      const safeName = (profile.brand?.slug || 'contacto').replace(/[^a-zA-Z0-9_-]/g, '');
      res.setHeader('Vary', 'CF-IPCountry, Accept-Language');
      res.setHeader('Content-Disposition', `attachment; filename="${safeName}.vcf"`);
      sendCompressed(req, res, 200, 'text/vcard; charset=utf-8', Buffer.from(vcf, 'utf8'), 'no-cache');
    } catch (err) {
      sendCompressed(req, res, 500, 'text/plain; charset=utf-8', Buffer.from('Error generando vCard'), 'no-cache');
    }
    return;
  }

  if (pathname.startsWith('/api/')) {
    sendCompressed(
      req,
      res,
      404,
      'application/json; charset=utf-8',
      Buffer.from(JSON.stringify({ error: 'Not Found' })),
      'no-cache'
    );
    return;
  }

  const relativePath = pathname === '/' ? '/index.html' : pathname;
  const resolvedPath = path.normalize(path.join(PUBLIC_DIR, relativePath));
  const relPath = path.relative(PUBLIC_DIR, resolvedPath);

  if (relPath.startsWith('..') || path.isAbsolute(relPath)) {
    sendCompressed(req, res, 403, 'text/plain; charset=utf-8', Buffer.from('Forbidden'), 'no-cache');
    return;
  }

  fs.stat(resolvedPath, (err, stats) => {
    const targetFile = !err && stats.isFile() ? resolvedPath : path.join(PUBLIC_DIR, 'index.html');
    const ext = path.extname(targetFile).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const isHtml = ext === '.html';
    const hasVersionQuery = parsedUrl.searchParams.has('v');
    const cacheControl = isHtml
      ? 'no-cache, no-store, must-revalidate'
      : hasVersionQuery
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=300, must-revalidate';

    fs.readFile(targetFile, (readErr, data) => {
      if (readErr) {
        sendCompressed(req, res, 500, 'text/plain; charset=utf-8', Buffer.from('Internal Server Error'), 'no-cache');
        return;
      }
      const payload = isHtml
        ? Buffer.from(data.toString('utf8').replace(/__ASSET_V__/g, ASSET_VERSION), 'utf8')
        : data;
      if (req.method === 'HEAD') {
        setSecurityHeaders(res);
        res.setHeader('Content-Type', contentType);
        res.setHeader('Cache-Control', cacheControl);
        res.writeHead(200);
        res.end();
        return;
      }
      sendCompressed(req, res, 200, contentType, payload, cacheControl);
    });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`[LaloLab] Servidor ejecutándose en http://${HOST}:${PORT}`);
});
