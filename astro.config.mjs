import { satteri } from '@astrojs/markdown-satteri'
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import { metrikaScript } from './src/data/metrika.mjs'
import { baseOf, groups, servers } from './src/data/servers.mjs'

/**
 * Боковое меню страниц из коллекции (политика конфиденциальности): группы серверов, как на главной.
 * На страницах документации меню собирает src/lib/capabilities.mjs — там пункт открытого сервера раскрыт.
 */
const sidebar = groups.map((group) => ({
  label: group.label.ru,
  translations: { en: group.label.en },
  items: servers
    .filter((server) => server.group === group.id)
    .map((server) => ({ label: server.name.ru, translations: { en: server.name.en }, link: `${baseOf(server)}/` })),
}))

export default defineConfig({
  site: 'https://a1x.tech',
  // Текст переносится как есть: без замены прямых кавычек и апострофов на типографские.
  // Обработчик Markdown — тот же, что Astro ставит по умолчанию; остальная разметка, включая таблицы, остаётся включённой.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  // Входа в документацию отдельной страницей нет: /docs/ и /en/docs/ ведут к карточкам серверов на главной.
  redirects: {
    '/docs': '/#products',
    '/en/docs': '/en/#products',
  },
  integrations: [
    starlight({
      title: 'A1',
      // Логотип в шапке вместо названия сайта. Название остаётся текстом ссылки для программ экранного доступа.
      logo: { src: './src/assets/a1-logo.svg', replacesTitle: true },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Русский', lang: 'ru' },
        en: { label: 'English', lang: 'en' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/A1-x-Tech' },
        { icon: 'telegram', label: 'Telegram', href: 'https://t.me/zaharleto' },
      ],
      sidebar,
      customCss: [
        './src/styles/colors.css',
        './src/styles/radius.css',
        './src/styles/buttons.css',
        './src/styles/pagination.css',
        './src/styles/header.css',
        './src/styles/home.css',
      ],
      head: [
        { tag: 'meta', attrs: { name: 'robots', content: 'index, follow, max-image-preview:large' } },
        // Цвет панели браузера на телефоне — фон страницы в тёмной теме.
        { tag: 'meta', attrs: { name: 'theme-color', content: '#262625' } },
        // Значок сайта: Starlight сам ставит ссылку на /favicon.svg. Эта строка — запасной ICO для Safari, как советует документация Starlight.
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
        // Счётчик Яндекс Метрики. Запасная картинка для браузеров без JavaScript — в src/components/SkipLink.astro.
        { tag: 'script', content: metrikaScript },
      ],
      // Картинка для ссылок, языковые пары страниц, карта сайта — в src/routeData.ts.
      routeMiddleware: './src/routeData.ts',
      components: {
        // Ссылка «Перейти к содержимому» и запасная картинка счётчика Метрики.
        SkipLink: './src/components/SkipLink.astro',
        // Кнопка языка — только у страниц, которые есть на обоих языках.
        LanguageSelect: './src/components/LanguageSelect.astro',
        // Выбор темы: круглая кнопка с меню в шапке, три значка в ряд внизу выдвижного меню.
        ThemeSelect: './src/components/ThemeSelect.astro',
        // Подвал: строка о компании и ссылка на политику конфиденциальности, как на прежнем сайте.
        Footer: './src/components/Footer.astro',
      },
    }),
  ],
})
