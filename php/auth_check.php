<?php
// CyberX - Authentication Status API (JSON)
require_once __DIR__ . '/config.php';
header('Content-Type: application/json');

if (isset($_SESSION['user_id'])) {
    echo json_encode([
        'authenticated' => true,
        'user_id' => $_SESSION['user_id'],
        'username' => $_SESSION['username']
    ]);
} else {
    echo json_encode(['authenticated' => false]);
}
?>
