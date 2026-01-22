#!/bin/bash

echo "Быстрое добавление товара"
echo "========================="

read -p "Название товара: " name
echo "Выберите категорию:"
echo "1) Рубашки"
echo "2) Брюки" 
echo "3) Куртки"
echo "4) Аксессуары"
read -p "Номер категории: " cat_num

case $cat_num in
    1) category="Рубашки";;
    2) category="Брюки";;
    3) category="Куртки";;
    4) category="Аксессуары";;
    *) echo "Неверный номер"; exit 1;;
esac

read -p "Цена: " price

# Добавляем товар в JSON
python3 -c "
import json
import time

# Читаем существующие товары
try:
    with open('/home/mark/MenZone/public/products.json', 'r', encoding='utf-8') as f:
        products = json.load(f)
except:
    products = []

# Добавляем новый товар
new_product = {
    'id': int(time.time()),
    'name': '$name',
    'category': '$category',
    'price': int('$price'),
    'status': 'available'
}

products.append(new_product)

# Сохраняем
with open('/home/mark/MenZone/public/products.json', 'w', encoding='utf-8') as f:
    json.dump(products, f, ensure_ascii=False, indent=2)

print(f'Товар \"{new_product[\"name\"]}\" добавлен!')
"

# Пересобираем сайт
echo "Пересборка сайта..."
cd /home/mark/MenZone
npm run build

echo "Готово! Товар добавлен на сайт."
