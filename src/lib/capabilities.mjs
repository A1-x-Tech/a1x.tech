// Страницы документации MCP-серверов: /docs/<сервер>/… и /en/docs/<сервер>/….
//
// Источник страницы — markdown-файл в public/: public/docs/<сервер>/<инструмент>.md, у обзора сервера — index.md.
// Этот же файл сайт отдаёт как .md-копию страницы, байт в байт.
//
// Markdown здесь узкий, как в каталогах docs/capabilities репозиториев серверов: заголовки # и ##, абзацы,
// плоские списки «- », однострочные цитаты «> », таблицы, `код`, **жирный**, [ссылки](…) и <code>…</code>.
// Одиночные * и _ — буквальные, < в тексте — текст. Поэтому разбор свой, а не общий markdown Astro:
// общий сделал бы из "*store*" курсив, а из <…> — тег.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import GithubSlugger from 'github-slugger'
import { baseOf, groups, servers } from '../data/servers.mjs'

const PUBLIC = join(process.cwd(), 'public')

/** Подписи обвязки страницы на языке документации сервера. */
export const ui = {
  ru: {
    overview: 'Обзор',
    other: 'Другие инструменты',
    ctaTitle: (name) => `Подключить MCP-сервер ${name} к AI-агенту`,
    ctaBody:
      'Открытый код, MIT, npm-пакет. Инструкция по подключению к Claude, Cursor и Codex — в репозитории; вопросы по внедрению — в Telegram.',
    ctaGithub: 'Репозиторий на GitHub',
    home: '/',
  },
  en: {
    overview: 'Overview',
    other: 'Other tools',
    ctaTitle: (name) => `Connect the ${name} MCP server to your AI agent`,
    ctaBody:
      'Open source, MIT, on npm. Setup instructions for Claude, Cursor and Codex are in the repository; adoption questions — Telegram.',
    ctaGithub: 'GitHub repository',
    home: '/en/',
  },
}

// ── Файлы ────────────────────────────────────────────────────────────────────

/** Имена файлов сервера без .md: 'index' и инструменты по алфавиту. */
function filesOf(server) {
  return readdirSync(join(PUBLIC, baseOf(server)))
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.slice(0, -3))
    .sort()
}

export function readSource(server, file) {
  return readFileSync(join(PUBLIC, baseOf(server), `${file}.md`), 'utf8')
}

/** Пути для getStaticPaths: «сервер» для обзора и «сервер/инструмент» для страницы инструмента. */
export function capabilityPaths(lang) {
  return servers
    .filter((server) => server.lang === lang)
    .flatMap((server) =>
      filesOf(server).map((file) => ({
        params: { path: file === 'index' ? server.slug : `${server.slug}/${file}` },
        props: { slug: server.slug, file },
      })),
    )
}

export const serverBySlug = (slug) => servers.find((server) => server.slug === slug)

// ── Разбор markdown ──────────────────────────────────────────────────────────

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeAttr = (text) => escapeHtml(text).replace(/"/g, '&quot;')
const unescapeHtml = (text) =>
  text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&')

/**
 * Адрес ссылки из markdown сервера:
 * ./инструмент.md → страница инструмента на сайте; ./index.md → обзор сервера;
 * ../ФАЙЛ → файл в папке docs репозитория на GitHub; http(s) — как есть, в новой вкладке.
 */
function linkTarget(server, url) {
  const base = baseOf(server)
  if (/^https?:\/\//.test(url)) return { href: url, external: true }
  if (url.startsWith('#')) return { href: url, external: false }
  if (url.startsWith('./')) {
    const name = url.slice(2).replace(/\.md$/, '')
    return { href: name === 'index' ? `${base}/` : `${base}/${name}/`, external: false }
  }
  if (url.startsWith('../')) {
    return { href: `https://github.com/${server.repo}/blob/main/docs/${url.slice(3)}`, external: true }
  }
  throw new Error(`${server.slug}: непонятная ссылка ${url}`)
}

function renderInline(server, source) {
  let text = escapeHtml(source.replace(/<code>/g, '`').replace(/<\/code>/g, '`'))
  const stash = []
  const put = (html) => `\u0000${stash.push(html) - 1}\u0000`
  text = text.replace(/`([^`]+)`/g, (_, code) => put(`<code>${code}</code>`))
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
    const { href, external } = linkTarget(server, unescapeHtml(url))
    const attrs = external ? ' target="_blank" rel="noopener"' : ''
    return put(`<a href="${escapeAttr(href)}"${attrs}>`) + label + put('</a>')
  })
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  return text.replace(/\u0000(\d+)\u0000/g, (_, index) => stash[Number(index)])
}

function renderTable(server, rows) {
  const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim())
  const head = cells(rows[0])
  const body = rows.slice(2).map(cells)
  const th = head.map((cell) => `<th>${renderInline(server, cell)}</th>`).join('')
  const trs = body.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(server, cell)}</td>`).join('')}</tr>`).join('')
  return `<table><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table>`
}

/** Текст страницы без заголовка # — его Starlight ставит сам. Заголовки ## получают id для оглавления справа. */
export function renderBody(server, markdown) {
  const lines = markdown.split('\n')
  const out = []
  const headings = []
  const slugger = new GithubSlugger()
  let para = []
  const flush = () => {
    if (para.length) out.push(`<p>${renderInline(server, para.join(' '))}</p>`)
    para = []
  }
  for (let i = 0; i < lines.length; ) {
    const line = lines[i]
    if (!line.trim()) {
      flush()
      i++
    } else if (line.startsWith('# ')) {
      flush()
      i++
    } else if (line.startsWith('## ')) {
      flush()
      const html = renderInline(server, line.slice(3))
      const text = plain(line.slice(3))
      const slug = slugger.slug(text)
      headings.push({ depth: 2, slug, text })
      out.push(`<h2 id="${slug}">${html}</h2>`)
      i++
    } else if (line.startsWith('- ')) {
      flush()
      const items = []
      while (i < lines.length && lines[i].startsWith('- ')) items.push(`<li>${renderInline(server, lines[i++].slice(2))}</li>`)
      out.push(`<ul>${items.join('')}</ul>`)
    } else if (line.startsWith('> ')) {
      flush()
      out.push(`<blockquote><p>${renderInline(server, line.slice(2))}</p></blockquote>`)
      i++
    } else if (line.startsWith('|')) {
      flush()
      const rows = []
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++])
      out.push(renderTable(server, rows))
    } else {
      para.push(line.trim())
      i++
    }
  }
  flush()
  return { html: out.join('\n'), headings }
}

// ── Заголовки и описание ─────────────────────────────────────────────────────

/** Текст без разметки: для описаний, подписей меню и оглавления. */
export function plain(text) {
  return text
    .replace(/<\/?code>/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim()
}

export function firstHeading(markdown) {
  const line = markdown.split('\n').find((row) => row.startsWith('# '))
  if (!line) throw new Error('нет заголовка #')
  return line.slice(2).trim()
}

/** «Продукт: Задача — MCP-инструмент (tool)» → «Задача»; «A1 · Продукт · Задача» → «Задача»; иначе заголовок целиком. */
export function shortTitle(heading) {
  const tool = heading.match(/^.+?: (.+?) — MCP/)
  if (tool) return tool[1]
  const parts = heading.split(' · ')
  return parts.length >= 3 ? parts[parts.length - 1] : heading
}

/** Описание страницы — первый абзац, не длиннее 300 знаков. */
export function descriptionOf(markdown, limit = 300) {
  const para = []
  let started = false
  for (const line of markdown.split('\n')) {
    if (line.startsWith('#')) continue
    if (!line.trim()) {
      if (started) break
      continue
    }
    if (line.startsWith('- ') || line.startsWith('> ') || line.startsWith('|')) {
      if (started) break
      continue
    }
    started = true
    para.push(line.trim())
  }
  let text = plain(para.join(' '))
  if (text.length > limit) text = text.slice(0, limit).replace(/\s+\S*$/, '').replace(/[,;:—\- ]+$/, '') + '…'
  return text
}

// ── Боковое меню ─────────────────────────────────────────────────────────────

/**
 * Разделы обзора сервера с его инструментами: заголовки ## и ссылки ./инструмент.md под ними.
 * Инструменты, которых в обзоре нет, — в разделе «Другие инструменты».
 */
function sectionsOf(server, lang) {
  const sections = []
  let current
  const listed = new Set()
  for (const line of readSource(server, 'index').split('\n')) {
    if (line.startsWith('## ')) {
      current = { label: plain(line.slice(3)), items: [] }
      sections.push(current)
      continue
    }
    const link = line.match(/^- \[([^\]]+)\]\(\.\/([A-Za-z0-9-]+)\.md\)/)
    if (link && current && link[2] !== 'index') {
      current.items.push({ label: plain(link[1]), link: `${baseOf(server)}/${link[2]}/` })
      listed.add(link[2])
    }
  }
  const rest = filesOf(server).filter((file) => file !== 'index' && !listed.has(file))
  if (rest.length) {
    sections.push({
      label: ui[lang].other,
      items: rest.map((file) => ({ label: shortTitle(firstHeading(readSource(server, file))), link: `${baseOf(server)}/${file}/` })),
    })
  }
  return sections.filter((section) => section.items.length)
}

/**
 * Меню всего сайта: группы серверов, как на главной. Если открыта документация сервера,
 * его пункт раскрыт: обзор и инструменты по разделам обзора.
 */
export function sidebarFor(lang, openSlug) {
  return groups.map((group) => ({
    label: group.label[lang],
    items: servers
      .filter((server) => server.group === group.id)
      .map((server) =>
        server.slug === openSlug
          ? {
              label: server.name[lang],
              items: [{ label: ui[lang].overview, link: `${baseOf(server)}/` }, ...sectionsOf(server, lang)],
            }
          : { label: server.name[lang], link: `${baseOf(server)}/` },
      ),
  }))
}
