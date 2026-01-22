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
$file = __DIR__ . '/data/products.json';
if (!file_exists($file)) {
    file_put_contents($file, json_encode([
        ['id' => 1, 'name' => 'Классическая рубашка', 'category' => 'Рубашки', 'price' => 3500, 'status' => 'available'],
        ['id' => 2, 'name' => 'Джинсы slim fit', 'category' => 'Брюки', 'price' => 4500, 'status' => 'available']
    ]));
}

$products = json_decode(file_get_contents($file), true);

if ($method === 'GET') {
    echo json_encode($products);
} 
elseif ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $newProduct = [
        'id' => time(),
        'name' => $data['name'],
        'category' => $data['category'],
        'price' => (int)$data['price'],
        'status' => 'available'
    ];
    $products[] = $newProduct;
    file_put_contents($file, json_encode($products));
    
    // Синхронизация с основным сайтом
    $syncScript = __DIR__ . '/../sync-products.sh';
    if (file_exists($syncScript)) {
        exec($syncScript . ' > /dev/null 2>&1 &');
    }
    
    echo json_encode($newProduct);
}
elseif ($method === 'DELETE') {
    $data = json_decode(file_get_contents('php://input'), true);
    $products = array_filter($products, fn($p) => $p['id'] != $data['id']);
    file_put_contents($file, json_encode(array_values($products)));
    
    // Синхронизация с основным сайтом
    $syncScript = __DIR__ . '/../sync-products.sh';
    if (file_exists($syncScript)) {
        exec($syncScript . ' > /dev/null 2>&1 &');
    }
    
    echo json_encode(['success' => true]);
}
