// Виды страниц по их адресу в Starlight (id — адрес без косых черт по краям).

/** Страница документации сервера: docs/… или en/docs/…. */
export const isCapabilityPage = (id) => /^(en\/)?docs\//.test(id)

/** Главная: '' или 'en'. */
export const isHome = (id) => id === '' || id === 'en'

/** Политика конфиденциальности: privacy или en/privacy. */
export const isPrivacy = (id) => id === 'privacy' || id === 'en/privacy'
