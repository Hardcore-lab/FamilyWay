# FamilyWay — «Твой маршрут к семье»

Адаптивный сайт о приемном родительстве. Главная показывает пять этапов оформления, а отдельные страницы знакомят с возможностями приемной семьи и форматами подготовки.

**Стек:** React 19 · Tailwind CSS 4 · Vite 7

## Страницы

| Маршрут | Что на странице |
| --- | --- |
| `/` | Этапы оформления, полезные материалы и контакты |
| `/opportunities` | Формы устройства, меры поддержки и помощь специалистов |
| `/training` | Программа подготовки и форматы обучения |

## Скриншоты

<p align="center">
  <a href="docs/screenshots/home.png"><img src="docs/screenshots/home.png" width="31%" alt="Главная страница FamilyWay"></a>
  <a href="docs/screenshots/opportunities.png"><img src="docs/screenshots/opportunities.png" width="31%" alt="Страница «Узнайте о возможностях»"></a>
  <a href="docs/screenshots/training.png"><img src="docs/screenshots/training.png" width="31%" alt="Страница «Пройдите обучение»"></a>
</p>

Отдельные снимки можно открыть в полном размере.

## Установка и запуск

Нужны Node.js 22.12+ и npm.

```bash
git clone https://github.com/Hardcore-lab/FamilyWay.git
cd FamilyWay
npm ci
npm run dev
```

Откройте адрес из терминала. Обычно это [localhost:5173](http://localhost:5173).

## Сборка

```bash
npm run build
npm run preview
```

Vite сохраняет готовую сборку в `dist/`. Команда `preview` запускает локальный предпросмотр, обычно на [localhost:4173](http://localhost:4173). [Документация Vite](https://vite.dev/guide/static-deploy.html)

## Проверка страниц локально

На сервере разработки или предпросмотра откройте главную, `/opportunities` и `/training`. Можно вставить адрес каждой страницы напрямую или обновить её в браузере.

Если порт занят, используйте адрес из терминала или укажите свой порт командой `npm run dev -- --port 5174`. Остановить сервер можно сочетанием `Ctrl+C`.

## Структура проекта

- `src/` — компоненты, страницы, тексты и стили.
- `public/` — изображения и статические файлы.
- `docs/screenshots/` — скриншоты актуальной сборки.

Личный кабинет, онлайн-вопросы и учебная платформа представлены интерфейсом. Кнопки соцсетей пока без внешних ссылок.
