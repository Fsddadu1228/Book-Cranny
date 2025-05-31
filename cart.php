<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

$host = "localhost";
$dbname = "shopping_cart";
$username = "root"; // default XAMPP username
$password = "";     // default XAMPP password

try {
    $db = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        handleGetRequest();
        break;
    case 'POST':
        handlePostRequest();
        break;
    case 'PUT':
        handlePutRequest();
        break;
    case 'DELETE':
        handleDeleteRequest();
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
}

function handleGetRequest() {
    global $db;
    
    try {
        $stmt = $db->query("SELECT * FROM cart");
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
        if (empty($items)) {
            echo json_encode(["message" => "No items found"]);
        } else {
            echo json_encode($items);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        error_log($e->getMessage(), 3, 'error.log'); // Log errors to a file
        echo json_encode(["error" => $e->getMessage()]);
    }
}


function handlePostRequest() {
    global $db;
    
    $data = json_decode(file_get_contents('php://input'), true);
    error_log(print_r($data, true), 3, 'data.log'); // Log incoming data

    if (!isset($data['title']) || !isset($data['price']) || !isset($data['quantity'])) {
        http_response_code(400);
        echo json_encode(["error" => "Missing required fields"]);
        return;
    }
    
    try {
        $stmt = $db->prepare("INSERT INTO cart (title, price, quantity, image) VALUES (?, ?, ?, ?)");
        $stmt->execute([
            $data['title'],
            $data['price'],
            $data['quantity'],
            $data['image'] ?? null
        ]);
        
        $itemId = $db->lastInsertId();
        $stmt = $db->prepare("SELECT * FROM cart WHERE id = ?");
        $stmt->execute([$itemId]);
        $newItem = $stmt->fetch(PDO::FETCH_ASSOC);
        
        echo json_encode($newItem);
    } catch (PDOException $e) {
        http_response_code(500);
        error_log($e->getMessage(), 3, 'error.log'); // Log errors to a file
        echo json_encode(["error" => $e->getMessage()]);
    }
}


function handlePutRequest() {
    global $db;
    
    $data = json_decode(file_get_contents('php://input'), true);
    error_log(print_r($data, true), 3, 'data.log'); // Log incoming data

    if (!isset($data['id']) || !isset($data['quantity'])) {
        http_response_code(400);
        echo json_encode(["error" => "Missing required fields"]);
        return;
    }
    
    try {
        $stmt = $db->prepare("UPDATE cart SET quantity = ? WHERE id = ?");
        $stmt->execute([$data['quantity'], $data['id']]);
        
        if ($stmt->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(["error" => "Item not found"]);
            return;
        }
        
        $stmt = $db->prepare("SELECT * FROM cart WHERE id = ?");
        $stmt->execute([$data['id']]);
        $updatedItem = $stmt->fetch(PDO::FETCH_ASSOC);
        
        echo json_encode($updatedItem);
    } catch (PDOException $e) {
        http_response_code(500);
        error_log($e->getMessage(), 3, 'error.log'); // Log errors to a file
        echo json_encode(["error" => $e->getMessage()]);
    }
}

function handleDeleteRequest() {
    global $db;
    
    $data = json_decode(file_get_contents('php://input'), true);
    error_log(print_r($data, true), 3, 'data.log'); // Log incoming data

    if (!isset($data['id'])) {
        http_response_code(400);
        echo json_encode(["error" => "Missing item ID"]);
        return;
    }
    
    try {
        $stmt = $db->prepare("DELETE FROM cart WHERE id = ?");
        $stmt->execute([$data['id']]);
        
        if ($stmt->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(["error" => "Item not found"]);
            return;
        }
        
        echo json_encode(["success" => true]);
    } catch (PDOException $e) {
        http_response_code(500);
        error_log($e->getMessage(), 3, 'error.log'); // Log errors to a file
        echo json_encode(["error" => $e->getMessage()]);
    }
}

?>