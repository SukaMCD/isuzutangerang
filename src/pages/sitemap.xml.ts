import type { APIRoute } from 'astro';
import { carsData } from '../data/cars';
import { getCloudflareEnv, getPublishedPosts } from '../lib/d1-posts';

export const prerender = false;

export const GET: APIRoute = async () => {
  const baseUrl = 'https://dealerisuzutangerang.com';
  const today = new Date().toISOString().split('T')[0];

  const staticRoutes = [
    { url: '/', priority: '1.0', changefreq: 'daily', lastmod: today },
    { url: '/model/', priority: '0.9', changefreq: 'weekly', lastmod: today },
    { url: '/promo/', priority: '0.9', changefreq: 'daily', lastmod: today },
    { url: '/pricelist/', priority: '0.9', changefreq: 'weekly', lastmod: today },
    { url: '/brosur/', priority: '0.85', changefreq: 'weekly', lastmod: today },
    { url: '/berita/', priority: '0.85', changefreq: 'daily', lastmod: today },
    { url: '/disclaimer/', priority: '0.5', changefreq: 'monthly', lastmod: today },
    { url: '/kebijakan-privasi/', priority: '0.4', changefreq: 'monthly', lastmod: today },
    { url: '/syarat-ketentuan/', priority: '0.4', changefreq: 'monthly', lastmod: today },
  ];

  const modelRoutes = carsData.map((car) => ({
    url: `/model/${car.slug}/`,
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: today,
  }));

  const env = await getCloudflareEnv();
  const posts = await getPublishedPosts(env.DB);
  const newsRoutes = posts.map((article) => ({
    url: `/berita/${article.slug}/`,
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: article.updated_at ? article.updated_at.slice(0, 10) : today,
  }));

  const allUrls = [...staticRoutes, ...modelRoutes, ...newsRoutes];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (item) => `  <url>
    <loc>${baseUrl}${item.url}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml.trim(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
