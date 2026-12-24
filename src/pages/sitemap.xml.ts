import type { APIRoute } from 'astro';
import { portfolioContent } from '../data/portfolio';

export const GET: APIRoute = ({ site }) => {
  const pages = Object.values(portfolioContent).map((content) => new URL(content.path, site).href);
  const urls = pages.map((page) => `  <url><loc>${page}</loc></url>`).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
