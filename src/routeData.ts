// Что страница отдаёт поисковикам и мессенджерам сверх стандартного набора Starlight.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data'
import { isCapabilityPage, isHome } from './lib/routes.mjs'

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

  // Документация сервера есть на одном языке: ссылки «эта же страница на другом языке» Starlight ставит на несуществующий адрес — убираем.
  if (isCapabilityPage(id)) {
    route.head = head.filter((tag) => !(tag.tag === 'link' && tag.attrs?.rel === 'alternate' && 'hreflang' in (tag.attrs ?? {})))
  }

  // Карта сайта — два файла, как на прежнем сайте: sitemap.xml (главная и политика) и sitemap-docs.xml (документация). Оба названы в robots.txt.
  for (const tag of route.head) {
    if (tag.tag === 'link' && tag.attrs?.rel === 'sitemap') tag.attrs.href = '/sitemap.xml'
  }

  const ogLocale = route.head.find((tag) => tag.tag === 'meta' && tag.attrs?.property === 'og:locale')
  if (ogLocale?.attrs) ogLocale.attrs.content = own.locale

  route.head.push(
    { tag: 'meta', attrs: { property: 'og:image', content: SITE + own.image } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
  )

  if (isHome(id)) {
    const ogType = route.head.find((tag) => tag.tag === 'meta' && tag.attrs?.property === 'og:type')
    if (ogType?.attrs) ogType.attrs.content = 'website'
    route.head.push(
      { tag: 'meta', attrs: { property: 'og:locale:alternate', content: own.alternate } },
      { tag: 'meta', attrs: { name: 'twitter:image', content: SITE + own.image } },
    )
  }
})
