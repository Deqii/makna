import { readFile, rm, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ALL_BACAAN } from '../src/data';
import { SITE_NAME, SITE_URL, getCanonicalUrl, getPageMeta, type PageMeta } from '../src/seo';

type RenderResult = {
  html: string;
  title: string;
  description: string;
};

type RenderRoute = (url: string) => RenderResult;

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(projectRoot, 'dist');
const ssrDir = path.join(projectRoot, 'dist-ssr');

const STATIC_ROUTES = ['/', '/tentang'];
const BACAAN_ROUTES = ALL_BACAAN.map((bacaan) => `/bacaan/${bacaan.slug}`);
const ROUTES = [...STATIC_ROUTES, ...BACAAN_ROUTES];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHead(meta: PageMeta): string {
  const canonical = getCanonicalUrl(meta.path);

  return [
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  ].join('\n    ');
}

function renderPage(template: string, result: RenderResult, meta: PageMeta): string {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    )
    .replace('<!--app-head-->', buildHead(meta))
    .replace('<!--app-html-->', result.html);
}

function outputPathForRoute(route: string): string {
  if (route === '/') {
    return path.join(distDir, 'index.html');
  }

  return path.join(distDir, route.replace(/^\//, ''), 'index.html');
}

function buildSitemap(routes: readonly string[]): string {
  const urls = routes
    .map((route) => {
      const loc = escapeHtml(`${SITE_URL}${route === '/' ? '/' : route}`);
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

function buildRobots(): string {
  return ['User-agent: *', 'Allow: /', 'Disallow: /404', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join(
    '\n',
  );
}

async function main() {
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
  const ssrEntry = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { renderRoute } = (await import(ssrEntry)) as { renderRoute: RenderRoute };

  for (const route of ROUTES) {
    const result = renderRoute(route);
    const meta = getPageMeta(route);
    const html = renderPage(template, result, meta);
    const outputPath = outputPathForRoute(route);

    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, 'utf8');
    console.log(`  prerendered ${route} -> ${path.relative(projectRoot, outputPath)}`);
  }

  const notFound = renderRoute('/404');
  const notFoundHtml = renderPage(template, notFound, getPageMeta('/404'));
  await writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
  console.log('  prerendered /404 -> dist/404.html');

  await writeFile(path.join(distDir, 'sitemap.xml'), buildSitemap(ROUTES), 'utf8');
  await writeFile(path.join(distDir, 'robots.txt'), buildRobots(), 'utf8');

  await rm(ssrDir, { recursive: true, force: true });

  console.log(`Prerender selesai: ${ROUTES.length} rute + 404.html.`);
}

main().catch((error) => {
  console.error('Prerender gagal:', error);
  process.exitCode = 1;
});
