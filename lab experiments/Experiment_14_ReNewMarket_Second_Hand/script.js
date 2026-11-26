/**
 * Experiment 14: ReNewMarket Second-Hand Marketplace
 * Pure Vanilla JavaScript
 */

const DEFAULT_CATEGORIES = ["Electronics", "Bicycles", "Furniture", "Books"];
const DEFAULT_COMMODITIES = [
  { id: "RN-101", title: "Kindle Paperwhite (11th Gen, 16GB)", icon: "📖", category: "Electronics", condition: "Like New", price: 7800, city: "Chennai", seller: "user@renew.com", desc: "Used for 3 months, zero scratches, includes magnetic flip cover." },
  { id: "RN-102", title: "Btwin Rockrider Mountain Cycle", icon: "🚲", category: "Bicycles", condition: "Gently Used", price: 9500, city: "Bangalore", seller: "seller2@renew.com", desc: "21-speed Shimano gears, front suspension, recently serviced." },
  { id: "RN-103", title: "Solid Teakwood Study Desk", icon: "🪑", category: "Furniture", condition: "Like New", price: 5200, city: "Chennai", seller: "seller2@renew.com", desc: "Sturdy 4x2 ft study desk with 2 lockable drawers." },
  { id: "RN-104", title: "GATE CS & Engineering Books Bundle", icon: "📚", category: "Books", condition: "Fair", price: 1200, city: "Coimbatore", seller: "user@renew.com", desc: "Complete set of 8 standard reference textbooks with handwritten notes." }
];

const DEFAULT_USERS = [
  { email: "user@renew.com", password: "renew123", role: "user", name: "Aathi Vigneshwar" },
  { email: "seller2@renew.com", password: "renew123", role: "user", name: "Karthik R." },
  { email: "admin@renew.com", password: "admin123", role: "admin", name: "ReNewMarket Admin" }
];

const DEFAULT_ORDERS = [
  { id: "ORD-RN-701", buyer: "user@renew.com", seller: "seller2@renew.com", title: "Btwin Rockrider Mountain Cycle", price: 9000, status: "Shipped" }
];

function getStored(k, fb) { const d = localStorage.getItem(`rn_exp14_${k}`); return d ? JSON.parse(d) : fb; }
function setStored(k, v) { localStorage.setItem(`rn_exp14_${k}`, JSON.stringify(v)); }

let categories = getStored("categories", DEFAULT_CATEGORIES);
let commodities = getStored("commodities", DEFAULT_COMMODITIES);
let users = getStored("users", DEFAULT_USERS);
let orders = getStored("orders", DEFAULT_ORDERS);
let currentUser = getStored("currentUser", users[0]);

function showToast(msg, type = "info") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #16a34a";
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 3200);
}

function initNavigation() {
  document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => switchTab(b.getAttribute("data-tab"))));
  document.querySelectorAll(".adm-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".adm-tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".adm-pane").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.getAttribute("data-sub")).classList.add("active");
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-tab") === tabId));
  document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));
  if (tabId === "marketplace") renderMarketplace();
  else if (tabId === "my-orders") renderUserOrders();
  else if (tabId === "admin-panel") renderAdminPanel();
}

function updateAuthUI() {
  const out = document.getElementById("auth-logged-out"), inn = document.getElementById("auth-logged-in");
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
  switchTab(role === "admin" ? "admin-panel" : "marketplace");
  showToast(`Logged in as ${currentUser.name}`, "success");
}

function resetToSampleData() {
  if (confirm("Reset ReNewMarket?")) {
    ["categories", "commodities", "users", "orders"].forEach(k => localStorage.removeItem(`rn_exp14_${k}`));
    categories = DEFAULT_CATEGORIES; commodities = DEFAULT_COMMODITIES; users = DEFAULT_USERS; orders = DEFAULT_ORDERS;
    populateCategorySelects(); renderMarketplace(); showToast("Restored!", "success");
  }
}

function populateCategorySelects() {
  document.getElementById("filter-category").innerHTML = `<option value="all">All Categories</option>` + categories.map(c => `<option>${escapeHTML(c)}</option>`).join("");
  document.getElementById("si-cat").innerHTML = categories.map(c => `<option>${escapeHTML(c)}</option>`).join("");
}

function renderMarketplace() {
  const q = document.getElementById("search-item").value.toLowerCase().trim();
  const cat = document.getElementById("filter-category").value;
  const cond = document.getElementById("filter-condition").value;

  const list = commodities.filter(c => (c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)) && (cat === "all" || c.category === cat) && (cond === "all" || c.condition === cond));
  document.getElementById("marketplace-container").innerHTML = list.map(c => `
    <div class="item-card">
      <div class="item-img">${c.icon}</div>
      <div class="item-body">
        <span class="badge badge-accent" style="align-self:flex-start;">${escapeHTML(c.category)} &bull; ${escapeHTML(c.condition)}</span>
        <h4>${escapeHTML(c.title)}</h4>
        <div style="font-size:0.75rem; color:#64748b; margin-bottom:0.4rem;">📍 ${escapeHTML(c.city)} &bull; Seller: ${escapeHTML(c.seller)}</div>
        <p class="item-desc">${escapeHTML(c.desc)}</p>
        <div class="item-footer">
          <span class="item-price">₹${c.price.toLocaleString()}</span>
          <button class="btn btn-primary btn-sm" onclick="openNegotiateModal('${c.id}')">Buy / Offer</button>
        </div>
      </div>
    </div>
  `).join("");
}

function openNegotiateModal(id) {
  if (!currentUser) { openModal("modal-login"); return showToast("Please sign in first.", "danger"); }
  const c = commodities.find(x => x.id === id);
  document.getElementById("item-modal-body").innerHTML = `
    <div style="text-align:center; margin-bottom:1rem;">
      <span style="font-size:3rem;">${c.icon}</span>
      <h3>${escapeHTML(c.title)}</h3>
      <p style="color:#15803d; font-weight:700;">Asking Price: ₹${c.price.toLocaleString()}</p>
    </div>
    <form onsubmit="submitBuyOrOffer(event, '${c.id}')">
      <div class="form-group">
        <label>Your Offer / Purchase Price (₹)</label>
        <input type="number" id="offer-price" value="${c.price}" min="50" required>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Confirm Purchase / Negotiated Offer</button>
    </form>
  `;
  openModal("modal-item-action");
}

function submitBuyOrOffer(e, id) {
  e.preventDefault();
  const c = commodities.find(x => x.id === id);
  const price = parseInt(document.getElementById("offer-price").value);
  orders.unshift({
    id: "ORD-RN-" + Math.floor(100 + Math.random() * 900),
    buyer: currentUser.email,
    seller: c.seller,
    title: c.title,
    price,
    status: "Shipped"
  });
  setStored("orders", orders);
  closeModal("modal-item-action");
  showToast(`Order placed at ₹${price.toLocaleString()}!`, "success");
  switchTab("my-orders");
}

document.getElementById("form-sell-item").addEventListener("submit", (e) => {
  e.preventDefault();
  commodities.unshift({
    id: "RN-" + Math.floor(100 + Math.random() * 900),
    title: document.getElementById("si-title").value.trim(),
    icon: document.getElementById("si-icon").value.trim() || "📦",
    category: document.getElementById("si-cat").value,
    condition: document.getElementById("si-cond").value,
    price: parseInt(document.getElementById("si-price").value),
    city: document.getElementById("si-city").value.trim(),
    seller: currentUser.email,
    desc: document.getElementById("si-desc").value.trim()
  });
  setStored("commodities", commodities);
  document.getElementById("form-sell-item").reset();
  showToast("Pre-loved item listed!", "success");
  switchTab("marketplace");
});

function renderUserOrders() {
  const mine = orders.filter(o => currentUser && o.buyer === currentUser.email);
  document.getElementById("user-orders-tbody").innerHTML = mine.map(o => `
    <tr>
      <td><code>${o.id}</code></td>
      <td><strong>${escapeHTML(o.title)}</strong></td>
      <td>${escapeHTML(o.seller)}</td>
      <td>₹${o.price.toLocaleString()}</td>
      <td><span class="badge badge-info">${o.status}</span></td>
      <td>${o.status === 'Shipped' ? `<button class="btn btn-outline btn-sm" onclick="markReceived('${o.id}')">Mark Received</button>` : '✓ Completed'}</td>
    </tr>
  `).join("");
}

function markReceived(id) {
  const o = orders.find(x => x.id === id);
  if (o) { o.status = "Received"; setStored("orders", orders); renderUserOrders(); showToast("Order marked Received!", "success"); }
}

function renderAdminPanel() {
  document.getElementById("admin-commodities-tbody").innerHTML = commodities.map(c => `
    <tr>
      <td>${c.icon} <strong>${escapeHTML(c.title)}</strong></td>
      <td>${escapeHTML(c.category)}</td>
      <td>${escapeHTML(c.condition)}</td>
      <td>₹${c.price.toLocaleString()}</td>
      <td><button class="btn btn-outline btn-sm" style="color:#b91c1c;" onclick="delCommodity('${c.id}')">Delete</button></td>
    </tr>
  `).join("");

  document.getElementById("admin-orders-tbody").innerHTML = orders.map(o => `
    <tr>
      <td><code>${o.id}</code></td>
      <td>${escapeHTML(o.buyer)}</td>
      <td>${escapeHTML(o.title)}</td>
      <td>₹${o.price.toLocaleString()}</td>
      <td>
        <select onchange="updateLogistics('${o.id}', this.value)">
          <option ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
          <option ${o.status === 'Received' ? 'selected' : ''}>Received</option>
        </select>
      </td>
      <td><button class="btn btn-outline btn-sm" style="color:#b91c1c;" onclick="delOrder('${o.id}')">Delete</button></td>
    </tr>
  `).join("");

  document.getElementById("admin-cats-tbody").innerHTML = categories.map((cat, idx) => `
    <tr><td><strong>${escapeHTML(cat)}</strong></td><td><button class="btn btn-outline btn-sm" style="color:#b91c1c;" onclick="delCat(${idx})">Delete</button></td></tr>
  `).join("");

  document.getElementById("admin-users-tbody").innerHTML = users.map((u, idx) => `
    <tr><td>${escapeHTML(u.name)}</td><td>${escapeHTML(u.email)}</td><td>${u.role}</td><td>${u.role !== 'admin' ? `<button class="btn btn-outline btn-sm" style="color:#b91c1c;" onclick="delUser(${idx})">Delete</button>` : 'Admin'}</td></tr>
  `).join("");
}

function delCommodity(id) { commodities = commodities.filter(c => c.id !== id); setStored("commodities", commodities); renderAdminPanel(); renderMarketplace(); }
function updateLogistics(id, st) { orders.find(o => o.id === id).status = st; setStored("orders", orders); showToast("Logistics updated!", "success"); }
function delOrder(id) { orders = orders.filter(o => o.id !== id); setStored("orders", orders); renderAdminPanel(); }
function delCat(idx) { categories.splice(idx, 1); setStored("categories", categories); populateCategorySelects(); renderAdminPanel(); }
function delUser(idx) { users.splice(idx, 1); setStored("users", users); renderAdminPanel(); }

document.getElementById("form-add-cat").addEventListener("submit", (e) => {
  e.preventDefault();
  categories.push(document.getElementById("new-cat-name").value.trim());
  setStored("categories", categories); document.getElementById("new-cat-name").value = "";
  populateCategorySelects(); renderAdminPanel(); showToast("Category added!", "success");
});

document.getElementById("form-login").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = users.find(u => u.email === document.getElementById("login-email").value.trim().toLowerCase() && u.password === document.getElementById("login-pass").value);
  if (!f) return showToast("Invalid credentials!", "danger");
  currentUser = f; setStored("currentUser", f); closeModal("modal-login"); updateAuthUI();
  switchTab(f.role === "admin" ? "admin-panel" : "marketplace");
});

document.getElementById("form-register").addEventListener("submit", (e) => {
  e.preventDefault();
  const nu = { name: document.getElementById("reg-name").value.trim(), email: document.getElementById("reg-email").value.trim().toLowerCase(), password: document.getElementById("reg-pass").value, role: "user" };
  users.push(nu); currentUser = nu; setStored("users", users); setStored("currentUser", nu);
  closeModal("modal-register"); updateAuthUI(); showToast("Registered!", "success");
});

document.getElementById("btn-logout").addEventListener("click", () => { currentUser = null; setStored("currentUser", null); updateAuthUI(); switchTab("marketplace"); });
document.getElementById("btn-open-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-open-register").addEventListener("click", () => openModal("modal-register"));

function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
function escapeHTML(s) { return (s || "").toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

window.addEventListener("DOMContentLoaded", () => { initNavigation(); updateAuthUI(); populateCategorySelects(); renderMarketplace(); });
