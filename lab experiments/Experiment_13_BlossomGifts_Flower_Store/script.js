/**
 * Experiment 13: BlossomGifts Online Flowers & Gifts Store
 * Pure Vanilla JavaScript
 */

const DEFAULT_GIFTS = [
  { id: "BG-101", name: "24 Crimson Red Roses Bouquet", icon: "🌹", occasion: "Anniversary", price: 1199, stock: 18, desc: "Hand-tied Ecuadorian red roses wrapped in rustic kraft paper with satin ribbon." },
  { id: "BG-102", name: "Purple Orchid & Ferrero Hamper", icon: "💐", occasion: "Birthday", price: 1899, stock: 10, desc: "Exotic purple dendrobium orchids paired with a 16-piece Ferrero Rocher luxury box." },
  { id: "BG-103", name: "Sunlit Yellow Sunflower Basket", icon: "🌻", occasion: "Congratulations", price: 1450, stock: 12, desc: "Cheerful radiant sunflowers arranged with eucalyptus foliage in a woven cane basket." },
  { id: "BG-104", name: "Pastel Lily & Teddy Gift Set", icon: "🧸", occasion: "Thank You", price: 1599, stock: 8, desc: "Fragrant pink Asiatic lilies accompanied by a plush 12-inch cream teddy bear." },
  { id: "BG-105", name: "Luxury Spa & Scented Candle Box", icon: "🕯️", occasion: "Birthday", price: 2199, stock: 0, desc: "Soy lavender candle, rose bath salts, and gourmet artisanal dark chocolate bar." }
];

const DEFAULT_USERS = [
  { email: "gift@blossom.com", password: "gift123", role: "customer", name: "Aathi Vigneshwar" },
  { email: "admin@blossom.com", password: "admin123", role: "admin", name: "BlossomGifts Florist Admin" }
];

const DEFAULT_ORDERS = [
  { id: "ORD-BG-501", email: "gift@blossom.com", recipient: "Priya V.", items: [{ name: "24 Crimson Red Roses Bouquet", price: 1199, qty: 1 }], msg: "Happy Anniversary!", date: "2026-11-28", address: "Adyar, Chennai", total: 1199, status: "Out for Delivery" }
];

function getStored(k, fb) { const d = localStorage.getItem(`bloom_exp13_${k}`); return d ? JSON.parse(d) : fb; }
function setStored(k, v) { localStorage.setItem(`bloom_exp13_${k}`, JSON.stringify(v)); }

let gifts = getStored("gifts", DEFAULT_GIFTS);
let users = getStored("users", DEFAULT_USERS);
let orders = getStored("orders", DEFAULT_ORDERS);
let cart = getStored("cart", []);
let currentUser = getStored("currentUser", users[0]);

function showToast(msg, type = "info") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #e11d48";
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 3200);
}

function initNavigation() {
  document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => switchTab(b.getAttribute("data-tab"))));
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-tab") === tabId));
  document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));
  if (tabId === "catalog") renderCatalog();
  else if (tabId === "cart") renderCart();
  else if (tabId === "my-orders") renderUserOrders();
  else if (tabId === "admin-panel") renderAdminPanel();
}

function updateAuthUI() {
  const out = document.getElementById("auth-logged-out");
  const inn = document.getElementById("auth-logged-in");
  if (currentUser) {
    out.classList.add("hidden"); inn.classList.remove("hidden");
    document.getElementById("avatar-char").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role.toUpperCase();
    document.querySelectorAll(".user-only").forEach(el => el.classList.toggle("hidden", currentUser.role === "admin"));
    document.querySelectorAll(".admin-only").forEach(el => el.classList.toggle("hidden", currentUser.role !== "admin"));
  } else {
    out.classList.remove("hidden"); inn.classList.add("hidden");
    document.querySelectorAll(".user-only, .admin-only").forEach(el => el.classList.add("hidden"));
  }
}

function quickLogin(role) {
  currentUser = users.find(u => u.role === role);
  setStored("currentUser", currentUser); updateAuthUI();
  switchTab(role === "admin" ? "admin-panel" : "catalog");
  showToast(`Logged in as ${currentUser.name}`, "success");
}

function resetToSampleData() {
  if (confirm("Reset BlossomGifts store?")) {
    ["gifts", "orders", "cart"].forEach(k => localStorage.removeItem(`bloom_exp13_${k}`));
    gifts = DEFAULT_GIFTS; orders = DEFAULT_ORDERS; cart = [];
    setStored("gifts", gifts); setStored("orders", orders); setStored("cart", cart);
    updateCartCounter(); renderCatalog(); showToast("Sample data restored!", "success");
  }
}

function renderCatalog() {
  const q = document.getElementById("search-gift").value.toLowerCase().trim();
  const occ = document.getElementById("filter-occasion").value;
  const stk = document.getElementById("filter-stock").value;

  const list = gifts.filter(g => {
    return (g.name.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q)) &&
           (occ === "all" || g.occasion === occ) &&
           (stk === "all" || g.stock > 0);
  });

  document.getElementById("gifts-container").innerHTML = list.map(g => `
    <div class="gift-card">
      <div class="gift-img"><span>${g.icon}</span></div>
      <div class="gift-body">
        <span class="badge badge-accent" style="align-self:flex-start;">${escapeHTML(g.occasion)}</span>
        <h4 class="mt-2">${escapeHTML(g.name)}</h4>
        <p class="gift-desc">${escapeHTML(g.desc)}</p>
        <div class="gift-footer">
          <span class="gift-price">₹${g.price.toLocaleString()}</span>
          <div style="display:flex; gap:0.35rem;">
            <button class="btn btn-outline btn-sm" onclick="viewGift('${g.id}')">Details</button>
            <button class="btn btn-primary btn-sm" onclick="addToCart('${g.id}')" ${g.stock < 1 ? 'disabled' : ''}>${g.stock > 0 ? '+ Cart' : 'Out'}</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function viewGift(id) {
  const g = gifts.find(x => x.id === id);
  document.getElementById("gift-detail-body").innerHTML = `
    <div style="text-align:center;">
      <span style="font-size:4rem;">${g.icon}</span>
      <h2 class="mt-2">${escapeHTML(g.name)}</h2>
      <span class="badge badge-accent">${escapeHTML(g.occasion)}</span>
      <p style="margin:1rem 0; color:#4b5563;">${escapeHTML(g.desc)}</p>
      <div style="font-size:1.4rem; font-weight:700; color:#be123c; margin-bottom:1rem;">₹${g.price.toLocaleString()}</div>
      <button class="btn btn-primary btn-block" onclick="addToCart('${g.id}'); closeModal('modal-gift-detail');" ${g.stock < 1 ? 'disabled' : ''}>Add to Cart</button>
    </div>
  `;
  openModal("modal-gift-detail");
}

function updateCartCounter() {
  const c = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cart-count").textContent = c;
  document.getElementById("cart-items-label").textContent = `${c} items`;
}

function addToCart(id) {
  const g = gifts.find(x => x.id === id);
  if (!g || g.stock < 1) return;
  const ex = cart.find(c => c.id === id);
  if (ex) ex.qty++; else cart.push({ id: g.id, name: g.name, icon: g.icon, price: g.price, qty: 1 });
  setStored("cart", cart); updateCartCounter();
  showToast(`Added "${g.name}" to cart!`, "success");
}

function renderCart() {
  updateCartCounter();
  const list = document.getElementById("cart-items-list");
  const btn = document.getElementById("btn-checkout");
  if (cart.length === 0) {
    list.innerHTML = `<p style="text-align:center; color:#6b7280;">Cart is empty.</p>`;
    document.getElementById("cart-total").textContent = "₹0";
    btn.disabled = true; return;
  }
  let total = 0;
  list.innerHTML = cart.map((c, idx) => {
    total += c.price * c.qty;
    return `
      <div class="cart-item-row">
        <div><strong>${c.icon} ${escapeHTML(c.name)}</strong><br><span style="font-size:0.8rem;">₹${c.price}</span></div>
        <div style="display:flex; gap:0.4rem; align-items:center;">
          <button class="btn btn-outline btn-sm" onclick="editQty(${idx}, -1)">-</button>
          <strong>${c.qty}</strong>
          <button class="btn btn-outline btn-sm" onclick="editQty(${idx}, 1)">+</button>
        </div>
      </div>
    `;
  }).join("");
  document.getElementById("cart-total").textContent = `₹${total.toLocaleString()}`;
  btn.disabled = false;
  const tmr = new Date(); tmr.setDate(tmr.getDate() + 1);
  document.getElementById("chk-date").value = tmr.toISOString().split("T")[0];
}

function editQty(idx, d) {
  cart[idx].qty += d; if (cart[idx].qty <= 0) cart.splice(idx, 1);
  setStored("cart", cart); renderCart();
}
function clearCart() { cart = []; setStored("cart", cart); renderCart(); }

document.getElementById("form-checkout").addEventListener("submit", (e) => {
  e.preventDefault();
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const newOrd = {
    id: "ORD-BG-" + Math.floor(100 + Math.random() * 900),
    email: currentUser ? currentUser.email : "guest@blossom.com",
    recipient: document.getElementById("chk-name").value.trim(),
    address: document.getElementById("chk-address").value.trim(),
    msg: document.getElementById("chk-msg").value.trim() || "Best Wishes!",
    date: document.getElementById("chk-date").value,
    items: [...cart],
    total,
    status: "Order Placed"
  };
  orders.unshift(newOrd); cart = [];
  setStored("orders", orders); setStored("cart", cart);
  updateCartCounter(); showToast(`Gift Order #${newOrd.id} Confirmed!`, "success");
  switchTab("my-orders");
});

function renderUserOrders() {
  const mine = orders.filter(o => currentUser && o.email === currentUser.email);
  document.getElementById("user-orders-tbody").innerHTML = mine.map(o => `
    <tr>
      <td><code>${o.id}</code></td>
      <td>${o.items.map(i => `${i.qty}x ${escapeHTML(i.name)}`).join("<br>")}</td>
      <td><em>"${escapeHTML(o.msg)}"</em></td>
      <td>${o.date}</td>
      <td>₹${o.total.toLocaleString()}</td>
      <td><span class="badge badge-success">${o.status}</span></td>
    </tr>
  `).join("");
}

function renderAdminPanel() {
  document.getElementById("admin-gifts-tbody").innerHTML = gifts.map(g => `
    <tr>
      <td>${g.icon} <strong>${escapeHTML(g.name)}</strong></td>
      <td>${escapeHTML(g.occasion)}</td>
      <td>₹${g.price.toLocaleString()}</td>
      <td>${g.stock}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openEditGiftModal('${g.id}')">Edit</button>
        <button class="btn btn-outline btn-sm" style="color:#b91c1c;" onclick="deleteGift('${g.id}')">Delete</button>
      </td>
    </tr>
  `).join("");

  document.getElementById("admin-orders-tbody").innerHTML = orders.map(o => `
    <tr>
      <td><code>${o.id}</code></td>
      <td>${escapeHTML(o.recipient)}</td>
      <td>${o.items.map(i => `${i.qty}x ${escapeHTML(i.name)}`).join(", ")}</td>
      <td>₹${o.total.toLocaleString()}</td>
      <td><span class="badge badge-accent">${o.status}</span></td>
      <td>
        <select onchange="updateGiftOrder('${o.id}', this.value)">
          <option ${o.status === 'Order Placed' ? 'selected' : ''}>Order Placed</option>
          <option ${o.status === 'Preparing Bouquet' ? 'selected' : ''}>Preparing Bouquet</option>
          <option ${o.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
          <option ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
        </select>
      </td>
    </tr>
  `).join("");
}

function updateGiftOrder(id, st) {
  const o = orders.find(x => x.id === id);
  if (o) { o.status = st; setStored("orders", orders); renderAdminPanel(); showToast("Order updated!", "success"); }
}

function deleteGift(id) {
  gifts = gifts.filter(g => g.id !== id); setStored("gifts", gifts); renderAdminPanel(); renderCatalog();
}

function openAddGiftModal() {
  document.getElementById("form-save-gift").reset();
  document.getElementById("edit-gift-id").value = "";
  openModal("modal-admin-gift");
}

function openEditGiftModal(id) {
  const g = gifts.find(x => x.id === id);
  document.getElementById("edit-gift-id").value = g.id;
  document.getElementById("ag-name").value = g.name;
  document.getElementById("ag-icon").value = g.icon;
  document.getElementById("ag-occ").value = g.occasion;
  document.getElementById("ag-price").value = g.price;
  document.getElementById("ag-stock").value = g.stock;
  document.getElementById("ag-desc").value = g.desc;
  openModal("modal-admin-gift");
}

document.getElementById("form-save-gift").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("edit-gift-id").value;
  const data = {
    name: document.getElementById("ag-name").value.trim(),
    icon: document.getElementById("ag-icon").value.trim() || "💐",
    occasion: document.getElementById("ag-occ").value,
    price: parseInt(document.getElementById("ag-price").value),
    stock: parseInt(document.getElementById("ag-stock").value),
    desc: document.getElementById("ag-desc").value.trim()
  };
  if (id) {
    Object.assign(gifts.find(x => x.id === id), data);
  } else {
    gifts.unshift({ id: "BG-" + Math.floor(100 + Math.random() * 900), ...data });
  }
  setStored("gifts", gifts); closeModal("modal-admin-gift"); renderCatalog(); renderAdminPanel();
  showToast("Floral product saved!", "success");
});

document.getElementById("form-login").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = users.find(u => u.email === document.getElementById("login-email").value.trim().toLowerCase() && u.password === document.getElementById("login-pass").value);
  if (!f) return showToast("Invalid credentials!", "danger");
  currentUser = f; setStored("currentUser", f); closeModal("modal-login"); updateAuthUI();
  switchTab(f.role === "admin" ? "admin-panel" : "catalog");
});

document.getElementById("form-register").addEventListener("submit", (e) => {
  e.preventDefault();
  const nu = { name: document.getElementById("reg-name").value.trim(), email: document.getElementById("reg-email").value.trim().toLowerCase(), password: document.getElementById("reg-pass").value, role: "customer" };
  users.push(nu); currentUser = nu; setStored("users", users); setStored("currentUser", nu);
  closeModal("modal-register"); updateAuthUI(); showToast("Registered!", "success");
});

document.getElementById("btn-logout").addEventListener("click", () => { currentUser = null; setStored("currentUser", null); updateAuthUI(); switchTab("catalog"); });
document.getElementById("btn-open-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-open-register").addEventListener("click", () => openModal("modal-register"));

function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
function escapeHTML(s) { return (s || "").toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

window.addEventListener("DOMContentLoaded", () => { initNavigation(); updateAuthUI(); updateCartCounter(); renderCatalog(); });
