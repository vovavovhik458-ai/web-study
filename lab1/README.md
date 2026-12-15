# Лабораторная работа №1 — веб-сервер на nginx в Docker

## Что нужно было сделать

Создать и настроить простой веб-сервер на nginx в контейнере Docker,
чтобы по адресу `http://localhost:5143` открывалась своя страница `index.html`.
Папку с сайтом подключить с компьютера (хоста) в контейнер.

## Файлы

```
lab1/
├── compose.yaml            # запуск контейнера nginx
├── nginx/default.conf      # конфигурация nginx
└── site/
    ├── index.html          # страница сайта
    └── style.css           # стили
```

## Как запустить

Нужен установленный Docker Desktop.

```bash
cd lab1
docker compose up -d
```

Потом открыть в браузере: http://localhost:5143

Остановить:

```bash
docker compose down
```

## Что настроено

`compose.yaml`:

- образ `nginx:stable-alpine`;
- порт `5143:80` — порт 5143 на компьютере перенаправляется на порт 80 в контейнере;
- `./site:/usr/share/nginx/html:ro` — папка с сайтом с компьютера подключается в контейнер (только для чтения);
- `./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro` — свой конфиг nginx.

`nginx/default.conf`:

- `listen 80` — nginx слушает порт 80 внутри контейнера;
- `server_name localhost` — имя сервера;
- `root /usr/share/nginx/html` — папка, откуда берутся файлы сайта;
- `index index.html` — какой файл открывать по адресу `/`;
- `try_files $uri $uri/ =404` — если файла нет, вернуть ошибку 404.

## Проверка

```bash
docker compose ps                      # контейнер запущен
docker compose exec web nginx -t       # конфиг без ошибок
curl -I http://localhost:5143          # ответ 200 OK
```

Если поменять `site/index.html` на компьютере, изменения сразу видны в браузере
после обновления страницы — перезапускать контейнер не нужно.
