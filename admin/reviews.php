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
    <title>Управление отзывами - MenZone</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
    <section class="py-8 min-h-screen">
        <div class="container mx-auto px-4">
            <div class="mb-6">
                <a href="/admin/dashboard.php" class="text-blue-600 hover:text-blue-800 text-sm mb-2 inline-block">← Назад</a>
                <h1 class="text-2xl md:text-3xl font-bold">Управление отзывами</h1>
            </div>
            <div id="reviews-container" class="space-y-4"></div>
        </div>
    </section>

    <script>
        async function loadReviews() {
            const res = await fetch('/api/reviews.php');
            const reviews = await res.json();
            
            const container = document.getElementById('reviews-container');
            container.innerHTML = reviews.map(review => `
                <div class="bg-white rounded-lg shadow p-4 md:p-6">
                    <div class="flex flex-col sm:flex-row justify-between gap-4">
                        <div>
                            <div class="flex items-center gap-3 mb-2">
                                <p class="font-semibold">${review.author}</p>
                                <div class="flex">
                                    ${'★'.repeat(review.rating)}
                                </div>
                            </div>
                            <p class="text-gray-600 text-sm md:text-base mb-2">${review.text}</p>
                            <p class="text-xs text-gray-500">${review.date}</p>
                        </div>
                        <div class="flex sm:flex-col gap-2">
                            ${review.status === 'pending' ? `
                                <button onclick="updateReview(${review.id}, 'approved')" class="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 whitespace-nowrap">
                                    Одобрить
                                </button>
                                <button onclick="updateReview(${review.id}, 'rejected')" class="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 whitespace-nowrap">
                                    Отклонить
                                </button>
                            ` : `
                                <span class="px-4 py-2 rounded text-sm bg-green-100 text-green-800 text-center">
                                    Опубликован
                                </span>
                            `}
                        </div>
                    </div>
                </div>
            `).join('');
        }

        async function updateReview(id, status) {
            await fetch('/api/reviews.php', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, status })
            });
            loadReviews();
        }

        loadReviews();
    </script>
</body>
</html>
