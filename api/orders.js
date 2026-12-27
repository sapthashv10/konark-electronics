const {
  sendJson,
  setCorsHeaders,
  readJsonBody,
  computeVerifiedOrder,
  formatINR,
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
    const list = readRecords('orders').map((ord) => ({
      orderId: ord.orderId,
      itemCount: ord.items.reduce((sum, it) => sum + it.qty, 0),
      formattedSubtotal: ord.formattedSubtotal,
      createdAt: ord.createdAt
    }));
    return sendJson(res, 200, {
      ok: true,
      count: list.length,
      recentOrders: list.slice(0, 10)
    });
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  try {
    const body = await readJsonBody(req);
    const verified = computeVerifiedOrder(body.items);
    if (verified.error) {
      return sendJson(res, 400, { ok: false, error: verified.error });
    }

    const orderId = makeRefId('ORD');
    const record = appendRecord('orders', {
      orderId,
      items: verified.items,
      subtotal: verified.subtotal,
      formattedSubtotal: verified.formattedSubtotal,
      estimatedMonthlyEmi: verified.estimatedMonthlyEmi,
      createdAt: new Date().toISOString()
    });

    const lines = [
      'Hello Konark Electronics (Samsung Plaza, Kapra),',
      `Order Inquiry Ref: ${orderId}`,
      'I would like to confirm availability, showroom offers & EMI options for:',
      ''
    ];
    verified.items.forEach((item, idx) => {
      lines.push(`${idx + 1}. ${item.name} (${item.variantLabel}) × ${item.qty} = ${formatINR(item.lineTotal)} [${formatINR(item.unitPrice)}/unit]`);
    });
    lines.push('');
    lines.push(`Verified Subtotal: ${verified.formattedSubtotal}`);
    lines.push('Showroom: Nagram X Roads, Kapra - 500083');

    return sendJson(res, 201, {
      ok: true,
      orderId: record.orderId,
      items: record.items,
      subtotal: record.subtotal,
      formattedSubtotal: record.formattedSubtotal,
      estimatedMonthlyEmi: record.estimatedMonthlyEmi,
      whatsappUrl: `${showroomCache.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`,
      createdAt: record.createdAt
    });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, { ok: false, error: err.message || 'Unable to process order inquiry' });
  }
};
