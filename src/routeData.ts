// Что страница отдаёт поисковикам и мессенджерам сверх стандартного набора Starlight.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data'
import { isCapabilityPage, isHome, isPrivacy } from './lib/routes.mjs'

const SITE = 'https://a1x.tech'

/** Картинка для ссылок и язык — по языку страницы, как на прежнем сайте. */
const BY_LANG = {
  ru: { image: '/og-image.png', locale: 'ru_RU', alternate: 'en_US' },
  en: { image: '/og-image-en.png', locale: 'en_US', alternate: 'ru_RU' },
} as const

type Route = App.Locals['starlightRoute']
type Link = Extract<Route['sidebar'][number], { type: 'link' }>

function flatten(entries: Route['sidebar']): Link[] {
  return entries.flatMap((entry) => (entry.type === 'link' ? [entry] : flatten(entry.entries)))
}

/**
 * Меню на английских страницах. Starlight дописывает /en к каждой внутренней ссылке меню английской страницы,
 * а в меню ссылки уже полные: /en/docs/… для английской документации и /docs/… для русской. Убираем лишнее /en
 * и заново отмечаем открытую страницу. На страницах документации по этому же меню пересчитываем стрелки «назад — вперёд».
 */
function fixEnglishSidebar(route: Route, pathname: string) {
  const links = flatten(route.sidebar)
  for (const link of links) {
    if (link.href.startsWith('/en/')) link.href = link.href.slice(3)
    link.isCurrent = link.href === pathname
  }
  if (!isCapabilityPage(route.id)) return
  const index = links.findIndex((link) => link.isCurrent)
  route.pagination = index < 0 ? {} : { prev: links[index - 1], next: links[index + 1] }
}

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute
  const { id } = route
  if (route.locale === 'en') {
    const pathname = decodeURI(context.url.pathname).replace(/\/?$/, '/')
    fixEnglishSidebar(route, pathname)
  }
  const lang = route.lang === 'en' ? 'en' : 'ru'
  const own = BY_LANG[lang]
  const head = route.head
  const meta = (key: string) => route.head.find((tag) => tag.tag === 'meta' && (tag.attrs?.property === key || tag.attrs?.name === key))

  // Документация сервера есть на одном языке: ссылки «эта же страница на другом языке» Starlight ставит на несуществующий адрес — убираем.
  if (isCapabilityPage(id)) {
    route.head = head.filter((tag) => !(tag.tag === 'link' && tag.attrs?.rel === 'alternate' && 'hreflang' in (tag.attrs ?? {})))
  }

  // Карта сайта — два файла, как на прежнем сайте: sitemap.xml (главная и политика) и sitemap-docs.xml (документация). Оба названы в robots.txt.
  for (const tag of route.head) {
    if (tag.tag === 'link' && tag.attrs?.rel === 'sitemap') tag.attrs.href = '/sitemap.xml'
  }

  // Страница 404 одна на оба языка и в поиск не попадает: noindex, без своего адреса и языковых пар, как на прежнем сайте.
  if (id === '404') {
    route.head = route.head.filter(
      (tag) =>
        !(tag.tag === 'link' && (tag.attrs?.rel === 'canonical' || tag.attrs?.rel === 'alternate')) &&
        !(tag.tag === 'meta' && tag.attrs?.property === 'og:url'),
    )
    const robots = meta('robots')
    if (robots?.attrs) robots.attrs.content = 'noindex, follow'
    return
  }

  // Заголовок для соцсетей — тот же, что в окне браузера, с « | A1», как на прежнем сайте.
  const title = route.head.find((tag) => tag.tag === 'title')?.content
  const ogTitle = meta('og:title')
  if (title && ogTitle?.attrs) ogTitle.attrs.content = title

  const ogLocale = meta('og:locale')
  if (ogLocale?.attrs) ogLocale.attrs.content = own.locale

  route.head.push(
    { tag: 'meta', attrs: { property: 'og:image', content: SITE + own.image } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
  )

  // Главная и политика — страницы сайта, а не статьи.
  if (isHome(id) || isPrivacy(id)) {
    const ogType = meta('og:type')
    if (ogType?.attrs) ogType.attrs.content = 'website'
  }

  if (isHome(id)) {
    route.head.push(
      { tag: 'meta', attrs: { property: 'og:locale:alternate', content: own.alternate } },
      { tag: 'meta', attrs: { name: 'twitter:image', content: SITE + own.image } },
    )
  }

  // Разметка политики для поисковиков — как на прежнем сайте: страница и цепочка «A1 → Политика».
  if (isPrivacy(id)) {
    const { title: name, description } = route.entry.data
    const url = route.head.find((tag) => tag.tag === 'link' && tag.attrs?.rel === 'canonical')?.attrs?.href
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebPage', name, description, inLanguage: lang, url },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'A1', item: SITE + (lang === 'en' ? '/en/' : '/') },
            { '@type': 'ListItem', position: 2, name },
          ],
        },
      ],
    }
    route.head.push({ tag: 'script', attrs: { type: 'application/ld+json' }, content: JSON.stringify(jsonLd).replace(/</g, '\\u003c') })
  }
})
