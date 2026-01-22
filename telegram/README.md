# MEN'S ZONE — Telegram Bot + Mini App

## Структура

```
telegram/
├── api/          # Backend API (Express + кэширование)
├── bot/          # Telegram-бот (grammy)
└── miniapp/      # Mini App (Astro)
```

## Быстрый старт

### 1. Создание бота

1. Напишите [@BotFather](https://t.me/BotFather) в Telegram
2. Отправьте `/newbot` и следуйте инструкциям
3. Скопируйте токен бота

### 2. Запуск API

```bash
cd telegram/api
npm install
cp .env.example .env
# Заполните VK_ACCESS_TOKEN и VK_GROUP_ID
npm run dev
```

### 3. Настройка бота

```bash
cd telegram/bot
npm install
cp .env.example .env
# Заполните BOT_TOKEN и остальные данные
npm run dev
```

### 4. Настройка Mini App

```bash
cd telegram/miniapp
npm install
cp .env.example .env
npm run dev
```

### 5. Деплой

**API:** Railway / Render / VPS
**Mini App:** Vercel / Netlify
**Bot:** VPS с webhook

## Переменные окружения

### api/.env
| Переменная | Описание |
|------------|----------|
| PORT | Порт сервера (3000) |
| VK_ACCESS_TOKEN | Токен VK API |
| VK_GROUP_ID | ID группы ВК |
| CACHE_TTL | Время кэша в секундах (300) |

### bot/.env
| Переменная | Описание |
|------------|----------|
| BOT_TOKEN | Токен от BotFather |
| MINI_APP_URL | URL задеплоенного Mini App |
| VK_GROUP_URL | Ссылка на группу ВК |
| SHOP_PHONE | Телефон магазина |
| SHOP_ADDRESS | Адрес магазина |
| SHOP_HOURS | Часы работы |

### miniapp/.env
| Переменная | Описание |
|------------|----------|
| PUBLIC_API_URL | URL backend API |

## API Endpoints

```
GET  /vk/posts?count=10     — Посты из ВК (с кэшированием)
POST /subscribe             — Подписка на уведомления {chat_id, username}
DELETE /subscribe/:chatId   — Отписка
POST /leads                 — Создать заявку {chat_id, name, phone, message}

# Админ (требует Authorization: Bearer ADMIN_SECRET)
GET  /admin/leads           — Все заявки
GET  /admin/stats           — Статистика {subscribers, leads}
POST /admin/broadcast       — Рассылка {text, photo?}
```

## Push-уведомления

Пользователи автоматически подписываются при `/start`. Для рассылки:

```bash
curl -X POST http://localhost:3000/admin/broadcast \
  -H "Authorization: Bearer YOUR_ADMIN_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"text": "🆕 Новое поступление!", "photo": "https://example.com/image.jpg"}'
```

## TODO

- [x] Backend API для VK
- [x] Кэширование данных
- [x] Push-уведомления о новинках
- [x] Интеграция с CRM (заявки)
