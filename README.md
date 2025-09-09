# NeuroSync Landing (Next.js + Tailwind)

Готовый проект для деплоя на Vercel через GitHub.

## Локальный запуск
```bash
npm install
npm run dev
```
Открой: http://localhost:3000

## Деплой на Vercel
1. Создай новый репозиторий на GitHub и загрузить файлы проекта.
2. На vercel.com выбери "Add New Project" → "Import Git Repository".
3. Укажи этот репозиторий и оставь настройки по умолчанию.
4. Нажми Deploy.

## Примечания
- Tailwind подключён через `styles/globals.css` (импорт в `pages/_app.js`).
- Кастомный класс `.font-inter` обеспечит работу шрифта Inter, который подгружается через `styled-jsx` внутри страницы.
- Плавный скролл по якорям включён глобально.
