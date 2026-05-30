// Load products and keep an in-memory array for filtering
let allProducts = [];
const productList = document.getElementById('product-list');

fetch('json/data.json')
  .then(response => response.json())
  .then(data => {
    // Flatten categories -> products
    data.forEach(category => {
      allProducts = allProducts.concat(category.products.map(p => ({ ...p, category: category.category })));
    });

    renderProducts(allProducts);
  })
  .catch(err => console.error('Failed to load products:', err));

// Render helper
function renderProducts(products) {
  productList.innerHTML = '';

  if (!products.length) {
    const empty = document.createElement('div');
    empty.className = 'text-center w-100';
    empty.innerHTML = '<p>No products found.</p>';
    productList.appendChild(empty);
    return;
  }

  products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.classList.add('col-lg-3', 'col-md-6', 'mb-4');

    productCard.innerHTML = `
      <div class="product-card">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <div class="star">${product.star}</div>
          <p class="card-text">Rs.${product.price}</p>
          <button class="btn" onclick="addToCart('${escapeJs(product.name)}', ${product.price}, '${product.image}')">Add to Cart</button>
        </div>
      </div>
    `;

    productList.appendChild(productCard);
  });
}

// Simple escaping for single quotes in product names used in onclick
function escapeJs(str) {
  return String(str).replace(/'/g, "\\'");
}


// Cart Functionality

let total = 0;
let cartCount = 0;
const cartItems = {};

function updateCartBadge() {
  document.getElementById("cartBadge").innerText = cartCount;
}

function addToCart(productName, price, image) {
  const key = productName;
  const existing = cartItems[key];

  if (existing) {
    existing.quantity += 1;
    updateCartItemRow(existing);
  } else {
    cartItems[key] = {
      name: productName,
      price,
      image,
      quantity: 1,
    };
    renderCartItem(cartItems[key]);
  }

  cartCount += 1;
  total += price;
  updateCartBadge();
  document.getElementById("total").innerText = total;
}

function renderCartItem(item) {
  const cartItem = document.createElement("div");
  cartItem.classList.add("cart-item");
  cartItem.id = `cart-item-${escapeJs(item.name).replace(/\s+/g, '-')}`;

  cartItem.innerHTML = `
    <div class="cart-info">
      <img src="${item.image}" alt="${item.name}" class="cart-image">
      <div class="cart-details">
        <span style="font-weight: bold;">${item.name}</span>
        <span style="font-weight: bold; padding: 0 20px;">₹${item.price}</span>
        <div class="cart-quantity">
          <button class="qty-btn" onclick="changeQuantity('${escapeJs(item.name)}', -1)">-</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn" onclick="changeQuantity('${escapeJs(item.name)}', 1)">+</button>
        </div>
      </div>
    </div>
    <button class="btn-remove" onclick="removeItem('${escapeJs(item.name)}')">Remove</button>
  `;

  document.getElementById("cart-items").appendChild(cartItem);
}

function updateCartItemRow(item) {
  const row = document.getElementById(`cart-item-${escapeJs(item.name).replace(/\s+/g, '-')}`);
  if (!row) return;

  const qtySpan = row.querySelector('.qty-value');
  if (qtySpan) qtySpan.innerText = item.quantity;
}

function changeQuantity(productName, delta) {
  const item = cartItems[productName];
  if (!item) return;

  item.quantity += delta;
  item.quantity = Math.max(0, item.quantity);

  if (item.quantity === 0) {
    removeItem(productName);
    return;
  }

  cartCount += delta;
  total += item.price * delta;
  updateCartItemRow(item);
  updateCartBadge();
  document.getElementById("total").innerText = total;
}

function removeItem(productName) {
  const item = cartItems[productName];
  if (!item) return;

  const rowId = `cart-item-${escapeJs(item.name).replace(/\s+/g, '-')}`;
  const row = document.getElementById(rowId);
  if (row) row.remove();

  cartCount = Math.max(0, cartCount - item.quantity);
  total = Math.max(0, total - item.price * item.quantity);
  delete cartItems[productName];
  updateCartBadge();
  document.getElementById("total").innerText = total;
}

// hide and show cart section
function toggleSection() {
  let section = document.getElementById("mySection");

  if (section.style.display === "none") {
    section.style.display = "block";
  } else {
    section.style.display = "none";
  }
}

// Search functionality (debounced)

const searchBox = document.getElementById('searchbox');
function debounce(fn, delay) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}

function filterProducts(query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) {
    renderProducts(allProducts);
    return;
  }

  const filtered = allProducts.filter(p => {
    return p.name.toLowerCase().includes(q) || (p.category && p.category.toLowerCase().includes(q));
  });

  renderProducts(filtered);
}

if (searchBox) {
  searchBox.addEventListener('input', debounce((e) => filterProducts(e.target.value), 200));
}



