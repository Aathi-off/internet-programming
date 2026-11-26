/**
 * Experiment 10: StyleHub Online Fashion Retailer
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: Men/Women/Kids Collections, Size Selector, Promo Code Discount, Cart CRUD & Admin Merchandising
 */

// ==========================================
// 1. DEFAULT SEED DATA
// ==========================================
const DEFAULT_ITEMS = [
  {
    id: "SH-101",
    name: "Tailored Olive Linen Blazer",
    icon: "🧥",
    category: "Men",
    subcategory: "Formal Attire",
    price: 3499,
    stock: 15,
    sizes: ["M", "L", "XL"],
    description: "Breathable European flax-linen slim-fit blazer with notched lapels and mother-of-pearl buttons."
  },
  {
    id: "SH-102",
    name: "Floral Chiffon Wrap Midi Dress",
    icon: "👗",
    category: "Women",
    subcategory: "Seasonal Collection",
    price: 2299,
    stock: 18,
    sizes: ["S", "M", "L"],
    description: "Flowing pastel floral chiffon dress with flutter sleeves, adjustable waist tie, and soft inner lining."
  },
  {
    id: "SH-103",
    name: "Classic Selvedge Denim Jacket",
    icon: "🧥",
    category: "Men",
    subcategory: "Casual Wear",
    price: 2799,
    stock: 12,
    sizes: ["S", "M", "L", "XL"],
    description: "12oz indigo washed cotton denim jacket featuring antique brass hardware and dual chest pockets."
  },
  {
    id: "SH-104",
    name: "High-Waist Pleated Trousers",
    icon: "👖",
    category: "Women",
    subcategory: "Formal Attire",
    price: 1899,
    stock: 20,
    sizes: ["S", "M", "L", "XL"],
    description: "Tailored wide-leg office trousers in wrinkle-resistant crepe fabric with concealed side zipper."
  },
  {
    id: "SH-105",
    name: "Kids Dino Cotton Hoodie Set",
    icon: "🦖",
    category: "Kids",
    subcategory: "Casual Wear",
    price: 1199,
    stock: 25,
    sizes: ["4-5Y", "6-7Y", "8-9Y"],
    description: "100% organic combed cotton fleece pullover hoodie with matching jogger pants for active kids."
  },
  {
    id: "SH-106",
    name: "Minimalist White Leather Sneakers",
    icon: "👟",
    category: "Footwear",
    subcategory: "Casual Wear",
    price: 2999,
    stock: 10,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    description: "Full-grain calfskin upper with memory foam cushioned insole and stitched rubber cupsole."
  },
  {
    id: "SH-107",
    name: "Quilted Crossbody Vegan Tote",
    icon: "👜",
    category: "Accessories",
    subcategory: "Seasonal Collection",
    price: 1699,
    stock: 14,
    sizes: ["One Size"],
    description: "Soft pebbled vegan leather crossbody bag with gold-tone chain strap and 3 organized compartments."
  },
  {
    id: "SH-108",
    name: "Embroidered Festive Silk Kurta",
    icon: "👘",
    category: "Women",
    subcategory: "Festive Wear",
    price: 3999,
    stock: 0, // Out of stock demo
    sizes: ["S", "M", "L"],
    description: "Hand-embroidered Chanderi silk kurta set with matching organza dupatta for festive evenings."
  }
];

const DEFAULT_USERS = [
  {
    email: "fashion@stylehub.com",
    password: "style123",
    role: "shopper",
    name: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    address: "22 Cathedral Garden Road, Nungambakkam, Chennai - 600034"
  },
  {
    email: "admin@stylehub.com",
    password: "admin123",
    role: "admin",
    name: "StyleHub Creative Director",
    phone: "+91 44 2833 4400"
  }
];

const DEFAULT_ORDERS = [
  {
    id: "ORD-SH-301",
    customerEmail: "fashion@stylehub.com",
    customerName: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    address: "22 Cathedral Garden Road, Nungambakkam, Chennai - 600034",
    items: [
      { name: "Tailored Olive Linen Blazer", size: "L", price: 3499, qty: 1 }
    ],
    total: 3499,
    payment: "UPI Instant",
    date: "2026-11-24",
    status: "In Transit"
  }
];

// ==========================================
// 2. STORAGE SYSTEM
// ==========================================
function getStored(key, fallback) {
  const d = localStorage.getItem(`style_exp10_${key}`);
  return d ? JSON.parse(d) : fallback;
}

function setStored(key, val) {
  localStorage.setItem(`style_exp10_${key}`, JSON.stringify(val));
}

let items = getStored("items", DEFAULT_ITEMS);
let users = getStored("users", DEFAULT_USERS);
let orders = getStored("orders", DEFAULT_ORDERS);
let cart = getStored("cart", []);

let currentUser = getStored("currentUser", users[0]);
let activeDiscountPct = 0;
let chosenModalSize = "M";

// ==========================================
// 3. TOAST HELPER
// ==========================================
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #7c3aed";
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

  if (tabId === "collections") renderCatalog();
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
    document.getElementById("user-display-role").textContent = currentUser.role === "admin" ? "Fashion Admin" : "Member";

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
    showToast("Logged in as StyleHub Administrator", "success");
    updateAuthUI();
    switchTab("admin-panel");
  } else {
    currentUser = users.find(u => u.role === "shopper");
    setStored("currentUser", currentUser);
    showToast(`Logged in as Shopper: ${currentUser.name}`, "success");
    updateAuthUI();
    switchTab("collections");
  }
}

function resetToSampleData() {
  if (confirm("Reset StyleHub fashion store back to factory sample state?")) {
    localStorage.removeItem("style_exp10_items");
    localStorage.removeItem("style_exp10_users");
    localStorage.removeItem("style_exp10_orders");
    localStorage.removeItem("style_exp10_cart");
    localStorage.removeItem("style_exp10_currentUser");

    items = DEFAULT_ITEMS;
    users = DEFAULT_USERS;
    orders = DEFAULT_ORDERS;
    cart = [];
    activeDiscountPct = 0;
    currentUser = users[0];

    setStored("items", items);
    setStored("users", users);
    setStored("orders", orders);
    setStored("cart", cart);
    setStored("currentUser", currentUser);

    showToast("StyleHub restored to sample data!", "success");
    updateAuthUI();
    updateCartCounter();
    renderCategoryStrip();
    updateSubcategoryOptions();
    renderCatalog();
  }
}

// ==========================================
// 6. CATALOG, CATEGORIES & SIZE SELECTION
// ==========================================
function renderCategoryStrip() {
  const cats = ["all", ...new Set(items.map(i => i.category))];
  document.getElementById("home-categories-strip").innerHTML = cats.map(c => `
    <button class="cat-chip ${c === 'all' ? 'active' : ''}" onclick="selectCategoryPill('${c}', this)">
      ${c === 'all' ? 'All Collections' : c}
    </button>
  `).join("");
}

function selectCategoryPill(cat, btn) {
  document.querySelectorAll(".cat-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("filter-category").value = cat;
  updateSubcategoryOptions();
  renderCatalog();
}

function updateSubcategoryOptions() {
  const cat = document.getElementById("filter-category").value;
  const subSelect = document.getElementById("filter-subcategory");
  const relevant = cat === "all" ? items : items.filter(i => i.category === cat);
  const subs = [...new Set(relevant.map(i => i.subcategory))];

  subSelect.innerHTML = `<option value="all">All Collections</option>` +
    subs.map(s => `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`).join("");
}

function renderCatalog() {
  const container = document.getElementById("fashion-container");
  const query = document.getElementById("search-fashion").value.toLowerCase().trim();
  const cat = document.getElementById("filter-category").value;
  const sub = document.getElementById("filter-subcategory").value;
  const maxPrice = document.getElementById("filter-price").value;

  const filtered = items.filter(i => {
    const matchQ = i.name.toLowerCase().includes(query) || i.description.toLowerCase().includes(query) || i.subcategory.toLowerCase().includes(query);
    const matchC = (cat === "all" || i.category === cat);
    const matchS = (sub === "all" || i.subcategory === sub);
    const matchP = (maxPrice === "all" || i.price <= parseInt(maxPrice));
    return matchQ && matchC && matchS && matchP;
  });

  document.getElementById("catalog-count-heading").textContent = `${filtered.length} Curated Piece${filtered.length === 1 ? '' : 's'}`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; background: #fff; border: 1px dashed #d4d4d8; border-radius: 12px; padding: 3rem; text-align: center;">
        <span style="font-size: 2.5rem;">👗</span>
        <h4 style="margin-top: 0.5rem;">No apparel found matching your filters</h4>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const inStock = item.stock > 0;
    return `
      <div class="fashion-card">
        <div class="item-img-box">
          <span>${item.icon || '👗'}</span>
          <span class="stock-badge ${inStock ? 'in' : 'out'}">
            ${inStock ? `✓ In Stock (${item.stock})` : '✗ Sold Out'}
          </span>
        </div>
        <div class="item-body">
          <span class="item-dept">${escapeHTML(item.category)} &bull; ${escapeHTML(item.subcategory)}</span>
          <h4>${escapeHTML(item.name)}</h4>
          <p class="item-desc">${escapeHTML(item.description)}</p>
          <div class="item-footer">
            <span class="item-price">₹${item.price.toLocaleString()}</span>
            <button class="btn btn-primary btn-sm" onclick="openItemDetailModal('${item.id}')" ${!inStock ? 'disabled' : ''}>
              ${inStock ? 'Select Size & Add' : 'Sold Out'}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function openItemDetailModal(itemId) {
  const item = items.find(i => i.id === itemId);
  if (!item) return;

  const availSizes = item.sizes || ["S", "M", "L", "XL"];
  chosenModalSize = availSizes[0];

  document.getElementById("item-detail-body").innerHTML = `
    <div style="display: flex; gap: 1.5rem; align-items: center; margin-bottom: 1.25rem;">
      <span style="font-size: 4rem; background: #f5f3ff; padding: 1rem; border-radius: 12px;">${item.icon || '👗'}</span>
      <div>
        <span class="badge badge-accent">${escapeHTML(item.category)} &bull; ${escapeHTML(item.subcategory)}</span>
        <h2 style="font-family: var(--font-serif); margin-top: 0.25rem;">${escapeHTML(item.name)}</h2>
        <span style="font-size: 1.5rem; font-weight: 700; color: #7c3aed;">₹${item.price.toLocaleString()}</span>
      </div>
    </div>

    <p style="font-size: 0.9rem; color: #52525b; margin-bottom: 1rem;">${escapeHTML(item.description)}</p>

    <div>
      <label style="font-size: 0.85rem; font-weight: 600;">Select Size:</label>
      <div class="size-pills" id="modal-size-pills">
        ${availSizes.map((sz, idx) => `
          <button type="button" class="size-pill ${idx === 0 ? 'active' : ''}" onclick="pickModalSize('${sz}', this)">${sz}</button>
        `).join("")}
      </div>
    </div>

    <div style="display: flex; justify-content: flex-end; gap: 0.5rem; margin-top: 1.5rem;">
      <button class="btn btn-outline" onclick="closeModal('modal-item-detail')">Close</button>
      <button class="btn btn-primary" onclick="addItemToCart('${item.id}')">🛍️ Add to Shopping Bag</button>
    </div>
  `;

  openModal("modal-item-detail");
}

function pickModalSize(sz, btn) {
  document.querySelectorAll(".size-pill").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  chosenModalSize = sz;
}

// ==========================================
// 7. CART & PROMO CODE LOGIC
// ==========================================
function updateCartCounter() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-items-label").textContent = `${count} item${count === 1 ? '' : 's'}`;
}

function addItemToCart(itemId) {
  const item = items.find(i => i.id === itemId);
  if (!item || item.stock < 1) return;

  const existing = cart.find(c => c.id === item.id && c.size === chosenModalSize);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: item.id, name: item.name, icon: item.icon, size: chosenModalSize, price: item.price, qty: 1 });
  }

  setStored("cart", cart);
  updateCartCounter();
  closeModal("modal-item-detail");
  showToast(`Added "${item.name} (Size: ${chosenModalSize})" to bag!`, "success");
}

function applyPromoCode() {
  const code = document.getElementById("promo-code-input").value.trim().toUpperCase();
  if (code === "STYLE20") {
    activeDiscountPct = 20;
    showToast("Promo Code STYLE20 applied! 20% discount activated.", "success");
  } else {
    activeDiscountPct = 0;
    showToast("Invalid promo code. Try STYLE20 for 20% off!", "danger");
  }
  renderCart();
}

function renderCart() {
  updateCartCounter();
  const list = document.getElementById("cart-items-list");
  const btn = document.getElementById("btn-checkout");

  if (cart.length === 0) {
    list.innerHTML = `<div style="text-align: center; padding: 2rem; color: #71717a;">Your shopping bag is empty.</div>`;
    document.getElementById("cart-subtotal").textContent = "₹0";
    document.getElementById("cart-discount").textContent = "-₹0";
    document.getElementById("cart-total").textContent = "₹0";
    btn.disabled = true;
    return;
  }

  let subtotal = 0;
  list.innerHTML = cart.map((c, idx) => {
    subtotal += c.price * c.qty;
    return `
      <div class="cart-item-row">
        <span style="font-size: 2rem;">${c.icon}</span>
        <div style="flex: 1;">
          <strong>${escapeHTML(c.name)}</strong><br>
          <span style="font-size: 0.78rem; color: #71717a;">Size: <strong>${c.size}</strong> &bull; ₹${c.price.toLocaleString()}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.4rem;">
          <button class="btn btn-outline btn-sm" onclick="editCartQty(${idx}, -1)">-</button>
          <strong>${c.qty}</strong>
          <button class="btn btn-outline btn-sm" onclick="editCartQty(${idx}, 1)">+</button>
          <button class="btn btn-sm" style="color: #ef4444; background: none; border: none;" onclick="removeCartItem(${idx})">✕</button>
        </div>
      </div>
    `;
  }).join("");

  const discountAmt = Math.round((subtotal * activeDiscountPct) / 100);
  const grandTotal = subtotal - discountAmt;

  document.getElementById("cart-subtotal").textContent = `₹${subtotal.toLocaleString()}`;
  document.getElementById("cart-discount").textContent = `-₹${discountAmt.toLocaleString()}`;
  document.getElementById("cart-total").textContent = `₹${grandTotal.toLocaleString()}`;
  btn.disabled = false;

  if (currentUser) {
    document.getElementById("chk-name").value = currentUser.name || "";
    document.getElementById("chk-phone").value = currentUser.phone || "";
    document.getElementById("chk-address").value = currentUser.address || "";
  }
}

function editCartQty(idx, delta) {
  if (!cart[idx]) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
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
  activeDiscountPct = 0;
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

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const total = subtotal - Math.round((subtotal * activeDiscountPct) / 100);

  // Deduct stock
  cart.forEach(c => {
    const it = items.find(i => i.id === c.id);
    if (it) it.stock = Math.max(0, it.stock - c.qty);
  });

  const newOrder = {
    id: "ORD-SH-" + Math.floor(100 + Math.random() * 900),
    customerEmail: currentUser ? currentUser.email : "guest@stylehub.com",
    customerName: name,
    phone,
    address,
    items: cart.map(c => ({ name: c.name, size: c.size, price: c.price, qty: c.qty })),
    total,
    payment,
    date: new Date().toISOString().split("T")[0],
    status: "Order Placed"
  };

  orders.unshift(newOrder);
  cart = [];
  activeDiscountPct = 0;

  setStored("items", items);
  setStored("orders", orders);
  setStored("cart", cart);

  updateCartCounter();
  showToast(`Order #${newOrder.id} Placed! Tracking info sent to your email.`, "success");
  switchTab("my-orders");
});

function renderUserOrders() {
  const tbody = document.getElementById("user-orders-tbody");
  const myOrders = orders.filter(o => currentUser && o.customerEmail.toLowerCase() === currentUser.email.toLowerCase());

  if (myOrders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #71717a;">No fashion orders placed yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = myOrders.map(o => `
    <tr>
      <td><code>${escapeHTML(o.id)}</code></td>
      <td>${o.items.map(i => `${i.qty}x ${escapeHTML(i.name)} (${i.size})`).join("<br>")}</td>
      <td>${o.date}</td>
      <td><strong>₹${o.total.toLocaleString()}</strong></td>
      <td>${escapeHTML(o.address)}</td>
      <td><span class="badge badge-accent">${escapeHTML(o.status)}</span></td>
    </tr>
  `).join("");
}

// ==========================================
// 9. ADMIN MERCHANDISING STUDIO
// ==========================================
function renderAdminPanel() {
  document.getElementById("admin-items-tbody").innerHTML = items.map(it => `
    <tr>
      <td><span>${it.icon}</span> <strong>${escapeHTML(it.name)}</strong></td>
      <td>${escapeHTML(it.category)} / ${escapeHTML(it.subcategory)}</td>
      <td><strong>₹${it.price.toLocaleString()}</strong></td>
      <td><span class="badge ${it.stock > 0 ? 'badge-success' : 'badge-danger'}">${it.stock}</span></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openEditItemModal('${it.id}')">Edit</button>
        <button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="adminRemoveItem('${it.id}')">Remove</button>
      </td>
    </tr>
  `).join("");

  document.getElementById("admin-checkouts-tbody").innerHTML = orders.map(o => `
    <tr>
      <td><code>${escapeHTML(o.id)}</code></td>
      <td><strong>${escapeHTML(o.customerName)}</strong><br><span style="font-size: 0.72rem; color: #71717a;">${escapeHTML(o.customerEmail)}</span></td>
      <td>${o.items.map(i => `${i.qty}x ${escapeHTML(i.name)} (${i.size})`).join("<br>")}</td>
      <td><strong>₹${o.total.toLocaleString()}</strong></td>
      <td><span class="badge badge-accent">${escapeHTML(o.status)}</span></td>
      <td>
        <select onchange="adminUpdateOrder('${o.id}', this.value)" style="font-size: 0.75rem; padding: 0.25rem;">
          <option value="Order Placed" ${o.status === 'Order Placed' ? 'selected' : ''}>Order Placed</option>
          <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
          <option value="In Transit" ${o.status === 'In Transit' ? 'selected' : ''}>In Transit</option>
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

function adminRemoveItem(itemId) {
  if (confirm("Remove this fashion piece from store catalog?")) {
    items = items.filter(i => i.id !== itemId);
    setStored("items", items);
    showToast("Item removed.", "info");
    renderCatalog();
    renderAdminPanel();
  }
}

document.getElementById("btn-admin-add-item").addEventListener("click", () => {
  document.getElementById("form-save-item").reset();
  document.getElementById("edit-item-id").value = "";
  document.getElementById("admin-item-modal-title").textContent = "Add Fashion Item";
  openModal("modal-admin-item");
});

function openEditItemModal(itemId) {
  const it = items.find(i => i.id === itemId);
  if (!it) return;

  document.getElementById("edit-item-id").value = it.id;
  document.getElementById("admin-item-modal-title").textContent = "Edit Apparel Price & Details";
  document.getElementById("ai-name").value = it.name;
  document.getElementById("ai-icon").value = it.icon;
  document.getElementById("ai-cat").value = it.category;
  document.getElementById("ai-subcat").value = it.subcategory;
  document.getElementById("ai-price").value = it.price;
  document.getElementById("ai-stock").value = it.stock;
  document.getElementById("ai-desc").value = it.description;

  openModal("modal-admin-item");
}

document.getElementById("form-save-item").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = document.getElementById("edit-item-id").value;
  const name = document.getElementById("ai-name").value.trim();
  const icon = document.getElementById("ai-icon").value.trim() || "👗";
  const category = document.getElementById("ai-cat").value;
  const subcategory = document.getElementById("ai-subcat").value.trim();
  const price = parseInt(document.getElementById("ai-price").value);
  const stock = parseInt(document.getElementById("ai-stock").value);
  const description = document.getElementById("ai-desc").value.trim();

  if (editId) {
    const it = items.find(i => i.id === editId);
    if (it) {
      it.name = name; it.icon = icon; it.category = category; it.subcategory = subcategory;
      it.price = price; it.stock = stock; it.description = description;
      showToast("Apparel updated!", "success");
    }
  } else {
    items.unshift({
      id: "SH-" + Math.floor(100 + Math.random() * 900),
      name, icon, category, subcategory, price, stock, sizes: ["S", "M", "L", "XL"], description
    });
    showToast(`Added "${name}" to collection!`, "success");
  }

  setStored("items", items);
  closeModal("modal-admin-item");
  renderCategoryStrip();
  updateSubcategoryOptions();
  renderCatalog();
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
  else switchTab("collections");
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

  const newUser = { email, password, role: "shopper", name, phone, address: "" };
  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast(`Welcome to StyleHub, ${name}!`, "success");
  updateAuthUI();
  switchTab("collections");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  setStored("currentUser", null);
  updateAuthUI();
  showToast("Logged out.", "info");
  switchTab("collections");
});

document.getElementById("btn-open-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-open-register").addEventListener("click", () => openModal("modal-register"));
document.getElementById("search-fashion").addEventListener("input", renderCatalog);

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
  updateCartCounter();
  renderCategoryStrip();
  updateSubcategoryOptions();
  renderCatalog();
});
