# YATAI CONSULTING — website

Global Business Intelligence & Strategic Advisory — https://yataiconsulting.com

English-only static website built with Astro 7, deployed to GitHub Pages by GitHub Actions. DNS is at Cloudflare.

## Commands

| Command | What it does |
| :-- | :-- |
| `npm ci` | Install the exact package versions in `package-lock.json` |
| `npm run dev` | Local development server: http://localhost:4321 |
| `npm run build` | Build the website into `dist/` |
| `npm run preview` | Preview the built website locally |
| `npm run check:redirects` | Check that every old `/en/`, `/zh/`, `/vi/` address redirects correctly (run after build) |
| `npm run check:english` | Check that the built site is English-only (run after build) |
| `npm run check:live-redirects` | Read-only test of the live domain; only after the Cloudflare redirect rules are applied |

Node.js 22.23.4 or newer is required (Astro 7).

## Structure

```text
src/
  config/site.ts          Brand, headline, brand message, contact details, photos, newsletter (disabled)
  config/navigation.ts    Main menu: Home, About Us, Global Insights, Policy & Risk, Industries,
                          Market Intelligence, Events & Networking, Contact
  config/divisions.ts     The six business divisions and the section pages' text
  i18n/en.ts              Interface text (English only)
  i18n/pages/en.ts        Content pages: About, Contact and the 8 advisory service pages
  layouts/BaseLayout.astro  Page frame: SEO tags, header, footer
  components/             Header, Footer, Logo, home/, page/, section/
  pages/                  /, /about/, /contact/, /services/, /services/<slug>/, /insights/,
                          /policy-risk/, /industries/ (+3 division pages), /market-intelligence/,
                          /events/, 404, sitemap.xml
  styles/global.css       Design system V2.0: deep navy #0D2B5C, white, business gold #C39A43, Inter
redirects/
  redirect-map.csv        Old address -> new page (single source for all redirects)
  cloudflare-bulk-redirects.csv  Same map for Cloudflare Bulk Redirects (not applied; needs approval)
scripts/                  Redirect and English-only checks
public/images/brand/      Logo files (original logo unchanged), logo symbol, share image
```

## Editing content

- **Brand texts, contact details, photos:** `src/config/site.ts`. Only enter real, confirmed contact details; empty fields are hidden.
- **Section pages (Policy & Risk, Industries, ...):** `src/config/divisions.ts`.
- **About, Contact and advisory service pages:** `src/i18n/pages/en.ts`.
- **Photos:** add licensed or own greyscale city photos under `public/images/photos/` and set their paths in `site.photos`. Until then a plain dark background is shown.
- **Articles:** one Markdown file per article in `src/content/insights/` (full page at `/insights/<file-name>/`).
- **Policy & market updates:** one Markdown file per update in `src/content/updates/` (full page at `/updates/<file-name>/`). Date, country, at least one source and a verification status are required — the build fails without them.
- **Edit in the browser:** open the file on GitHub, click the pencil icon, save to `master`; the site republishes automatically. The `/admin/` content manager (Sveltia CMS) works the same way once its sign-in helper is set up (see `public/admin/config.yml`).
- **Contact form:** set `formAccessKey` in `src/config/site.ts` to a Web3Forms access key to deliver inquiries by email. Until then, the form hands the completed inquiry to WhatsApp or email.
- **Photos and video:** put licensed files under `public/images/photos/` and set them in `site.heroSlides`, `site.heroVideo` and `site.photos`.

## Redirects

Every old multilingual address (`/en/...`, `/zh/...`, `/vi/...`) is listed in `redirects/redirect-map.csv`. The build creates a redirect page for each one (instant redirect, `noindex`, canonical link to the new page), and `npm run check:redirects` fails the build if any is missing or wrong. True 301 redirects at the edge are prepared in `redirects/cloudflare-bulk-redirects.csv` and are applied in Cloudflare only after approval.

## Deployment (GitHub Pages + Cloudflare DNS)

- `.github/workflows/main.yml` builds the site, runs the redirect and English-only checks, and publishes to GitHub Pages on every push to `master`. A failed check stops the deployment.
- Development happens on the `redesign` branch. Pushing that branch does not deploy anything.
- The custom domain `yataiconsulting.com` is set in the repository's Settings → Pages; keep **Enforce HTTPS** on.
- `astro.config.mjs` must keep `site: 'https://yataiconsulting.com'` and must not set `base` (the site is at the domain root).
- `public/_headers` only takes effect on Cloudflare Pages; GitHub Pages ignores it.

## Contact form (Web3Forms)

1. Create an access key at https://web3forms.com with the mailbox that should receive inquiries.
2. Put it in `formAccessKey` in `src/config/site.ts`. Until then the form clearly says online submission is not active.

## After launch

- Submit `https://yataiconsulting.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
