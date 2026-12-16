/**
 * worker/index.js
 * ---------------------------------------------------------------------------
 * Cloudflare Worker for bistateauto.com.
 *
 * Every page, image and file is served straight from the static build (dist/) by Cloudflare.
 * This Worker only runs when no file matches the request. It handles what is left of the old
 * WordPress site:
 *
 *   /index.php?p=46 ...              301 to the service page the old card linked to
 *   /<anything>/nationwide-peace-of-mind-warranty/   301 to /nationwide-peace-of-mind-warranty/
 *   /wp-sitemap*.xml                 301 to /sitemap-index.xml
 *   126 spam post URLs, /wp-content/, /wp-admin/, /wp-json/, feeds, author/category/tag archives,
 *   wp-login.php, xmlrpc.php ...     410 Gone (with the 404 page as the body)
 *
 * Everything else gets the 404 page with status 404.
 * The simple page redirects (/home/, /welcome/, /coupons/, ...) live in astro.config.mjs.
 * ---------------------------------------------------------------------------
 */
import { SPAM_SLUGS } from './spam-urls.js';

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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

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

    // Normally unreachable (files are served before the Worker runs), but keep any asset response.
    const asset = await env.ASSETS.fetch(request);
    return asset.status === 404 ? errorPage(request, env, 404) : asset;
  },
};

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
