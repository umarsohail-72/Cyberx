<?php
// CyberX - Server-Side Learning Gate
require_once __DIR__ . '/config.php';

if (isset($_SESSION['user_id'])) {
    header('Location: ../learn.html');
    exit;
}

header('Location: ../login.php?redirect=learn.html&msg=learn');
exit;
?>
