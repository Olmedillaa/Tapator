<?php // Inicia el bloque de código PHP

// Dirección del servidor MySQL (en XAMPP es 'localhost'; en InfinityFree será sqlXXX.infinityfree.com)
$host = 'localhost';
// Nombre exacto de la base de datos donde importaste el archivo SQL de Alex
$dbname = 'torrent_food_test';
// Usuario de la base de datos ('root' en XAMPP)
$usuario = 'root';
// Contraseña de la base de datos (vacía '' en XAMPP)
$password = '';

// Inicia el bloque try para intentar conectar con MySQL
try {
    // Cadena de conexión DSN: especifica motor MySQL, servidor, base de datos y utf8mb4 para tildes, ñ y emojis
    $dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";

    // Crea la instancia de conexión PDO
    $pdo = new PDO($dsn, $usuario,$password);

    // Obliga a PDO a lanzar excepciones si ocurre algún error en una consulta SQL
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Configura PDO para devolver cada fila como un array asociativo (clave => valor)
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

// Si falla la conexión, captura el error en $e
} catch (PDOException $e) {
    // Indica que la respuesta es JSON y envía código HTTP 500 (error del servidor)
    header('Content-Type: application/json', true, 500);
    // Imprime el motivo del error en formato JSON
    echo json_encode(['error' => 'Fallo de conexión: ' . $e->getMessage()]);
    // Detiene la ejecución del script
    exit;
} // Cierra el bloque catch