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
    <title>Управление товарами - MenZone</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
    <section class="py-8 min-h-screen">
        <div class="container mx-auto px-4">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <a href="/admin/dashboard.php" class="text-blue-600 hover:text-blue-800 text-sm mb-2 inline-block">← Назад</a>
                    <h1 class="text-2xl md:text-3xl font-bold">Управление товарами</h1>
                </div>
                <button onclick="showAddModal()" class="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 w-full sm:w-auto">
                    + Добавить товар
                </button>
            </div>

            <div class="bg-white rounded-lg shadow overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="bg-gray-50 border-b">
                            <tr>
                                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Товар</th>
                                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Категория</th>
                                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Цена</th>
                                <th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Действия</th>
                            </tr>
                        </thead>
                        <tbody id="products-table" class="divide-y"></tbody>
                    </table>
                </div>
            </div>
        </div>
    </section>

    <div id="modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 class="text-xl font-bold mb-4">Добавить товар</h2>
            <form id="product-form" class="space-y-4">
                <input type="text" name="name" placeholder="Название" class="w-full px-4 py-2 border rounded-lg" required />
                <input type="text" name="category" placeholder="Категория" class="w-full px-4 py-2 border rounded-lg" required />
                <input type="number" name="price" placeholder="Цена" class="w-full px-4 py-2 border rounded-lg" required />
                <div class="flex gap-2">
                    <button type="submit" class="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 flex-1">Сохранить</button>
                    <button type="button" onclick="hideModal()" class="border px-4 py-2 rounded-lg hover:bg-gray-50 flex-1">Отмена</button>
                </div>
            </form>
        </div>
    </div>

    <script>
        async function loadProducts() {
            const res = await fetch('/api/products.php');
            const products = await res.json();
            
            const tbody = document.getElementById('products-table');
            tbody.innerHTML = products.map(p => `
                <tr class="hover:bg-gray-50">
                    <td class="px-4 py-4">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-gray-200 rounded flex-shrink-0"></div>
                            <div>
                                <p class="font-medium text-sm">${p.name}</p>
                                <p class="text-xs text-gray-500 md:hidden">${p.category}</p>
                            </div>
                        </div>
                    </td>
                    <td class="px-4 py-4 text-sm hidden md:table-cell">${p.category}</td>
                    <td class="px-4 py-4 text-sm font-medium">${p.price} ₽</td>
                    <td class="px-4 py-4 text-right">
                        <button onclick="deleteProduct(${p.id})" class="text-red-600 hover:text-red-800 text-sm">Удалить</button>
                    </td>
                </tr>
            `).join('');
        }

        function showAddModal() { document.getElementById('modal').classList.remove('hidden'); }
        function hideModal() { document.getElementById('modal').classList.add('hidden'); }

        async function deleteProduct(id) {
            if (!confirm('Удалить товар?')) return;
            await fetch('/api/products.php', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            loadProducts();
        }

        document.getElementById('product-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            await fetch('/api/products.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(Object.fromEntries(formData))
            });
            e.target.reset();
            hideModal();
            loadProducts();
        });

        loadProducts();
    </script>
</body>
</html>
