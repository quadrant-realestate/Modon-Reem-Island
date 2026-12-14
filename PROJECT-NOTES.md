# Project notes: Equinox Residences / AlMarkaz

Live site: https://almarkaz.quadrant.ae (Vercel team quadrant5, project modon-reem-island, auto-deploys from `main`)

## Google Analytics (done, 2026-12-13)
- GA4 property: "AlMarkaz Equinox Residences" (account 418309831, property 569471777)
- Measurement ID: G-XQC3KYBM7J (Vercel env `NEXT_PUBLIC_GA_ID`, Production)
- Realtime tested: hits received
- To do: mark `generate_lead` as a key event in GA (Admin > Events) after the first lead

## Meta Pixel (skipped for now)
- No Facebook/Instagram ads planned for this project, so `NEXT_PUBLIC_META_PIXEL_ID` stays empty.
- For reference, the existing Quadrant pixel: "Quadrant Properties", ID 3501798419997641
  (business 4520817878155723, ad account "Quadrant - OffPlan"). Add it only when ads start.

## Future idea: keep enquiries in a database
- Today the form only emails saeed / nabeel / faisal @quadrant.ae.
- Plan: also save each enquiry (name, phone, email, message, date, language) to a database
  (e.g. Neon Postgres via Vercel Marketplace) so leads can be reused later.
- Not started. Ask before provisioning anything.

## SEO
- Schema checked: homepage, /residences, /faq all 0 errors, 0 warnings.
- Rich Results test: no items (expected, schema types are not rich-result types).
- Search Console: indexing requests blocked by daily quota. Still to request:
  /, /about, /location, /gallery, /contact, /ar/about, /ar/location, /ar/gallery, /ar/contact

## Other open items
- Test enquiry email (SMTP_PASS set, untested; emails 3 people)
- Phone / WhatsApp number (empty in `site.ts`)
- Abu Dhabi ad permit / licence numbers
- CRM link
- Low-res images: eq-entrance, eq-strength, eq-lounge
- Hero video is the generic AlMarkaz teaser
