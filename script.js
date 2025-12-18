let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    let product = cart.find(item => item.name === name);

    if (product) {
        product.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    let total = 0;
    cart.forEach(item => total += item.quantity);
    document.getElementById("cart-count").innerText = total;
}

updateCartCount();
