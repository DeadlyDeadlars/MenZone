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
    <title>Настройки - MenZone</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
    <section class="py-8 min-h-screen">
        <div class="container mx-auto px-4">
            <div class="mb-6">
                <a href="/admin/dashboard.php" class="text-blue-600 hover:text-blue-800 text-sm mb-2 inline-block">← Назад</a>
                <h1 class="text-2xl md:text-3xl font-bold">Настройки сайта</h1>
            </div>

            <div class="max-w-3xl">
                <form id="settings-form">
                    <div class="bg-white rounded-lg shadow p-6 mb-6">
                        <h2 class="text-xl font-semibold mb-4">Основная информация</h2>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-sm font-medium mb-2">Название магазина</label>
                                <input type="text" name="siteName" class="w-full px-4 py-2 border rounded-lg" />
                            </div>
                            <div>
                                <label class="block text-sm font-medium mb-2">Телефон</label>
                                <input type="tel" name="phone" class="w-full px-4 py-2 border rounded-lg" />
                            </div>
                            <div>
                                <label class="block text-sm font-medium mb-2">Email</label>
                                <input type="email" name="email" class="w-full px-4 py-2 border rounded-lg" />
                            </div>
                            <div>
                                <label class="block text-sm font-medium mb-2">Адрес</label>
                                <input type="text" name="address" class="w-full px-4 py-2 border rounded-lg" />
                            </div>
                        </div>
                    </div>

                    <div class="bg-white rounded-lg shadow p-6 mb-6">
                        <h2 class="text-xl font-semibold mb-4">Интеграции</h2>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-sm font-medium mb-2">VK Access Token</label>
                                <input type="password" name="vkToken" class="w-full px-4 py-2 border rounded-lg" />
                            </div>
                            <div>
                                <label class="block text-sm font-medium mb-2">VK Group ID</label>
                                <input type="text" name="vkGroupId" class="w-full px-4 py-2 border rounded-lg" />
                            </div>
                        </div>
                    </div>

                    <button type="submit" class="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 w-full sm:w-auto">
                        Сохранить изменения
                    </button>
                </form>
            </div>
        </div>
    </section>

    <script>
        async function loadSettings() {
            const res = await fetch('/api/settings.php');
            const settings = await res.json();
            const form = document.getElementById('settings-form');
            Object.keys(settings).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) input.value = settings[key];
            });
        }

        document.getElementById('settings-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            await fetch('/api/settings.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(Object.fromEntries(formData))
            });
            alert('Настройки сохранены');
        });

        loadSettings();
    </script>
</body>
</html>
