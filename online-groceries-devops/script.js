
// ==========================================
// ADMIN CREDENTIALS
// ==========================================

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

// ==========================================
// POPUP MESSAGES
// ==========================================

function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");

    if (!container) {
        alert(message);
        return;
    }

    const toast = document.createElement("div");
    toast.className = "toast " + type;

    const icons = {
        success: "✓",
        error: "✕",
        warning: "⚠"
    };

    const icon = document.createElement("span");
    icon.className = "toast-icon";
    icon.textContent = icons[type] || "✓";

    const text = document.createElement("span");
    text.className = "toast-message";
    text.textContent = message;

    const close = document.createElement("button");
    close.className = "toast-close";
    close.textContent = "×";

    toast.append(icon, text, close);
    container.appendChild(toast);

    let timer;

    function removeToast() {
        clearTimeout(timer);

        if (!toast.isConnected) return;

        toast.classList.add("hide");

        toast.addEventListener("animationend", function() {
            toast.remove();
        }, { once: true });
    }

    close.addEventListener("click", removeToast);

    timer = setTimeout(removeToast, 3000);
}

// ==========================================
// DEFAULT PRODUCTS
// ==========================================

const defaultProducts = [
    {
        id: 1,
        name: "Fresh Tomatoes",
        price: 40,
        category: "Vegetables",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
    },
    {
        id: 2,
        name: "Fresh Bananas",
        price: 60,
        category: "Fruits",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500"
    },
    {
        id: 3,
        name: "Red Apples",
        price: 120,
        category: "Fruits",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
    },
    {
        id: 4,
        name: "Fresh Milk",
        price: 30,
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500"
    },
    {
        id: 5,
        name: "Fresh Broccoli",
        price: 50,
        category: "Vegetables",
        image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500"
    },
    {
        id: 6,
        name: "Fresh Bread",
        price: 45,
        category: "Bakery",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500"
    },
    {
        id: 7,
        name: "Fresh Mango",
        price: 100,
        category: "Fruits",
        image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=500"
    }
];

// ==========================================
// LOAD PRODUCTS
// ==========================================

let products;

try {
    products = JSON.parse(localStorage.getItem("groceryProducts"));
} catch (error) {
    products = null;
}

if (!Array.isArray(products)) {
    products = defaultProducts;
    saveProducts();
}

let cart = [];

function saveProducts() {
    localStorage.setItem("groceryProducts", JSON.stringify(products));
}

// ==========================================
// PAGE NAVIGATION
// ==========================================

function hideAllPages() {
    document.querySelectorAll(".page").forEach(function(page) {
        page.classList.add("hidden");
    });
}

function showPage(pageId) {
    hideAllPages();

    document.getElementById(pageId).classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showLogin(role) {
    if (role === "user") {
        showPage("userLoginPage");
    } else {
        showPage("adminLoginPage");
    }
}

function goBack() {
    showPage("welcomePage");
}

function logout() {
    cart = [];
    updateCartCount();
    showPage("welcomePage");
    showToast("You have logged out successfully!");
}

// ==========================================
// USER LOGIN
// ==========================================

document.getElementById("userLoginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const password = document.getElementById("userPassword").value;

    if (!name || !email || password.length < 4) {
        showToast("Please enter valid login details.", "error");
        return;
    }

    document.getElementById("displayUserName").textContent = name;

    this.reset();

    showPage("userHomePage");

    document.getElementById("searchInput").value = "";

    displayProducts();
    updateCartCount();

    showToast("Welcome to Online Groceries, " + name + "!");
});

// ==========================================
// ADMIN LOGIN
// ==========================================

document.getElementById("adminLoginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("adminUsername").value.trim();
    const password = document.getElementById("adminPassword").value;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {
        this.reset();

        showPage("adminDashboard");

        displayAdminProducts();

        showToast("Admin login successful!");
    } else {
        showToast("Invalid admin username or password!", "error");
    }
});

// ==========================================
// SHOPPING PAGE
// ==========================================

function goToShopping() {
    showPage("userHomePage");
    displayProducts();
    updateCartCount();
}

function continueShopping() {
    showPage("userHomePage");
    displayProducts();
    updateCartCount();

    showToast("Continue shopping!");
}

// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts() {
    const container = document.getElementById("productContainer");
    const searchInput = document.getElementById("searchInput");

    if (!container || !searchInput) return;

    const search = searchInput.value.toLowerCase().trim();

    container.innerHTML = "";

    const filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(search) ||
               product.category.toLowerCase().includes(search);
    });

    if (filteredProducts.length === 0) {
        container.textContent = "No products found.";
        return;
    }

    filteredProducts.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        image.onerror = function() {
            this.src = "https://placehold.co/400x250?text=Grocery";
        };

        const info = document.createElement("div");
        info.className = "product-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = "₹" + Number(product.price).toFixed(2);

        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = "Add to Cart";

        button.addEventListener("click", function() {
            addToCart(product.id);
        });

        info.append(name, category, price, button);
        card.append(image, info);

        container.appendChild(card);
    });
}

// ==========================================
// ADD TO CART
// ==========================================

function addToCart(productId) {
    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) {
        showToast("Product is not available.", "error");
        return;
    }

    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    updateCartCount();

    showToast(product.name + " added to cart successfully!");
}

// ==========================================
// CART COUNT
// ==========================================

function updateCartCount() {
    const count = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    const element = document.getElementById("cartCount");

    if (element) {
        element.textContent = count;
    }
}

// ==========================================
// SHOW CART PAGE
// ==========================================

function showCart() {
    showPage("cartSection");
    displayCart();
}

// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {
    const container = document.getElementById("cartItems");

    if (!container) return;

    container.innerHTML = "";

    let total = 0;
    let totalItems = 0;

    cart = cart.filter(function(item) {
        return products.some(function(product) {
            return product.id === item.id;
        });
    });

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty 🛒</h2>
                <p>Add some fresh groceries to get started!</p>
            </div>
        `;
    }

    cart.forEach(function(item) {
        const product = products.find(function(p) {
            return p.id === item.id;
        });

        if (!product) return;

        const subtotal = Number(product.price) * item.quantity;

        total += subtotal;
        totalItems += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";

        const details = document.createElement("div");
        details.className = "cart-product";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const text = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "₹" + product.price + " each";

        text.append(name, price);
        details.append(image, text);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.textContent = "−";

        minus.onclick = function() {
            changeQuantity(item.id, -1);
        };

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";

        plus.onclick = function() {
            changeQuantity(item.id, 1);
        };

        controls.append(minus, quantity, plus);

        const subtotalText = document.createElement("strong");
        subtotalText.textContent = "₹" + subtotal.toFixed(2);

        const removeButton = document.createElement("button");
        removeButton.className = "remove-cart-btn";
        removeButton.textContent = "Remove";

        removeButton.onclick = function() {
            removeFromCart(item.id);
        };

        row.append(details, controls, subtotalText, removeButton);

        container.appendChild(row);
    });

    document.getElementById("totalItems").textContent = totalItems;

    document.getElementById("cartTotal").textContent = total.toFixed(2);

    updateCartCount();
}

// ==========================================
// CHANGE QUANTITY
// ==========================================

function changeQuantity(productId, change) {
    const item = cart.find(function(cartItem) {
        return cartItem.id === productId;
    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(function(cartItem) {
            return cartItem.id !== productId;
        });

        showToast("Product removed from cart.", "warning");
    } else {
        showToast("Cart quantity updated!");
    }

    displayCart();
}

// ==========================================
// REMOVE CART PRODUCT
// ==========================================

function removeFromCart(productId) {
    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    displayCart();

    showToast("Product removed from cart.", "warning");
}

// ==========================================
// ORDER CONFIRMATION PAGE
// ==========================================

function showOrderConfirmation() {
    if (cart.length === 0) {
        showToast("Your cart is empty!", "error");
        return;
    }

    displayOrderSummary();

    showPage("orderConfirmationPage");
}

// ==========================================
// DISPLAY ORDER SUMMARY
// ==========================================

function displayOrderSummary() {
    const container = document.getElementById("orderSummary");

    container.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {
        const product = products.find(function(p) {
            return p.id === item.id;
        });

        if (!product) return;

        const subtotal = Number(product.price) * item.quantity;

        total += subtotal;

        const row = document.createElement("div");
        row.className = "order-row";

        const details = document.createElement("div");
        details.className = "order-product-details";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const info = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = product.name;

        const quantity = document.createElement("p");
        quantity.textContent =
            "Quantity: " + item.quantity +
            " × ₹" + Number(product.price).toFixed(2);

        info.append(name, quantity);
        details.append(image, info);

        const amount = document.createElement("strong");
        amount.textContent = "₹" + subtotal.toFixed(2);

        row.append(details, amount);

        container.appendChild(row);
    });

    document.getElementById("orderTotal").textContent = total.toFixed(2);
}

// ==========================================
// BACK TO CART
// ==========================================

function backToCart() {
    showPage("cartSection");
    displayCart();
}

// ==========================================
// PLACE ORDER
// ==========================================

function placeOrder() {
    if (cart.length === 0) {
        showToast("Your cart is empty!", "error");
        showPage("userHomePage");
        return;
    }

    const total = cart.reduce(function(sum, item) {
        const product = products.find(function(p) {
            return p.id === item.id;
        });

        return sum + (
            product ? Number(product.price) * item.quantity : 0
        );
    }, 0);

    showToast(
        "Order placed successfully! Total: ₹" + total.toFixed(2)
    );

    cart = [];

    updateCartCount();

    displayCart();

    showPage("userHomePage");

    showToast("Thank you for shopping with us!");
}

// ==========================================
// ADMIN ADD OR UPDATE PRODUCT
// ==========================================

document.getElementById("productForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const editId = document.getElementById("editProductId").value;
    const name = document.getElementById("productName").value.trim();
    const price = Number(document.getElementById("productPrice").value);
    const category = document.getElementById("productCategory").value;
    const image = document.getElementById("productImage").value.trim();

    if (
        !name ||
        !category ||
        !image ||
        !Number.isFinite(price) ||
        price <= 0
    ) {
        showToast("Please enter valid product details.", "error");
        return;
    }

    if (editId) {
        const product = products.find(function(item) {
            return item.id === Number(editId);
        });

        if (product) {
            product.name = name;
            product.price = price;
            product.category = category;
            product.image = image;

            showToast("Product updated successfully!");
        }
    } else {
        products.push({
            id: Date.now(),
            name: name,
            price: price,
            category: category,
            image: image
        });

        showToast("New product added successfully!");
    }

    saveProducts();

    this.reset();

    cancelEdit();

    displayAdminProducts();
    displayProducts();
    displayCart();
});

// ==========================================
// ADMIN PRODUCT LIST
// ==========================================

function displayAdminProducts() {
    const container = document.getElementById("adminProductList");

    container.innerHTML = "";

    document.getElementById("totalProducts").textContent = products.length;

    if (products.length === 0) {
        container.textContent = "No products available.";
        return;
    }

    products.forEach(function(product) {
        const row = document.createElement("div");
        row.className = "admin-product-row";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const details = document.createElement("div");
        details.className = "admin-product-details";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "₹" + product.price + " | " + product.category;

        details.append(name, price);

        const actions = document.createElement("div");
        actions.className = "admin-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";

        editButton.onclick = function() {
            editProduct(product.id);
        };

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Remove";

        deleteButton.onclick = function() {
            deleteProduct(product.id);
        };

        actions.append(editButton, deleteButton);

        row.append(image, details, actions);

        container.appendChild(row);
    });
}

// ==========================================
// EDIT PRODUCT
// ==========================================

function editProduct(productId) {
    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    document.getElementById("editProductId").value = product.id;
    document.getElementById("productName").value = product.name;
    document.getElementById("productPrice").value = product.price;
    document.getElementById("productCategory").value = product.category;
    document.getElementById("productImage").value = product.image;

    document.getElementById("formHeading").textContent = "Edit Product";

    document.getElementById("saveProductBtn").textContent = "Update Product";

    document.getElementById("cancelEditBtn").classList.remove("hidden");

    showToast("Editing " + product.name);
}

// ==========================================
// DELETE PRODUCT
// ==========================================

function deleteProduct(productId) {
    if (!confirm("Are you sure you want to remove this product?")) {
        return;
    }

    products = products.filter(function(product) {
        return product.id !== productId;
    });

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    saveProducts();

    displayAdminProducts();
    displayProducts();
    displayCart();

    showToast("Product removed successfully!", "warning");
}

// ==========================================
// CANCEL EDIT
// ==========================================

function cancelEdit() {
    document.getElementById("productForm").reset();

    document.getElementById("editProductId").value = "";

    document.getElementById("formHeading").textContent = "Add New Product";

    document.getElementById("saveProductBtn").textContent = "Add Product";

    document.getElementById("cancelEditBtn").classList.add("hidden");
}

// ==========================================
// START WEBSITE
// ======code script.js====================================

hideAllPages();

document.getElementById("welcomePage").classList.remove("hidden");
