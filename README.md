# Konark Electronics — Official Authorised Samsung Dealer (Kapra, Hyderabad)

Official showcase & e-commerce web application with real-life Samsung product photography, REST API endpoints, WhatsApp checkout integration, and GitHub Pages deployment support.

## Showroom Details
- **Brand:** Konark Electronics (`Authorised Dealer for SAMSUNG ELECTRONICS INDIA PVT LTD`)
- **Managing Director:** Uradi Ravinder
- **Primary Mobile / WhatsApp:** `+91 93471 67456`
- **Store Contact Numbers:** `8885297666`, `8885371666`, `8885327666`
- **Email:** `samsungplaza@konarkelectronics.com`
- **Address:** `H NO: 244, beside Pai Electronics, Nagram X Roads, Kapra, Medchal-Malkajgiri, Telangana - 500083`
- **Google Maps:** https://share.google/8P5DQXv6u2s71U0ie

## Quick Start (Full Dynamic API + Website)
Requires **Node.js 18+** (zero external npm packages needed):

```bash
npm start
```
Then open `http://127.0.0.1:3000`.

## Run Automated API & Security Tests
```bash
npm test
```

## REST API Endpoints
### Dynamic Node / Serverless API (`server.js` & `api/*.js`)
- `GET /api/health` — Service health check and catalog count
- `GET /api/products` — All 12 flagship Samsung products (supports `?category=`, `?deals=true`, `?q=`)
- `GET /api/products/:id` — Single product details and variants
- `GET /api/showroom` — Official dealership and Kapra showroom metadata
- `GET /api/inquiries` & `POST /api/inquiries` — Showroom callback & live demo booking with reference ID
- `GET /api/orders` & `POST /api/orders` — Server-verified INR cart pricing, EMI estimate & WhatsApp quote URL

### Static JSON API (works directly on GitHub Pages)
- `GET /api/products.json`
- `GET /api/deals.json`
- `GET /api/showroom.json`

## Publishing to GitHub Pages
A ready-to-run workflow is included at `.github/workflows/deploy-pages.yml`. Once pushed to the `main` branch of a GitHub repository with **Settings → Pages → Source: GitHub Actions** enabled, GitHub automatically publishes `index.html` and the static JSON endpoints (`/api/*.json`).
