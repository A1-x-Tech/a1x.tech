// Markdown-копии страниц документации на английском: /en/docs/<сервер>/index.md и /en/docs/<сервер>/<инструмент>.md.
// Текст — тот же, из которого собрана HTML-страница.
import type { APIRoute } from 'astro'
import { markdownPaths } from '../../../lib/capabilities.mjs'

export const getStaticPaths = () => markdownPaths('en')

export const GET: APIRoute = ({ props }) => new Response(props.markdown)
