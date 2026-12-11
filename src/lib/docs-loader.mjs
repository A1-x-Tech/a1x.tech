// Загрузчик коллекции capabilities: документация MCP-серверов из их репозиториев на GitHub.
//
// Источник — папка docs/capabilities в репозитории каждого сервера из src/data/servers.mjs: index.md и по файлу
// на инструмент. Репозитории открытые. Загрузчик клонирует их без содержимого файлов (git clone --filter=blob:none)
// и достаёт только docs/capabilities; история коммитов нужна для дат в sitemap-docs.xml.
// Клоны лежат в node_modules/.cache/mcp-docs и при следующей сборке только обновляются.
//
// Запись коллекции — один сервер, id — его slug. В записи страницы сервера: имя в адресе, текст и дата
// последнего коммита файла. Подчёркивания в именах файлов становятся дефисами, как в адресах страниц;
// ссылки ./имя.md на такие файлы в тексте правятся так же.
//
// Сборка останавливается с понятной ошибкой, если репозиторий недоступен, в нём нет index.md,
// у страницы нет заголовка # или ссылка ./… ведёт на файл, которого нет.
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, rm } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { promisify } from 'node:util'
import { z } from 'astro/zod'

const exec = promisify(execFile)
const CACHE = join(process.cwd(), 'node_modules', '.cache', 'mcp-docs')
const SOURCE = 'docs/capabilities'
const PARALLEL = 8

/** git без вопросов о логине: если репозиторий закрыли или переименовали, команда падает, а не ждёт ввода. */
async function git(args, cwd) {
  const { stdout } = await exec('git', args, {
    cwd,
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
    maxBuffer: 16 * 1024 * 1024,
  })
  return stdout.trim()
}

/** Клон репозитория с одной папкой docs/capabilities: обновить сохранённый или сделать новый. */
async function checkout(repo) {
  const dir = join(CACHE, repo)
  if (existsSync(join(dir, '.git'))) {
    try {
      await git(['fetch', '--quiet', 'origin', 'HEAD'], dir)
      await git(['reset', '--quiet', '--hard', 'FETCH_HEAD'], dir)
      return dir
    } catch {
      await rm(dir, { recursive: true, force: true })
    }
  }
  await mkdir(dirname(dir), { recursive: true })
  try {
    await git(['clone', '--quiet', '--filter=blob:none', '--no-checkout', `https://github.com/${repo}.git`, dir])
    await git(['sparse-checkout', 'set', '--no-cone', `/${SOURCE}/`], dir)
    await git(['checkout', '--quiet'], dir)
  } catch (error) {
    throw new Error(`${repo}: не удалось забрать репозиторий с GitHub — ${error.stderr?.trim() || error.message}`)
  }
  return dir
}

const urlName = (file) => file.replace(/_/g, '-')
const byName = (a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)

/** Страницы одного сервера: { name, markdown, date } по алфавиту имён в адресе, обзор — name 'index'. */
async function readServer(server) {
  const dir = await checkout(server.repo)
  const where = `${server.repo}/${SOURCE}`
  if (!existsSync(join(dir, SOURCE))) throw new Error(`${where}: папки нет`)

  const files = (await readdir(join(dir, SOURCE), { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name)
  if (!files.includes('index.md')) throw new Error(`${where}: нет index.md`)
  const known = new Set(files.map(urlName))
  if (known.size !== files.length) throw new Error(`${where}: после замены _ на - совпали имена файлов`)
  const renamed = files.filter((file) => urlName(file) !== file)

  const pages = []
  for (const file of files) {
    let markdown = await readFile(join(dir, SOURCE, file), 'utf8')
    for (const old of renamed) markdown = markdown.replaceAll(`(./${old})`, `(./${urlName(old)})`)
    if (!markdown.split('\n').some((line) => line.startsWith('# '))) throw new Error(`${where}/${file}: нет заголовка #`)
    for (const [, target] of markdown.matchAll(/\]\(\.\/([^)\s]+)\)/g)) {
      if (!known.has(target)) throw new Error(`${where}/${file}: ссылка ./${target} ведёт на файл, которого нет`)
    }
    const date = await git(['log', '-1', '--format=%cs', '--', `${SOURCE}/${file}`], dir)
    pages.push({ name: urlName(file).slice(0, -3), markdown, date })
  }
  const commit = await git(['rev-parse', '--short', 'HEAD'], dir)
  return { repo: server.repo, commit, pages: pages.sort(byName) }
}

/** fn по каждому элементу, не больше limit одновременно; порядок результатов — как у items. */
async function mapLimit(items, limit, fn) {
  const results = new Array(items.length)
  let next = 0
  const worker = async () => {
    while (next < items.length) {
      const index = next++
      results[index] = await fn(items[index])
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker))
  return results
}

const pageSchema = z.object({
  name: z.string().regex(/^[A-Za-z0-9-]+$/),
  markdown: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
})

/** @param {{ slug: string, repo: string }[]} servers */
export function capabilitiesLoader(servers) {
  return {
    name: 'mcp-capabilities',
    schema: z.object({ repo: z.string(), commit: z.string(), pages: z.array(pageSchema).min(1) }),
    async load({ store, logger, parseData, generateDigest }) {
      const docs = await mapLimit(servers, PARALLEL, readServer)
      store.clear()
      for (const [index, server] of servers.entries()) {
        const data = await parseData({ id: server.slug, data: docs[index] })
        store.set({ id: server.slug, data, digest: generateDigest(data) })
      }
      const pages = docs.reduce((sum, server) => sum + server.pages.length, 0)
      logger.info(`Документация: ${servers.length} серверов, ${pages} страниц из docs/capabilities репозиториев`)
    },
  }
}
