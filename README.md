# Modon | Reem Island - Pre-launch landing page

Next.js (App Router) one-page site for https://modon.quadrant.ae. Collects buyer/investor enquiries before launch.

## Edit content
Everything editable lives in `src/content/site.ts`: project name, hero/intro copy, gallery images and captions
(including the **ADGM** caption), location copy, contact details (empty = hidden) and SEO.

### Images
- Replace `public/images/hero.svg` with the real architectural photograph (extracted from the WhatsApp screenshot,
  not the screenshot itself), e.g. `public/images/hero.jpg`, then update the paths in `site.images`.
- Add more gallery items by appending to `site.images.gallery`.
- Current image is an abstract illustrative placeholder. Do not label any image as an official render.

## Run
```
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Activate enquiry emails
Enquiries are handled server-side in `src/app/api/enquiry/route.ts` (no keys reach the browser).
Set these environment variables (Vercel > Project > Settings > Environment Variables):

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | API key from https://resend.com |
| `ENQUIRY_TO_EMAIL` | Designated company inbox (comma-separate for several) |
| `ENQUIRY_FROM_EMAIL` | Sender on a Resend-verified domain, e.g. `Modon Reem Island <enquiries@quadrant.ae>` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Optional Cloudflare Turnstile CAPTCHA |

Without the three email variables, production returns a clear "temporarily unavailable" error (no lead is silently lost);
in development enquiries are logged to the console.

Spam protection: honeypot field, minimum-fill-time check, per-IP rate limit, server-side validation, optional Turnstile.

## Deploy to modon.quadrant.ae (separate Vercel project - does not touch the parent site)
1. Create a **new** Vercel project from this folder (`vercel` / import the repo). Do not reuse the quadrant.ae project.
2. Add the environment variables above (Production).
3. Project > Settings > Domains > add `modon.quadrant.ae`.
4. At the DNS provider for quadrant.ae add **only** this record: `CNAME  modon  ->  cname.vercel-dns.com`
   (or the exact value Vercel displays). Leave the apex/`www` records untouched.
5. Verify HTTPS issues, then submit `https://modon.quadrant.ae/sitemap.xml` in Search Console.
