# Лабораторная работа №6 — SSO через Google

Вход через **Google Identity Services** (OAuth). После входа Google возвращает
токен (JWT), из которого приложение берёт имя, почту и фото пользователя.
Профиль сохраняется в `localStorage`, чтобы вход оставался после обновления
страницы.

## Настройка

1. Открыть [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
   и создать OAuth Client ID типа **Web application**.
2. В **Authorized JavaScript origins** добавить `http://localhost:5176`.
3. Скопировать `.env.example` в `.env.local` и вписать Client ID:

```bash
cp .env.example .env.local
```

```dotenv
VITE_GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
```

Client ID — это публичный идентификатор. Секрет клиента в браузерный проект
добавлять нельзя.

## Запуск

```bash
cd lab6
npm install
npm run dev
```

Открыть http://localhost:5176

Сборка:

```bash
npm run build
npm run preview
```

## Файлы

```
lab6/
├── index.html          # страница, в неё монтируется React
├── package.json
├── vite.config.js      # Vite + React, порт 5176
├── .env.example        # пример переменной с Client ID
└── src/
    ├── main.jsx        # точка входа
    ├── App.jsx         # кнопка Google, профиль, выход
    └── style.css       # стили
```

## Как работает

1. При открытии страницы загружается скрипт Google Identity Services
   (`https://accounts.google.com/gsi/client`).
2. `google.accounts.id.initialize` и `renderButton` рисуют кнопку «Войти через Google».
3. После входа Google вызывает callback и передаёт `credential` — токен в формате JWT.
4. Приложение декодирует payload токена и получает `name`, `email`, `picture`.
5. Профиль сохраняется в `localStorage` (`lab6-user`), кнопка меняется на карточку
   пользователя и кнопку «Выйти».
6. «Выйти» удаляет профиль из `localStorage` и вызывает `disableAutoSelect()`.

Если `VITE_GOOGLE_CLIENT_ID` не задан, страница показывает подсказку
про `.env.local`.

## Проверка

1. Открыть http://localhost:5176 — видна кнопка входа.
2. Войти через Google — появится имя, почта и фото.
3. Обновить страницу — вход сохранился.
4. Нажать «Выйти» — снова кнопка входа.
