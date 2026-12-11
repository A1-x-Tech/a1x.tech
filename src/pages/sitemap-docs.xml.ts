// Карта документации: обзор каждого сервера и страница каждого инструмента.
// Дата — последний коммит файла в docs/capabilities репозитория сервера. Формат и порядок — как на прежнем сайте:
// сначала адреса с меньшим числом «/», внутри — по алфавиту.
import { baseOf, servers } from '../data/servers.mjs'
import { docsBySlug } from '../lib/capabilities.mjs'

const SITE = 'https://a1x.tech'

export async function GET() {
  const docs = await docsBySlug()
  const urls = servers.flatMap((server) =>
    docs.get(server.slug).map((page) => ({
      path: page.name === 'index' ? `${baseOf(server)}/` : `${baseOf(server)}/${page.name}/`,
      date: page.date,
      overview: page.name === 'index',
    })),
  )
  const slashes = (path: string) => path.split('/').length - 1
  urls.sort((a, b) => slashes(a.path) - slashes(b.path) || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
  const entries = urls.map(({ path, date, overview }) =>
    [
      '    <url>',
      `        <loc>${SITE}${path}</loc>`,
      `        <lastmod>${date}</lastmod>`,
      `        <changefreq>${overview ? 'weekly' : 'monthly'}</changefreq>`,
      `        <priority>${overview ? '0.8' : '0.5'}</priority>`,
      '    </url>',
    ].join('\n'),
  )
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n\n' +
    entries.join('\n') +
    '\n\n</urlset>\n'
  return new Response(xml)
}
