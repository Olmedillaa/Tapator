<?php // Inicia el bloque PHP

// Indica que la respuesta es JSON en UTF-8
header('Content-Type: application/json; charset=utf-8');
// Carga la conexión $pdo
require_once 'conexion.php';

// Recoge los filtros de la URL
$busqueda = trim($_GET['q'] ?? '');
$precio = trim($_GET['precio'] ?? '');
$valoracionMin = isset($_GET['valoracion']) && $_GET['valoracion'] !== '' ? (float) $_GET['valoracion'] : 0;
$orden = $_GET['orden'] ?? 'valoracion';

try {
    // Consulta SQL sobre la tabla real de Alex
    $sql = "SELECT id, nombre, valoracion, num_resenas, telefono, texto_ficha, enlace_maps 
            FROM establecimientos_maps 
            WHERE 1=1";
    $parametros = [];

    // 1. Búsqueda estricta por NOMBRE, ESPECIALIDAD o CALLE (ignorando las reseñas entre comillas)
    if ($busqueda !== '') {
        // SUBSTRING_INDEX(texto_ficha, '"', 1) coge solo la parte anterior a la primera comilla (donde están categoría y calle)
        $sql .= " AND (nombre LIKE :busqueda OR SUBSTRING_INDEX(texto_ficha, '\"', 1) LIKE :busqueda)";
        $parametros[':busqueda'] = '%' . $busqueda . '%';
    }

    // 2. Filtro por rango de precio real (limpiando el símbolo € para evitar fallos de codificación)
    if ($precio !== '') {
        // Quita el símbolo € y espacios extra para quedarse con el rango numérico (ej. "1-10", "10-20")
        $rangoNumerico = trim(str_replace('€', '', $precio));

        if ($rangoNumerico === '1-10') {
            // Incluye tanto "1-10" como "1-20"
            $sql .= " AND (texto_ficha LIKE '%1-10%' OR texto_ficha LIKE '%1-20%')";
        } elseif ($rangoNumerico === '10-20') {
            // Incluye "10-20", "1-20" y "10-30"
            $sql .= " AND (texto_ficha LIKE '%10-20%' OR texto_ficha LIKE '%1-20%' OR texto_ficha LIKE '%10-30%')";
        } elseif ($rangoNumerico === '20-30') {
            // Incluye "20-30", "10-30", "20-50" y "20-80"
            $sql .= " AND (texto_ficha LIKE '%20-30%' OR texto_ficha LIKE '%10-30%' OR texto_ficha LIKE '%20-50%' OR texto_ficha LIKE '%20-80%')";
        } else {
            // Para "30-40" o cualquier otro rango personalizado
            $sql .= " AND texto_ficha LIKE :precio";
            $parametros[':precio'] = '%' . $rangoNumerico . '%';
        }
    }

    // 3. Filtro por valoración mínima
    if ($valoracionMin > 0) {
        $sql .= " AND valoracion >= :valoracion";
        $parametros[':valoracion'] = $valoracionMin;
    }

    // 4. Ordenación
    $sql .= ($orden === 'resenas')
        ? " ORDER BY num_resenas DESC, valoracion DESC"
        : " ORDER BY valoracion DESC, num_resenas DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($parametros);
    $locales = $stmt->fetchAll();

    // Devuelve el JSON limpio
    echo json_encode($locales, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error en el servidor: ' . $e->getMessage()], JSON_UNESCAPED_UNICODE);
}