<?php
// index.php
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Cart</title>
    <script>
        async function fetchCartItems() {
            const response = await fetch('cart.php');
            const cartItems = await response.json();
            console.log(cartItems);
            // Here you can update your HTML with the cart items
        }

        async function addItemToCart(item) {
            const response = await fetch('cart.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(item)
            });
            const result = await response.json();
            console.log(result);
            fetchCartItems(); // Refresh cart items
        }

        async function updateItemQuantity(id, quantity) {
            const response = await fetch('cart.php', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ id, quantity })
            });
            const result = await response.json();
            console.log(result);
            fetchCartItems(); // Refresh cart items
        }

        async function removeItemFromCart(id) {
            const response = await fetch('cart.php', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ id })
            });
            const result = await response.json();
            console.log(result);
            fetchCartItems(); // Refresh cart items
        }

        document.addEventListener('DOMContentLoaded', fetchCartItems);
    </script>
</head>
<body>
    <h1>Your Shopping Cart</h1>
    <div id="cartItems"></div>
</body>
</html>
