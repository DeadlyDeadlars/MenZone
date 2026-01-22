# MenZone - Деплой

## Варианты хостинга

### 1. VPS (Рекомендуется для продакшена)

**Подготовка:**
```bash
npm run build
```

**На сервере:**
```bash
# Установить Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Загрузить проект
git clone <your-repo>
cd MenZone
npm install
npm run build

# Запустить
PORT=3000 npm start
```

**С PM2 (автозапуск):**
```bash
npm install -g pm2
pm2 start npm --name "menzone" -- start
pm2 startup
pm2 save
```

**Nginx (прокси):**
```nginx
server {
    listen 80;
    server_name menzone.ru;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 2. Vercel (Простой вариант)

```bash
npm install -g vercel
vercel
```

Или через GitHub:
1. Подключить репозиторий на vercel.com
2. Автодеплой при push

### 3. Railway

1. Зарегистрироваться на railway.app
2. New Project → Deploy from GitHub
3. Выбрать репозиторий
4. Автоматический деплой

### 4. Render

1. Зарегистрироваться на render.com
2. New → Web Service
3. Подключить GitHub
4. Build: `npm run build`
5. Start: `npm start`

### 5. DigitalOcean App Platform

1. Создать App на digitalocean.com
2. Подключить GitHub
3. Настроить:
   - Build: `npm run build`
   - Run: `npm start`

## Переменные окружения

Установить на хостинге:
```
PORT=3000
HOST=0.0.0.0
VK_ACCESS_TOKEN=your_token
VK_GROUP_ID=your_group_id
```

## Проверка локально

```bash
npm run build
npm start
```

Откройте http://localhost:3000
