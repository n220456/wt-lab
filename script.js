
// ========================================
// 1. VARIABLES AND SCOPE
// ========================================

const canteenName = "Campus Canteen";
const gstRate = 0.05;

let cartItems = 0;

var foodItem = "Veg Fried Rice";

// IIFE: Initialize application
(function () {
    console.log(canteenName + " Application Initialized");
})();

// Global, Function, Block and Lexical Scope
function exploreScope() {

    let output = "";

    // Global scope
    output += "Global Scope: " + canteenName + "\n";

    // Function scope
    function showFunctionScope() {
        var total = 500;
        output += "Function Scope: " + total + "\n";
    }

    showFunctionScope();

    // Block scope
    if (true) {
        let discountAmount = 50;
        const gst = 5;

        output += "Block Scope - Discount: " + discountAmount + "\n";
        output += "Block Scope - GST: " + gst + "%\n";
    }

    // Lexical scope
    function cart() {
        let cartTotal = 800;

        function displayTotal() {
            output += "Lexical Scope: " + cartTotal + "\n";
        }

        displayTotal();
    }

    cart();

    output += "var: " + foodItem + "\n";
    output += "let cartItems: " + cartItems + "\n";
    output += "const GST: " + gstRate * 100 + "%";

    console.log(output);

    document.getElementById("scopeOutput").textContent = output;
}

document.getElementById("scopeBtn")
    .addEventListener("click", exploreScope);

// ========================================
// 2. JAVASCRIPT FUNCTIONS
// ========================================

// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declarationBtn")
    .addEventListener("click", function () {

        let result = calculateTotal(100, 2);

        document.getElementById("functionOutput").textContent =
            "Function Declaration\n" +
            "Price: ₹100\nQuantity: 2\nTotal: ₹" + result;
    });

// Function Expression
const calculateGST = function (amount) {
    return amount * gstRate;
};

document.getElementById("expressionBtn")
    .addEventListener("click", function () {

        let gst = calculateGST(500);

        document.getElementById("functionOutput").textContent =
            "Function Expression\n" +
            "Amount: ₹500\nGST: ₹" + gst;
    });

// Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

document.getElementById("arrowBtn")
    .addEventListener("click", function () {

        let discount = calculateDiscount(500);

        document.getElementById("functionOutput").textContent =
            "Arrow Function\n" +
            "Amount: ₹500\nDiscount (10%): ₹" + discount;
    });

// Anonymous Function
document.getElementById("anonymousBtn")
    .addEventListener("click", function () {

        document.getElementById("functionOutput").textContent =
            "Anonymous Function\nButton clicked successfully!";
    });

// IIFE
document.getElementById("iifeBtn")
    .addEventListener("click", function () {

        let result = (function () {
            return "IIFE executed immediately!";
        })();

        document.getElementById("functionOutput").textContent =
            result;
    });

// ========================================
// 3. JAVASCRIPT EVENTS
// ========================================

// Mouse Events
const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function () {
    document.getElementById("eventOutput").textContent =
        "Mouse click event occurred!";
});

mouseBtn.addEventListener("dblclick", function () {
    document.getElementById("eventOutput").textContent =
        "Double click event occurred!";
});

mouseBtn.addEventListener("mouseover", function () {
    mouseBtn.style.background = "orange";
});

mouseBtn.addEventListener("mouseout", function () {
    mouseBtn.style.background = "#2563eb";
});

mouseBtn.addEventListener("mousedown", function () {
    document.getElementById("eventOutput").textContent =
        "Mouse button pressed!";
});

mouseBtn.addEventListener("mouseup", function () {
    document.getElementById("eventOutput").textContent =
        "Mouse button released!";
});

// Keyboard Events
const keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function (event) {
    document.getElementById("keyboardOutput").textContent =
        "Key Pressed: " + event.key;
});

keyboardInput.addEventListener("keyup", function () {
    document.getElementById("keyboardOutput").textContent +=
        " | Key released";
});

// Form Events
const eventName = document.getElementById("eventName");

eventName.addEventListener("focus", function () {
    eventName.style.background = "#dbeafe";
});

eventName.addEventListener("blur", function () {
    eventName.style.background = "white";
});

eventName.addEventListener("input", function () {
    document.getElementById("eventOutput").textContent =
        "Input: " + eventName.value;
});

document.getElementById("formEventBtn")
    .addEventListener("click", function () {

        document.getElementById("eventOutput").textContent =
            "Form Event: Hello " + (eventName.value || "Student");
    });

// Window and Document Events
document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM Content Loaded Successfully");
});

window.addEventListener("resize", function () {
    console.log("Window resized");
});

window.addEventListener("scroll", function () {
    console.log("Page scrolled");
});

// ========================================
// 4. EVENT TRIGGERS AND EVENT HANDLING
// ========================================

// Inline Event Handling
function inlineMessage() {
    document.getElementById("triggerOutput").textContent =
        "Inline Event Handling Executed!";
}

// DOM Event Property
document.getElementById("domBtn").onclick = function () {

    document.getElementById("triggerOutput").textContent =
        "DOM Event Property Executed!";
};

// addEventListener()
const listenerBtn = document.getElementById("listenerBtn");

function listenerMessage() {
    document.getElementById("triggerOutput").textContent =
        "Event Listener Executed Successfully!";
}

listenerBtn.addEventListener("click", listenerMessage);

// removeEventListener()
document.getElementById("removeListenerBtn")
    .addEventListener("click", function () {

        listenerBtn.removeEventListener("click", listenerMessage);

        document.getElementById("triggerOutput").textContent =
            "Event Listener Removed Successfully!";
    });

// Programmatically Trigger click()
document.getElementById("actualAddBtn")
    .addEventListener("click", function () {

        document.getElementById("triggerOutput").textContent =
            "Test item added using click event!";
    });

document.getElementById("autoAddBtn")
    .addEventListener("click", function () {

        document.getElementById("actualAddBtn").click();
    });

// dispatchEvent()
const cartElement = document.getElementById("cartItems");

cartElement.addEventListener("itemAdded", function () {

    document.getElementById("triggerOutput").textContent =
        "Custom cart update event received!";
});

document.getElementById("dispatchBtn")
    .addEventListener("click", function () {

        const event = new Event("itemAdded");

        cartElement.dispatchEvent(event);
    });

// Custom Event
document.addEventListener("orderPlaced", function (event) {

    document.getElementById("triggerOutput").textContent =
        "Order ID: " + event.detail.orderId +
        "\nStatus: " + event.detail.status;
});

document.getElementById("customEventBtn")
    .addEventListener("click", function () {

        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: 101,
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);
    });

// ========================================
// 5. JAVASCRIPT POPUP BOXES
// ========================================

// Alert Box
document.getElementById("alertBtn")
    .addEventListener("click", function () {

        alert("Welcome to Campus Canteen!");
    });

// Confirm Box
document.getElementById("confirmBtn")
    .addEventListener("click", function () {

        let result = confirm("Do you want to place the order?");

        if (result) {
            document.getElementById("popupOutput").textContent =
                "Order Confirmed!";
        } else {
            document.getElementById("popupOutput").textContent =
                "Order Cancelled!";
        }
    });

// Prompt Box
document.getElementById("promptBtn")
    .addEventListener("click", function () {

        let customerName = prompt("Enter your name:");

        if (customerName !== null && customerName.trim() !== "") {
            document.getElementById("popupOutput").textContent =
                "Welcome, " + customerName + "!";
        } else if (customerName === null) {
            document.getElementById("popupOutput").textContent =
                "Name entry cancelled.";
        } else {
            document.getElementById("popupOutput").textContent =
                "Please enter a valid name.";
        }
    });

// ========================================
// 6. FOOD MENU AND SHOPPING CART
// ========================================

// Food Items
const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 80, emoji: "🍚" },
    { id: 2, name: "Chicken Biryani", price: 150, emoji: "🍗" },
    { id: 3, name: "Masala Dosa", price: 60, emoji: "🥞" },
    { id: 4, name: "Sandwich", price: 50, emoji: "🥪" },
    { id: 5, name: "Fresh Juice", price: 40, emoji: "🧃" }
];

// Cart Array
let cart = [];

// Display Food Items Dynamically
function displayFoodItems(items = foodItems) {

    const container = document.getElementById("foodContainer");

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = "<p>No food items found.</p>";
        return;
    }

    items.forEach(function (food) {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <div class="food-emoji">${food.emoji}</div>
            <h3>${food.name}</h3>
            <p class="food-price">₹${food.price}</p>
            <button class="add-food-btn">Add to Cart</button>
        `;

        // Add click event
        card.querySelector(".add-food-btn")
            .addEventListener("click", function () {

                addToCart(food.id);
            });

        // Double click event
        card.addEventListener("dblclick", function () {
            alert(food.name + " costs ₹" + food.price);
        });

        container.appendChild(card);
    });
}

// Function with Parameters
function addToCart(id, quantity = 1) {

    const food = foodItems.find(item => item.id === id);

    if (!food) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...food,
            quantity: quantity
        });
    }

    cartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    updateCart();

    // Dispatch custom event
    const event = new Event("itemAdded");

    cartElement.dispatchEvent(event);
}

// Display Cart Items
function updateCart() {

    const cartContainer = document.getElementById("cartItems");

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        cart.forEach(function (item) {

            const row = document.createElement("div");

            row.className = "cart-row";

            const itemInfo = document.createElement("div");
            itemInfo.textContent =
                item.name + " | ₹" + item.price +
                " | Subtotal: ₹" + (item.price * item.quantity);

            const controls = document.createElement("div");
            controls.className = "quantity-controls";

            const decrease = document.createElement("button");
            decrease.textContent = "-";
            decrease.addEventListener("click", function () {
                changeQuantity(item.id, -1);
            });

            const quantity = document.createElement("span");
            quantity.textContent = item.quantity;

            const increase = document.createElement("button");
            increase.textContent = "+";
            increase.addEventListener("click", function () {
                changeQuantity(item.id, 1);
            });

            const remove = document.createElement("button");
            remove.textContent = "Remove";
            remove.className = "remove-btn";
            remove.addEventListener("click", function () {
                removeItem(item.id);
            });

            controls.append(decrease, quantity, increase, remove);

            row.append(itemInfo, controls);

            cartContainer.appendChild(row);
        });
    }

    calculateBill();
}

// Change Quantity
function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        cartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        updateCart();
    }
}

// Remove Item
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    cartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    updateCart();
}

// Function Declaration: Calculate Bill
function calculateBill() {

    let subtotal = 0;

    cart.forEach(function (item) {
        subtotal += item.price * item.quantity;
    });

    // Arrow Function: Discount
    const discountFunction = amount => amount * 0.10;

    let discount = discountFunction(subtotal);

    // GST after discount
    let gst = (subtotal - discount) * gstRate;

    let total = subtotal - discount + gst;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("total").textContent =
        total.toFixed(2);

    return total;
}

// Search Food Items - Input Event
document.getElementById("searchInput")
    .addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        const filteredItems = foodItems.filter(function (food) {

            return food.name.toLowerCase().includes(searchValue);
        });

        displayFoodItems(filteredItems);
    });

// Change Event
document.getElementById("searchInput")
    .addEventListener("change", function () {

        console.log("Search value committed:", this.value);
    });

// Place Order
document.getElementById("placeOrderBtn")
    .addEventListener("click", function () {

        if (cart.length === 0) {
            alert("Your cart is empty. Add food items first!");
            return;
        }

        // Confirm Popup
        const confirmed = confirm(
            "Do you want to confirm your order?"
        );

        if (!confirmed) {
            alert("Order Cancelled!");
            return;
        }

        // Prompt Popup
        const customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {
            alert("Please enter a valid customer name. Order not placed.");
            return;
        }

        const total = calculateBill();

        // Custom Event
        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: Date.now(),
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);

        // Order Notification
        document.getElementById("orderOutput").textContent =
            "Thank you, " + customerName +
            "! Your order has been placed successfully. Total: ₹" +
            total.toFixed(2);

        alert(
            "Order placed successfully!\n" +
            "Thank you, " + customerName
        );

        // Clear Cart
        cart = [];
        cartItems = 0;

        updateCart();
    });

// ========================================
// 7. INITIALIZE APPLICATION
// ========================================

(function initializeApplication() {

    displayFoodItems();

    updateCart();

    console.log("Campus Canteen is Ready!");

})();