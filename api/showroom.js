const { sendJson, setCorsHeaders, showroomCache } = require('./catalog-store');

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    setCorsHeaders(res);
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }
  return sendJson(res, 200, { ok: true, showroom: showroomCache });
};
