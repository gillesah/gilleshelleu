import { pageRoutes } from '../../data/routes'

// Cloudflare Pages redirige /page vers /page/ (308) : le sitemap donne l'URL finale.
export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  const urls = pageRoutes
    .map((r) => `  <url><loc>https://gilleshelleu.com${r === '/' ? r : `${r}/`}</loc></url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
})
