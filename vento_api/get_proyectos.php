<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$conexion = mysqli_connect("localhost", "root", "", "vento_web");

if (!$conexion) {
    echo json_encode([]);
    exit;
}

// Traemos todos los proyectos sin excepción
$query = "SELECT * FROM proyectos"; 
$resultado = mysqli_query($conexion, $query);

$proyectos = [];
while ($fila = mysqli_fetch_assoc($resultado)) {
    $proyectos[] = $fila;
}

echo json_encode($proyectos);
?>