<?php
// 1. Datos de conexión a la base de datos de XAMPP
$servidor = "localhost";
$usuario = "root";
$password = "";
$base_datos = "espagnol_facile";

$conexion = new mysqli($servidor, $usuario, $password, $base_datos);

if ($conexion->connect_error) {
    die("Error de conexión: " . $conexion->connect_error);
}

// 2. Si llegan datos desde el formulario, los guardamos en tu tabla 'Membres'
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = $_POST['nombre'];
    $correo = $_POST['email'];

    // Valores por defecto para cumplir con tu diseño de Looping
    $apellido = "";
    $password_encriptada = password_hash("123456", PASSWORD_DEFAULT); 
    $idioma = "Français";

    // Insertar en tu tabla real de Looping 'Membres'
    $sql = "INSERT INTO membres (mail, nom, prenom, password, langue_maternelle) 
            VALUES ('$correo', '$nombre', '$apellido', '$password_encriptada', '$idioma')";

    if ($conexion->query($sql) === TRUE) {
        echo "<script>
                alert('¡Datos guardados con éxito en tu tabla Membres!');
                window.location.href = 'contacto.html';
              </script>";
    } else {
        echo "Error al guardar en la base de datos: " . $conexion->error;
    }
}

// 3. Cerramos la conexión
$conexion->close();
?>