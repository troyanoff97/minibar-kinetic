# MINI BAR · Алматы

Адаптивный сайт выездного бара с тремя фотосценами, пакетами LIGHT и HARD и формой подготовки запроса. React, TypeScript, Vite, GSAP и Motion.

## Локальный запуск

Требуется Node.js 24. Установите зависимости командой `npm ci`. Для разработки выполните `npm run dev`. Команда `npm run build` проверяет типы, собирает сайт, рендерит страницу в HTML и записывает метаданные. Для проверки сборки запустите `npm run preview`.

## Публикация

Workflow в `.github/workflows/pages.yml` собирает ветку `main` и публикует артефакт на GitHub Pages. Источник публикации в настройках Pages — GitHub Actions. Имя репозитория задаёт базовый путь. GitHub передаёт фактический адрес для canonical и Open Graph. Клиентская демонстрация использует `noindex, follow` и не создаёт sitemap.

## Данные и связь

Пакеты, цены и сорта перечислены в `src/config/content.json`. Текст запроса формируется локально. Кнопка «Открыть WhatsApp» переносит его в переписку, где гость подтверждает отправку. Для демонстрации согласован временный номер +7 705 583 74 74. Перед сменой получателя обновите `businessContacts.whatsapp` в `src/config/business.ts`. При пустом номере доступно копирование. Контакт разработчика в футере настраивается отдельно.

## Видео розлива

Иллюстративная съёмка в разделе о пиве взята из [Mixkit](https://mixkit.co/free-stock-video/bartender-serving-beer-from-a-tap-in-a-glass-in-8710/) по [Mixkit Stock Video Free License](https://mixkit.co/license/#license-video-free). Для сайта видео уменьшено до 960 × 540, обложка взята из того же ролика. Чтобы поставить съёмку MINI BAR, замените `public/media/video/tap-pour.mp4` и `tap-pour.webp`, обновите описание, длительность и подпись источника в `src/App.tsx`.
