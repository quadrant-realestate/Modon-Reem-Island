# Equinox Residences Abu Dhabi - AlMarkaz ADGM

Next.js (App Router) site for https://almarkaz.quadrant.ae. Official Equinox Residences details (units, payment plan, amenities) plus buyer/investor enquiries.

## Edit content
Everything editable lives in `src/content/site.ts`: project name, hero/intro copy, the `equinox` block (unit types, prices, payment plan, amenities, distances), gallery images and captions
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
| `SMTP_HOST` | Your mail server, e.g. `smtp.gmail.com` / `smtp.office365.com` / your host's mail server |
| `SMTP_PORT` | `587` (STARTTLS, default) or `465` (SSL) |
| `SMTP_SECURE` | `true` for port 465; leave blank for 587 |
| `SMTP_USER` / `SMTP_PASS` | SMTP login. For Gmail or Microsoft 365 use an app password, not the account password |
| `ENQUIRY_TO_EMAIL` | **Where enquiries are delivered.** Designated company inbox (comma-separate for several) |
| `ENQUIRY_FROM_EMAIL` | Sender address (defaults to `SMTP_USER`). Must be permitted by your SMTP provider |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Optional Cloudflare Turnstile CAPTCHA |

Each enquiry is emailed to `ENQUIRY_TO_EMAIL` with the enquirer's address set as Reply-To, so replying goes straight to them.
Without the SMTP variables, production returns a clear "temporarily unavailable" error (no lead is silently lost);
in development enquiries are logged to the console. Local testing: copy `.env.example` to `.env.local` and fill it in.

Spam protection: honeypot field, minimum-fill-time check, per-IP rate limit, server-side validation, optional Turnstile.

## Google Search Console (after the site is live)
The site already serves `https://almarkaz.quadrant.ae/sitemap.xml` (7 pages) and `robots.txt` (blocks only `/api/` and `/thank-you`).
1. Go to https://search.google.com/search-console and sign in with the Google account that should own the site.
2. If `quadrant.ae` is already a verified **Domain** property, `almarkaz.quadrant.ae` is covered automatically: skip to step 5.
3. Otherwise click **Add property**. Easiest: choose **URL prefix**, enter `https://almarkaz.quadrant.ae`, then pick **HTML tag**.
4. Copy only the code inside `content="..."`, add it as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel, redeploy, then click **Verify**.
   (Alternative: **Domain** property with a DNS TXT record at the quadrant.ae DNS provider.)
5. **Sitemaps** (left menu) > enter `sitemap.xml` > **Submit**.
6. **URL Inspection** > paste `https://almarkaz.quadrant.ae/` > **Request indexing**. Repeat for `/about`, `/location`, `/register`, `/gallery`, `/contact`.

## Deploy to almarkaz.quadrant.ae (separate Vercel project - does not touch the parent site)
1. Create a **new** Vercel project from this folder (`vercel` / import the repo). Do not reuse the quadrant.ae project.
2. Add the environment variables above (Production).
3. Project > Settings > Domains > add `almarkaz.quadrant.ae`.
4. At the DNS provider for quadrant.ae add **only** this record: `CNAME  modon  ->  cname.vercel-dns.com`
   (or the exact value Vercel displays). Leave the apex/`www` records untouched.
5. Verify HTTPS issues, then submit `https://almarkaz.quadrant.ae/sitemap.xml` in Search Console.
