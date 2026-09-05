# Artisan Rugs & Custom Merch — Print-on-Demand (POD) E-Commerce Platform

A modern, serverless Print-on-Demand (POD) e-commerce web application specializing in custom-printed area rugs, runner kilims, ceramic mugs, entrance doormats, canvas art, and throw pillows.

🌐 **Live Production:** [https://custom-rugs.vercel.app](https://custom-rugs.vercel.app)

## 🌟 Key Features
- **Interactive Live Mockup Studio:**
  - Dynamic product switcher (Rugs, Mugs, Doormats, Canvas, Pillows).
  - High-res photo upload with drag-and-drop.
  - Live 3D & realistic texture rendering (ceramic curvature & specular gloss for mugs, woven fabric & fringes for rugs, coir fiber & rubber bevels for doormats).
  - Interactive transform tools (zoom, 360° rotation, pan, custom inscription text, filter presets).
- **Serverless "Pay-As-You-Grow" Architecture:**
  - ₺0 fixed server cost at idle; scales on demand.
  - Next.js 15 (App Router, Server Actions) on Vercel Edge.
  - Supabase backend (PostgreSQL with RLS, Auth, and Storage).
- **Enterprise Structured Logging:**
  - JSON-formatted logs with correlation IDs, timestamps, log levels (`INFO`, `WARN`, `ERROR`, `SECURITY`, `AUDIT`), execution durations, and automatic masking of sensitive credentials.
- **Full E-Commerce & Production Workflow:**
  - Dynamic pricing engine with bulk discounts and free shipping calculation.
  - Slide-over cart drawer and streamlined checkout.
  - Live order tracking with visual progress milestones (`Order Received` -> `Print Prep` -> `In Production` -> `Shipped` -> `Delivered`).
  - **Workshop Fulfillment Hub (Atölye Paneli):** One-click download of 300 DPI print-ready artwork, order status progression, and tracking carrier management.
- **Legal & Security Suite (Madde 11):**
  - KVKK Clarification Text, Privacy Policy, Distance Sales Agreement (Mesafeli Satış Sözleşmesi), and Terms of Service.
  - Cookie consent banner and strict security headers (`X-Frame-Options`, `nosniff`, `CSP`).

## 🛠️ Tech Stack
- **Framework:** Next.js 15 (React 19, App Router)
- **Database & Auth:** Supabase (PostgreSQL, Row-Level Security, Auth, Storage)
- **Styling:** Tailwind CSS, Lucide Icons
- **Logging:** Structured JSON Logger (`src/lib/logger.ts`)
- **Testing:** Node.js Native Test Runner (`node --test`)

## 🚀 Getting Started
```bash
# Install dependencies
npm install

# Run unit tests
npm test

# Run local development server
npm run dev

# Production build
npm run build
```

## ⚖️ License & Authorship
Created by 11hopem (11 Hopem Software Ltd. Şti.) <umutocgdr@gmail.com>  
Copyright (c) 2026 11hopem. All rights reserved.
