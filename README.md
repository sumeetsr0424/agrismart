# AgriSmart — Intelligent Farming Platform

**Smart Farming. Better Harvests. Stronger Futures.**

AgriSmart is a modern React + Vite agricultural technology platform designed to support farmers with farm intelligence dashboards, safe agricultural medicine reference (AgriMed), dosage calculations, crop health analysis tools, weather & mandi tracking, soil & irrigation planning, government schemes, marketplace listings, and community collaboration.

## Tech Stack
- React 18 + Vite 6 (JavaScript)
- React Router v6
- Lucide React Icons
- Custom Responsive CSS3 (Light & Dark Mode)
- LocalStorage Persistence for demo user data

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Important Notice on Data & Safety
- Demonstration metrics, sample weather, sample market prices, and demo expert profiles are clearly labeled **DEMO DATA**.
- AgriMed records clearly separate **Verified Label / Official Source** items from **Demo / Unverified** items and never invent pesticide dosages.
- API keys and secrets must never be stored in frontend code. Configure a secure backend proxy using `.env` (`VITE_API_BASE_URL`) for live AI vision, IMD/weather, OCR, and AGMARKNET integrations.
