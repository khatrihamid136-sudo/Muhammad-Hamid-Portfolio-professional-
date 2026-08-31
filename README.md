# Muhammad Hamid — Graphic Design & Brand Identity Portfolio

A bespoke, production-ready, international graphic design portfolio website and admin management system for **Muhammad Hamid** (Graphic Designer & Brand Identity Designer).

## Key Features

- **Luxury Agency Aesthetic**: Minimalist, high-contrast dark luxury visual language with typographic hierarchy (Syne + Plus Jakarta Sans).
- **Exact 7 Portfolio Categories**:
  1. Brand Identity
  2. Social Media Design
  3. Advertising & Marketing
  4. Packaging Design
  5. Print Design
  6. YouTube & Content
  7. Web Graphics
- **In-App Case Study System**: Rich project detail viewer inside the same website (no external redirects) displaying challenges, creative directions, solutions, color palettes, tools, and deliverables.
- **Trust & Statistics**: Verified portfolio metrics (200+ Projects Completed, 40+ Happy Clients, 4.9/5 Average Rating).
- **Direct International Contact**: Functional, URL-encoded direct WhatsApp (`+92 322 0226494`) and Email (`khatrihamid136@gmail.com`) channels.
- **Admin Panel (`/admin`)**:
  - Secure local admin login (`admin123`)
  - Full CRUD management for Projects, Categories, Services, Testimonials, About, Hero, Stats, and Contact settings
  - Client-side safe image optimization with Canvas resizing
  - AI Project Analyzer powered by server-side Gemini 3.7 Flash
  - JSON Backup & Restore capabilities

## Deployment to Netlify

1. Build Command: `npm run build`
2. Publish Directory: `dist`
3. SPA Redirects: Handled automatically via `public/_redirects` (`/* /index.html 200`).
