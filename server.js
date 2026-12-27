const http = require('http');
const fs = require('fs');
const path = require('path');

const healthHandler = require('./api/health');
const productsHandler = require('./api/products');
const showroomHandler = require('./api/showroom');
const inquiriesHandler = require('./api/inquiries');
const ordersHandler = require('./api/orders');
const { ROOT_DIR, sendJson } = require('./api/catalog-store');

const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

const BLOCKED_STATIC_PATHS = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/vite.config.mjs',
  '/api/catalog-store.js',
  '/api/health.js',
  '/api/products.js',
  '/api/showroom.js',
  '/api/inquiries.js',
  '/api/orders.js'
]);

function resolveStaticAsset(targetRel) {
  const staticBases = [];
  if (fs.existsSync(DIST_DIR)) staticBases.push(DIST_DIR);
  if (fs.existsSync(PUBLIC_DIR)) staticBases.push(PUBLIC_DIR);
  staticBases.push(ROOT_DIR);

  for (const baseDir of staticBases) {
    const resolved = path.resolve(baseDir, '.' + targetRel);
    if (resolved !== baseDir && !resolved.startsWith(baseDir + path.sep)) {
      return { forbidden: true };
    }
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      return { filePath: resolved };
    }
  }
  return { notFound: true };
}

function serveStaticFile(req, res, pathname) {
  let targetRel = pathname === '/' ? '/index.html' : pathname;
  try {
    targetRel = decodeURIComponent(targetRel);
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Malformed URL' });
  }

  if (
    BLOCKED_STATIC_PATHS.has(targetRel) ||
    targetRel.startsWith('/data/') ||
    targetRel.startsWith('/tests/') ||
    targetRel.startsWith('/src/') ||
    targetRel.startsWith('/node_modules/') ||
    targetRel.startsWith('/.git')
  ) {
    return sendJson(res, 403, { ok: false, error: 'Forbidden' });
  }

  const lookup = resolveStaticAsset(targetRel);
  if (lookup.forbidden) {
    return sendJson(res, 403, { ok: false, error: 'Access denied' });
  }
  if (!lookup.filePath) {
    return sendJson(res, 404, { ok: false, error: 'Resource not found' });
  }

  const ext = path.extname(lookup.filePath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
  fs.createReadStream(lookup.filePath).pipe(res);
}

function createAppServer() {
  return http.createServer(async (req, res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = parsedUrl.pathname;

    if (pathname === '/api/health') return healthHandler(req, res);
    if (pathname === '/api/showroom') return showroomHandler(req, res);
    if (pathname === '/api/inquiries') return inquiriesHandler(req, res);
    if (pathname === '/api/orders') return ordersHandler(req, res);
    if (pathname === '/api/products' || pathname.startsWith('/api/products/')) {
      return productsHandler(req, res);
    }

    return serveStaticFile(req, res, pathname);
  });
}

if (require.main === module) {
  const server = createAppServer();
  server.listen(PORT, HOST, () => {
    console.log(`Konark Electronics server listening at http://${HOST}:${PORT}`);
  });
  process.on('SIGINT', () => server.close(() => process.exit(0)));
  process.on('SIGTERM', () => server.close(() => process.exit(0)));
}

module.exports = { createAppServer };
