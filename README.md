# Bi-State Auto Service Center (bistateauto.com)

Astro site for Bi-State Auto Service Center (Davenport, IA and Moline, IL), hosted on Cloudflare Workers.
Converted from the hand-built static site in `bistateauto-example/` (git-ignored local reference), which
replaced the compromised WordPress site. Every URL, word, link and heading is the same as that build.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview:worker` | Build and run it with the Worker (`wrangler dev`, port 8788), to test the 301/410 handling |

## Where things live

- `src/data/site.ts`: name, addresses, phones, hours, services menu, team, testimonials, brand logos. Most edits go here.
- `src/pages/`: one `.astro` file per page; the file name is the URL (original spellings such as
  `computerized-diagonistics` and `auto-repair-servicess-moline-il` are kept on purpose).
- `src/layouts/BaseLayout.astro` (head, SEO, JSON-LD) and `InnerPage.astro` (hero, sidebar, call band).
- `src/components/`: header, footer, sidebar and reusable sections.
- `src/styles/global.css`: the whole design system (colors, type, every component class).
- `src/lib/schema.ts`: Organization, AutoRepair (both shops), WebSite, WebPage, BreadcrumbList and Service JSON-LD.
- `src/assets/images/`: all images (optimized by `astro:assets`).

## Images and placeholders

The old WordPress site is offline, so 54 images referenced by the pages could not be downloaded (figures,
coupon images, most brand and fleet logos, shocks icons, the Clint Hardesty photo). Wherever a file is missing,
`Frame.astro` shows the branded placeholder with its label, exactly as the static build did.
**To add one, drop the file into `src/assets/images/` with the name the page uses** (see
`bistateauto-example/images.json` for the full list) and rebuild. Nothing else needs changing.

## Redirects and the Worker

- Simple page redirects (`/home/`, `/welcome/`, `/coupons/`, misspelled Davenport URL) are in `astro.config.mjs`
  and become real 301s in `dist/_redirects` at build time. `public/_redirects` sends old sitemap URLs to
  `/sitemap-index.xml`.
- `worker/index.js` runs only when no file matches: old `/index.php?p=` links (301), `*/nationwide-peace-of-mind-warranty/`
  (301), `/wp-sitemap*.xml` (301), and **410 Gone** for the 126 spam URLs (`worker/spam-urls.js`) and old WordPress
  paths (`/wp-content/`, `/wp-admin/`, `/wp-json/`, feeds, author/category/tag archives, `wp-login.php`, `xmlrpc.php`).
- No forms on this site, so there is no D1 database and no Brevo secret.

## Coming Soon mode (current)

`bistateauto.com` is attached to the Worker but shows `src/pages/coming-soon.astro` while the client reviews the full
site on `https://bistateauto.doug-2db.workers.dev/` (preview the Coming Soon page there at `/coming-soon/`). Other
pages on the real domain 302 to `/`; spam and old WordPress URLs still return 410; www 301s to the root domain.
**To launch:** set `"COMING_SOON": "false"` in `wrangler.jsonc`, commit and push.

## Deploy

Pushing to `main` deploys to production once the repo is connected in Cloudflare (Workers & Pages → Create →
Import a repository; Worker name `bistateauto`, build `npm run build`, deploy `npx wrangler deploy`).
Review on `https://bistateauto.doug-2db.workers.dev/` (noindex there via `public/_headers`), then attach
`bistateauto.com`, add the www→root redirect and Always Use HTTPS, and submit `/sitemap-index.xml` in Search Console.

## Confirm with the client before launch (carried over from the static build)

- Moline address: "1849 15th St. Place" vs "1849 E 15th St. Place" (match the Google Business Profile).
- Moline map coordinates in the schema (41.493408, -90.514037) are from the old map embed; verify.
- New Customer Special has no expiry date; confirm it is ongoing.
- Fleet page mentions Saturday appointments; posted hours are Mon–Fri only.
- Two testimonials (Manny Kardaras, Jamie Hoffman) are shortened; get the full text.
- NAPA AutoCare logo is a crop; replace with an official file.
- Missing images listed above.
