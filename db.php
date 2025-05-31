   <?php
   // db.php

   // Database configuration
   $host = 'localhost'; // Database host
   $dbname = 'shopping_cart'; // Database name
   $username = 'root'; // Database username
   $password = ''; // Database password

   // Function to establish a connection to the MySQL database
   function getDB() {
       global $host, $dbname, $username, $password;
       
       try {
           // Create a new PDO instance to connect to the MySQL database
           $db = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
           
           // Set the error mode to exception to handle errors gracefully
           $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
           
           return $db;
       } catch (PDOException $e) {
           // Handle connection error
           echo "Connection failed: " . $e->getMessage();
           exit;
       }
   }

   // Function to create the cart table if it doesn't exist
   function createCartTable() {
       $db = getDB();
       
       // Execute a SQL statement to create the cart table
       $db->exec("CREATE TABLE IF NOT EXISTS cart (
           id INT AUTO_INCREMENT PRIMARY KEY,
           title VARCHAR(255) NOT NULL,
           price DECIMAL(10, 2) NOT NULL,
           quantity INT NOT NULL,
           image VARCHAR(255)
       )");
   }

   // Call the function to create the cart table when the script runs
   createCartTable();
   ?>
   