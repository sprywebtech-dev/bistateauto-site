# bistateauto (Bi-State Auto Service Center, bistateauto.com)

Agency: Sprywebtech (accounts in `../../CLAUDE.md`). Repo: `sprywebtech-dev/bistateauto-site`. Worker name: `bistateauto`.

- Source of the conversion: `bistateauto-example/` (Python-generated static site, git-ignored). Its `build.py` is
  the reference for content; the Astro pages match it word for word (verified with a text diff on every page).
- No forms: no D1, no Brevo, no secrets. The Worker only does 301s and 410s for old WordPress and spam URLs.
- Missing images render as labeled placeholders through `src/components/ui/Frame.astro`; adding a file with the
  expected name to `src/assets/images/` is all it takes. Use `Frame` for every content image.
- The CSS is one global design system (`src/styles/global.css`) carried over from the static build; component
  styles that replaced inline `style=""` attributes are scoped in their components.
- Typos in URLs (`diagonistics`, `tranmission`, `maintainence`, `servicess`) are intentional: they are the
  indexed URLs.
- No analytics on the original site; add GA4/Search Console when the client provides IDs.
- Coming Soon mode: `COMING_SOON` var in `wrangler.jsonc` ("true" now). The Worker runs first for every request and
  routes by host: real domain → Coming Soon page, workers.dev → full site (noindex). Launch = set it to "false" and push.
