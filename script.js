
const products = [
  {id:1, name:"Premium Handbag", price:599, category:"Fashion"},
  {id:2, name:"Wireless Headphones", price:899, category:"Electronics"},
  {id:3, name:"Skincare Kit", price:450, category:"Beauty"},
  {id:4, name:"Fresh Grocery Pack", price:299, category:"Groceries"},
  {id:5, name:"Home Decor Set", price:799, category:"Home"},
  {id:6, name:"Notebook Collection", price:199, category:"Books"}
];

let cart = [];

const main = document.querySelector("main");
const exploreButton = document.querySelector("main button");

exploreButton.addEventListener("click", showStore);

function showStore() {
  main.innerHTML = `
    <h2>Explore Our Collection 💜</h2>
    <p>Find everything you need in one place.</p>

    <input id="searchBox"
      placeholder="Search products..."
      style="padding:13px;width:100%;margin:15px 0;border-radius:12px;border:1px solid #ddd">

    <h3>Our Products</h3>
    <div id="productList"></div>

    <div style="margin-top:30px;padding:15px;background:#f1e8ff;border-radius:15px">
      <h2>🛒 My Cart</h2>
      <div id="cartList">Your cart is empty.</div>
      <h3 id="total">Total: ₹0</h3>
    </div>
  `;

  document.getElementById("searchBox")
    .addEventListener("input", function() {
      renderProducts(this.value);
    });

  renderProducts();
  updateCart();
}

function renderProducts(search = "") {
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  document.getElementById("productList").innerHTML =
    filtered.map(product => `
      <div style="background:#faf7ff;padding:15px;
      margin:12px 0;border-radius:15px">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <strong>₹${product.price}</strong>
        <br><br>
        <button onclick="addToCart(${product.id})">
          Add to Cart +
        </button>
      </div>
    `).join("") || "No products found.";
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...product, quantity:1});
  }

  updateCart();
}

function updateCart() {
  const cartList = document.getElementById("cartList");
  if (!cartList) return;

  cartList.innerHTML = cart.length
    ? cart.map(item => `
      <p>${item.name} × ${item.quantity}
      = ₹${item.price * item.quantity}</p>
      <button onclick="removeFromCart(${item.id})">
        Remove
      </button>
    `).join("")
    : "Your cart is empty.";

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("total").textContent =
    "Total: ₹" + total;
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}
