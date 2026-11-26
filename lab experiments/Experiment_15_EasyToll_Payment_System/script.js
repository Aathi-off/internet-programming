/**
 * Experiment 15: EasyToll Online Toll Payment System
 * Pure Vanilla JavaScript
 */

const DEFAULT_TOLLS = [
  { id: "TL-01", name: "Paranur Toll Plaza", highway: "NH-45 GST Road", singleFee: 85, returnFee: 130 },
  { id: "TL-02", name: "Sriperumbudur Toll Gate", highway: "NH-48 Expressway", singleFee: 95, returnFee: 145 },
  { id: "TL-03", name: "Chengalpattu Bypass Plaza", highway: "NH-32 Corridor", singleFee: 110, returnFee: 165 },
  { id: "TL-04", name: "Krishnagiri Highway Booth", highway: "NH-44 Bengaluru Hwy", singleFee: 125, returnFee: 190 }
];

const DEFAULT_USERS = [
  { email: "driver@easytoll.com", password: "toll123", role: "user", name: "Aathi Vigneshwar", vehicle: "TN-01-AB-1234", wallet: 1200 },
  { email: "gate@easytoll.com", password: "gate123", role: "gate", name: "Booth Operator 04", vehicle: "N/A", wallet: 0 },
  { email: "admin@easytoll.com", password: "admin123", role: "admin", name: "EasyToll Highway Admin", vehicle: "N/A", wallet: 0 }
];

const DEFAULT_PASSES = [
  { id: "PASS-501", email: "driver@easytoll.com", driver: "Aathi Vigneshwar", tollName: "Paranur Toll Plaza", vehicle: "TN-01-AB-1234", validity: "2026-12-31", status: "Approved" }
];

const DEFAULT_ETICKETS = [
  { id: "ETKT-901", email: "driver@easytoll.com", tollName: "Sriperumbudur Toll Gate", type: "Return Journey", amount: 145, date: "2026-11-26", status: "Valid" }
];

function getStored(k, fb) { const d = localStorage.getItem(`toll_exp15_${k}`); return d ? JSON.parse(d) : fb; }
function setStored(k, v) { localStorage.setItem(`toll_exp15_${k}`, JSON.stringify(v)); }

let tolls = getStored("tolls", DEFAULT_TOLLS);
let users = getStored("users", DEFAULT_USERS);
let passes = getStored("passes", DEFAULT_PASSES);
let etickets = getStored("etickets", DEFAULT_ETICKETS);
let currentUser = getStored("currentUser", users[0]);

function showToast(msg, type = "info") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #d97706";
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 3200);
}

function initNavigation() {
  document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => switchTab(b.getAttribute("data-tab"))));
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-tab") === tabId));
  document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));
  if (tabId === "toll-plazas") renderTolls();
  else if (tabId === "wallet-passes") renderWalletAndPasses();
  else if (tabId === "admin-panel") renderAdminPanel();
}

function updateAuthUI() {
  const out = document.getElementById("auth-logged-out"), inn = document.getElementById("auth-logged-in");
  if (currentUser) {
    out.classList.add("hidden"); inn.classList.remove("hidden");
    document.getElementById("avatar-char").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role.toUpperCase();
    document.querySelectorAll(".user-only").forEach(el => el.classList.toggle("hidden", currentUser.role !== "user"));
    document.querySelectorAll(".gate-only").forEach(el => el.classList.toggle("hidden", currentUser.role !== "gate"));
    document.querySelectorAll(".admin-only").forEach(el => el.classList.toggle("hidden", currentUser.role !== "admin"));
  } else {
    out.classList.remove("hidden"); inn.classList.add("hidden");
    document.querySelectorAll(".user-only, .gate-only, .admin-only").forEach(el => el.classList.add("hidden"));
  }
}

function quickLogin(role) {
  currentUser = users.find(u => u.role === role);
  setStored("currentUser", currentUser); updateAuthUI();
  switchTab(role === "admin" ? "admin-panel" : role === "gate" ? "gate-scanner" : "wallet-passes");
  showToast(`Logged in as ${currentUser.name}`, "success");
}

function resetToSampleData() {
  if (confirm("Reset EasyToll data?")) {
    ["tolls", "users", "passes", "etickets"].forEach(k => localStorage.removeItem(`toll_exp15_${k}`));
    tolls = DEFAULT_TOLLS; users = DEFAULT_USERS; passes = DEFAULT_PASSES; etickets = DEFAULT_ETICKETS;
    currentUser = users[0]; setStored("currentUser", currentUser);
    renderTolls(); updateAuthUI(); showToast("Restored!", "success");
  }
}

function renderTolls() {
  document.getElementById("tolls-container").innerHTML = tolls.map(t => `
    <div class="toll-card">
      <div>
        <span class="badge badge-accent">${escapeHTML(t.highway)}</span>
        <h4 class="mt-2">${escapeHTML(t.name)}</h4>
        <p style="font-size:0.85rem; color:#64748b; margin:0.5rem 0;">Single: <strong>₹${t.singleFee}</strong> &bull; Return: <strong>₹${t.returnFee}</strong></p>
      </div>
      <div style="display:flex; gap:0.5rem; margin-top:0.75rem;">
        <button class="btn btn-primary btn-sm" onclick="buyETicket('${t.id}', 'Single', ${t.singleFee})">Buy Single (₹${t.singleFee})</button>
        <button class="btn btn-outline btn-sm" onclick="buyETicket('${t.id}', 'Return', ${t.returnFee})">Return (₹${t.returnFee})</button>
      </div>
    </div>
  `).join("");
  document.getElementById("ap-toll").innerHTML = tolls.map(t => `<option>${escapeHTML(t.name)}</option>`).join("");
}

function buyETicket(tollId, type, fee) {
  if (!currentUser || currentUser.role !== "user") { openModal("modal-login"); return showToast("Sign in as Driver to buy eTicket.", "danger"); }
  if (currentUser.wallet < fee) return showToast("Insufficient eWallet balance! Please top up.", "danger");

  currentUser.wallet -= fee;
  const uIdx = users.findIndex(u => u.email === currentUser.email);
  if (uIdx !== -1) users[uIdx].wallet = currentUser.wallet;

  const toll = tolls.find(t => t.id === tollId);
  const newTkt = {
    id: "ETKT-" + Math.floor(100 + Math.random() * 900),
    email: currentUser.email,
    tollName: toll.name,
    type: `${type} Journey`,
    amount: fee,
    date: new Date().toISOString().split("T")[0],
    status: "Valid"
  };
  etickets.unshift(newTkt);
  setStored("users", users); setStored("currentUser", currentUser); setStored("etickets", etickets);
  showToast(`eTicket ${newTkt.id} purchased for ₹${fee}!`, "success");
  switchTab("wallet-passes");
}

function addWalletMoney(amt) {
  if (!currentUser) return;
  currentUser.wallet += amt;
  const uIdx = users.findIndex(u => u.email === currentUser.email);
  if (uIdx !== -1) users[uIdx].wallet = currentUser.wallet;
  setStored("users", users); setStored("currentUser", currentUser);
  renderWalletAndPasses();
  showToast(`Added ₹${amt} to eWallet!`, "success");
}

function renderWalletAndPasses() {
  if (!currentUser) return;
  document.getElementById("wallet-balance-val").textContent = `₹${currentUser.wallet.toLocaleString()}`;
  document.getElementById("driver-vehicle-badge").textContent = `Registered Vehicle: ${currentUser.vehicle}`;

  const myPasses = passes.filter(p => p.email === currentUser.email);
  document.getElementById("user-passes-tbody").innerHTML = myPasses.map(p => `
    <tr>
      <td><code>${p.id}</code></td>
      <td><strong>${escapeHTML(p.tollName)}</strong></td>
      <td>${escapeHTML(p.vehicle)}</td>
      <td>${p.validity}</td>
      <td><span class="badge ${p.status === 'Approved' ? 'badge-success' : 'badge-warning'}">${p.status}</span></td>
      <td>
        ${p.status === 'Approved'
          ? `<button class="btn btn-outline btn-sm" onclick="showQR('${p.id}', '${escapeHTML(p.tollName)}', '${escapeHTML(p.vehicle)}')">📱 View QR</button>`
          : `<span style="font-size:0.75rem; color:#64748b;">Awaiting Approval</span>`}
      </td>
    </tr>
  `).join("");

  const myTkts = etickets.filter(e => e.email === currentUser.email);
  document.getElementById("user-etickets-tbody").innerHTML = myTkts.map(e => `
    <tr>
      <td><code>${e.id}</code></td>
      <td><strong>${escapeHTML(e.tollName)}</strong></td>
      <td>${escapeHTML(e.type)}</td>
      <td>₹${e.amount}</td>
      <td>${e.date}</td>
      <td><span class="badge badge-success">${e.status}</span></td>
    </tr>
  `).join("");
}

function showQR(id, toll, veh) {
  document.getElementById("qr-display-body").innerHTML = `
    <div style="border: 3px solid #0f172a; display:inline-block; padding:1.5rem; border-radius:12px; background:#fff;">
      <div style="font-family:monospace; font-size:1.5rem; letter-spacing:4px; line-height:1.2; background:#f1f5f9; padding:1rem; border-radius:8px;">
        ██ ▀▄▀ ██<br>▀ ▄███▄ ▀<br>██ ▀▄▀ ██
      </div>
      <div style="margin-top:0.75rem; font-weight:700; font-size:1.1rem;">${id}</div>
      <div style="font-size:0.8rem; color:#64748b;">${toll} &bull; ${veh}</div>
    </div>
  `;
  openModal("modal-qr-view");
}

document.getElementById("form-apply-pass").addEventListener("submit", (e) => {
  e.preventDefault();
  passes.unshift({
    id: "PASS-" + Math.floor(100 + Math.random() * 900),
    email: currentUser.email,
    driver: currentUser.name,
    tollName: document.getElementById("ap-toll").value,
    vehicle: document.getElementById("ap-veh").value.trim(),
    validity: "2026-12-31",
    status: "Pending Approval"
  });
  setStored("passes", passes); closeModal("modal-apply-pass"); renderWalletAndPasses();
  showToast("Monthly Toll Pass application submitted!", "success");
});

function updateGateLocation() {
  document.getElementById("gate-location-badge").textContent = "Gate: " + document.getElementById("gate-location-select").value;
}

document.getElementById("form-verify-qr").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = document.getElementById("verify-id-input").value.trim().toUpperCase();
  const box = document.getElementById("verify-result-box");
  box.classList.remove("hidden");

  const pass = passes.find(p => p.id === code);
  const tkt = etickets.find(t => t.id === code);

  if (pass && pass.status === "Approved") {
    box.innerHTML = `<span class="badge badge-success">✓ VALID MONTHLY PASS</span><h4 class="mt-2">${pass.id} &bull; ${escapeHTML(pass.vehicle)}</h4><p>Driver: ${escapeHTML(pass.driver)} | Plaza: ${escapeHTML(pass.tollName)} | Barrier Open!</p>`;
  } else if (tkt) {
    box.innerHTML = `<span class="badge badge-success">✓ VALID E-TICKET</span><h4 class="mt-2">${tkt.id} &bull; ${escapeHTML(tkt.type)}</h4><p>Plaza: ${escapeHTML(tkt.tollName)} | Paid: ₹${tkt.amount} | Barrier Open!</p>`;
  } else {
    box.innerHTML = `<span class="badge badge-warning">✗ INVALID OR UNAPPROVED ID</span><p class="mt-2">No active pass or eTicket found for <code>${escapeHTML(code)}</code>. Try <code>PASS-501</code> or <code>ETKT-901</code>.</p>`;
  }
});

function renderAdminPanel() {
  document.getElementById("admin-passes-tbody").innerHTML = passes.map(p => `
    <tr>
      <td><code>${p.id}</code></td>
      <td>${escapeHTML(p.driver)}</td>
      <td>${escapeHTML(p.tollName)}</td>
      <td>${escapeHTML(p.vehicle)}</td>
      <td><span class="badge ${p.status === 'Approved' ? 'badge-success' : 'badge-warning'}">${p.status}</span></td>
      <td>${p.status !== 'Approved' ? `<button class="btn btn-primary btn-sm" onclick="approvePass('${p.id}')">Approve & Gen QR</button>` : '✓ Active'}</td>
    </tr>
  `).join("");
}

function approvePass(id) {
  const p = passes.find(x => x.id === id);
  if (p) { p.status = "Approved"; setStored("passes", passes); renderAdminPanel(); showToast(`Pass ${id} approved & QR generated!`, "success"); }
}

document.getElementById("form-add-toll").addEventListener("submit", (e) => {
  e.preventDefault();
  const fee = parseInt(document.getElementById("nt-fee").value);
  tolls.push({
    id: "TL-" + Math.floor(10 + Math.random() * 90),
    name: document.getElementById("nt-name").value.trim(),
    highway: document.getElementById("nt-loc").value.trim(),
    singleFee: fee,
    returnFee: Math.round(fee * 1.5)
  });
  setStored("tolls", tolls); closeModal("modal-add-toll"); renderTolls(); showToast("Toll plaza created!", "success");
});

document.getElementById("form-login").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = users.find(u => u.email === document.getElementById("login-email").value.trim().toLowerCase() && u.password === document.getElementById("login-pass").value);
  if (!f) return showToast("Invalid credentials!", "danger");
  currentUser = f; setStored("currentUser", f); closeModal("modal-login"); updateAuthUI();
  switchTab(f.role === "admin" ? "admin-panel" : f.role === "gate" ? "gate-scanner" : "wallet-passes");
});

document.getElementById("form-register").addEventListener("submit", (e) => {
  e.preventDefault();
  const nu = { name: document.getElementById("reg-name").value.trim(), email: document.getElementById("reg-email").value.trim().toLowerCase(), vehicle: document.getElementById("reg-veh").value.trim(), password: document.getElementById("reg-pass").value, role: "user", wallet: 500 };
  users.push(nu); currentUser = nu; setStored("users", users); setStored("currentUser", nu);
  closeModal("modal-register"); updateAuthUI(); showToast("Registered with ₹500 welcome bonus!", "success");
});

document.getElementById("btn-logout").addEventListener("click", () => { currentUser = null; setStored("currentUser", null); updateAuthUI(); switchTab("toll-plazas"); });
document.getElementById("btn-open-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-open-register").addEventListener("click", () => openModal("modal-register"));

function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
function escapeHTML(s) { return (s || "").toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

window.addEventListener("DOMContentLoaded", () => { initNavigation(); updateAuthUI(); renderTolls(); });
