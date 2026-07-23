var cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
    var item = cart.find(function(i) {
        return i.name === name;
    });

    if (item) {
        item.qty++;
    } else {
        cart.push({ name: name, price: price, qty: 1 });
    }

    saveCart();
    updateCart();
}

function removeFromCart(name) {
    cart = cart.filter(function(i) {
        return i.name !== name;
    });

    saveCart();
    updateCart();
}

function updateCart() {
    var section = document.getElementById("cartSection");
    var itemsDiv = document.getElementById("cartItems");
    var totalDiv = document.getElementById("cartTotal");

    if (cart.length === 0) {
        section.style.display = "none";
        return;
    }

    section.style.display = "block";

    var html = "";
    var total = 0;

    cart.forEach(function(item) {
        var itemTotal = item.price * item.qty;
        total += itemTotal;

        html += `
        <div class="cart-item">
            <span>${item.name} x${item.qty}</span>
            <span>₹${itemTotal}</span>
            <button onclick="removeFromCart('${item.name}')">✕</button>
        </div>`;
    });

    itemsDiv.innerHTML = html;
    totalDiv.innerText = "Total: ₹" + total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    var total = 0;
    var summary = "Order:\n";

    cart.forEach(function(item) {
        var itemTotal = item.price * item.qty;
        total += itemTotal;
        summary += item.name + " x" + item.qty + " = ₹" + itemTotal + "\n";
    });

    summary += "\nTotal: ₹" + total;
    alert(summary);

    cart = [];
    saveCart();
    updateCart();
}

function filterMenu(category, btn) {
    document.querySelectorAll(".filter-btn").forEach(function(b) {
        b.classList.remove("active");
    });

    btn.classList.add("active");

    var cards = document.querySelectorAll(".dish-card");
    var count = 0;

    cards.forEach(function(card) {
        var cat = card.getAttribute("data-category");

        if (category === "all" || cat === category) {
            card.style.display = "flex";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").style.display = count ? "none" : "block";
}

function searchDishes() {
    var text = document.getElementById("searchInput").value.toLowerCase();
    var cards = document.querySelectorAll(".dish-card");
    var count = 0;

    cards.forEach(function(card) {
        var name = card.getAttribute("data-name").toLowerCase();

        if (name.includes(text)) {
            card.style.display = "flex";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").style.display = count ? "none" : "block";
}

updateCart();