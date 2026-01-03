# Stream App

Проект на React и Next.js с TypeScript и Tailwind CSS.

## Начало работы

Сначала установите зависимости:

```bash
npm install
# или
yarn install
# или
pnpm install
```

Затем запустите сервер разработки:

```bash
npm run dev
# или
yarn dev
# или
pnpm dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере, чтобы увидеть результат.

## Структура проекта

```
stream/
├── src/
│   └── app/
│       ├── layout.tsx      # Корневой layout
│       ├── page.tsx        # Главная страница
│       └── globals.css     # Глобальные стили
├── public/                 # Статические файлы
├── package.json
├── tsconfig.json
├── next.config.js
└── tailwind.config.ts
```

## Доступные команды

- `npm run dev` - Запуск сервера разработки
- `npm run build` - Сборка проекта для продакшена
- `npm run start` - Запуск продакшен сервера
- `npm run lint` - Проверка кода с помощью ESLint

## Технологии

- **Next.js 14** - React фреймворк
- **React 18** - Библиотека для создания UI
- **TypeScript** - Типизированный JavaScript
- **Tailwind CSS** - Utility-first CSS фреймворк
- **ESLint** - Линтер для JavaScript/TypeScript

