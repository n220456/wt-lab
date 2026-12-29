// CampusBite — Interactive JavaScript Lab
// Fixed application settings
const canteenName = "CampusBite";
const gstRate = 0.05;
const discountRate = 0.10;
let cart = [];
let activeCategory = "All";

const foods = [
  {id:1,name:"Veg Fried Rice",price:80,category:"Meals",emoji:"🍚",color:"#f7e6c9",description:"Wok-tossed rice with garden vegetables"},
  {id:2,name:"Chicken Biryani",price:150,category:"Meals",emoji:"🍛",color:"#f2d9b9",description:"Aromatic rice, spices and tender chicken"},
  {id:3,name:"Masala Dosa",price:60,category:"Meals",emoji:"🥞",color:"#f5e6b9",description:"Crispy dosa with classic potato masala"},
  {id:4,name:"Sandwich",price:50,category:"Snacks",emoji:"🥪",color:"#dce9d5",description:"Toasted, crunchy and freshly prepared"},
  {id:5,name:"Fresh Juice",price:40,category:"Drinks",emoji:"🥤",color:"#f8d9d5",description:"A refreshing fruity pick-me-up"}
];

const foodGrid = document.getElementById("foodGrid");
const cartItems = document.getElementById("cartItems");
const toast = document.getElementById("toast");

// IIFE: initialize the canteen application immediately.
(function initializeApp(){
  console.log(`${canteenName} application initialized`);
  renderFoods();
  renderCart();
})();

// Function declaration: calculate an item's subtotal.
function calculateTotal(price, quantity) {
  return price * quantity;
}

// Function expression: calculate GST.
const calculateGST = function(amount) {
  return amount * gstRate;
};

// Arrow function: calculate discount.
const calculateDiscount = amount => amount * discountRate;

function renderFoods(){
  const search = document.getElementById("searchInput").value.toLowerCase().trim();
  const filtered = foods.filter(food =>
    (activeCategory === "All" || food.category === activeCategory) &&
    (food.name.toLowerCase().includes(search) || food.description.toLowerCase().includes(search))
  );

  foodGrid.innerHTML = filtered.length ? filtered.map(food => `
    <article class="food-card" data-id="${food.id}">
      <div class="food-visual" style="background:${food.color}">
        <span class="food-tag">${food.category.toUpperCase()}</span>
        <span class="food-emoji" role="img" aria-label="${food.name}">${food.emoji}</span>
      </div>
      <div class="food-info">
        <h3>${food.name}</h3><p>${food.description}</p>
        <div class="food-bottom"><strong class="food-price">₹${food.price}</strong>
        <button class="add-btn" data-add="${food.id}">+ Add to cart</button></div>
      </div>
    </article>`).join("") : `<div class="no-results">No matching food found. Try another search.</div>`;
}

function addToCart(id){
  const food = foods.find(item => item.id === Number(id));
  const existing = cart.find(item => item.id === food.id);
  if(existing) existing.quantity++;
  else cart.push({...food, quantity:1});
  renderCart();
  showToast(`${food.name} added to your cart`);
  // Custom event: notify other parts of the application that the cart changed.
  document.dispatchEvent(new CustomEvent("cartUpdated", {detail:{item:food.name, count:cart.length}}));
}

function renderCart(){
  if(cart.length === 0){
    cartItems.innerHTML = `<div class="empty-cart"><span>🛍️</span><h3>Your cart is waiting</h3><p>Add something delicious from the menu.</p><a href="#menu">Browse menu →</a></div>`;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-thumb" style="background:${item.color}">${item.emoji}</div>
        <div class="cart-item-main"><strong>${item.name}</strong><small>₹${item.price} × ${item.quantity} = ₹${calculateTotal(item.price,item.quantity)}</small></div>
        <div class="quantity">
          <button data-quantity="${item.id}" data-change="-1" aria-label="Decrease ${item.name}">−</button>
          <span>${item.quantity}</span>
          <button data-quantity="${item.id}" data-change="1" aria-label="Increase ${item.name}">+</button>
        </div>
        <button class="remove-btn" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button>
      </div>`).join("");
  }
  const subtotal = cart.reduce((sum,item) => sum + calculateTotal(item.price,item.quantity),0);
  const discount = calculateDiscount(subtotal);
  const taxableAmount = subtotal - discount;
  const gst = calculateGST(taxableAmount);
  const grandTotal = taxableAmount + gst;
  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("discount").textContent = `−${money(discount)}`;
  document.getElementById("gst").textContent = money(gst);
  document.getElementById("grandTotal").textContent = money(grandTotal);
  document.getElementById("navCartCount").textContent = cart.reduce((sum,item)=>sum+item.quantity,0);
}
function money(value){return `₹${value.toFixed(2)}`;}

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(()=>toast.classList.remove("show"),2300);
}

// Event delegation: add, increase, decrease and remove cart items.
foodGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if(button) addToCart(button.dataset.add);
});
cartItems.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if(quantityButton){
    const item = cart.find(food=>food.id===Number(quantityButton.dataset.quantity));
    item.quantity += Number(quantityButton.dataset.change);
    if(item.quantity <= 0) cart = cart.filter(food=>food.id!==item.id);
    renderCart();
  }
  if(removeButton){
    cart = cart.filter(food=>food.id!==Number(removeButton.dataset.remove));
    renderCart();
    showToast("Item removed from cart");
  }
});

// Search input and category change events.
document.getElementById("searchInput").addEventListener("input", renderFoods);
document.getElementById("categoryTabs").addEventListener("click", event=>{
  const button = event.target.closest("button[data-category]");
  if(!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll("#categoryTabs button").forEach(btn=>btn.classList.toggle("active",btn===button));
  renderFoods();
});

// Module 1: variables and scope demonstration.
document.getElementById("scopeBtn").addEventListener("click",()=>{
  var legacyMessage = "var is function-scoped";
  let cartQuantity = cart.reduce((sum,item)=>sum+item.quantity,0);
  const tax = gstRate;
  function showGlobal(){return canteenName;}
  function functionScope(){
    let temporaryBill = 250;
    return `Function scope: temporary bill = ₹${temporaryBill}`;
  }
  if(true){
    let blockMessage = "let and const are block-scoped";
    console.log(blockMessage);
  }
  function outerCart(){
    let outerValue = "Lexical scope works!";
    function innerCart(){return outerValue;}
    return innerCart();
  }
  const message = `${legacyMessage}. let quantity = ${cartQuantity}, const GST = ${tax*100}%. ${functionScope()} | ${outerCart()} | Global: ${showGlobal()}`;
  document.getElementById("scopeOutput").textContent = message;
  console.log({legacyMessage,cartQuantity,tax,global:canteenName});
});

// Module 2: function types and return values.
document.getElementById("functionBtn").addEventListener("click",()=>{
  const declarationResult = calculateTotal(100,2);
  const expressionResult = calculateGST(500);
  const arrowResult = calculateDiscount(500);
  const anonymous = function(){return "Anonymous callback executed";};
  document.getElementById("functionOutput").textContent =
    `Declaration: ₹${declarationResult} · Expression GST: ₹${expressionResult.toFixed(2)} · Arrow discount: ₹${arrowResult.toFixed(2)} · ${anonymous()}`;
  console.log("Function declaration:",declarationResult,"Function expression:",expressionResult,"Arrow function:",arrowResult);
});

// Module 3: mouse and keyboard events.
const eventDemo = document.getElementById("eventDemo");
eventDemo.addEventListener("click",()=>document.getElementById("eventOutput").textContent="click event detected!");
eventDemo.addEventListener("dblclick",()=>document.getElementById("eventOutput").textContent="dblclick event detected!");
eventDemo.addEventListener("mouseover",()=>eventDemo.style.background="#dcebd8");
eventDemo.addEventListener("mouseout",()=>eventDemo.style.background="#f0f7ee");
document.getElementById("eventInput").addEventListener("input",event=>{
  document.getElementById("eventOutput").textContent=`input event: "${event.target.value}"`;
});
document.addEventListener("keydown",event=>{
  if(event.key.length===1) console.log("Keyboard event — keydown:",event.key);
});

// Module 4: event handling and programmatic triggers.
const triggerOutput = document.getElementById("triggerOutput");
const triggerHandler = ()=>{triggerOutput.textContent="Event listener executed successfully.";showToast("Event triggered!");};
document.getElementById("triggerBtn").addEventListener("click",triggerHandler);
document.getElementById("removeBtn").addEventListener("click",()=>{
  document.getElementById("triggerBtn").removeEventListener("click",triggerHandler);
  triggerOutput.textContent="Listener removed. Refresh the page to restore it.";
});
document.getElementById("triggerBtn").addEventListener("cartDemo",()=>{
  triggerOutput.textContent="Custom event received using dispatchEvent()!";
});
document.addEventListener("cartUpdated",event=>{
  console.log("Custom cartUpdated event:",event.detail);
});
document.getElementById("triggerBtn").addEventListener("dblclick",event=>{
  event.currentTarget.dispatchEvent(new Event("cartDemo"));
});

// Module 5: browser popup boxes.
document.getElementById("alertBtn").addEventListener("click",()=>alert("Welcome to CampusBite! Your break starts here."));
document.getElementById("confirmBtn").addEventListener("click",()=>{
  const answer=confirm("Would you like to confirm a sample canteen order?");
  document.getElementById("popupOutput").textContent=answer?"You selected OK — order confirmed for this demo.":"You selected Cancel — demo order cancelled.";
});
document.getElementById("promptBtn").addEventListener("click",()=>{
  const name=prompt("Enter your name:");
  document.getElementById("popupOutput").textContent=name?.trim()?`Hello, ${name.trim()}! Welcome to CampusBite.`:"No name entered.";
});

// Checkout: confirm(), prompt() and alert() as required by the lab.
document.getElementById("checkoutBtn").addEventListener("click",()=>{
  if(cart.length===0){alert("Your cart is empty. Please add a food item first.");return;}
  const customerName=prompt("Please enter your name:");
  if(!customerName || !customerName.trim()){showToast("Please enter your name to continue.");return;}
  const confirmed=confirm(`Hi ${customerName.trim()}! Your total is ${document.getElementById("grandTotal").textContent}. Place this order?`);
  if(confirmed){
    const orderId=Math.floor(1000+Math.random()*9000);
    alert(`Thank you, ${customerName.trim()}! Your order #${orderId} has been placed successfully.`);
    document.dispatchEvent(new CustomEvent("orderPlaced",{detail:{orderId,customerName:customerName.trim()}}));
    console.log("Custom orderPlaced event dispatched", {orderId,customerName});
    cart=[];
    renderCart();
    showToast("Order placed successfully. Thank you!");
  }else{
    showToast("Your order was not placed.");
  }
});

// Mobile navigation.
document.getElementById("menuToggle").addEventListener("click",()=>{
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("#mainNav a").forEach(link=>link.addEventListener("click",()=>{
  document.getElementById("mainNav").classList.remove("open");
}));
