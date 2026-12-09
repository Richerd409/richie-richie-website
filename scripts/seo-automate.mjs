#!/usr/bin/env node
/**
 * Richie&Richie Agency — Automated SEO Sync & Audit CLI
 * Usage:
 *   node scripts/seo-automate.mjs sync    # Regenerates sitemap.xml from repo HTML pages
 *   node scripts/seo-automate.mjs audit   # Audits all HTML pages, schema, a11y, assets & config
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE_URL = 'https://www.richieandrichie.com';

// Non-production / scratch files excluded from sitemap & audit
const EXCLUDED_HTML = new Set([
  '404.html',
  'index-cinematic.html',
  'index-new.html',
]);

function discoverPages() {
  const pages = [];
  for (const entry of fs.readdirSync(ROOT)) {
    if (entry.endsWith('.html') && !EXCLUDED_HTML.has(entry)) {
      pages.push(entry);
    }
  }
  const servicesDir = path.join(ROOT, 'services');
  if (fs.existsSync(servicesDir)) {
    for (const entry of fs.readdirSync(servicesDir).sort()) {
      if (entry.endsWith('.html')) {
        pages.push(path.join('services', entry));
      }
    }
  }
  return pages.sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));
}

function fileToUrl(relFile) {
  if (relFile === 'index.html') return `${SITE_URL}/`;
  return `${SITE_URL}/${relFile.replace(/\.html$/, '').replace(/\\/g, '/')}`;
}

function getLastMod(relFile) {
  try {
    const d = execSync(`git log -1 --format=%cs -- "${relFile}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  } catch {
    // fallback to mtime
  }
  const stat = fs.statSync(path.join(ROOT, relFile));
  return stat.mtime.toISOString().slice(0, 10);
}

function priorityFor(relFile) {
  if (relFile === 'index.html') return ['weekly', '1.0'];
  if (relFile.startsWith('services/')) return ['monthly', '0.9'];
  if (relFile === 'playbook.html') return ['monthly', '0.8'];
  return ['yearly', '0.3'];
}

function syncSitemap() {
  const pages = discoverPages();
  const today = new Date().toISOString().slice(0, 10);
  const entries = pages.map((file) => {
    const loc = fileToUrl(file);
    const lastmod = today;
    const [changefreq, priority] = priorityFor(file);
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
  console.log(`Synced sitemap.xml with ${pages.length} URLs (lastmod: ${today}).`);
}

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&rsquo;/g, '’');
}

function auditSite() {
  const pages = discoverPages();
  const errors = [];
  const warnings = [];
  const seenTitles = new Map();
  const seenDescs = new Map();

  // 1. Check required root assets & configs
  const requiredFiles = [
    'robots.txt',
    'sitemap.xml',
    '404.html',
    'ads.txt',
    'favicon.ico',
    'apple-touch-icon.png',
    'site.webmanifest',
    'assets/og-image.png',
    'vercel.json',
  ];
  for (const rf of requiredFiles) {
    if (!fs.existsSync(path.join(ROOT, rf))) {
      errors.push(`Missing required file: ${rf}`);
    }
  }

  // Validate vercel.json
  try {
    const vj = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
    if (!vj.redirects?.length) warnings.push('vercel.json has no apex -> www redirect rule.');
    if (!vj.headers?.length) warnings.push('vercel.json has no security/cache headers.');
  } catch (e) {
    errors.push(`Invalid vercel.json: ${e.message}`);
  }

  // Validate sitemap coverage
  const sitemapXml = fs.existsSync(path.join(ROOT, 'sitemap.xml'))
    ? fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8')
    : '';

  // 2. Audit every HTML page
  for (const relFile of pages) {
    const expectedUrl = fileToUrl(relFile);
    const html = fs.readFileSync(path.join(ROOT, relFile), 'utf8');

    if (!sitemapXml.includes(`<loc>${expectedUrl}</loc>`)) {
      errors.push(`[${relFile}] Missing from sitemap.xml (${expectedUrl})`);
    }

    // <html lang>
    if (!/<html[^>]+lang="en"/i.test(html)) {
      errors.push(`[${relFile}] Missing lang="en" on <html>`);
    }

    // <title>
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    if (!titleMatch) {
      errors.push(`[${relFile}] Missing <title>`);
    } else {
      const title = decodeEntities(titleMatch[1].trim());
      if (title.length < 25 || title.length > 60) {
        warnings.push(`[${relFile}] Title length ${title.length}ch outside 25–60ch: "${title}"`);
      }
      if (seenTitles.has(title)) {
        errors.push(`[${relFile}] Duplicate <title> also used on ${seenTitles.get(title)}`);
      }
      seenTitles.set(title, relFile);
    }

    // <meta name="description">
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch) {
      errors.push(`[${relFile}] Missing meta description`);
    } else {
      const desc = decodeEntities(descMatch[1].trim());
      if (desc.length < 100 || desc.length > 158) {
        warnings.push(`[${relFile}] Meta description length ${desc.length}ch outside 100–158ch`);
      }
      if (seenDescs.has(desc)) {
        errors.push(`[${relFile}] Duplicate meta description also used on ${seenDescs.get(desc)}`);
      }
      seenDescs.set(desc, relFile);
    }

    // Canonical
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canonMatch) {
      errors.push(`[${relFile}] Missing canonical link`);
    } else if (canonMatch[1] !== expectedUrl) {
      errors.push(`[${relFile}] Canonical mismatch: got "${canonMatch[1]}", expected "${expectedUrl}"`);
    }

    // OG & Twitter
    for (const prop of ['og:title', 'og:description', 'og:image', 'og:url']) {
      if (!new RegExp(`property="${prop}"`, 'i').test(html)) {
        errors.push(`[${relFile}] Missing meta ${prop}`);
      }
    }
    for (const name of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
      if (!new RegExp(`name="${name}"`, 'i').test(html)) {
        errors.push(`[${relFile}] Missing meta ${name}`);
      }
    }

    // JSON-LD validation
    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    if (ldBlocks.length === 0) {
      warnings.push(`[${relFile}] Missing JSON-LD structured data`);
    }
    for (const [, raw] of ldBlocks) {
      try {
        JSON.parse(raw.trim());
      } catch (e) {
        errors.push(`[${relFile}] Invalid JSON-LD: ${e.message}`);
      }
    }

    // Headings: exactly one <h1>, no level skips
    const headings = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((m) => Number(m[1]));
    const h1Count = headings.filter((h) => h === 1).length;
    if (h1Count !== 1) {
      errors.push(`[${relFile}] Expected 1 <h1>, found ${h1Count}`);
    }
    for (let i = 1; i < headings.length; i++) {
      if (headings[i] > headings[i - 1] + 1) {
        errors.push(`[${relFile}] Heading level skip: h${headings[i - 1]} -> h${headings[i]}`);
        break;
      }
    }

    // Landmarks & skip-link
    if (!/<main\b/i.test(html)) errors.push(`[${relFile}] Missing <main> landmark`);
    if (!/<footer\b/i.test(html)) errors.push(`[${relFile}] Missing <footer> landmark`);
    if (!/skip-link/i.test(html)) warnings.push(`[${relFile}] Missing skip-to-content link`);

    // Unlabeled inputs
    const labelFors = new Set([...html.matchAll(/<label[^>]+for="([^"]+)"/gi)].map((m) => m[1]));
    for (const m of html.matchAll(/<input\b([^>]*)>/gi)) {
      const attrs = m[1];
      if (/type="(hidden|submit|button)"/i.test(attrs)) continue;
      const idM = attrs.match(/\bid="([^"]+)"/i);
      const hasAria = /aria-label(ledby)?=/i.test(attrs);
      if (!hasAria && !(idM && labelFors.has(idM[1]))) {
        errors.push(`[${relFile}] Unlabeled <input>: <input${attrs.slice(0, 70)}>`);
      }
    }
  }

  console.log(`\nSEO & A11y Audit Summary (${pages.length} pages checked)`);
  console.log(`  Errors:   ${errors.length}`);
  console.log(`  Warnings: ${warnings.length}`);

  if (warnings.length) {
    console.log('\nWarnings:');
    for (const w of warnings) console.log(`  [WARN] ${w}`);
  }
  if (errors.length) {
    console.log('\nErrors:');
    for (const e of errors) console.log(`  [ERR]  ${e}`);
    process.exit(1);
  }
  console.log('\nAll SEO, schema, and accessibility checks passed!');
}

const cmd = process.argv[2] || 'audit';
if (cmd === 'sync') {
  syncSitemap();
} else if (cmd === 'audit') {
  auditSite();
} else if (cmd === 'all') {
  syncSitemap();
  auditSite();
} else {
  console.error('Usage: node scripts/seo-automate.mjs [sync|audit|all]');
  process.exit(2);
}
