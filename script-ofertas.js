// ==============================
//  Script de interactividad Tienda Minimal
// ==============================

// 🔹 Productos de ejemplo (ropa)
const products = [
  { id: 1, name: "Bufanda lisa burdeos", price: 25, stock: 5, image: "./assets/Bufanda-lisa-burdeos.webp" },
  { id: 2, name: "Bufanda lisa flecos laterales", price: 45, stock: 6, image: "./assets/Bufanda-lisa-flecos-laterales-rojo.webp" },
  { id: 3, name: "Falda satianda marrón", price: 60, stock: 3, image: "./assets/Falda-satinada-marron.webp" },
  { id: 4, name: "Jersaey menga pelo negro", price: 80, stock: 4, image: "./assets/jersey-manga-pelo-negro.webp" },
  { id: 5, name: "Jersey perlas gris", price: 35, stock: 5, image: "./assets/Jersey-perlas-gris-.webp" },
  { id: 6, name: "Jersey burdeos brillos", price: 20, stock: 10, image: "./assets/Jersey-burdeos-brillos.webp" },
  { id: 7, name: "Jersey cuello pico berenjena", price: 50, stock: 7, image: "./assets/Jersey-cuello-pico-berenjena.webp" },
  { id: 8, name: "Top lencero marron", price: 55, stock: 5, image: "./assets/Top-lencero-marron.webp" },
  { id: 9, name: "Top satinado azul", price: 25, stock: 8, image: "./assets/Top-saten-azul.webp" },
  { id: 10, name: "Jean campana azul", price: 30, stock: 6, image: "./assets/Jean-campana-azul.webp" },
  { id: 11, name: "Jean campana azul", price: 70, stock: 4, image: "./assets/Jeans-campana-azul.webp" },
  { id: 12, name: "Jean costura", price: 65, stock: 3, image: "./assets/Jeans-costura.webp" },
  { id: 13, name: "Jean cropped azul", price: 28, stock: 10, image: "./assets/Jeans-cropped-azul.webp" },
  { id: 14, name: "Pantalon terciopelo marron", price: 22, stock: 8, image: "./assets/Pantalon-terciopelo-marron.webp" },
  { id: 15, name: "Capucha lisa gris", price: 95, stock: 2, image: "./assets/chapucha-gris.webp" },
];

// 🛒 Carrito vacío al inicio
let cart = [];

// 🧩 Elementos del DOM
const productsContainer = document.getElementById("products-container");
const cartIcon = document.getElementById("cart-icon");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

// ==============================
//  Generar productos dinámicamente
// ==============================
products.forEach(product => {
  const item = document.createElement("div");
  item.classList.add("product-item");
  item.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="product-details">
      <h3>${product.name}</h3>
      <p>Precio: Bs ${product.price}</p>
      <small>Stock: <span id="stock-${product.id}">${product.stock}</span></small>
    </div>
    <div class="product-actions">
      <button id="add-${product.id}">Agregar</button>
      <label><input type="checkbox"> ❤️ Favorito</label>
    </div>
  `;
  productsContainer.appendChild(item);

  // Agregar evento al botón "Agregar"
  const addButton = item.querySelector(`#add-${product.id}`);
  addButton.addEventListener("click", () => addToCart(product.id));
});

// ==============================
//  Función para agregar al carrito
// ==============================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);

  // Verificar stock
  if (product.stock <= 0) {
    alert("Producto agotado");
    return;
  }

  // Reducir stock
  product.stock--;
  document.getElementById(`stock-${product.id}`).textContent = product.stock;

  // Verificar si ya está en el carrito
  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  updateCartCount();

  // Desactivar si se agota
  if (product.stock === 0) {
    const button = document.getElementById(`add-${product.id}`);
    button.textContent = "Agotado";
    button.disabled = true;
  }
}

// ==============================
//  Actualizar carrito (HTML + total)
// ==============================
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const itemElement = document.createElement("div");
    itemElement.classList.add("cart-item");
    itemElement.innerHTML = `
      <span>${item.name} (x${item.quantity})</span>
      <span>Bs ${item.price * item.quantity}</span>
      <button onclick="removeFromCart(${item.id})">❌</button>
    `;
    cartItems.appendChild(itemElement);
    total += item.price * item.quantity;
  });

  cartTotal.textContent = total.toFixed(2);
}

// ==============================
//  Eliminar producto del carrito
// ==============================
function removeFromCart(productId) {
  const itemIndex = cart.findIndex(item => item.id === productId);
  if (itemIndex > -1) {
    const product = products.find(p => p.id === productId);
    product.stock += cart[itemIndex].quantity;
    document.getElementById(`stock-${product.id}`).textContent = product.stock;
    const button = document.getElementById(`add-${product.id}`);
    button.disabled = false;
    button.textContent = "Agregar";
    cart.splice(itemIndex, 1);
  }
  updateCart();
  updateCartCount();
}

// ==============================
//  Actualizar contador del carrito
// ==============================
function updateCartCount() {
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  cartCount.textContent = count;
}

// ==============================
//  Mostrar / Ocultar modal
// ==============================
cartIcon.addEventListener("click", () => {
  cartModal.style.display = "block";
});

closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});

window.addEventListener("click", e => {
  if (e.target === cartModal) cartModal.style.display = "none";
});
