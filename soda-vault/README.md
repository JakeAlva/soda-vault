# Vault (Private Listings)

A modern, ultra-minimal listing site with an admin control panel to add/edit/delete products and pages — **no Stripe, no checkout, no database**.

## Features
- Public: Home, Inventory (search + filters), Product detail pages, simple content pages.
- Admin: Login, Products CRUD (with optional image upload), Pages CRUD.
- Storage: JSON files in `/data` (products + pages).
- Images: Put images in `/public/uploads` (or upload from admin on a Node server).

## Quick start
1. Install deps:
   ```bash
   npm install
   ```
2. Create `.env.local` from `.env.example` and fill values:
   ```bash
   cp .env.example .env.local
   ```
3. Run:
   ```bash
   npm run dev
   ```
4. Visit:
   - Site: http://localhost:3000
   - Admin: http://localhost:3000/admin

## Deploy notes (important)
This project **writes to the filesystem** (JSON + uploads). Many serverless hosts (like Vercel) do **not** support persistent writes.
If you want the admin to edit products on a deployed site, deploy to a Node host with a persistent disk (e.g., VPS, Render with disk, Railway with volume, Fly.io volume, etc.).

If you deploy to a purely serverless environment, you can still:
- Manage listings by editing `data/products.json` in GitHub, and redeploying automatically.

## Data model
- Products: `data/products.json`
- Pages: `data/pages.json`

## Contact buttons
Set one of these:
- `NEXT_PUBLIC_CONTACT_TEXT` (phone number; opens SMS)
- `NEXT_PUBLIC_CONTACT_FB` (messenger link; used if present)
