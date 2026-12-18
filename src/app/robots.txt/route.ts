
export async function GET() {
  const content = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /_next/

Content-Signal: search=yes, ai-train=no

Sitemap: https://eventdesign.com.co/sitemap.xml
Host: https://eventdesign.com.co
`;

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
