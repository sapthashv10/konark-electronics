const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const API_DIR = __dirname;
const ROOT_DIR = path.resolve(API_DIR, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');

const productsCache = JSON.parse(fs.readFileSync(path.join(API_DIR, 'products.json'), 'utf8'));
const showroomCache = JSON.parse(fs.readFileSync(path.join(API_DIR, 'showroom.json'), 'utf8'));

/* In-memory fallback store for read-only serverless environments */
const memoryRecords = {
  inquiries: [],
  orders: []
};

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function normalizeIndianMobile(input) {
  const digits = String(input || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

function isValidIndianMobile(tenDigits) {
  return /^[6-9]\d{9}$/.test(tenDigits);
}

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(res, statusCode, payload) {
  setCorsHeaders(res);
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload, null, 2));
}

function readJsonBody(req, maxBytes = 65536) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(Object.assign(new Error('Request payload too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error('Invalid JSON body'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function readRecords(collection) {
  const filePath = path.join(DATA_DIR, `${collection}.json`);
  try {
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* Fall back to memory store */
  }
  return memoryRecords[collection] || [];
}

function appendRecord(collection, record) {
  const list = readRecords(collection);
  const updated = [record, ...list].slice(0, 250);
  memoryRecords[collection] = updated;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(path.join(DATA_DIR, `${collection}.json`), JSON.stringify(updated, null, 2), 'utf8');
  } catch {
    /* Serverless read-only filesystem fallback keeps data in memoryRecords */
  }
  return record;
}

function makeRefId(prefix) {
  return `KE-${prefix}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

function getProducts(query = {}) {
  let items = productsCache.slice();
  if (query.category && query.category !== 'All') {
    if (query.category === 'Hot Deals') {
      items = items.filter((p) => p.isDeal);
    } else {
      items = items.filter((p) => p.category.toLowerCase() === String(query.category).toLowerCase());
    }
  }
  if (query.deals === 'true' || query.deals === '1') {
    items = items.filter((p) => p.isDeal);
  }
  if (query.q) {
    const q = String(query.q).trim().toLowerCase();
    items = items.filter((p) => {
      const haystack = [
        p.name,
        p.category,
        p.badge,
        p.summary,
        p.specs.display,
        p.specs.processor,
        p.specs.feature
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }
  return items;
}

function getProductById(id) {
  return productsCache.find((p) => p.id === id) || null;
}

function computeVerifiedOrder(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return { error: 'At least one cart item is required.' };
  }
  if (rawItems.length > 25) {
    return { error: 'Cart exceeds maximum allowed items (25).' };
  }

  const verifiedItems = [];
  let subtotal = 0;

  for (const raw of rawItems) {
    const product = getProductById(raw && raw.id);
    if (!product) {
      return { error: `Unknown product id: ${raw && raw.id}` };
    }
    const qty = Math.floor(Number(raw.qty));
    if (!Number.isFinite(qty) || qty < 1 || qty > 20) {
      return { error: `Invalid quantity for ${product.name}` };
    }

    const requestedLabel = String(raw.variantLabel || '');
    const matchedVariant = product.variants.find((v) => v.label === requestedLabel) || product.variants[0];
    const lineTotal = matchedVariant.price * qty;
    subtotal += lineTotal;

    verifiedItems.push({
      id: product.id,
      name: product.name,
      variantLabel: matchedVariant.label,
      unitPrice: matchedVariant.price,
      qty,
      lineTotal
    });
  }

  return {
    items: verifiedItems,
    subtotal,
    formattedSubtotal: formatINR(subtotal),
    estimatedMonthlyEmi: Math.round(subtotal / 24)
  };
}

function buildWhatsappUrl(message) {
  const phone = showroomCache.whatsappNumber || '919347167456';
  if (message) {
    return `https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;
  }
  return `https://api.whatsapp.com/send/?phone=${phone}&text&type=phone_number&app_absent=0`;
}

module.exports = {
  ROOT_DIR,
  showroomCache,
  formatINR,
  buildWhatsappUrl,
  normalizeIndianMobile,
  isValidIndianMobile,
  setCorsHeaders,
  sendJson,
  readJsonBody,
  readRecords,
  appendRecord,
  makeRefId,
  getProducts,
  getProductById,
  computeVerifiedOrder
};
