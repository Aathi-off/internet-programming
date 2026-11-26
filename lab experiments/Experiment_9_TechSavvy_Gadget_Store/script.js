/**
 * Experiment 9: TechSavvy Online Electronics & Gadgets Store
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: Categories & Subcategories, Stock Availability, Cart & Wishlist CRUD, Checkout & Admin Product/Order Control
 */

// ==========================================
// 1. DEFAULT SEED DATA
// ==========================================
const DEFAULT_PRODUCTS = [
  {
    id: "TS-101",
    name: "Apple iPhone 16 Pro (256GB)",
    icon: "📱",
    category: "Smartphones",
    subcategory: "5G Flagship",
    price: 119900,
    stock: 14,
    description: "6.3-inch Super Retina XDR ProMotion display, A18 Pro chip, 48MP Fusion camera with 4K 120fps Dolby Vision video."
  },
  {
    id: "TS-102",
    name: "Samsung Galaxy S25 Ultra (512GB)",
    icon: "📲",
    category: "Smartphones",
    subcategory: "Android Pro",
    price: 129999,
    stock: 9,
    description: "Titanium frame, embedded S-Pen, 200MP Quad Telephoto camera, Snapdragon 8 Elite processor, and Galaxy AI suite."
  },
  {
    id: "TS-103",
    name: "MacBook Air 15-inch (M3, 16GB/512GB)",
    icon: "💻",
    category: "Laptops",
    subcategory: "Ultrabook",
    price: 134900,
    stock: 8,
    description: "Fanless ultra-thin aluminum design, Apple M3 8-core CPU / 10-core GPU, Liquid Retina display, 18-hour battery life."
  },
  {
    id: "TS-104",
    name: "ASUS ROG Zephyrus G16 Gaming Laptop",
    icon: "🎮",
    category: "Laptops",
    subcategory: "Gaming Laptop",
    price: 164990,
    stock: 5,
    description: "Intel Core Ultra 9, NVIDIA GeForce RTX 4070 8GB, 240Hz OLED display, 32GB LPDDR5X RAM, 1TB PCIe 4.0 SSD."
  },
  {
    id: "TS-105",
    name: "Apple iPad Pro M4 (11-inch, Wi-Fi)",
    icon: "📲",
    category: "Tablets",
    subcategory: "Pro Tablet",
    price: 99900,
    stock: 11,
    description: "Ultra Retina XDR Tandem OLED display, blazing-fast M4 silicon, supports Apple Pencil Pro and Magic Keyboard."
  },
  {
    id: "TS-106",
    name: "Sony WH-1000XM5 Wireless Headphones",
    icon: "🎧",
    category: "Accessories",
    subcategory: "Audio & ANC",
    price: 26990,
    stock: 22,
    description: "Industry-leading multi-microphone Active Noise Cancellation, 30-hour battery, crystal-clear hands-free calling."
  },
  {
    id: "TS-107",
    name: "Samsung T7 Shield 2TB Portable SSD",
    icon: "💾",
    category: "Accessories",
    subcategory: "Storage",
    price: 15499,
    stock: 0, // Out of stock demo item
    description: "Rugged IP65 water and dust resistant NVMe external SSD with up to 1,050 MB/s USB 3.2 Gen 2 transfer speeds."
  },
  {
    id: "TS-108",
    name: "Logitech MX Master 3S Wireless Mouse",
    icon: "🖱️",
    category: "Accessories",
    subcategory: "Peripherals",
    price: 8995,
    stock: 19,
    description: "8000 DPI Darkfield sensor tracks on glass, ultra-quiet tactile clicks, MagSpeed electromagnetic scroll wheel."
  }
];

const DEFAULT_USERS = [
  {
    email: "buyer@techsavvy.com",
    password: "tech123",
    role: "buyer",
    name: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    address: "14 Innovation Avenue, Guindy, Chennai - 600032"
  },
  {
    email: "admin@techsavvy.com",
    password: "admin123",
    role: "admin",
    name: "TechSavvy Inventory Director",
    phone: "+91 44 4000 9000"
  }
];

const DEFAULT_ORDERS = [
  {
    id: "ORD-TS-401",
    customerEmail: "buyer@techsavvy.com",
    customerName: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    address: "14 Innovation Avenue, Guindy, Chennai - 600032",
    items: [
      { name: "Sony WH-1000XM5 Wireless Headphones", price: 26990, qty: 1 }
    ],
    total: 26990,
    payment: "Credit / Debit Card",
    date: "2026-11-24",
    status: "Shipped"
  }
];

// ==========================================
// 2. STORAGE SYSTEM
// ==========================================
function getStored(key, fallback) {
  const d = localStorage.getItem(`tech_exp9_${key}`);
  return d ? JSON.parse(d) : fallback;
}

function setStored(key, val) {
  localStorage.setItem(`tech_exp9_${key}`, JSON.stringify(val));
}

let products = getStored("products", DEFAULT_PRODUCTS);
let users = getStored("users", DEFAULT_USERS);
let orders = getStored("orders", DEFAULT_ORDERS);
let cart = getStored("cart", []);
let wishlist = getStored("wishlist", []);

let currentUser = getStored("currentUser", users[0]);

// ==========================================
// 3. TOAST HELPER
// ==========================================
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #2563eb";
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3500);
}

// ==========================================
// 4. NAVIGATION
// ==========================================
function initNavigation() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      switchTab(tab);
    });
  });

  document.querySelectorAll(".adm-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".adm-tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".adm-pane").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.getAttribute("data-sub"));
      if (target) target.classList.add("active");
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
  });

  document.querySelectorAll(".tab-pane").forEach(pane => {
    pane.classList.toggle("active", pane.id === `tab-${tabId}`);
  });

  if (tabId === "store") renderProducts();
  else if (tabId === "wishlist") renderWishlist();
  else if (tabId === "cart") renderCart();
  else if (tabId === "my-orders") renderUserOrders();
  else if (tabId === "admin-panel") renderAdminPanel();
}

// ==========================================
// 5. AUTHENTICATION & DEMO LOGIN
// ==========================================
function updateAuthUI() {
  const loggedOut = document.getElementById("auth-logged-out");
  const loggedIn = document.getElementById("auth-logged-in");
  const userNavs = document.querySelectorAll(".user-only");
  const adminNavs = document.querySelectorAll(".admin-only");

  if (currentUser) {
    loggedOut.classList.add("hidden");
    loggedIn.classList.remove("hidden");
    document.getElementById("avatar-char").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role === "admin" ? "Store Admin" : "Customer";

    if (currentUser.role === "admin") {
      userNavs.forEach(el => el.classList.add("hidden"));
      adminNavs.forEach(el => el.classList.remove("hidden"));
    } else {
      userNavs.forEach(el => el.classList.remove("hidden"));
      adminNavs.forEach(el => el.classList.add("hidden"));
    }
  } else {
    loggedOut.classList.remove("hidden");
    loggedIn.classList.add("hidden");
    userNavs.forEach(el => el.classList.add("hidden"));
    adminNavs.forEach(el => el.classList.add("hidden"));
  }
}

function quickLogin(role) {
  if (role === "admin") {
    currentUser = users.find(u => u.role === "admin");
    setStored("currentUser", currentUser);
    showToast("Logged in as TechSavvy Administrator", "success");
    updateAuthUI();
    switchTab("admin-panel");
  } else {
    currentUser = users.find(u => u.role === "buyer");
    setStored("currentUser", currentUser);
    showToast(`Logged in as Shopper: ${currentUser.name}`, "success");
    updateAuthUI();
    switchTab("store");
  }
}

function resetToSampleData() {
  if (confirm("Reset TechSavvy gadgets store back to sample data?")) {
    localStorage.removeItem("tech_exp9_products");
    localStorage.removeItem("tech_exp9_users");
    localStorage.removeItem("tech_exp9_orders");
    localStorage.removeItem("tech_exp9_cart");
    localStorage.removeItem("tech_exp9_wishlist");
    localStorage.removeItem("tech_exp9_currentUser");

    products = DEFAULT_PRODUCTS;
    users = DEFAULT_USERS;
    orders = DEFAULT_ORDERS;
    cart = [];
    wishlist = [];
    currentUser = users[0];

    setStored("products", products);
    setStored("users", users);
    setStored("orders", orders);
    setStored("cart", cart);
    setStored("wishlist", wishlist);
    setStored("currentUser", currentUser);

    showToast("Store restored to sample data!", "success");
    updateAuthUI();
    updateCounters();
    renderCategoryStrip();
    updateSubcategoryOptions();
    renderProducts();
  }
}

// ==========================================
// 6. CATEGORIES, SEARCH & STOREFRONT
// ==========================================
function renderCategoryStrip() {
  const cats = ["all", ...new Set(products.map(p => p.category))];
  const strip = document.getElementById("home-categories-strip");
  strip.innerHTML = cats.map(c => `
    <button class="cat-chip ${c === 'all' ? 'active' : ''}" onclick="selectCategoryPill('${c}', this)">
      ${c === 'all' ? 'All Categories' : c}
    </button>
  `).join("");
}

function selectCategoryPill(cat, btn) {
  document.querySelectorAll(".cat-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("filter-category").value = cat;
  updateSubcategoryOptions();
  renderProducts();
}

function updateSubcategoryOptions() {
  const cat = document.getElementById("filter-category").value;
  const subSelect = document.getElementById("filter-subcategory");
  const relevant = cat === "all" ? products : products.filter(p => p.category === cat);
  const subs = [...new Set(relevant.map(p => p.subcategory))];

  subSelect.innerHTML = `<option value="all">All Subcategories</option>` +
    subs.map(s => `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`).join("");
}

function renderProducts() {
  const container = document.getElementById("products-container");
  const query = document.getElementById("search-gadget").value.toLowerCase().trim();
  const cat = document.getElementById("filter-category").value;
  const sub = document.getElementById("filter-subcategory").value;
  const avail = document.getElementById("filter-availability").value;

  const filtered = products.filter(p => {
    const matchQ = p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.subcategory.toLowerCase().includes(query);
    const matchC = (cat === "all" || p.category === cat);
    const matchS = (sub === "all" || p.subcategory === sub);
    const matchA = (avail === "all" || (avail === "instock" && p.stock > 0));
    return matchQ && matchC && matchS && matchA;
  });

  document.getElementById("store-count-heading").textContent = `${filtered.length} Product${filtered.length === 1 ? '' : 's'} Found`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; background: #fff; border: 1px dashed #cbd5e1; border-radius: 12px; padding: 3rem; text-align: center;">
        <span style="font-size: 2.5rem;">🔍</span>
        <h4 style="margin-top: 0.5rem;">No gadgets match your search</h4>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => {
    const inStock = p.stock > 0;
    const isWished = wishlist.includes(p.id);

    return `
      <div class="product-card">
        <div class="prod-img-box">
          <span>${p.icon || '📱'}</span>
          <span class="stock-badge ${inStock ? 'in' : 'out'}">
            ${inStock ? `✓ In Stock (${p.stock})` : '✗ Out of Stock'}
          </span>
        </div>
        <div class="prod-body">
          <span class="prod-cat">${escapeHTML(p.category)} &bull; ${escapeHTML(p.subcategory)}</span>
          <h4>${escapeHTML(p.name)}</h4>
          <p class="prod-desc">${escapeHTML(p.description)}</p>
          <div class="prod-footer">
            <span class="prod-price">₹${p.price.toLocaleString()}</span>
            <div style="display: flex; gap: 0.3rem;">
              <button class="btn btn-outline btn-sm" onclick="toggleWishlist('${p.id}')" title="Wishlist">
                ${isWished ? '❤️' : '🤍'}
              </button>
              <button class="btn btn-outline btn-sm" onclick="openItemDetails('${p.id}')">Specs</button>
              <button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')" ${!inStock ? 'disabled' : ''}>
                + Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function openItemDetails(prodId) {
  const p = products.find(item => item.id === prodId);
  if (!p) return;

  const inStock = p.stock > 0;
  document.getElementById("item-detail-body").innerHTML = `
    <div style="display: flex; gap: 1.5rem; align-items: center; margin-bottom: 1.25rem;">
      <span style="font-size: 4rem; background: #eff6ff; padding: 1rem; border-radius: 12px;">${p.icon || '📱'}</span>
      <div>
        <span class="badge badge-accent">${escapeHTML(p.category)} &bull; ${escapeHTML(p.subcategory)}</span>
        <h2 style="font-family: var(--font-heading); margin-top: 0.25rem;">${escapeHTML(p.name)}</h2>
        <span style="font-size: 1.5rem; font-weight: 700; color: #2563eb;">₹${p.price.toLocaleString()}</span>
      </div>
    </div>
    <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 1.25rem;">
      <h4 style="margin-bottom: 0.4rem;">Technical Specifications & Details</h4>
      <p style="font-size: 0.9rem; color: #334155;">${escapeHTML(p.description)}</p>
      <p style="font-size: 0.82rem; color: #15803d; margin-top: 0.5rem; font-weight: 600;">
        Availability: ${inStock ? `✓ ${p.stock} units ready to ship` : '✗ Currently Out of Stock'}
      </p>
    </div>
    <div style="display: flex; justify-content: flex-end; gap: 0.5rem;">
      <button class="btn btn-outline" onclick="closeModal('modal-item-detail')">Close</button>
      <button class="btn btn-primary" onclick="addToCart('${p.id}'); closeModal('modal-item-detail');" ${!inStock ? 'disabled' : ''}>
        Add to Shopping Cart
      </button>
    </div>
  `;

  openModal("modal-item-detail");
}

// ==========================================
// 7. CART & WISHLIST LOGIC
// ==========================================
function updateCounters() {
  const totalCart = cart.reduce((sum, it) => sum + it.qty, 0);
  document.getElementById("cart-count").textContent = totalCart;
  document.getElementById("cart-items-label").textContent = `${totalCart} item${totalCart === 1 ? '' : 's'}`;
  document.getElementById("wish-count").textContent = wishlist.length;
}

function toggleWishlist(prodId) {
  const idx = wishlist.indexOf(prodId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast("Removed from wishlist.", "info");
  } else {
    wishlist.push(prodId);
    showToast("Saved to wishlist!", "success");
  }
  setStored("wishlist", wishlist);
  updateCounters();
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  const container = document.getElementById("wishlist-container");
  const wishedItems = products.filter(p => wishlist.includes(p.id));

  if (wishedItems.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; background: #fff; border: 1px dashed #cbd5e1; border-radius: 12px; padding: 3rem; text-align: center;">
        <span style="font-size: 2.5rem;">🤍</span>
        <h4 style="margin-top: 0.5rem;">Your wishlist is empty</h4>
      </div>
    `;
    return;
  }

  container.innerHTML = wishedItems.map(p => `
    <div class="product-card">
      <div class="prod-img-box"><span>${p.icon}</span></div>
      <div class="prod-body">
        <span class="prod-cat">${escapeHTML(p.category)}</span>
        <h4>${escapeHTML(p.name)}</h4>
        <div class="prod-footer">
          <span class="prod-price">₹${p.price.toLocaleString()}</span>
          <div style="display: flex; gap: 0.3rem;">
            <button class="btn btn-outline btn-sm" onclick="toggleWishlist('${p.id}')">Remove</button>
            <button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')" ${p.stock < 1 ? 'disabled' : ''}>Move to Cart</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function addToCart(prodId) {
  const prod = products.find(p => p.id === prodId);
  if (!prod || prod.stock < 1) {
    showToast("Item is out of stock!", "danger");
    return;
  }

  const existing = cart.find(c => c.id === prodId);
  if (existing) {
    if (existing.qty >= prod.stock) {
      showToast(`Only ${prod.stock} units available in stock.`, "warning");
      return;
    }
    existing.qty++;
  } else {
    cart.push({ id: prod.id, name: prod.name, icon: prod.icon, price: prod.price, qty: 1 });
  }

  setStored("cart", cart);
  updateCounters();
  showToast(`Added "${prod.name}" to cart!`, "success");
}

function renderCart() {
  updateCounters();
  const list = document.getElementById("cart-items-list");
  const btn = document.getElementById("btn-checkout");

  if (cart.length === 0) {
    list.innerHTML = `<div style="text-align: center; padding: 2rem; color: #94a3b8;">Your shopping cart is empty.</div>`;
    document.getElementById("cart-subtotal").textContent = "₹0";
    document.getElementById("cart-total").textContent = "₹0";
    btn.disabled = true;
    return;
  }

  let total = 0;
  list.innerHTML = cart.map((item, idx) => {
    total += item.price * item.qty;
    return `
      <div class="cart-item-row">
        <span style="font-size: 2rem;">${item.icon}</span>
        <div style="flex: 1;">
          <strong>${escapeHTML(item.name)}</strong><br>
          <span style="font-size: 0.8rem; color: #64748b;">₹${item.price.toLocaleString()} each</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.4rem;">
          <button class="btn btn-outline btn-sm" onclick="editCartQty(${idx}, -1)">-</button>
          <strong>${item.qty}</strong>
          <button class="btn btn-outline btn-sm" onclick="editCartQty(${idx}, 1)">+</button>
          <button class="btn btn-sm" style="color: #ef4444; background: none; border: none;" onclick="removeCartItem(${idx})">✕</button>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("cart-subtotal").textContent = `₹${total.toLocaleString()}`;
  document.getElementById("cart-total").textContent = `₹${total.toLocaleString()}`;
  btn.disabled = false;

  if (currentUser) {
    document.getElementById("chk-name").value = currentUser.name || "";
    document.getElementById("chk-phone").value = currentUser.phone || "";
    document.getElementById("chk-address").value = currentUser.address || "";
  }
}

function editCartQty(idx, delta) {
  const item = cart[idx];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart.splice(idx, 1);
  setStored("cart", cart);
  renderCart();
}

function removeCartItem(idx) {
  cart.splice(idx, 1);
  setStored("cart", cart);
  renderCart();
}

function clearCart() {
  cart = [];
  setStored("cart", cart);
  renderCart();
}

// ==========================================
// 8. CHECKOUT & ORDERS
// ==========================================
document.getElementById("form-checkout").addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) return;

  const name = document.getElementById("chk-name").value.trim();
  const phone = document.getElementById("chk-phone").value.trim();
  const address = document.getElementById("chk-address").value.trim();
  const payment = document.getElementById("chk-payment").value;

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // Deduct stock
  cart.forEach(c => {
    const p = products.find(prod => prod.id === c.id);
    if (p) p.stock = Math.max(0, p.stock - c.qty);
  });

  const newOrder = {
    id: "ORD-TS-" + Math.floor(100 + Math.random() * 900),
    customerEmail: currentUser ? currentUser.email : "guest@techsavvy.com",
    customerName: name,
    phone,
    address,
    items: cart.map(c => ({ name: c.name, price: c.price, qty: c.qty })),
    total,
    payment,
    date: new Date().toISOString().split("T")[0],
    status: "Order Confirmed"
  };

  orders.unshift(newOrder);
  cart = [];
  setStored("products", products);
  setStored("orders", orders);
  setStored("cart", cart);

  updateCounters();
  showToast(`Order ${newOrder.id} Placed Successfully!`, "success");
  switchTab("my-orders");
});

function renderUserOrders() {
  const tbody = document.getElementById("user-orders-tbody");
  const myOrders = orders.filter(o => currentUser && o.customerEmail.toLowerCase() === currentUser.email.toLowerCase());

  if (myOrders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #94a3b8;">No orders placed yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = myOrders.map(o => `
    <tr>
      <td><code>${escapeHTML(o.id)}</code></td>
      <td>${o.items.map(i => `${i.qty}x ${escapeHTML(i.name)}`).join("<br>")}</td>
      <td>${o.date}</td>
      <td><strong>₹${o.total.toLocaleString()}</strong></td>
      <td>${escapeHTML(o.address)}</td>
      <td><span class="badge badge-success">${escapeHTML(o.status)}</span></td>
    </tr>
  `).join("");
}

// ==========================================
// 9. ADMIN INVENTORY & CHECKOUTS VIEW
// ==========================================
function renderAdminPanel() {
  document.getElementById("admin-items-tbody").innerHTML = products.map(p => `
    <tr>
      <td><span>${p.icon}</span> <strong>${escapeHTML(p.name)}</strong></td>
      <td>${escapeHTML(p.category)} / ${escapeHTML(p.subcategory)}</td>
      <td><strong>₹${p.price.toLocaleString()}</strong></td>
      <td><span class="badge ${p.stock > 0 ? 'badge-success' : 'badge-danger'}">${p.stock}</span></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openEditItemModal('${p.id}')">Edit</button>
        <button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="adminRemoveItem('${p.id}')">Remove</button>
      </td>
    </tr>
  `).join("");

  document.getElementById("admin-checkouts-tbody").innerHTML = orders.map(o => `
    <tr>
      <td><code>${escapeHTML(o.id)}</code></td>
      <td><strong>${escapeHTML(o.customerName)}</strong><br><span style="font-size: 0.72rem; color: #64748b;">${escapeHTML(o.customerEmail)}</span></td>
      <td>${escapeHTML(o.phone)}<br><span style="font-size: 0.72rem; color: #64748b;">${escapeHTML(o.address)}</span></td>
      <td>${o.items.map(i => `${i.qty}x ${escapeHTML(i.name)}`).join("<br>")}</td>
      <td><strong>₹${o.total.toLocaleString()}</strong></td>
      <td><span class="badge badge-accent">${escapeHTML(o.status)}</span></td>
      <td>
        <select onchange="adminUpdateOrder('${o.id}', this.value)" style="font-size: 0.75rem; padding: 0.25rem;">
          <option value="Order Confirmed" ${o.status === 'Order Confirmed' ? 'selected' : ''}>Order Confirmed</option>
          <option value="Packed" ${o.status === 'Packed' ? 'selected' : ''}>Packed</option>
          <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
          <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
        </select>
      </td>
    </tr>
  `).join("");
}

function adminUpdateOrder(orderId, status) {
  const o = orders.find(ord => ord.id === orderId);
  if (o) {
    o.status = status;
    setStored("orders", orders);
    showToast(`Order #${o.id} updated to ${status}`, "success");
    renderAdminPanel();
  }
}

function adminRemoveItem(prodId) {
  if (confirm("Remove this gadget from store catalog?")) {
    products = products.filter(p => p.id !== prodId);
    setStored("products", products);
    showToast("Item removed.", "info");
    renderProducts();
    renderAdminPanel();
  }
}

document.getElementById("btn-admin-add-item").addEventListener("click", () => {
  document.getElementById("form-save-item").reset();
  document.getElementById("edit-item-id").value = "";
  document.getElementById("admin-item-modal-title").textContent = "Add New Electronic Gadget";
  openModal("modal-admin-item");
});

function openEditItemModal(prodId) {
  const p = products.find(item => item.id === prodId);
  if (!p) return;

  document.getElementById("edit-item-id").value = p.id;
  document.getElementById("admin-item-modal-title").textContent = "Modify Gadget Price & Details";
  document.getElementById("ai-name").value = p.name;
  document.getElementById("ai-icon").value = p.icon;
  document.getElementById("ai-cat").value = p.category;
  document.getElementById("ai-subcat").value = p.subcategory;
  document.getElementById("ai-price").value = p.price;
  document.getElementById("ai-stock").value = p.stock;
  document.getElementById("ai-desc").value = p.description;

  openModal("modal-admin-item");
}

document.getElementById("form-save-item").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = document.getElementById("edit-item-id").value;
  const name = document.getElementById("ai-name").value.trim();
  const icon = document.getElementById("ai-icon").value.trim() || "📱";
  const category = document.getElementById("ai-cat").value;
  const subcategory = document.getElementById("ai-subcat").value.trim();
  const price = parseInt(document.getElementById("ai-price").value);
  const stock = parseInt(document.getElementById("ai-stock").value);
  const description = document.getElementById("ai-desc").value.trim();

  if (editId) {
    const p = products.find(item => item.id === editId);
    if (p) {
      p.name = name; p.icon = icon; p.category = category; p.subcategory = subcategory;
      p.price = price; p.stock = stock; p.description = description;
      showToast("Product details updated!", "success");
    }
  } else {
    products.unshift({
      id: "TS-" + Math.floor(100 + Math.random() * 900),
      name, icon, category, subcategory, price, stock, description
    });
    showToast(`Added "${name}" to catalog!`, "success");
  }

  setStored("products", products);
  closeModal("modal-admin-item");
  renderCategoryStrip();
  updateSubcategoryOptions();
  renderProducts();
  renderAdminPanel();
});

// ==========================================
// 10. AUTH FORMS
// ==========================================
document.getElementById("form-login").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const pass = document.getElementById("login-pass").value;

  const found = users.find(u => u.email.toLowerCase() === email && u.password === pass);
  if (!found) {
    showToast("Invalid credentials! See demo tips in banner.", "danger");
    return;
  }

  currentUser = found;
  setStored("currentUser", currentUser);
  closeModal("modal-login");
  showToast(`Welcome back, ${currentUser.name}!`, "success");
  updateAuthUI();

  if (currentUser.role === "admin") switchTab("admin-panel");
  else switchTab("store");
});

document.getElementById("form-register").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const phone = document.getElementById("reg-phone").value.trim();
  const password = document.getElementById("reg-pass").value;

  if (users.find(u => u.email.toLowerCase() === email)) {
    showToast("Account with this email already exists!", "danger");
    return;
  }

  const newUser = { email, password, role: "buyer", name, phone, address: "" };
  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast(`Welcome to TechSavvy, ${name}!`, "success");
  updateAuthUI();
  switchTab("store");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  setStored("currentUser", null);
  updateAuthUI();
  showToast("Logged out.", "info");
  switchTab("store");
});

document.getElementById("btn-open-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-open-register").addEventListener("click", () => openModal("modal-register"));
document.getElementById("search-gadget").addEventListener("input", renderProducts);

// Modal Helpers
function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove("hidden");
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add("hidden");
}

function escapeHTML(str) {
  if (!str) return "";
  return str.toString()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Initial Boot
window.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  updateAuthUI();
  updateCounters();
  renderCategoryStrip();
  updateSubcategoryOptions();
  renderProducts();
});
