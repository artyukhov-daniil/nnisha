# Очень нишево, зайка

Открывающий блок лонгрида о Кастёре.

## Локальный запуск

Понадобится Node.js 22.12 или новее. Из корня проекта выполните:

```powershell
npm ci
npm run dev
```

Откройте [локальный предпросмотр](http://localhost:4321/).

## Статическая сборка

`npm run build` записывает в `dist/` сборку для [GitHub Pages](https://artyukhov-daniil.github.io/nnisha/). Чтобы проверить её локально, запустите `npm run preview` и откройте [http://localhost:4321/nnisha/](http://localhost:4321/nnisha/) либо используйте порт, указанный Astro.

## GitHub Pages

В настройках репозитория откройте **Settings → Pages → Build and deployment → Source** и выберите **GitHub Actions**. Workflow публикует содержимое `dist/` после отправки изменений в `main`. После настройки Pages его также можно запустить вручную на вкладке **Actions**.

При подключении `nnisha.ru` настройте домен в разделе **Settings → Pages** и добавьте записи DNS по [инструкции GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). После этого workflow возьмёт домен и базовый путь из настроек Pages. Для локальной проверки сборки под собственный домен задайте `PAGES_SITE=https://nnisha.ru` и `PAGES_BASE=/` перед запуском `npm run build` и `npm run preview`.

## Структура блока

- `src/components/FirstScene.astro` содержит текст и композицию первого блока.
- `src/styles/first-scene.css` задаёт расположение элементов на широком экране и мобильную компоновку.
- `Polaroid.astro` и `AuthorReflection.astro` можно использовать в следующих блоках.
- Оптимизированные WebP для публикации находятся в `src/assets/site/`. Редакционные материалы хранятся отдельно от ресурсов сайта.
