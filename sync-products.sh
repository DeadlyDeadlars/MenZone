#!/bin/bash

# Скрипт синхронизации товаров из PHP админки в статичный JSON

SOURCE_FILE="/home/mark/MenZone/api/data/products.json"
TARGET_FILE="/home/mark/MenZone/public/products.json"

# Проверяем существование исходного файла
if [ -f "$SOURCE_FILE" ]; then
    # Копируем файл
    cp "$SOURCE_FILE" "$TARGET_FILE"
    echo "Товары синхронизированы: $(date)"
    
    # Пересобираем сайт
    cd /home/mark/MenZone
    npm run build
    echo "Сайт пересобран: $(date)"
else
    echo "Файл с товарами не найден: $SOURCE_FILE"
fi
