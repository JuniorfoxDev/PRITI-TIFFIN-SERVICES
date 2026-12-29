# Priti Tiffin Services v2.0.0
Premium mobile-first React redesign. Weekly menu, plans (existing prices ₹2,600/₹3,200/₹3,500 per month), add-ons, trial meal enquiry, delivery areas, hygiene, FAQ, demo-labelled testimonials, AI placeholder visuals.
SEO: title/meta/OG/schema LocalBusiness (FoodEstablishment), sitemap.xml, robots.txt. No fabricated ratings.
Admin: /admin (footer link). First visit creates username/password in that browser. Edit WhatsApp number, hero, areas, weekly menu, plan prices. Analytics: page views/CTA clicks/enquiries in localStorage (this browser only until backend connected). Enquiry follow-up opens WhatsApp with AI-generated prefilled message.
Limits: content/analytics persistence is per-browser localStorage; connect Supabase/Firebase for cross-device sync and real visitor analytics. WhatsApp number must be set in admin (repo fallback number looked incomplete).
