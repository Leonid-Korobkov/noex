# НОЭКС

Исходная вёрстка сайта строительной компании (2022). Исторический Gulp/Webpack-проект сохранён в `src/`, `config/` и `gulpfile.js`.

## Архивная демоверсия на GitHub Pages

Отдельный воспроизводимый сборщик использует оригинальные HTML-шаблоны, SCSS, JavaScript, изображения и шрифты. Старые версии инструментов Gulp остаются в исходном проекте, а для Pages используются зафиксированные зависимости Node и Python. В демо нет WordPress, формы не отправляются, галерея сертификатов работает локально, переходы по доступным шаблонам подключены. Демо помечено `noindex`.

Локальная сборка (Node 22+, Python 3.11+):

```sh
npm ci --prefix tools/pages
python3 -m pip install -r tools/pages/requirements.txt
npm run build:pages
python3 -m http.server 8000 --directory dist
```

Сайт собирается в `dist/`. Откройте http://localhost:8000/. Для публикации в GitHub Pages используйте Settings → Pages → Source: GitHub Actions. Workflow собирает `dist` при пуше в `main` или вручную из Actions.
