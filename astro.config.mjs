// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Old/duplicate URLs → canonical pages (kept from the WordPress site's redirects).
const redirects = {
  '/home/': '/',
  '/welcome/': '/',
  '/coupons/': '/all-coupons/',
  '/auto-repair-servicess-davenport-ia/': '/auto-repair-services-davenport-ia/',
};

/**
 * Writes every entry of `redirects` into dist/_redirects as a real 301 for Cloudflare, after the
 * hand-written rules copied from public/_redirects. Astro's own redirect pages (meta refresh)
 * stay as a fallback and keep the redirects working in `astro dev`.
 */
function cloudflareRedirects() {
  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const file = new URL('_redirects', dir);
        const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trimEnd() : '';
        const lines = ['', '# Generated at build time from `redirects` in astro.config.mjs'];
        for (const [from, to] of Object.entries(redirects)) {
          lines.push(`${from}  ${to}  301`);
          if (from.endsWith('/')) lines.push(`${from.slice(0, -1)}  ${to}  301`);
        }
        fs.writeFileSync(file, `${existing}\n${lines.join('\n')}\n`);
      },
    },
  };
}

export default defineConfig({
  site: 'https://bistateauto.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
  integrations: [
    cloudflareRedirects(),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/coming-soon/') && !Object.keys(redirects).some((r) => page.endsWith(r)),
    }),
  ],
});
