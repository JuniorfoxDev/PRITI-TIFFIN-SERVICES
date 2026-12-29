## v5.2.0 — 30 Dec 2026
- Footer recreated like reference: logo + tagline + WhatsApp trial enquiry input left, Plans/Company/Help link columns, bottom bar with copyright, live serving status dot and social/back-to-top icons, giant 'Priti' watermark clipped at bottom. Navy footer, mustard accents, real links only, no fake newsletter/legal pages.
- Animations enhanced site-wide with Motion (animate-ui CLI `animate all` requires a shadcn/ui project with installed primitives — this project has none, CLI audit ran instead): scroll progress bar, nav underline slide, footer column stagger reveals, link slide hover, social icon lift, pulsing status dot, watermark rise-in, MotionConfig reduced-motion support.

## v5.1.0 — 30 Dec 2026
- FAQ section redesigned like reference video: framed cream card with mustard/navy frame, 'Good questions, honest answers' heading left with cute mustard plush tiffin mascot (AI-generated), accordion questions right with + icons rotating on open and smooth expand. 7 tiffin FAQs (trial, plans ₹2,600/₹3,200/₹3,500, pause, delivery areas, veg/non-veg separate, timings, payment) using existing facts only. Verified desktop 1440px + mobile 390px screenshots.

## v5.0.0 — 29 Dec 2026
- Pricing section redesigned like reference: light cream section, white cards, navy text, 3 columns, Full Veg highlighted with mustard border + Popular pill badge, big price /mo, pill CTA, check/cross feature list. Monthly only — no yearly plan/toggle. Plans unchanged ₹2,600 / ₹3,200 / ₹3,500.

# Changelog

## v4.9.0 — 29 Dec 2026
- Genuine Google reviews for Priti's Kitchenette (Ram Nagar, Nagpur) added to testimonials slider: 6 positive reviews with exact text, names and star ratings, labelled Google review, linked to Google search profile. No aggregate rating claim.

## v4.8.0 — 29 Dec 2026
- Testimonials-6 style section: vertical infinite-slider columns with mask fade, avatar cards, pause on hover, reduced-motion safe. No verifiable Google reviews found publicly (only a Justdial listing, 3.5/8 ratings, no review text), so cards are clearly-marked slots, editable in Admin (Name | Area | Review text per line). No invented reviews.

## v4.7.0 — 29 Dec 2026
- Removed all visible 'AI placeholder' labels from images/sections (footer small print: food images are illustrative). UI consistency pass: uniform section spacing, eyebrow tracking, heading scale, caption chips, header/container padding, plan card image radius.

## v4.6.0 — 29 Dec 2026
- Hero redesigned clean premium: removed metallic logo/Priti glass pill from hero (MetallicPaint now only in loader), split layout with solid navy content side, eyebrow, 'Ghar jaisa khana, har din.' headline, CTAs, trust checklist, thali visual right with gradient blend. Verified desktop 1440px + mobile 390px screenshots.

## v4.5.0 — 29 Dec 2026
- Mobile hero fix: removed stray broken favicon markup leaking at top, single-line header with compact Order button, metallic logo + Priti as one centered glass lockup above headline.

## v4.4.0 — 29 Dec 2026
- Exact React Bits MetallicPaint (JS+CSS, WebGL) replacing lightweight adaptation.
- Logo used via MetallicPaint imageSrc (transparent logo-mark.svg) in hero + loader; text variant with supplied props; WebGL fallback to static logo/text.
## v3.0.0 — 2026-12-29
Premium editorial redesign after UI research: Fraunces + Manrope typography, cream/deep-green/terracotta palette, asymmetric arch hero with parallax, marquee, menu-as-manuscript list, editorial plan cards, Motion reveals, HeroUI-style pill buttons with spinner. Nagpur delivery confirmed. All v2 features kept (menu/plans/trial/SEO/admin/analytics/WhatsApp follow-up).
## v2.0.0 — 2026-12-29
Full UI redesign, weekly menu/plans/trial/hygiene/FAQ, AI visuals labelled placeholder, SEO meta/OG/schema/sitemap/robots, hidden admin with content editing, privacy-safe analytics, WhatsApp follow-up for enquiries.
## v4.0.0 — 2026-12-29
Slate & Curry UI (Vaibhav's uploaded design) recreated in React + Tailwind: navy #1B263B / mustard #D49A2A / slate #F1F4F6, Outfit + Inter, 2-second premium loader with steam animation, Motion scroll reveals, hero parallax, marquee, HeroUI-style pill buttons with spinner, plan select/compare, locality checker, FAQ accordions, sticky mobile CTA bar. All features kept: menu/plans/trial/Nagpur SEO/admin analytics/enquiries/WhatsApp follow-up.

## v4.1.0
- Rich AI food visuals throughout: hero thali, weekly menu dishes banner, plan card images, delivery visual, trial CTA background. Labelled AI placeholder.

## v4.2.0
- MetallicPaint liquid-gold text (Priti, #f2c46b) in loader + hero, mouse tilt, reduced-motion fallback. Visuals bundled for reliable deploy.

## v4.3.0
- New premium SVG logo (thali + steam, navy/mustard) in navbar, loader, footer, favicon, schema. No existing logo found in repo; replace public/logo.svg with original if available.
