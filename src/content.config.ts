import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders'
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema'
import { defineCollection } from 'astro:content'

export const collections = {
  // Главная и политика конфиденциальности на двух языках. Документация серверов — не здесь: src/pages/docs и src/pages/en/docs.
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Подписи поиска по-русски: без этого файла Pagefind на Starlight 0.43.2 пишет строку о результатах по-английски.
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
}
