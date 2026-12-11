#!/usr/bin/env bash
# Выкладка a1x.tech на russia-03: сборка Astro и rsync папки dist/ в каталог,
# из которого nginx отдаёт сайт.
#
#   ./deploy.sh             собрать и показать, что изменится на сервере (dry-run)
#   ./deploy.sh --apply     собрать и выложить, с подтверждением
#   ./deploy.sh --apply -y  то же без подтверждения
#   ./deploy.sh --help      эта справка
#
# Каталог на сервере становится точной копией dist/: файлы, которых нет в сборке,
# удаляются. Файлы сравниваются по содержимому, а не по времени: сборка каждый раз
# пишет файлы заново, а у неизменившихся на сервере остаются прежние ETag и
# Last-Modified. Вхост nginx (markdown по Accept: text/markdown, заголовок Link,
# 301 с /docs/, заголовки безопасности) лежит в ~/Projects/infra:
# ansible/files/vhosts/a1x-tech.conf.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REMOTE_HOST="gistrec@russia-03.vps.gistrec.cloud"
REMOTE_DIR="/home/gistrec/a1x-tech/"

APPLY=0
NO_CONFIRM=0
while [[ $# -gt 0 ]]; do
  case "$1" in
    --apply) APPLY=1; shift ;;
    -y | --no-confirm) NO_CONFIRM=1; shift ;;
    -h | --help)
      sed -n '2,15p' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *)
      echo "Неизвестный аргумент: $1. Справка: $0 --help" >&2
      exit 2
      ;;
  esac
done

cd "$ROOT"
npm ci --no-audit --no-fund
npm run build

# Неполная сборка не должна стереть с сервера то, чего в ней не оказалось.
for file in index.html en/index.html privacy/index.html en/privacy/index.html 404.html \
  robots.txt sitemap.xml sitemap-docs.xml llms.txt; do
  if [[ ! -s "dist/$file" ]]; then
    echo "В сборке нет dist/$file, выкладка отменена" >&2
    exit 1
  fi
done

if [[ $APPLY -eq 1 ]]; then
  DRY_RUN=""
  MODE="ВЫКЛАДКА"
else
  DRY_RUN="--dry-run"
  MODE="DRY RUN"
fi

echo
echo "=== $MODE ==="
echo "  сборка: $ROOT/dist/"
echo "  сервер: $REMOTE_HOST:$REMOTE_DIR"
echo "  файлы, которых нет в сборке, удаляются"
echo

if [[ $APPLY -eq 1 && $NO_CONFIRM -eq 0 ]]; then
  read -r -p "Выложить на сервер? [y/N] " answer
  if [[ ! "$answer" =~ ^[Yy]$ ]]; then
    echo "Отменено."
    exit 0
  fi
  echo
fi

# -r -l -p: каталоги, ссылки и права (файлы 644, каталоги 755); времена не переносятся.
rsync -rlpz --checksum --delete --itemize-changes ${DRY_RUN:+"$DRY_RUN"} dist/ "$REMOTE_HOST:$REMOTE_DIR"

if [[ $APPLY -eq 0 ]]; then
  echo
  echo "Это был dry-run. Выложить: $0 --apply"
fi
