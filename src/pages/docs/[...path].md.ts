// Markdown-копии страниц документации на русском: /docs/<сервер>/index.md и /docs/<сервер>/<инструмент>.md.
// Текст — тот же, из которого собрана HTML-страница.
import type { APIRoute } from 'astro'
import { markdownPaths } from '../../lib/capabilities.mjs'

export const getStaticPaths = () => markdownPaths('ru')

export const GET: APIRoute = ({ props }) => new Response(props.markdown)
