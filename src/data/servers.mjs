// MCP-серверы, у которых на сайте есть документация.
// Порядок — как в карточках главной. Названия и описания — те же, что в карточках главной (src/content/docs/index.mdx и en/index.mdx).
// lang — язык документации сервера: ru → /docs/<slug>/, en → /en/docs/<slug>/.
// repo — репозиторий сервера на GitHub: тексты страниц документации сайт при сборке берёт из его папки docs/capabilities (src/lib/docs-loader.mjs).

/** Группы серверов: порядок и названия — как на главной. */
export const groups = [
  { id: 'yandex', label: { ru: 'Яндекс', en: 'Yandex' } },
  { id: 'yango', label: { ru: 'Yango', en: 'Yango' } },
  { id: 'google', label: { ru: 'Google', en: 'Google' } },
  { id: 'vk-avito', label: { ru: 'VK и Авито', en: 'VK and Avito' } },
]

export const servers = [
  {
    "slug": "yandex-direct",
    "lang": "ru",
    "repo": "askads/mcp-yandex-direct",
    "group": "yandex",
    "name": {
      "ru": "Яндекс Директ",
      "en": "Yandex Direct"
    },
    "description": {
      "ru": "Контекстная реклама: кампании, группы, ставки, объявления и статистика.",
      "en": "Search advertising: campaigns, ad groups, bids, ads and statistics."
    }
  },
  {
    "slug": "yandex-metrica",
    "lang": "ru",
    "repo": "askads/mcp-yandex-metrica",
    "group": "yandex",
    "name": {
      "ru": "Яндекс Метрика",
      "en": "Yandex Metrica"
    },
    "description": {
      "ru": "Веб-аналитика: посещаемость, источники трафика, поведение и конверсии по целям.",
      "en": "Web analytics: traffic, sources, on-site behaviour and goal conversions."
    }
  },
  {
    "slug": "yandex-wordstat",
    "lang": "ru",
    "repo": "askads/mcp-yandex-wordstat",
    "group": "yandex",
    "name": {
      "ru": "Яндекс Вордстат",
      "en": "Yandex Wordstat"
    },
    "description": {
      "ru": "Статистика поисковых запросов: частотность, похожие фразы, динамика и регионы.",
      "en": "Search-query statistics: volumes, related phrases, trends and regions."
    }
  },
  {
    "slug": "yandex-audience",
    "lang": "ru",
    "repo": "A1-x-Tech/mcp-yandex-audience",
    "group": "yandex",
    "name": {
      "ru": "Яндекс Аудитории",
      "en": "Yandex Audience"
    },
    "description": {
      "ru": "Сегменты, пиксели и похожие аудитории для таргетинга.",
      "en": "Segments, pixels and look-alike audiences for targeting."
    }
  },
  {
    "slug": "yandex-merchants",
    "lang": "ru",
    "repo": "A1-x-Tech/mcp-yandex-merchants",
    "group": "yandex",
    "name": {
      "ru": "Яндекс Товары",
      "en": "Yandex Merchants"
    },
    "description": {
      "ru": "Фиды, товарные предложения и цены в merchants.yandex.ru.",
      "en": "Feeds, product offers and prices in merchants.yandex.ru."
    }
  },
  {
    "slug": "yandex-dostavka",
    "lang": "ru",
    "repo": "A1-x-Tech/mcp-yandex-dostavka",
    "group": "yandex",
    "name": {
      "ru": "Яндекс Доставка",
      "en": "Yandex Delivery"
    },
    "description": {
      "ru": "Расчёт стоимости, заявки и трекинг отправлений.",
      "en": "Price calculation, delivery claims and shipment tracking."
    }
  },
  {
    "slug": "yango-retail",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-yango-retail",
    "group": "yango",
    "name": {
      "ru": "Yango Tech Retail",
      "en": "Yango Tech Retail"
    },
    "description": {
      "ru": "Продуктовый ритейл: заказы, товары, цены, остатки и магазины.",
      "en": "Grocery retail: orders, products, prices, stocks and stores."
    }
  },
  {
    "slug": "yango-delivery",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-yango-delivery",
    "group": "yango",
    "name": {
      "ru": "Yango Delivery",
      "en": "Yango Delivery"
    },
    "description": {
      "ru": "B2B экспресс-доставка: расчёт цены, заявки и трекинг.",
      "en": "B2B express courier: price calculation, claims and tracking."
    }
  },
  {
    "slug": "google-search-console",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-search-console",
    "group": "google",
    "name": {
      "ru": "Google Search Console",
      "en": "Google Search Console"
    },
    "description": {
      "ru": "Поисковая аналитика, карты сайта, инспекция URL и управление сайтами.",
      "en": "Search analytics, sitemaps, URL inspection and site management."
    }
  },
  {
    "slug": "google-merchants",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-merchants",
    "group": "google",
    "name": {
      "ru": "Google Merchant Center",
      "en": "Google Merchant Center"
    },
    "description": {
      "ru": "Товары, источники данных, промоакции, конкурентность цен и отчёты.",
      "en": "Products, data sources, promotions, price competitiveness and reports."
    }
  },
  {
    "slug": "google-business",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-business",
    "group": "google",
    "name": {
      "ru": "Google Business Profile",
      "en": "Google Business Profile"
    },
    "description": {
      "ru": "Точки, отзывы, публикации и метрики эффективности.",
      "en": "Locations, reviews, posts and performance metrics."
    }
  },
  {
    "slug": "google-tagmanager",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-tagmanager",
    "group": "google",
    "name": {
      "ru": "Google Tag Manager",
      "en": "Google Tag Manager"
    },
    "description": {
      "ru": "Аккаунты, контейнеры, рабочие области, теги, триггеры и переменные (API v2).",
      "en": "Accounts, containers, workspaces, tags, triggers and variables (API v2)."
    }
  },
  {
    "slug": "google-forms",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-forms",
    "group": "google",
    "name": {
      "ru": "Google Forms",
      "en": "Google Forms"
    },
    "description": {
      "ru": "Создание форм, управление вопросами и чтение ответов.",
      "en": "Form creation, question management and response reading."
    }
  },
  {
    "slug": "google-crux",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-crux",
    "group": "google",
    "name": {
      "ru": "Chrome UX Report",
      "en": "Chrome UX Report"
    },
    "description": {
      "ru": "Core Web Vitals по реальным пользователям (LCP, INP, CLS) и история за 40 недель для любого origin.",
      "en": "Real-user Core Web Vitals (LCP, INP, CLS) and 40-week history for any origin."
    }
  },
  {
    "slug": "google-docs",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-docs",
    "group": "google",
    "name": {
      "ru": "Google Docs",
      "en": "Google Docs"
    },
    "description": {
      "ru": "Чтение и правка документов: текст, стили, таблицы, картинки и комментарии.",
      "en": "Reading and editing documents: text, styles, tables, images and comments."
    }
  },
  {
    "slug": "google-sheets",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-sheets",
    "group": "google",
    "name": {
      "ru": "Google Sheets",
      "en": "Google Sheets"
    },
    "description": {
      "ru": "Таблицы: чтение и запись диапазонов, форматирование, диаграммы и доступы.",
      "en": "Spreadsheets: reading and writing ranges, formatting, charts and sharing."
    }
  },
  {
    "slug": "google-slides",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-slides",
    "group": "google",
    "name": {
      "ru": "Google Slides",
      "en": "Google Slides"
    },
    "description": {
      "ru": "Презентации: слайды, текст, фигуры, таблицы, заметки докладчика и экспорт.",
      "en": "Presentations: slides, text, shapes, tables, speaker notes and export."
    }
  },
  {
    "slug": "google-drive",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-drive",
    "group": "google",
    "name": {
      "ru": "Google Drive",
      "en": "Google Drive"
    },
    "description": {
      "ru": "Файлы: поиск, загрузка, экспорт, доступы и комментарии.",
      "en": "Files: search, upload, export, sharing and comments."
    }
  },
  {
    "slug": "google-gmail",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-gmail",
    "group": "google",
    "name": {
      "ru": "Gmail",
      "en": "Gmail"
    },
    "description": {
      "ru": "Почта: поиск, чтение и отправка писем, черновики и ярлыки.",
      "en": "Email: search, read and send messages, drafts and labels."
    }
  },
  {
    "slug": "google-calendar",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-calendar",
    "group": "google",
    "name": {
      "ru": "Google Calendar",
      "en": "Google Calendar"
    },
    "description": {
      "ru": "События, участники, Google Meet, повторения и статус занятости.",
      "en": "Events, attendees, Google Meet, recurrence and free/busy status."
    }
  },
  {
    "slug": "google-chat",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-chat",
    "group": "google",
    "name": {
      "ru": "Google Chat",
      "en": "Google Chat"
    },
    "description": {
      "ru": "Пространства, сообщения, треды, реакции и участники.",
      "en": "Spaces, messages, threads, reactions and memberships."
    }
  },
  {
    "slug": "google-contacts",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-contacts",
    "group": "google",
    "name": {
      "ru": "Google Contacts",
      "en": "Google Contacts"
    },
    "description": {
      "ru": "Контакты и группы: поиск, создание, обновление и пакетные операции.",
      "en": "Contacts and groups: search, create, update and batch operations."
    }
  },
  {
    "slug": "google-tasks",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-tasks",
    "group": "google",
    "name": {
      "ru": "Google Tasks",
      "en": "Google Tasks"
    },
    "description": {
      "ru": "Списки задач: сроки, заметки, подзадачи и отметки о выполнении.",
      "en": "Task lists: due dates, notes, subtasks and completion tracking."
    }
  },
  {
    "slug": "google-apps-script",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-apps-script",
    "group": "google",
    "name": {
      "ru": "Google Apps Script",
      "en": "Google Apps Script"
    },
    "description": {
      "ru": "Скрипт-проекты: код, версии, деплойменты и запуск функций.",
      "en": "Script projects: code, versions, deployments and function runs."
    }
  },
  {
    "slug": "google-custom-search",
    "lang": "en",
    "repo": "A1-x-Tech/mcp-google-custom-search",
    "group": "google",
    "name": {
      "ru": "Google Custom Search",
      "en": "Google Custom Search"
    },
    "description": {
      "ru": "Поиск по вебу и картинкам через Programmable Search Engine.",
      "en": "Web and image search through a Programmable Search Engine."
    }
  },
  {
    "slug": "avito-ads",
    "lang": "ru",
    "repo": "A1-x-Tech/mcp-avito-ads",
    "group": "vk-avito",
    "name": {
      "ru": "Авито Реклама",
      "en": "Avito Ads"
    },
    "description": {
      "ru": "Кампании, группы, ставки, бюджеты, статистика и ОРД-договоры.",
      "en": "Campaigns, groups, bids, budgets, statistics and ORD contracts."
    }
  }
]


/** Адрес раздела документации сервера: /docs/<slug> или /en/docs/<slug>, без косой черты в конце. */
export const baseOf = (server) => (server.lang === 'en' ? '/en' : '') + '/docs/' + server.slug
