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
$file = __DIR__ . '/data/settings.json';
if (!file_exists($file)) {
    file_put_contents($file, json_encode([
        'siteName' => 'MenZone',
        'phone' => '+7 (XXX) XXX-XX-XX',
        'email' => 'info@menzone.ru',
        'address' => 'г. Москва, ул. Примерная, д. 123',
        'vkToken' => '',
        'vkGroupId' => ''
    ]));
}

$settings = json_decode(file_get_contents($file), true);

if ($method === 'GET') {
    echo json_encode($settings);
} 
elseif ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $settings = array_merge($settings, $data);
    file_put_contents($file, json_encode($settings));
    echo json_encode($settings);
}
