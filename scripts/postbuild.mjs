// Шаг после сборки Astro. Запуск — из npm run build: node scripts/postbuild.mjs dist
//
// Starlight сам пишет карту сайта двумя файлами: sitemap-index.xml и sitemap-0.xml.
// У сайта свои карты, как на прежнем сайте: sitemap.xml из public/ и sitemap-docs.xml из src/pages/sitemap-docs.xml.ts — их называет robots.txt.
// Скрипт убирает файлы Starlight, чтобы в сборке не было двух разных карт.
import { existsSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const dist = process.argv[2]
if (!dist || !existsSync(dist)) {
  console.error('Нужна папка сборки: node scripts/postbuild.mjs dist')
  process.exit(2)
}
for (const name of ['sitemap.xml', 'sitemap-docs.xml']) {
  if (!existsSync(join(dist, name))) {
    console.error(`В сборке нет ${name}: sitemap.xml приходит из public/, sitemap-docs.xml собирает src/pages/sitemap-docs.xml.ts`)
    process.exit(1)
  }
}
const generated = readdirSync(dist).filter((name) => name === 'sitemap-index.xml' || /^sitemap-\d+\.xml$/.test(name))
for (const name of generated) rmSync(join(dist, name))
console.log(`Карты сайта: sitemap.xml и sitemap-docs.xml; убраны файлы Starlight: ${generated.join(', ') || 'нет'}`)
