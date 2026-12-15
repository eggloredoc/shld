import { getCollection } from 'astro:content';

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export async function GET(context) {
  const site = context.site ?? new URL('https://example.pages.dev');
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const staticPaths = ['/', '/blog/', '/gallery/', '/library/', '/colors/', '/timeline/', '/about/'];

  const urls = [
    ...staticPaths.map((path) => `<url><loc>${escapeXml(new URL(path, site).toString())}</loc></url>`),
    ...posts.map(
      (post) =>
        `<url><loc>${escapeXml(new URL(`/blog/${post.id}/`, site).toString())}</loc><lastmod>${post.data.pubDate.toISOString()}</lastmod></url>`,
    ),
  ].join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
