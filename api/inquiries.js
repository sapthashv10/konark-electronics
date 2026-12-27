const {
  sendJson,
  setCorsHeaders,
  readJsonBody,
  normalizeIndianMobile,
  isValidIndianMobile,
  readRecords,
  appendRecord,
  makeRefId,
  showroomCache
} = require('./catalog-store');

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    setCorsHeaders(res);
    res.statusCode = 204;
    return res.end();
  }

  if (req.method === 'GET') {
    const list = readRecords('inquiries').map((item) => ({
      referenceId: item.referenceId,
      interest: item.interest,
      createdAt: item.createdAt
    }));
    return sendJson(res, 200, {
      ok: true,
      count: list.length,
      recentInquiries: list.slice(0, 10)
    });
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  try {
    const body = await readJsonBody(req);
    const name = String(body.name || '').trim().slice(0, 100);
    const mobile = normalizeIndianMobile(body.phone);
    const interest = String(body.interest || 'General Showroom Visit — Kapra').trim().slice(0, 140);
    const message = String(body.message || '').trim().slice(0, 600);

    if (name.length < 2) {
      return sendJson(res, 400, { ok: false, error: 'Please enter a valid full name (at least 2 characters).' });
    }
    if (!isValidIndianMobile(mobile)) {
      return sendJson(res, 400, { ok: false, error: 'Please enter a valid 10-digit Indian mobile number.' });
    }

    const record = appendRecord('inquiries', {
      referenceId: makeRefId('INQ'),
      name,
      mobile,
      interest,
      message,
      showroom: showroomCache.showroomName,
      createdAt: new Date().toISOString()
    });

    const waText = [
      'Hello Konark Electronics (Kapra Showroom),',
      `Ref: ${record.referenceId}`,
      `Name: ${record.name}`,
      `Mobile: +91 ${record.mobile}`,
      `Interested In: ${record.interest}`
    ];
    if (record.message) waText.push(`Note: ${record.message}`);

    return sendJson(res, 201, {
      ok: true,
      referenceId: record.referenceId,
      message: `Thank you, ${record.name}! Request ${record.referenceId} logged — our Kapra showroom specialist will call +91 ${record.mobile} shortly.`,
      whatsappUrl: `${showroomCache.whatsappUrl}?text=${encodeURIComponent(waText.join('\n'))}`,
      createdAt: record.createdAt
    });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, { ok: false, error: err.message || 'Unable to save inquiry' });
  }
};
