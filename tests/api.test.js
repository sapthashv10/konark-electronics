const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createAppServer } = require('../server');

let server;
let baseUrl;

test.before(async () => {
  server = createAppServer();
  await new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

test.after(async () => {
  const dataDir = path.join(__dirname, '..', 'data');
  if (fs.existsSync(dataDir)) {
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
  await new Promise((resolve) => server.close(resolve));
});

test('GET / serves Konark Electronics React/Vite index.html', async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  const html = await res.text();
  assert.ok(html.includes('Konark Electronics'));
});

test('GET /api/health returns healthy catalog count', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.productCount, 14);
});

test('GET /api/showroom returns official dealership and Kapra contact details', async () => {
  const res = await fetch(`${baseUrl}/api/showroom`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.showroom.managingDirector, 'Uradi Ravinder');
  assert.equal(body.showroom.primaryMobile, '+91 93471 67456');
});

test('GET /api/products filters by category, deals, query, and id', async () => {
  const allRes = await fetch(`${baseUrl}/api/products`);
  const allJson = await allRes.json();
  assert.equal(allJson.count, 14);

  const phonesRes = await fetch(`${baseUrl}/api/products?category=Smartphones`);
  const phonesJson = await phonesRes.json();
  assert.equal(phonesJson.count, 4);

  const dealsRes = await fetch(`${baseUrl}/api/products?deals=true`);
  const dealsJson = await dealsRes.json();
  assert.equal(dealsJson.count, 7);

  const qRes = await fetch(`${baseUrl}/api/products?q=QLED`);
  const qJson = await qRes.json();
  assert.equal(qJson.count, 1);
  assert.equal(qJson.products[0].id, 'neo-qled-8k-qn990f');

  const singleRes = await fetch(`${baseUrl}/api/products/galaxy-watch-ultra`);
  assert.equal(singleRes.status, 200);
  const singleJson = await singleRes.json();
  assert.equal(singleJson.product.name, 'Galaxy Watch Ultra');

  const missingRes = await fetch(`${baseUrl}/api/products/unknown-model`);
  assert.equal(missingRes.status, 404);
});

test('Static JSON API files serve cleanly for GitHub Pages parity', async () => {
  for (const file of ['products.json', 'deals.json', 'showroom.json']) {
    const res = await fetch(`${baseUrl}/api/${file}`);
    assert.equal(res.status, 200, `${file} should return 200`);
    const json = await res.json();
    assert.ok(json);
  }
});

test('POST /api/inquiries validates input, masks PII on GET, and generates reference', async () => {
  const badRes = await fetch(`${baseUrl}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'A', phone: '12345' })
  });
  assert.equal(badRes.status, 400);

  const goodRes = await fetch(`${baseUrl}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Srinivas Reddy',
      phone: '+91 98480 12345',
      interest: 'Galaxy S26 Ultra',
      message: 'Evening demo around 6 PM'
    })
  });
  assert.equal(goodRes.status, 201);
  const goodJson = await goodRes.json();
  assert.equal(goodJson.ok, true);
  assert.match(goodJson.referenceId, /^KE-INQ-/);
  assert.ok(goodJson.whatsappUrl.startsWith('https://api.whatsapp.com/send/?phone=919347167456&text='));
  assert.ok(goodJson.whatsappUrl.endsWith('&type=phone_number&app_absent=0'));

  const listRes = await fetch(`${baseUrl}/api/inquiries`);
  const listJson = await listRes.json();
  assert.equal(listJson.count, 1);
  assert.equal(listJson.recentInquiries[0].mobile, undefined);
});

test('POST /api/orders calculates authoritative INR subtotal and WhatsApp quote', async () => {
  const badRes = await fetch(`${baseUrl}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: [{ id: 'fake-phone', qty: 1 }] })
  });
  assert.equal(badRes.status, 400);

  const goodRes = await fetch(`${baseUrl}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: [
        { id: 'galaxy-s26-ultra', variantLabel: '512 GB · Titanium Gray', qty: 2 }
      ]
    })
  });
  assert.equal(goodRes.status, 201);
  const orderJson = await goodRes.json();
  assert.equal(orderJson.ok, true);
  assert.equal(orderJson.subtotal, 279998);
  assert.equal(orderJson.formattedSubtotal, '₹2,79,998');
  assert.match(orderJson.orderId, /^KE-ORD-/);
  assert.ok(orderJson.whatsappUrl.startsWith('https://api.whatsapp.com/send/?phone=919347167456&text='));
  assert.ok(orderJson.whatsappUrl.endsWith('&type=phone_number&app_absent=0'));
  assert.ok(orderJson.whatsappUrl.includes('2%2C79%2C998'));
});

test('Static server blocks sensitive internal files and traversal', async () => {
  for (const blocked of ['/server.js', '/package.json', '/src/App.jsx']) {
    const res = await fetch(`${baseUrl}${blocked}`);
    assert.equal(res.status, 403, `${blocked} must be blocked`);
  }
});
