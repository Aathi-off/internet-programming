/**
 * Experiment 11: Home Finder Online Real Estate Platform
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: Property Search, Saved Search Criteria, Google Maps Locator, Agent Search, EMI Calculator & Site Visit Scheduling
 */

const DEFAULT_PROPERTIES = [
  {
    id: "HF-101",
    title: "Emerald Bay 3BHK Sea-View Apartment",
    type: "Apartment",
    area: "Chennai - Adyar",
    price: 14500000,
    size: "1,950 sq.ft",
    agent: "Vikram Malhotra (Horizon Realty)",
    coords: "13.0068° N, 80.2574° E",
    icon: "🏢",
    description: "Gated sea-facing residence featuring Italian marble flooring, modular kitchen, infinity pool, and 2 covered car parks."
  },
  {
    id: "HF-102",
    title: "Palm Meadows 4BHK Luxury Villa",
    type: "Villa",
    area: "Bangalore - Whitefield",
    price: 24000000,
    size: "3,400 sq.ft",
    agent: "Ananya Rao (Prestige Homes)",
    coords: "12.9698° N, 77.7500° E",
    icon: "🏡",
    description: "Independent duplex villa with landscaped private lawn, home theater room, solar water heating, and clubhouse membership."
  },
  {
    id: "HF-103",
    title: "TechCorridor CMDA Approved Plot",
    type: "Plot",
    area: "Chennai - OMR",
    price: 4800000,
    size: "1,500 sq.ft",
    agent: "Karthik Sundar (Metro Landmarks)",
    coords: "12.9010° N, 80.2279° E",
    icon: "📐",
    description: "Corner residential plot with 40ft blacktop road, underground EB cabling, and immediate patta registration."
  },
  {
    id: "HF-104",
    title: "Kovai IT Hub Commercial Office Suite",
    type: "Commercial",
    area: "Coimbatore - Saravanampatti",
    price: 8800000,
    size: "2,200 sq.ft",
    agent: "Suresh Kumar (Kovai Estates)",
    coords: "11.0772° N, 77.0014° E",
    icon: "🏬",
    description: "Grade-A furnished office floor with 30-seater workstations, conference room, 100% power backup, and high-speed fiber."
  }
];

const DEFAULT_AGENTS = [
  { name: "Vikram Malhotra", company: "Horizon Realty Group", city: "Chennai", phone: "+91 98400 11223", listings: 24 },
  { name: "Ananya Rao", company: "Prestige Homes Advisory", city: "Bangalore", phone: "+91 98450 33445", listings: 19 },
  { name: "Karthik Sundar", company: "Metro Landmarks Pvt Ltd", city: "Chennai", phone: "+91 94440 55667", listings: 31 },
  { name: "Suresh Kumar", company: "Kovai Commercial Estates", city: "Coimbatore", phone: "+91 98940 77889", listings: 14 }
];

const DEFAULT_USERS = [
  { email: "buyer@homefinder.com", password: "home123", role: "buyer", name: "Aathi Vigneshwar" },
  { email: "admin@homefinder.com", password: "admin123", role: "admin", name: "Home Finder Admin" }
];

const DEFAULT_VIEWINGS = [
  { id: "VIS-301", buyerEmail: "buyer@homefinder.com", propTitle: "Emerald Bay 3BHK Sea-View Apartment", area: "Chennai - Adyar", date: "2026-11-29", agent: "Vikram Malhotra", status: "Scheduled" }
];

function getStored(k, fb) {
  const d = localStorage.getItem(`hf_exp11_${k}`);
  return d ? JSON.parse(d) : fb;
}
function setStored(k, v) { localStorage.setItem(`hf_exp11_${k}`, JSON.stringify(v)); }

let properties = getStored("properties", DEFAULT_PROPERTIES);
let agents = getStored("agents", DEFAULT_AGENTS);
let users = getStored("users", DEFAULT_USERS);
let viewings = getStored("viewings", DEFAULT_VIEWINGS);
let favorites = getStored("favorites", []);
let savedCriteria = getStored("savedCriteria", null);
let currentUser = getStored("currentUser", users[0]);

function showToast(msg, type = "info") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #059669";
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 3500);
}

function initNavigation() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-tab") === tabId));
  document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));
  if (tabId === "properties") renderProperties();
  else if (tabId === "agents") renderAgents();
  else if (tabId === "saved") renderSavedAndViewings();
  else if (tabId === "admin-panel") renderAdminPanel();
}

function updateAuthUI() {
  const out = document.getElementById("auth-logged-out");
  const inn = document.getElementById("auth-logged-in");
  const uNavs = document.querySelectorAll(".user-only");
  const aNavs = document.querySelectorAll(".admin-only");

  if (currentUser) {
    out.classList.add("hidden");
    inn.classList.remove("hidden");
    document.getElementById("avatar-char").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role === "admin" ? "Admin" : "Buyer";
    uNavs.forEach(el => el.classList.toggle("hidden", currentUser.role === "admin"));
    aNavs.forEach(el => el.classList.toggle("hidden", currentUser.role !== "admin"));
  } else {
    out.classList.remove("hidden");
    inn.classList.add("hidden");
    uNavs.forEach(el => el.classList.add("hidden"));
    aNavs.forEach(el => el.classList.add("hidden"));
  }
}

function quickLogin(role) {
  currentUser = users.find(u => u.role === role);
  setStored("currentUser", currentUser);
  updateAuthUI();
  showToast(`Logged in as ${currentUser.name}`, "success");
  switchTab(role === "admin" ? "admin-panel" : "properties");
}

function resetToSampleData() {
  if (confirm("Reset Home Finder data to defaults?")) {
    localStorage.removeItem("hf_exp11_properties");
    localStorage.removeItem("hf_exp11_viewings");
    localStorage.removeItem("hf_exp11_favorites");
    localStorage.removeItem("hf_exp11_savedCriteria");
    properties = DEFAULT_PROPERTIES;
    viewings = DEFAULT_VIEWINGS;
    favorites = [];
    savedCriteria = null;
    setStored("properties", properties);
    setStored("viewings", viewings);
    showToast("Sample data restored!", "success");
    renderProperties();
    updateSavedCriteriaLabel();
  }
}

function saveSearchCriteria() {
  savedCriteria = {
    query: document.getElementById("search-prop-query").value,
    area: document.getElementById("filter-area").value,
    type: document.getElementById("filter-type").value,
    budget: document.getElementById("filter-budget").value
  };
  setStored("savedCriteria", savedCriteria);
  updateSavedCriteriaLabel();
  showToast("Search criteria saved for future reuse!", "success");
}

function applySavedSearchCriteria() {
  if (!savedCriteria) {
    showToast("No saved criteria found. Filter first and click 'Save Current Search Criteria'.", "danger");
    return;
  }
  document.getElementById("search-prop-query").value = savedCriteria.query || "";
  document.getElementById("filter-area").value = savedCriteria.area || "all";
  document.getElementById("filter-type").value = savedCriteria.type || "all";
  document.getElementById("filter-budget").value = savedCriteria.budget || "all";
  renderProperties();
  showToast("Applied your saved search criteria!", "success");
}

function updateSavedCriteriaLabel() {
  const el = document.getElementById("saved-criteria-badge");
  el.textContent = savedCriteria ? `Saved: ${savedCriteria.area} | ${savedCriteria.type}` : "";
}

function renderProperties() {
  const container = document.getElementById("properties-container");
  const q = document.getElementById("search-prop-query").value.toLowerCase().trim();
  const area = document.getElementById("filter-area").value;
  const type = document.getElementById("filter-type").value;
  const budget = document.getElementById("filter-budget").value;

  const filtered = properties.filter(p => {
    const mQ = p.title.toLowerCase().includes(q) || p.area.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    const mA = area === "all" || p.area === area;
    const mT = type === "all" || p.type === type;
    const mB = budget === "all" || p.price <= parseInt(budget);
    return mQ && mA && mT && mB;
  });

  document.getElementById("prop-count-heading").textContent = `${filtered.length} Propert${filtered.length === 1 ? 'y' : 'ies'} Found`;

  container.innerHTML = filtered.map(p => {
    const isFav = favorites.includes(p.id);
    const priceLakhs = (p.price / 100000).toFixed(1);
    return `
      <div class="prop-card">
        <div class="prop-top">
          <span class="prop-icon">${p.icon || '🏡'}</span>
          <span class="badge badge-accent">${escapeHTML(p.type)} &bull; ${escapeHTML(p.size)}</span>
        </div>
        <h4>${escapeHTML(p.title)}</h4>
        <div class="prop-area">📍 ${escapeHTML(p.area)}</div>
        <p class="prop-desc">${escapeHTML(p.description)}</p>
        <div class="prop-footer">
          <span class="prop-price">₹${priceLakhs} L</span>
          <div style="display:flex; gap:0.35rem;">
            <button class="btn btn-outline btn-sm" onclick="toggleFavorite('${p.id}')">${isFav ? '❤️' : '🤍'}</button>
            <button class="btn btn-primary btn-sm" onclick="openPropDetail('${p.id}')">Details & Book Visit</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function toggleFavorite(id) {
  const idx = favorites.indexOf(id);
  if (idx > -1) favorites.splice(idx, 1);
  else favorites.push(id);
  setStored("favorites", favorites);
  renderProperties();
  showToast(idx > -1 ? "Removed from favorites." : "Saved to favorites!", "success");
}

function openPropDetail(propId) {
  const p = properties.find(x => x.id === propId);
  if (!p) return;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  const defaultDate = tomorrow.toISOString().split("T")[0];

  document.getElementById("prop-detail-body").innerHTML = `
    <div style="display:flex; gap:1rem; align-items:center; margin-bottom:1rem;">
      <span style="font-size:3rem;">${p.icon || '🏡'}</span>
      <div>
        <span class="badge badge-accent">${escapeHTML(p.type)} &bull; ${escapeHTML(p.size)}</span>
        <h2>${escapeHTML(p.title)}</h2>
        <div style="color:#059669; font-weight:700; font-size:1.25rem;">₹${p.price.toLocaleString()}</div>
      </div>
    </div>
    <p style="color:#475569; margin-bottom:1rem;">${escapeHTML(p.description)}</p>
    <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:1rem; border-radius:8px; margin-bottom:1rem;">
      <div><strong>📍 Area:</strong> ${escapeHTML(p.area)} (GPS: ${escapeHTML(p.coords)})</div>
      <div><strong>🤝 Agent:</strong> ${escapeHTML(p.agent)}</div>
      <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.area)}" target="_blank" class="btn btn-outline btn-sm mt-2">🗺️ Locate on Google Maps ↗</a>
    </div>
    <form onsubmit="scheduleViewing(event, '${p.id}')">
      <div class="form-row">
        <div class="form-group">
          <label>Schedule Viewing Date</label>
          <input type="date" id="visit-date-input" value="${defaultDate}" required>
        </div>
      </div>
      <button type="submit" class="btn btn-primary btn-block">📅 Schedule Property Viewing</button>
    </form>
  `;
  openModal("modal-prop-detail");
}

function scheduleViewing(e, propId) {
  e.preventDefault();
  if (!currentUser) {
    showToast("Please sign in to schedule a viewing.", "danger");
    openModal("modal-login");
    return;
  }
  const p = properties.find(x => x.id === propId);
  const date = document.getElementById("visit-date-input").value;
  const newVisit = {
    id: "VIS-" + Math.floor(100 + Math.random() * 900),
    buyerEmail: currentUser.email,
    propTitle: p.title,
    area: p.area,
    date,
    agent: p.agent,
    status: "Scheduled"
  };
  viewings.unshift(newVisit);
  setStored("viewings", viewings);
  closeModal("modal-prop-detail");
  showToast(`Viewing #${newVisit.id} scheduled for ${date}!`, "success");
  switchTab("saved");
}

function renderAgents() {
  const q = document.getElementById("search-agent-input").value.toLowerCase().trim();
  const filtered = agents.filter(a => a.name.toLowerCase().includes(q) || a.company.toLowerCase().includes(q) || a.city.toLowerCase().includes(q));
  document.getElementById("agents-container").innerHTML = filtered.map(a => `
    <div class="agent-card">
      <span class="badge badge-accent">${escapeHTML(a.city)}</span>
      <h4 class="mt-2">${escapeHTML(a.name)}</h4>
      <div style="font-size:0.85rem; color:#059669; font-weight:600;">${escapeHTML(a.company)}</div>
      <div style="font-size:0.82rem; color:#64748b; margin-top:0.5rem;">📞 ${escapeHTML(a.phone)} &bull; ${a.listings} Active Listings</div>
    </div>
  `).join("");
}

function calculateEMI() {
  const P = parseFloat(document.getElementById("emi-amount").value) || 0;
  const annualRate = parseFloat(document.getElementById("emi-rate").value) || 8.5;
  const years = parseInt(document.getElementById("emi-years").value) || 20;
  const r = annualRate / 12 / 100;
  const n = years * 12;
  const emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  const total = emi * n;
  const interest = total - P;

  document.getElementById("emi-monthly").textContent = `₹${Math.round(emi).toLocaleString()}`;
  document.getElementById("emi-interest").textContent = `₹${Math.round(interest).toLocaleString()}`;
  document.getElementById("emi-total").textContent = `₹${Math.round(total).toLocaleString()}`;
}

function renderSavedAndViewings() {
  const favBox = document.getElementById("favorites-container");
  const favProps = properties.filter(p => favorites.includes(p.id));
  favBox.innerHTML = favProps.length ? favProps.map(p => `
    <div class="prop-card">
      <h4>${escapeHTML(p.title)}</h4>
      <div class="prop-area">📍 ${escapeHTML(p.area)}</div>
      <div class="prop-footer">
        <span class="prop-price">₹${(p.price / 100000).toFixed(1)} L</span>
        <button class="btn btn-outline btn-sm" onclick="toggleFavorite('${p.id}'); renderSavedAndViewings();">Remove</button>
      </div>
    </div>
  `).join("") : `<p class="subtitle">No favorite properties saved yet.</p>`;

  const myVisits = viewings.filter(v => currentUser && v.buyerEmail === currentUser.email);
  document.getElementById("viewings-tbody").innerHTML = myVisits.map(v => `
    <tr>
      <td><code>${escapeHTML(v.id)}</code></td>
      <td><strong>${escapeHTML(v.propTitle)}</strong></td>
      <td>${escapeHTML(v.area)}</td>
      <td>${v.date}</td>
      <td>${escapeHTML(v.agent)}</td>
      <td><span class="badge badge-success">${v.status}</span></td>
    </tr>
  `).join("");
}

function renderAdminPanel() {
  document.getElementById("admin-props-tbody").innerHTML = properties.map(p => `
    <tr>
      <td><strong>${escapeHTML(p.title)}</strong></td>
      <td>${escapeHTML(p.type)} &bull; ${escapeHTML(p.area)}</td>
      <td>₹${p.price.toLocaleString()}</td>
      <td>${escapeHTML(p.size)}</td>
      <td><button class="btn btn-outline btn-sm" style="color:#b91c1c;" onclick="deleteProp('${p.id}')">Delete</button></td>
    </tr>
  `).join("");

  document.getElementById("admin-visits-tbody").innerHTML = viewings.map(v => `
    <tr>
      <td><code>${escapeHTML(v.id)}</code></td>
      <td>${escapeHTML(v.buyerEmail)}</td>
      <td>${escapeHTML(v.propTitle)}</td>
      <td>${v.date}</td>
      <td><span class="badge badge-success">${v.status}</span></td>
    </tr>
  `).join("");
}

function deleteProp(id) {
  properties = properties.filter(p => p.id !== id);
  setStored("properties", properties);
  renderAdminPanel();
  renderProperties();
  showToast("Property removed.", "info");
}

document.getElementById("btn-admin-add-prop").addEventListener("click", () => openModal("modal-add-prop"));
document.getElementById("form-add-prop").addEventListener("submit", (e) => {
  e.preventDefault();
  properties.unshift({
    id: "HF-" + Math.floor(100 + Math.random() * 900),
    title: document.getElementById("ap-title").value.trim(),
    type: document.getElementById("ap-type").value,
    area: document.getElementById("ap-area").value,
    price: parseInt(document.getElementById("ap-price").value),
    size: document.getElementById("ap-size").value.trim(),
    agent: document.getElementById("ap-agent").value.trim(),
    coords: "13.0500° N, 80.2500° E",
    icon: "🏡",
    description: document.getElementById("ap-desc").value.trim()
  });
  setStored("properties", properties);
  closeModal("modal-add-prop");
  renderAdminPanel();
  renderProperties();
  showToast("New property listing published!", "success");
});

document.getElementById("form-login").addEventListener("submit", (e) => {
  e.preventDefault();
  const em = document.getElementById("login-email").value.trim().toLowerCase();
  const pw = document.getElementById("login-pass").value;
  const f = users.find(u => u.email === em && u.password === pw);
  if (!f) return showToast("Invalid credentials!", "danger");
  currentUser = f; setStored("currentUser", f); closeModal("modal-login"); updateAuthUI();
  switchTab(f.role === "admin" ? "admin-panel" : "properties");
});

document.getElementById("form-register").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const password = document.getElementById("reg-pass").value;
  const nu = { email, password, role: "buyer", name };
  users.push(nu); currentUser = nu; setStored("users", users); setStored("currentUser", nu);
  closeModal("modal-register"); updateAuthUI(); showToast("Registered!", "success");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null; setStored("currentUser", null); updateAuthUI(); switchTab("properties");
});
document.getElementById("btn-open-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-open-register").addEventListener("click", () => openModal("modal-register"));

["search-prop-query", "filter-area", "filter-type", "filter-budget"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderProperties);
  document.getElementById(id).addEventListener("change", renderProperties);
});

function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
function escapeHTML(str) {
  return (str || "").toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

window.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  updateAuthUI();
  updateSavedCriteriaLabel();
  renderProperties();
});
