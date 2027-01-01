# LARZ Fashion World

A complete demo e-commerce website for **LARZ Fashion World**, a women's modest ethnic and casual fashion brand.

> **Demo Notice:** This is a front-end demonstration store with local mock data and `localStorage` persistence. No real orders, payments, or backend APIs are used.

## Tech Stack
- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** (`Cormorant Garamond` serif headings & `Montserrat` body)
- **Lucide React** icons
- **Zero-config Vercel deployment** (no environment variables or database required)

## Features
- **Home Page**: Desktop palace courtyard hero, 4-slide mobile boutique hero carousel with dots, gold-bordered strip, 9 category tiles, New Arrivals, Best Sellers, festive banner, brand highlights, testimonials, newsletter, and footer.
- **Catalog & Filters**: 45 modest products in ₹ across 9 categories with category, price, size, colour, fabric, search, and sorting.
- **Product Detail**: Multi-image gallery, size & colour selectors, interactive Size Guide modal, wishlist toggle, and related products.
- **Bag & Checkout**: Slide-over Cart Drawer + `/cart` page with `LARZ10` (10% off) promo code, `/checkout` with address, delivery options, and simulated UPI/Card/COD payment, `/order-success`, and `/track-order`.
- **Account & Admin Demo**: Local login/signup & My Orders at `/account`, plus `/admin` with sales summary, orders list, and catalog table.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Push to GitHub

```bash
git init
git add .
git commit -m "feat: build LARZ Fashion World demo e-commerce store"
git branch -M main
git remote add origin https://github.com/<your-username>/larz-fashion-world.git
git push -u origin main
```

## Deploy on Vercel (Zero Configuration)

1. Go to [https://vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import your `larz-fashion-world` repository.
3. Leave all build settings as default (`Framework Preset: Next.js`, `Build Command: next build`).
4. Click **Deploy**. Your site will be live in under a minute with zero environment variables required.
