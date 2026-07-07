<?php
/* =====================================================
   CONEXIÓN A LA BASE DE DATOS - ESPAÑOL FÁCIL
   Base de datos: espanol_facile
===================================================== */

$host = "localhost";
$usuario = "root";
$password = "";
$base_datos = "espanol_facile";

$conexion = new mysqli($host, $usuario, $password, $base_datos);

if ($conexion->connect_error) {
    die("Error de conexión a la base de datos: " . $conexion->connect_error);
}

$conexion->set_charset("utf8mb4");
?>