const { sendJson, setCorsHeaders, getProducts, getProductById } = require('./catalog-store');

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    setCorsHeaders(res);
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  const parsedUrl = new URL(req.url, 'http://localhost');
  const query = Object.fromEntries(parsedUrl.searchParams.entries());
  const pathParts = parsedUrl.pathname.replace(/^\/+|\/+$/g, '').split('/');
  const pathId = pathParts.length === 3 && pathParts[0] === 'api' && pathParts[1] === 'products'
    ? pathParts[2]
    : query.id;

  if (pathId) {
    const product = getProductById(pathId);
    if (!product) {
      return sendJson(res, 404, { ok: false, error: 'Product not found' });
    }
    return sendJson(res, 200, { ok: true, product });
  }

  const items = getProducts(query);
  return sendJson(res, 200, {
    ok: true,
    count: items.length,
    products: items
  });
};
