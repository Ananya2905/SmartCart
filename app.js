// const LS_CART_KEY = 'smartcart_cart_v2';
// const LS_THEME_KEY = 'smartcart_theme';
// //const LS_THEME_KEY = 'theme';


// /* ---------- THEME TOGGLE ---------- */
// (function() {
//   const toggle = document.getElementById('themeToggle');
//   const saved = localStorage.getItem(LS_THEME_KEY) || 'light';
//   document.documentElement.dataset.theme = saved;
//   if (toggle) {
//     // set initial emoji
//     toggle.textContent = saved === 'dark' ? '⚫' : '⚪';
//     toggle.onclick = () => {
//       const cur = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
//       document.documentElement.dataset.theme = cur;
//       localStorage.setItem(LS_THEME_KEY, cur);
//       toggle.textContent = cur === 'dark' ? '⚫' : '⚪';
//     };
//   }
// })();


// /* ---------- NAV ACTIVE STATE ---------- */
// (function() {
//   const map = { 'index.html':'index','about.html':'about','products.html':'products','contact.html':'contact' };
//   const path = location.pathname.split('/').pop() || 'index.html';
//   const key = map[path] || 'index';
//   document.querySelectorAll('.nav a').forEach(a => {
//     if(a.dataset.route === key) a.classList.add('active');
//   });
// })();

// /* ---------- CART SHARED ---------- */
// let cart = {};

// function loadCart() { try { return JSON.parse(localStorage.getItem(LS_CART_KEY)) || {}; } catch { return {}; } }
// function saveCart(c) { localStorage.setItem(LS_CART_KEY, JSON.stringify(c)); }
// function loadCartLocal() { cart = loadCart() || {}; }
// function saveCartLocal() { saveCart(cart); updateCartBadge(); }
// function getCartCount() { return Object.values(cart).reduce((s,n)=>s+n,0); }

// function updateCartBadge() {
//   const n = getCartCount();
//   [document.getElementById('cartCount'),document.getElementById('cartFabCount')]
//     .filter(Boolean)
//     .forEach(el => el.textContent = n);
// }

// /* ---------- CART OPERATIONS ---------- */
// function addToCart(id, qty=1){
//   cart[id] = (cart[id]||0)+qty;
//   saveCartLocal();
// }

// function setQty(id, qty){
//   qty = Math.max(0, Math.floor(qty||0));
//   if(!qty) delete cart[id]; else cart[id]=qty;
//   saveCartLocal();
// }

// function removeItem(id){ delete cart[id]; saveCartLocal(); }
// function clearCart(){ cart={}; saveCartLocal(); }

// /* ---------- CART OPEN/CLOSE ---------- */
// function openCart(){ 
//   document.getElementById('cartOverlay').classList.add('show'); 
//   document.getElementById('cartPanel').classList.add('open'); 
// }
// function closeCart(){ 
//   document.getElementById('cartOverlay').classList.remove('show'); 
//   document.getElementById('cartPanel').classList.remove('open'); 
// }

// document.addEventListener('DOMContentLoaded', updateCartBadge);

'use strict';

/* ---------- STORAGE KEYS ---------- */
const LS_CART_KEY = 'smartcart_cart_v2';
const LS_THEME_KEY = 'smartcart_theme';

/* ---------- MONEY FORMATTING ---------- */
const money = n => '₹' + Number(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* ---------- THEME TOGGLE ---------- */
(function () {
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem(LS_THEME_KEY) || 'light';
  document.documentElement.dataset.theme = saved;
  if (toggle) {
    toggle.textContent = saved === 'dark' ? '🌙' : '☀️';
    toggle.addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = cur;
      localStorage.setItem(LS_THEME_KEY, cur);
      toggle.textContent = cur === 'dark' ? '🌙' : '☀️';
    });
  }
})();

/* ---------- NAV ACTIVE STATE ---------- */
(function () {
  const map = { 'index.html': 'index', 'about.html': 'about', 'products.html': 'products', 'contact.html': 'contact' };
  const path = location.pathname.split('/').pop() || 'index.html';
  const key = map[path] || 'index';
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.dataset.route === key) a.classList.add('active');
  });
})();

/* ---------- GLOBAL CART STATE ---------- */
let cart = {}; // single source of truth

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(LS_CART_KEY);
    cart = raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.warn('Failed to read cart from storage', e);
    cart = {};
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem(LS_CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.warn('Failed to save cart to storage', e);
  }
}

/* ---------- CATEGORIES & PRODUCTS UI ---------- */
function uniqueCategories() {
  if (!window.PRODUCTS) return [];
  return Array.from(new Set(PRODUCTS.map(p => p.category))).sort();
}

function populateCategoryOptions() {
  const sel = document.getElementById('categorySelect');
  if (!sel) return;
  sel.innerHTML = '<option value="all">All categories</option>' +
    uniqueCategories().map(c => `<option value="${c.toLowerCase()}">${c}</option>`).join('');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  if (!window.PRODUCTS) { grid.innerHTML = '<p>No product data loaded.</p>'; return; }

  const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const cat = document.getElementById('categorySelect')?.value || 'all';
  const min = parseFloat(document.getElementById('minPrice')?.value) || 0;
  const max = document.getElementById('maxPrice')?.value ? parseFloat(document.getElementById('maxPrice').value) : Infinity;
  const sort = document.getElementById('sortSelect')?.value;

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
        <button class="btn primary" onclick="addToCart('${p.id}',1)">Add to cart</button>
      </div>
    </article>
  `).join('');
}

/* ---------- PRODUCT MODAL ---------- */
function openModal(id) {
  if (!window.PRODUCTS) return;
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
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

/* ---------- CART UI & OPERATIONS ---------- */
function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  if (!cartItemsEl) return;

  const keys = Object.keys(cart);
  if (!keys.length) {
    cartItemsEl.innerHTML = `<div class="cart-empty">
      🛒 Your cart is empty<br>
      <a href="products.html" class="btn secondary" style="margin-top:8px;">Continue Shopping</a>
    </div>`;
    updateCartSummary();
    return;
  }

  cartItemsEl.innerHTML = '';
  keys.forEach(id => {
    const product = (window.PRODUCTS || []).find(p => p.id === id);
    const qty = cart[id];
    const item = document.createElement('div');
    item.className = 'cart-item';
    item.style.display = 'flex';
    item.style.gap = '12px';
    item.style.alignItems = 'center';
    item.innerHTML = `
      <img src="${product ? product.img : ''}" alt="${product ? escapeHtml(product.title) : ''}" style="width:60px;height:60px;object-fit:cover;border-radius:8px;">
      <div style="flex:1;">
        <strong>${product ? escapeHtml(product.title) : escapeHtml(id)}</strong>
        <div class="small">${product ? '₹' + product.price : ''} × ${qty}</div>
      </div>
      <div class="qty-control">
        <button class="icon-btn" onclick="setQty('${id}', ${qty - 1})">-</button>
        <span style="padding:0 8px;">${qty}</span>
        <button class="icon-btn" onclick="setQty('${id}', ${qty + 1})">+</button>
      </div>
    `;
    cartItemsEl.appendChild(item);
  });

  updateCartSummary();
}

function addToCart(id, qty = 1) {
  cart[id] = (cart[id] || 0) + qty;
  saveCartToStorage();
  renderCart();
  updateCartBadge();
  showToast('✅ Added to cart');
}

function setQty(id, qty) {
  qty = Math.max(0, Math.floor(qty || 0));
  if (!qty) delete cart[id];
  else cart[id] = qty;
  saveCartToStorage();
  renderCart();
  updateCartBadge();
}

function clearCart() {
  cart = {};
  saveCartToStorage();
  renderCart();
  updateCartBadge();
}

function getCartCount() {
  return Object.values(cart).reduce((a, b) => a + b, 0);
}

function updateCartBadge() {
  const count = getCartCount();
  const el1 = document.getElementById('cartCount');
  const el2 = document.getElementById('cartFabCount');
  if (el1) el1.textContent = count;
  if (el2) el2.textContent = count;
}

function updateCartSummary() {
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalItemsEl = document.getElementById('cartTotalItems');
  let subtotal = 0, totalItems = 0;
  Object.keys(cart).forEach(id => {
    const p = (window.PRODUCTS || []).find(x => x.id === id);
    const qty = cart[id];
    if (p) { subtotal += p.price * qty; totalItems += qty; }
  });
  if (subtotalEl) subtotalEl.textContent = money(subtotal);
  if (totalItemsEl) totalItemsEl.textContent = totalItems;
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

/* ---------- CART PANEL OPEN/CLOSE ---------- */
function openCart() {
  const panel = document.getElementById('cartPanel');
  const overlay = document.getElementById('cartOverlay');
  if (panel) panel.classList.add('open');
  if (overlay) { overlay.style.display = 'block'; overlay.classList.add('show'); }
  renderCart();
}

function closeCart() {
  const panel = document.getElementById('cartPanel');
  const overlay = document.getElementById('cartOverlay');
  if (panel) panel.classList.remove('open');
  if (overlay) { overlay.classList.remove('show'); overlay.style.display = 'none'; }
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // 1) Load stored cart
  loadCartFromStorage();

  // 2) Populate UI
  populateCategoryOptions();
  renderProducts();
  renderCart();
  updateCartBadge();

  // 3) Wire up filters + inputs
  ['searchInput', 'categorySelect', 'minPrice', 'maxPrice', 'sortSelect'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener(id === 'searchInput' ? 'input' : 'change', debounce(renderProducts, 220));
  });

  // 4) Panel buttons
  const fab = document.getElementById('cartFab');
  if (fab) fab.addEventListener('click', openCart);

  const closeBtn = document.getElementById('cartClose');
  if (closeBtn) closeBtn.addEventListener('click', closeCart);

  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.addEventListener('click', closeCart);

  const clearBtn = document.getElementById('clearCartBtn');
  if (clearBtn) clearBtn.addEventListener('click', () => { if (confirm('Clear cart?')) clearCart(); });

  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
    const total = Object.entries(cart).reduce((acc, [id, q]) => {
      const p = (window.PRODUCTS || []).find(x => x.id === id);
      return acc + (p ? p.price * q : 0);
    }, 0);
    if (!total) return alert('Your cart is empty!');
    alert('Checkout demo — total: ' + money(total) + '\n\nIntegrate a payment gateway here.');
  });
});

/* ---------- UTIL ---------- */
function debounce(fn, wait = 200) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
}
