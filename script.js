const products = [
  { id: 1, name: "Mobile", price: 15000, img: "images/mobile.jpeg" },
  { id: 2, name: "Laptop", price: 60000, img: "images/laptop.jpeg" },
  { id: 3, name: "Smart Watch", price: 3000, img: "images/watch.jpeg" },
  { id: 4, name: "Headphones", price: 2000, img: "images/headphones.jpeg" }
];

let cart = [];
let orders = [];

// ---------------- DISPLAY PRODUCTS ----------------
function displayProducts(list = products) {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML =
      `<img src="${p.img}">
       <h4>${p.name}</h4>
       <p>₹${p.price}</p>
       <button onclick="addToCart(${p.id})">Add to Cart</button>
       <button onclick="buyNow(${p.id})">Buy Now</button>`;

    productList.appendChild(div);
  });
}

displayProducts();

// ---------------- CART ----------------
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const totalSpan = document.getElementById("total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const row = document.createElement("div");
    row.innerHTML =
      `${item.name} (${item.qty}) 
       <button onclick="removeItem(${index})">❌</button>`;

    cartItems.appendChild(row);
  });

  totalSpan.innerText = total;
}

// ---------------- BUY & PAYMENT ----------------
function buyNow(id) {
  cart = [];
  addToCart(id);
  openPayment();
}

function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }
  openPayment();
}

// ---------------- PAYMENT MODAL ----------------
function openPayment() {
  document.getElementById("paymentModal").style.display = "flex";
}

function closePayment() {
  document.getElementById("paymentModal").style.display = "none";
}

function confirmOrder() {
  closePayment();

  orders.push({
    date: new Date().toLocaleString(),
    items: [...cart]
  });

  cart = [];
  updateCart();
  showOrders();

  alert("Order Placed Successfully 📦");
}

// ---------------- ORDER HISTORY ----------------
function showOrders() {
  const ordersDiv = document.getElementById("orders");
  ordersDiv.innerHTML = "";

  orders.forEach((o, i) => {
    const p = document.createElement("p");
    p.innerText = `${i + 1}. ${o.date} - ${o.items.length} items ordered`;
    ordersDiv.appendChild(p);
  });
}

// ---------------- SEARCH ----------------
function searchProducts() {
  const text = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(text)
  );
  displayProducts(filtered);
}

// ---------------- PRICE FILTER ----------------
function filterPrice() {
  const value = document.getElementById("priceFilter").value;

  if (value === "all") {
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.price <= parseInt(value));
    displayProducts(filtered);
  }
}

// ---------------- DARK MODE ----------------
function toggleDark() {
  document.body.classList.toggle("dark");
}
