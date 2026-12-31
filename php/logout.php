<?php
// CyberX - Logout Handler
require_once __DIR__ . '/config.php';
$_SESSION = [];
session_destroy();
header('Location: ../index.html');
exit;
?>
