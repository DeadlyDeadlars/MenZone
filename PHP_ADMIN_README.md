# PHP Админка для MenZone

## Структура

```
admin/
├── index.php       # Вход
├── dashboard.php   # Главная
├── products.php    # Товары
├── reviews.php     # Отзывы
├── settings.php    # Настройки
└── logout.php      # Выход

api/
├── products.php    # API товаров
├── reviews.php     # API отзывов
├── settings.php    # API настроек
└── data/           # JSON файлы с данными
```

## Установка

1. Загрузить на хостинг
2. Создать папку `api/data` с правами 777:
```bash
mkdir -p api/data
chmod 777 api/data
```

3. Открыть `/admin/index.php`
4. Войти с паролем: `admin123`

## Требования

- PHP 7.4+
- Сессии включены
- Права на запись в `api/data/`

## Безопасность

⚠️ Для продакшена:
- Изменить пароль в `admin/index.php`
- Добавить `.htaccess` для защиты `/admin`
- Использовать базу данных вместо JSON

## .htaccess для защиты

```apache
# В папке admin/
AuthType Basic
AuthName "Admin Area"
AuthUserFile /path/to/.htpasswd
Require valid-user
```
