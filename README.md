# Konark Electronics — Samsung Digital Plaza (Kapra, Hyderabad)

Official digital showroom & e-commerce web application built with **React 19, Vite, Tailwind CSS, Framer Motion, and Lucide Icons**, paired with a zero-dependency Node.js REST API and automated GitHub Pages deployment.

## Business & Showroom Information
- **Business Name:** Konark Electronics
- **Authorization:** Authorised Dealer for SAMSUNG ELECTRONICS INDIA PVT LTD
- **Managing Director:** Uradi Ravinder
- **Address:** H NO: 244, beside Pai Electronics, Nagram X Roads, Kapra, Medchal-Malkajgiri, Telangana – 500083
- **Primary Mobile / WhatsApp:** `+91 93471 67456`
- **Store Contacts:** `8885297666`, `8885371666`, `8885327666`
- **Email:** `samsungplaza@konarkelectronics.com`
- **Opening Hours:** `10:00 AM – 9:30 PM, Daily`
- **Google Maps:** https://share.google/8P5DQXv6u2s71U0ie

## Development & Production Scripts
```bash
# Install dependencies
npm install

# Run Vite dev server (proxies /api/* to Node server on port 3000)
npm run dev

# Build optimized static production bundle into dist/
npm run build

# Start production Node.js HTTP + REST API server serving dist/
npm start

# Run automated REST API & security test suite
npm test
```

## Live REST API & GitHub Pages
- **Dynamic Endpoints:** `GET /api/health`, `GET /api/products`, `GET /api/products/:id`, `GET /api/showroom`, `GET/POST /api/inquiries`, `GET/POST /api/orders`
- **Static JSON Endpoints (GitHub Pages):** `./api/products.json`, `./api/deals.json`, `./api/showroom.json`
- **GitHub Actions CI/CD:** `.github/workflows/deploy-pages.yml` builds `dist/` via `npm ci && npm run build` and deploys directly to GitHub Pages.
