<?php
header('Content-Type: application/json');
$type = $_GET['type'] ?? '';
$value = strtolower($_GET['value'] ?? '');
$exists = ($value === 'sony' || $value === 'admin' || $value === 'sony@gmail.com');
echo json_encode(['exists' => $exists]);
?>
