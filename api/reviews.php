<?php
session_start();
header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];

// Проверка авторизации
if (!isset($_SESSION['admin_auth'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

// Файл с данными
$file = __DIR__ . '/data/reviews.json';
if (!file_exists($file)) {
    file_put_contents($file, json_encode([
        ['id' => 1, 'author' => 'Иван Петров', 'rating' => 5, 'text' => 'Отличный магазин!', 'date' => '2026-01-05', 'status' => 'pending'],
        ['id' => 2, 'author' => 'Алексей Сидоров', 'rating' => 4, 'text' => 'Хороший выбор', 'date' => '2026-01-04', 'status' => 'approved']
    ]));
}

$reviews = json_decode(file_get_contents($file), true);

if ($method === 'GET') {
    echo json_encode($reviews);
} 
elseif ($method === 'PATCH') {
    $data = json_decode(file_get_contents('php://input'), true);
    foreach ($reviews as &$review) {
        if ($review['id'] == $data['id']) {
            $review['status'] = $data['status'];
            break;
        }
    }
    file_put_contents($file, json_encode($reviews));
    echo json_encode(['success' => true]);
}
