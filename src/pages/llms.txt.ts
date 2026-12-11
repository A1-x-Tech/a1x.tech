// llms.txt: что такое A1 и где документация каждого MCP-сервера. Число инструментов — по страницам в его docs/capabilities.
// Порядок серверов — как в src/data/servers.mjs.
import { baseOf, servers } from '../data/servers.mjs'
import { docsBySlug } from '../lib/capabilities.mjs'

const SITE = 'https://a1x.tech'

function plural(n: number, one: string, few: string, many: string) {
  if (n % 100 >= 11 && n % 100 <= 14) return many
  if (n % 10 === 1) return one
  if (n % 10 >= 2 && n % 10 <= 4) return few
  return many
}

const toolsLabel = (n: number, lang: string) =>
  lang === 'en' ? `${n} tool${n === 1 ? '' : 's'}` : `${n} ${plural(n, 'инструмент', 'инструмента', 'инструментов')}`

export async function GET() {
  const docs = await docsBySlug()
  const list = (lang: 'ru' | 'en') =>
    servers
      .filter((server) => server.lang === lang)
      .map((server) => {
        const base = SITE + baseOf(server)
        const tools = docs.get(server.slug).length - 1
        const description = server.description[lang].replace(/\.+$/, '')
        return `- [${server.name[lang]}](${base}/): ${toolsLabel(tools, lang)} — ${description} ([markdown](${base}/index.md))`
      })
  const lines = [
    '# A1 — MCP-серверы и агентские скилы',
    '',
    '> A1 — инженерная AI-компания: открытые MCP-серверы (MIT, npm) для Яндекса, Google,',
    '> VK, Авито и Yango и агентские скилы для повторяемых задач. У каждой HTML-страницы',
    '> документации есть markdown-вариант: адрес страницы инструмента /docs/s/t/ отвечает',
    '> и как /docs/s/t.md; индекс сервера — /docs/s/index.md.',
    '',
    '## Документация MCP-серверов (по-русски)',
    '',
    ...list('ru'),
    '',
    '## MCP server documentation (in English)',
    '',
    ...list('en'),
    '',
    '## Репозитории',
    '',
    '- [GitHub: A1-x-Tech](https://github.com/A1-x-Tech)',
    '- [GitHub: askads](https://github.com/askads)',
    '- [Telegram](https://t.me/zaharleto)',
    '',
  ]
  return new Response(lines.join('\n'))
}
