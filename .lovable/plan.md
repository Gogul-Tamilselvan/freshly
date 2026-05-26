# Premium Grocery Marketplace — Build Plan

A fresh, modern grocery eCommerce site inspired by the reference but with a unique premium identity. Single-brand "Freshly" experience built mobile-first with the full marketplace UI on display.

## Brand & Design System

- **Name:** Freshly Market
- **Palette (oklch tokens in `src/styles.css`):**
  - `--primary` fresh green (~oklch(0.72 0.18 145))
  - `--primary-glow` lime (~oklch(0.85 0.20 130))
  - `--accent` soft purple (~oklch(0.72 0.13 305))
  - `--secondary` warm orange (~oklch(0.78 0.16 55))
  - `--highlight` soft yellow, `--muted` light gray, white background
  - Gradient tokens for promo banners (green→lime, purple→pink, orange→yellow)
  - Shadow tokens: `--shadow-soft`, `--shadow-card`, `--shadow-float`
- **Typography:** Inter (400/500/600/700/800) loaded via `<link>` in `__root.tsx`; bold friendly headings, clean body.
- **Radii:** generous (xl/2xl) for cards, pills for buttons & search.
- All components consume semantic tokens — no hardcoded colors.

## Route Architecture

Single-page marketing/home experience is the focus, with stub routes for nav integrity and SEO:

```
src/routes/
  __root.tsx          (Inter font, base meta, providers)
  index.tsx           (full homepage — all 15 sections)
  shop.tsx            (product grid stub w/ filters sidebar)
  categories.tsx      (category grid stub)
  deals.tsx           (deals/flash sale stub)
  vendors.tsx         (top sellers stub)
  blog.tsx            (blog stub)
  contact.tsx         (contact stub)
```

Each route gets unique `head()` metadata (title, description, og:title, og:description).

## Component Breakdown

Reusable components under `src/components/`:

- **layout/**: `TopAnnouncementBar`, `MainHeader` (logo + category dropdown + search + wishlist/compare/cart/account), `MegaNav` (with weekly discount badge & hotline card), `MobileBottomNav` (sticky), `Footer`
- **home/**: `CategoryIconsRail`, `HeroBannerGrid` (1 large + 3 promo cards), `FeaturedProducts`, `SidebarPromos` (deal-of-day + flash sale w/ countdown), `TopSellers`, `FlashDealsBanner` (countdown), `TrendingSlider`, `AppPromo`, `WhyShopWithUs`, `Testimonials`, `Newsletter`
- **product/**: `ProductCard` (image, badges, rating, price, discount, qty selector, wishlist/compare/quick-view floating actions, add-to-cart), `QuickViewModal`, `CartPreviewDropdown`, `CountdownTimer`
- **ui/**: leverage existing shadcn (`button`, `card`, `dialog`, `dropdown-menu`, `sheet`, `badge`, `input`, `carousel`).

## Visual UI Functionalities (presented, not wired to backend)

Add-to-cart toast, wishlist toggle, compare toggle, quick view dialog, cart dropdown w/ items + subtotal, delivery location pill in top bar, search input w/ autocomplete suggestions panel, product filter chips, ratings stars, discount badges, stock pills, coupon strip, qty steppers, flash-sale countdown timers, vendor cards w/ ratings.

## Hero & Promo Imagery

Generate ~6–8 polished product/lifestyle images via `imagegen` (fast tier, JPG, into `src/assets/`):
- Hero: fresh organic produce composition
- Promo cards: baby products, snacks, household, dairy
- Category icons: use Lucide icons over soft colored circles (no image gen needed)
- Vendor avatars: 4 small portraits
- Product card images: 8–10 grocery items (vegetables, fruits, drinks, snacks, dairy)
- App promo: phone mockup with grocery app screen

## Interactions & Motion

Framer-motion for: hero entrance, product card hover lift + image zoom, floating action reveal on hover, marquee on announcement bar, carousel transitions on trending/testimonials, countdown tick. Smooth, restrained — premium feel.

## Responsive

- Mobile-first; sticky bottom nav (Home/Shop/Search/Wishlist/Cart) on `<md`
- Floating cart FAB on mobile
- Swipeable horizontal scrollers for categories & trending (snap-x)
- Header collapses into hamburger sheet
- Hero grid stacks; product grids 2-col mobile → 4–5-col desktop

## SEO

Per-route unique meta; semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>` w/ headings, `<footer>`); single H1 per page; descriptive `alt` on every image; lazy-loaded product images.

## Technical Notes

- TanStack Start file-based routing; no React Router DOM.
- All colors via `src/styles.css` oklch tokens; gradient + shadow tokens defined there.
- Inter loaded via Google Fonts link in `__root.tsx` head links.
- No backend, no auth, no Lovable Cloud — purely presentational UI showcasing the marketplace.
- shadcn components customized with new `premium` button variant (gradient + glow shadow).

## Out of Scope (this turn)

- Real product database, auth, checkout, payments — UI shells only.
- Individual product detail pages (can be added later).

Once approved I'll generate the imagery, build the design system, and implement all routes + sections.
