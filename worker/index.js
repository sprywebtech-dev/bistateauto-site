/**
 * worker/index.js
 * ---------------------------------------------------------------------------
 * Cloudflare Worker for bistateauto.com. Runs first for every request (assets.run_worker_first).
 *
 * 1. Old WordPress and spam URLs, on every host:
 *      /index.php?p=46 ...              301 to the service page the old card linked to
 *      /<anything>/nationwide-peace-of-mind-warranty/   301 to /nationwide-peace-of-mind-warranty/
 *      /wp-sitemap*.xml                 301 to /sitemap-index.xml
 *      126 spam post URLs, /wp-content/, /wp-admin/, /wp-json/, feeds, author/category/tag archives,
 *      wp-login.php, xmlrpc.php ...     410 Gone (with the 404 page as the body)
 *
 * 2. COMING SOON (env.COMING_SOON === "true" in wrangler.jsonc), on the real domain only
 *    (bistateauto.com, www.bistateauto.com):
 *      /                                the Coming Soon page (src/pages/coming-soon.astro)
 *      images, CSS, fonts, favicon      served normally
 *      every other page                 302 (temporary) to /
 *    The full site stays reviewable on the workers.dev address.
 *    TO LAUNCH: set COMING_SOON to "false" in wrangler.jsonc and push.
 *
 * 3. www.bistateauto.com → 301 to bistateauto.com (same path).
 *
 * Everything else is served from the static build (dist/); missing files get the 404 page.
 * Hosts other than the real domain (workers.dev, previews) get X-Robots-Tag: noindex.
 * The simple page redirects (/home/, /welcome/, /coupons/, ...) live in astro.config.mjs.
 * ---------------------------------------------------------------------------
 */
import { SPAM_SLUGS } from './spam-urls.js';

const DOMAIN = 'bistateauto.com';
const PRODUCTION_HOSTS = new Set([DOMAIN, `www.${DOMAIN}`]);

/** Old WordPress post IDs (?p=) of the home page service cards. */
const OLD_POST_IDS = {
  46: '/wheel-alignment/',
  48: '/air-conditioning/',
  50: '/computerized-diagonistics/',
  52: '/engine-tranmission/',
  54: '/brakes/',
  56: '/mufflers/',
  58: '/shocks-and-struts/',
  60: '/oil-changes-and-tune/',
};

const GONE_PREFIXES = ['/wp-content/', '/wp-admin/', '/wp-includes/', '/wp-json/', '/feed/', '/comments/feed/', '/author/', '/category/', '/tag/'];
const GONE_PATHS = new Set(['/wp-login.php', '/xmlrpc.php', '/wp-cron.php', '/wp-admin', '/feed']);

/** Files the Coming Soon page needs; everything else on the real domain redirects to / while it is up. */
const COMING_SOON_FILES = [/^\/_astro\//, /^\/favicon\.png$/, /^\/logo\.png$/];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isProduction = PRODUCTION_HOSTS.has(url.hostname);

    if (url.hostname === `www.${DOMAIN}`) {
      url.hostname = DOMAIN;
      return Response.redirect(url.href, 301);
    }

    const response = await route(request, env, url, isProduction);
    if (isProduction) return response;

    // Review copies (workers.dev, preview URLs): keep them out of search engines.
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
};

async function route(request, env, url, isProduction) {
  const path = url.pathname;

  // 1. Old WordPress and spam URLs
  if (path === '/index.php') {
    return redirect(url, OLD_POST_IDS[url.searchParams.get('p')] ?? '/');
  }
  if (/^\/[^/]+\/nationwide-peace-of-mind-warranty\/?$/.test(path)) {
    return redirect(url, '/nationwide-peace-of-mind-warranty/');
  }
  if (/^\/wp-sitemap.*\.xml$/.test(path)) {
    return redirect(url, '/sitemap-index.xml');
  }
  const slug = path.replace(/^\/|\/$/g, '');
  if (SPAM_SLUGS.has(slug) || GONE_PATHS.has(path) || GONE_PREFIXES.some((p) => path.startsWith(p))) {
    return errorPage(request, env, 410);
  }

  // 2. Coming Soon on the real domain
  if (isProduction && env.COMING_SOON === 'true') {
    if (path === '/') {
      const page = await env.ASSETS.fetch(new Request(new URL('/coming-soon/', url), request));
      return new Response(page.body, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' },
      });
    }
    if (path === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    if (!COMING_SOON_FILES.some((re) => re.test(path))) {
      return Response.redirect(new URL('/', url).href, 302);
    }
  }

  // 3. The static site
  const asset = await env.ASSETS.fetch(request);
  return asset.status === 404 ? errorPage(request, env, 404) : asset;
}

function redirect(url, to) {
  return Response.redirect(new URL(to, url.origin).href, 301);
}

/** 404 Not Found or 410 Gone, with the site's 404 page as the body. */
async function errorPage(request, env, status) {
  const page = await env.ASSETS.fetch(new Request(new URL('/404.html', request.url)));
  return new Response(page.body, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
