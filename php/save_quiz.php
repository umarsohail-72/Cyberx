<?php
// CyberX - Protected Quiz Result Endpoint
require_once __DIR__ . '/config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized. Please log in.']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
if (!$data || !isset($data['module_num'], $data['score'], $data['total_questions'], $data['percentage'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid quiz payload.']);
    exit;
}

$stmt = $pdo->prepare(
    'INSERT INTO quiz_results (user_id, module_num, score, total_questions, percentage, passed) VALUES (?, ?, ?, ?, ?, ?)'
);
$passed = ((float)$data['percentage'] >= 60) ? 1 : 0;
$stmt->execute([
    $_SESSION['user_id'],
    (int)$data['module_num'],
    (int)$data['score'],
    (int)$data['total_questions'],
    (float)$data['percentage'],
    $passed
]);

echo json_encode(['success' => true, 'passed' => $passed === 1]);
?>
