import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders'
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema'
import { defineCollection } from 'astro:content'
import { servers } from './data/servers.mjs'
import { capabilitiesLoader } from './lib/docs-loader.mjs'

export const collections = {
  // Главная и политика конфиденциальности на двух языках. Документация серверов — не здесь: она в коллекции capabilities.
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Подписи поиска по-русски: без этого файла Pagefind на Starlight 0.43.2 пишет строку о результатах по-английски.
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  // Документация MCP-серверов: при сборке приходит из docs/capabilities их репозиториев на GitHub, в этом репозитории её нет.
  // Страницы — src/pages/docs и src/pages/en/docs.
  capabilities: defineCollection({ loader: capabilitiesLoader(servers) }),
}
