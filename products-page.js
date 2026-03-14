
const money = n => '₹' + Number(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* ---------- CATEGORY FILTERS ---------- */
function uniqueCategories() {
  return Array.from(new Set(PRODUCTS.map(p => p.category))).sort();
}

function populateCategoryOptions() {
  const sel = document.getElementById('categorySelect');
  sel.innerHTML = '<option value="all">All categories</option>' +
    uniqueCategories().map(c => `<option value="${c.toLowerCase()}">${c}</option>`).join('');
}

/* ---------- PRODUCT GRID ---------- */
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const cat = document.getElementById('categorySelect').value;
  const min = parseFloat(document.getElementById('minPrice').value) || 0;
  const max = document.getElementById('maxPrice').value ? parseFloat(document.getElementById('maxPrice').value) : Infinity;
  const sort = document.getElementById('sortSelect').value;

  let items = PRODUCTS.filter(p => {
    if (cat !== 'all' && p.category.toLowerCase() !== cat) return false;
    if (p.price < min || p.price > max) return false;
    if (q && !(p.title + ' ' + p.category + ' ' + (p.desc || '')).toLowerCase().includes(q)) return false;
    return true;
  });

  if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
  if (sort === 'alpha-asc') items.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'alpha-desc') items.sort((a, b) => b.title.localeCompare(a.title));

  grid.innerHTML = items.map(p => `
    <article class="card product-card" data-id="${p.id}">
      <img src="${p.img}" alt="${escapeHtml(p.title)}">
      <div class="product-meta">
        <h3>${escapeHtml(p.title)}</h3>
        <div class="price">${money(p.price)}</div>
      </div>
      <div class="small"><span class="pill">${escapeHtml(p.category)}</span></div>
      <p class="small">${escapeHtml(p.desc)}</p>
      <div class="card-actions-vertical">
        <button class="btn secondary" onclick="openModal('${p.id}')">View</button>
        <button class="btn primary" data-add="${p.id}" onclick="addToCart('${p.id}',1)">Add to cart</button>
      </div>
    </article>
  `).join('');
}

/* ---------- PRODUCT MODAL ---------- */
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const dlg = document.getElementById('productModal');
  document.getElementById('modalImg').src = p.img;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalCategory').textContent = p.category;
  document.getElementById('modalPrice').textContent = money(p.price);
  document.getElementById('modalDesc').textContent = p.desc || '';
  const qtyInput = document.getElementById('modalQty');
  qtyInput.value = 1;
  document.getElementById('modalAddBtn').onclick = () => {
    addToCart(id, parseInt(qtyInput.value, 10) || 1);
    dlg.close();
  };
  dlg.showModal();
}

/* ---------- CART UI ---------- */
let cart = {};

function loadCartLocal() {
  cart = JSON.parse(localStorage.getItem('cart') || '{}');
}

function saveCartLocal() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  if (!Object.keys(cart).length) {
    cartItemsEl.innerHTML = `<div class="cart-empty">
      🛒 Your cart is empty<br>
      <a href="products.html" class="btn secondary" style="margin-top:8px;">Continue Shopping</a>
    </div>`;
    return;
  }

  cartItemsEl.innerHTML = '';
  Object.keys(cart).forEach(id => {
    const product = PRODUCTS.find(p => p.id === id);
    const qty = cart[id];
    const item = document.createElement('div');
    item.className = 'cart-item';
    item.innerHTML = `
      <img src="${product.img}" alt="${product.title}" style="width:60px;height:60px;object-fit:cover;border-radius:8px;">
      <div style="flex:1;"><strong>${product.title}</strong><div class="small">₹${product.price} × ${qty}</div></div>
      <div class="qty-control">
        <button onclick="setQty('${id}', ${qty-1})">-</button>
        <span>${qty}</span>
        <button onclick="setQty('${id}', ${qty+1})">+</button>
      </div>
    `;
    cartItemsEl.appendChild(item);
  });

  updateCartSummary();
}

function setQty(id, qty) {
  if (qty <= 0) delete cart[id];
  else cart[id] = qty;
  saveCartLocal();
  renderCart();
  updateCartBadge();
}

function addToCart(id, qty = 1) {
  cart[id] = (cart[id] || 0) + qty;
  saveCartLocal();
  renderCart();
  updateCartBadge();
  showToast('✅ Added to cart');
}

function updateCartBadge() {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartFabCount').textContent = count;
}

function updateCartSummary() {
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalItemsEl = document.getElementById('cartTotalItems');
  let subtotal = 0, totalItems = 0;
  Object.keys(cart).forEach(id => {
    const p = PRODUCTS.find(x => x.id === id);
    const qty = cart[id];
    if (p) { subtotal += p.price * qty; totalItems += qty; }
  });
  subtotalEl.textContent = money(subtotal);
  totalItemsEl.textContent = totalItems;
}

/* ---------- TOAST ---------- */
function showToast(msg) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.textContent = msg;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 1200);
}

/* ---------- CART PANEL ---------- */
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');
const cartFab = document.getElementById('cartFab');
const cartClose = document.getElementById('cartClose');

function openCart() {
  cartPanel.classList.add('open');
  cartOverlay.classList.add('show');
}

function closeCart() {
  cartPanel.classList.remove('open');
  cartOverlay.classList.remove('show');
}

cartFab.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);


function clearCart() {
  cart = {};
  saveCartLocal();
  renderCart();
  updateCartBadge();
}

/* ---------- DOM READY ---------- */
document.addEventListener('DOMContentLoaded', () => {
  loadCartLocal();
  populateCategoryOptions();
  renderProducts();
  renderCart();

  ['searchInput','categorySelect','minPrice','maxPrice','sortSelect'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(id === 'searchInput' ? 'input' : 'change', debounce(renderProducts, 220));
  });

  document.getElementById('cartFab').onclick = openCart;
  document.getElementById('cartClose').onclick = closeCart;
  document.getElementById('cartOverlay').onclick = closeCart;
  document.getElementById('clearCartBtn').onclick = () => { if(confirm('Clear cart?')) clearCart(); };
  document.getElementById('checkoutBtn').onclick = () => {
    const total = Object.entries(cart).reduce((acc,[id,q]) => { 
      const p = PRODUCTS.find(x => x.id === id); 
      return acc + (p ? p.price * q : 0); 
    }, 0);
    if (!total) return alert('Your cart is empty!');
    alert('Checkout demo — total: ' + money(total) + '\n\nIntegrate a payment gateway here.');
  };
});

function debounce(fn, wait=200) {
  let t; 
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
}
