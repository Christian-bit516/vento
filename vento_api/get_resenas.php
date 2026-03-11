<?php
error_reporting(0);
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$conexion = mysqli_connect("localhost", "root", "", "vento_web");

if (!$conexion) {
    echo json_encode([]);
    exit;
}

mysqli_set_charset($conexion, "utf8");
$query = "SELECT * FROM resenas";
$resultado = mysqli_query($conexion, $query);

$datos = [];
while ($fila = mysqli_fetch_assoc($resultado)) {
    $datos[] = $fila;
}

echo json_encode($datos);
?>