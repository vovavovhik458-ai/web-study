# Лабораторная работа №5 — Single-SPA

Оркестратор на [Single-SPA](https://single-spa.js.org/) с двумя микрофронтендами:

- `/react` — приложение из лабораторной №3 (React);
- `/vue` — приложение из лабораторной №4 (Vue);
- `/` — главная страница с меню.

Оба микрофронтенда работают с JSONPlaceholder: загрузка, создание и удаление постов.

## Файлы

```
lab5/
├── index.html              # страница оркестратора: меню и место для приложений
├── package.json
├── vite.config.js
└── src/
    ├── main.js             # точка входа
    ├── orchestrator.js     # registerApplication для React и Vue
    ├── style.css           # стили оркестратора и приложений
    ├── react-mf/           # микрофронтенд React (из lab3)
    │   ├── main.jsx        # bootstrap / mount / unmount
    │   ├── App.jsx
    │   ├── PostForm.jsx
    │   ├── PostItem.jsx
    │   └── api.js
    └── vue-mf/             # микрофронтенд Vue (из lab4)
        ├── main.js         # bootstrap / mount / unmount
        ├── App.vue
        ├── PostForm.vue
        ├── PostItem.vue
        └── api.js
```

## Запуск

Нужен Node.js 20.19 или новее.

```bash
cd lab5
npm install
npm run dev
```

Открыть http://localhost:5175

Сборка:

```bash
npm run build
npm run preview
```

## Как работает

В `src/orchestrator.js` через `registerApplication` регистрируются два приложения:

| Приложение | Маршрут | Загрузка |
|---|---|---|
| `react-app` | `/react` | `import("./react-mf/main.jsx")` |
| `vue-app` | `/vue` | `import("./vue-mf/main.js")` |

У каждого микрофронтенда есть три функции: `bootstrap`, `mount`, `unmount`.
Single-SPA сам вызывает их при переходе на маршрут и обратно: React монтируется
через `createRoot`, Vue — через `createApp`. При уходе с маршрута приложение
размонтируется.

Ссылки в меню перехватываются через `navigateToUrl`, поэтому страница
не перезагружается. Пункт текущего маршрута помечается `aria-current="page"`.

## Проверка

1. Открыть http://localhost:5175 — главная с меню.
2. Нажать «React» — открывается приложение из лабораторной №3, загружаются посты.
3. Добавить и удалить пост.
4. Нажать «Vue» — открывается приложение из лабораторной №4.
5. Нажать «Назад» / «Вперёд» в браузере.
6. Открыть `/react` и `/vue` напрямую и обновить страницу.

На странице одновременно показывается только одно приложение.
