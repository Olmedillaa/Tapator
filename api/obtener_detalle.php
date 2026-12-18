<?php // Inicia el bloque de código PHP

// Indica que la respuesta es JSON en UTF-8
header('Content-Type: application/json; charset=utf-8');
// Importa la conexión $pdo
require_once 'conexion.php';

// Convierte el parámetro 'id' de la URL a entero; si no existe, vale 0
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

// Comprueba que el ID sea un número positivo válido
if ($id <= 0) {
    // Envía código HTTP 400 (petición incorrecta)
    http_response_code(400);
    // Devuelve mensaje de error en JSON
    echo json_encode(['error' => 'ID de establecimiento no válido.']);
    // Corta la ejecución
    exit;
} // Cierra la validación

// Inicia el bloque try para consultar el local concreto
try {
    // Prepara la consulta sobre la tabla real 'establecimientos_maps' buscando por id
    $stmt =$pdo->prepare("SELECT * FROM establecimientos_maps WHERE id = :id LIMIT 1");
    // Ejecuta pasando el ID
    $stmt->execute([':id' =>$id]);
    // Obtiene la única fila encontrada
    $local =$stmt->fetch();

    // Si no existe ningún registro con ese ID
    if (!$local) {
        // Envía código HTTP 404 (no encontrado)
        http_response_code(404);
        // Devuelve mensaje de error en JSON
        echo json_encode(['error' => 'El establecimiento solicitado no existe.']);
        // Detiene el script
        exit;
    } // Cierra la comprobación

    // Devuelve los datos del establecimiento en JSON
    echo json_encode($local, JSON_UNESCAPED_UNICODE);

// Captura errores de base de datos
} catch (PDOException $e) {
    // Envía código HTTP 500
    http_response_code(500);
    // Devuelve el error en JSON
    echo json_encode(['error' => 'Error al obtener el detalle: ' . $e->getMessage()]);
} // Cierra el bloque catch