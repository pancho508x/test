// Static robots.txt for Astro
// This file generates a robots.txt that points to the sitemap

export const prerender = true;

export async function GET() {
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: https://ejmploTest508.com/sitemap-index.xml
`;

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
