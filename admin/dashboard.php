<?php
session_start();
if (!isset($_SESSION['admin_auth'])) {
    header('Location: /admin/index.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Панель управления - MenZone</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
    <section class="py-8 min-h-screen">
        <div class="container mx-auto px-4">
            <div class="flex justify-between items-center mb-8">
                <h1 class="text-3xl font-bold">Панель управления</h1>
                <a href="/admin/logout.php" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
                    Выйти
                </a>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div class="bg-white p-6 rounded-lg shadow">
                    <h3 class="text-gray-500 text-sm font-medium">Товары</h3>
                    <p class="text-3xl font-bold mt-2">12</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow">
                    <h3 class="text-gray-500 text-sm font-medium">Новости</h3>
                    <p class="text-3xl font-bold mt-2">8</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow">
                    <h3 class="text-gray-500 text-sm font-medium">Отзывы</h3>
                    <p class="text-3xl font-bold mt-2">24</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow">
                    <h3 class="text-gray-500 text-sm font-medium">Сообщения</h3>
                    <p class="text-3xl font-bold mt-2">5</p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="bg-white rounded-lg shadow p-6">
                    <h2 class="text-xl font-bold mb-4">Управление контентом</h2>
                    <div class="space-y-3">
                        <a href="/admin/products.php" class="block p-4 border rounded-lg hover:bg-gray-50">
                            <h3 class="font-semibold">Товары</h3>
                            <p class="text-sm text-gray-600">Управление каталогом товаров</p>
                        </a>
                        <a href="/admin/reviews.php" class="block p-4 border rounded-lg hover:bg-gray-50">
                            <h3 class="font-semibold">Отзывы</h3>
                            <p class="text-sm text-gray-600">Модерация отзывов клиентов</p>
                        </a>
                        <a href="/admin/settings.php" class="block p-4 border rounded-lg hover:bg-gray-50">
                            <h3 class="font-semibold">Настройки</h3>
                            <p class="text-sm text-gray-600">Общие настройки сайта</p>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</body>
</html>
