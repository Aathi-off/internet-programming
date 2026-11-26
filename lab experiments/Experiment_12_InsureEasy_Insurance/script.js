/**
 * Experiment 12: InsureEasy Online Insurance Management Platform
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: Health/Auto/Home Policy Comparison, Agent Approval, Customer Policies, Claims & SMS Due Alerts
 */

const DEFAULT_PLANS = [
  { id: "PLN-H1", name: "ShieldPlus Family Health Cover", category: "Health", sumInsured: "₹10,00,000", premium: 12500, settlement: "98.6%", desc: "Cashless hospitalization across 8,500+ network hospitals, zero room-rent capping, and annual health checkup." },
  { id: "PLN-A1", name: "DriveSafe Comprehensive Auto Shield", category: "Auto", sumInsured: "₹8,50,000 (IDV)", premium: 9800, settlement: "97.2%", desc: "Zero-depreciation bumper-to-bumper coverage, 24/7 roadside assistance, and instant cashless garage repairs." },
  { id: "PLN-HM1", name: "HomeGuard Total Property Protect", category: "Home", sumInsured: "₹50,00,000", premium: 6400, settlement: "96.8%", desc: "Protects building structure and household valuables against fire, flood, burglary, and natural calamities." },
  { id: "PLN-H2", name: "SeniorCare Critical Illness Plan", category: "Health", sumInsured: "₹5,00,000", premium: 15200, settlement: "98.1%", desc: "Dedicated coverage for 36 critical illnesses, domiciliary treatment, and ambulance expenses." }
];

const DEFAULT_USERS = [
  { email: "user@insure.com", password: "ins123", role: "user", name: "Aathi Vigneshwar", phone: "+91 98765 43210", approved: true },
  { email: "agent@insure.com", password: "ag123", role: "agent", name: "Ramesh Iyer (Senior Agent)", phone: "+91 94440 12345", approved: true },
  { email: "newagent@insure.com", password: "ag123", role: "agent", name: "Kavya Menon (Pending Agent)", phone: "+91 98400 99887", approved: false },
  { email: "admin@insure.com", password: "admin123", role: "admin", name: "InsureEasy Manager", phone: "+91 44 2811 0000", approved: true }
];

const DEFAULT_USER_POLICIES = [
  { policyNo: "POL-8801", holderEmail: "user@insure.com", holderName: "Aathi Vigneshwar", planName: "ShieldPlus Family Health Cover", coverage: "₹10,00,000", premium: 12500, dueDate: "2026-12-05", status: "Due Soon" },
  { policyNo: "POL-8802", holderEmail: "user@insure.com", holderName: "Aathi Vigneshwar", planName: "DriveSafe Comprehensive Auto Shield", coverage: "₹8,50,000 (IDV)", premium: 9800, dueDate: "2027-03-20", status: "Active" }
];

const DEFAULT_CLAIMS = [
  { id: "CLM-201", holderEmail: "user@insure.com", policyNo: "POL-8802", reason: "Front windshield replacement after highway stone chip", amount: 14500, status: "Approved" }
];

const DEFAULT_ALERTS = [
  { toEmail: "user@insure.com", date: "2026-11-26", sender: "Ramesh Iyer (Agent)", message: "REMINDER: Your ShieldPlus Health Policy (POL-8801) premium of ₹12,500 is due on 2026-12-05. Pay online via InsureEasy to avoid lapse." }
];

function getStored(k, fb) { const d = localStorage.getItem(`ins_exp12_${k}`); return d ? JSON.parse(d) : fb; }
function setStored(k, v) { localStorage.setItem(`ins_exp12_${k}`, JSON.stringify(v)); }

let plans = getStored("plans", DEFAULT_PLANS);
let users = getStored("users", DEFAULT_USERS);
let userPolicies = getStored("userPolicies", DEFAULT_USER_POLICIES);
let claims = getStored("claims", DEFAULT_CLAIMS);
let alerts = getStored("alerts", DEFAULT_ALERTS);
let currentUser = getStored("currentUser", users[0]);

function showToast(msg, type = "info") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #1d4ed8";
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
  if (tabId === "policies") renderPolicies();
  else if (tabId === "my-policies") renderUserPolicies();
  else if (tabId === "sms-alerts") renderUserAlerts();
  else if (tabId === "agent-desk") renderAgentDesk();
  else if (tabId === "admin-desk") renderAdminDesk();
}

function updateAuthUI() {
  const out = document.getElementById("auth-logged-out");
  const inn = document.getElementById("auth-logged-in");
  const uNavs = document.querySelectorAll(".user-only");
  const agNavs = document.querySelectorAll(".agent-only");
  const adNavs = document.querySelectorAll(".admin-only");

  if (currentUser) {
    out.classList.add("hidden"); inn.classList.remove("hidden");
    document.getElementById("avatar-char").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role.toUpperCase();
    uNavs.forEach(el => el.classList.toggle("hidden", currentUser.role !== "user"));
    agNavs.forEach(el => el.classList.toggle("hidden", currentUser.role !== "agent"));
    adNavs.forEach(el => el.classList.toggle("hidden", currentUser.role !== "admin"));
  } else {
    out.classList.remove("hidden"); inn.classList.add("hidden");
    uNavs.forEach(el => el.classList.add("hidden"));
    agNavs.forEach(el => el.classList.add("hidden"));
    adNavs.forEach(el => el.classList.add("hidden"));
  }
}

function quickLogin(role) {
  currentUser = users.find(u => u.role === role && u.approved);
  setStored("currentUser", currentUser);
  updateAuthUI();
  showToast(`Logged in as ${currentUser.name}`, "success");
  switchTab(role === "admin" ? "admin-desk" : role === "agent" ? "agent-desk" : "my-policies");
}

function resetToSampleData() {
  if (confirm("Reset InsureEasy records?")) {
    ["plans", "users", "userPolicies", "claims", "alerts"].forEach(k => localStorage.removeItem(`ins_exp12_${k}`));
    plans = DEFAULT_PLANS; users = DEFAULT_USERS; userPolicies = DEFAULT_USER_POLICIES; claims = DEFAULT_CLAIMS; alerts = DEFAULT_ALERTS;
    setStored("plans", plans); setStored("users", users); setStored("userPolicies", userPolicies); setStored("claims", claims); setStored("alerts", alerts);
    renderPolicies();
    showToast("Sample data restored!", "success");
  }
}

function filterPolicies(cat, btn) {
  document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  renderPolicies(cat);
}

function renderPolicies(cat = "all") {
  const list = cat === "all" ? plans : plans.filter(p => p.category === cat);
  document.getElementById("policies-container").innerHTML = list.map(p => `
    <div class="policy-card">
      <span class="badge badge-accent">${escapeHTML(p.category)} Insurance</span>
      <h4>${escapeHTML(p.name)}</h4>
      <div style="font-size:0.8rem; color:#15803d; font-weight:600; margin-bottom:0.4rem;">Cover: ${escapeHTML(p.sumInsured)} &bull; Settlement: ${p.settlement}</div>
      <p class="policy-desc">${escapeHTML(p.desc)}</p>
      <div class="policy-footer">
        <span class="policy-price">₹${p.premium.toLocaleString()}/yr</span>
        <button class="btn btn-primary btn-sm" onclick="buyPolicy('${p.id}')">Apply & Buy</button>
      </div>
    </div>
  `).join("");

  document.getElementById("compare-tbody").innerHTML = plans.map(p => `
    <tr>
      <td><strong>${escapeHTML(p.name)}</strong></td>
      <td>${escapeHTML(p.category)}</td>
      <td>${escapeHTML(p.sumInsured)}</td>
      <td>₹${p.premium.toLocaleString()}</td>
      <td><span class="badge badge-success">${p.settlement}</span></td>
      <td><button class="btn btn-outline btn-sm" onclick="buyPolicy('${p.id}')">Buy Now</button></td>
    </tr>
  `).join("");
}

function buyPolicy(planId) {
  if (!currentUser) { openModal("modal-login"); return showToast("Please sign in first.", "danger"); }
  const plan = plans.find(p => p.id === planId);
  const newPol = {
    policyNo: "POL-" + Math.floor(1000 + Math.random() * 9000),
    holderEmail: currentUser.email,
    holderName: currentUser.name,
    planName: plan.name,
    coverage: plan.sumInsured,
    premium: plan.premium,
    dueDate: "2027-11-26",
    status: "Active"
  };
  userPolicies.unshift(newPol);
  setStored("userPolicies", userPolicies);
  showToast(`Policy ${newPol.policyNo} issued! Simulated payment of ₹${plan.premium} complete.`, "success");
  if (currentUser.role === "user") switchTab("my-policies");
}

function renderUserPolicies() {
  const mine = userPolicies.filter(p => currentUser && p.holderEmail === currentUser.email);
  document.getElementById("user-policies-tbody").innerHTML = mine.map(p => `
    <tr>
      <td><code>${escapeHTML(p.policyNo)}</code></td>
      <td><strong>${escapeHTML(p.planName)}</strong></td>
      <td>${escapeHTML(p.coverage)}</td>
      <td>₹${p.premium.toLocaleString()}</td>
      <td>${p.dueDate}</td>
      <td><span class="badge ${p.status === 'Active' ? 'badge-success' : 'badge-warning'}">${p.status}</span></td>
      <td>
        ${p.status === 'Due Soon'
          ? `<button class="btn btn-primary btn-sm" onclick="payPremium('${p.policyNo}')">💳 Pay Premium</button>`
          : `<span style="color:#15803d; font-size:0.8rem;">✓ Paid</span>`}
      </td>
    </tr>
  `).join("");

  document.getElementById("cl-policy").innerHTML = mine.map(p => `<option value="${p.policyNo}">${p.policyNo} - ${escapeHTML(p.planName)}</option>`).join("");

  const myClaims = claims.filter(c => currentUser && c.holderEmail === currentUser.email);
  document.getElementById("user-claims-tbody").innerHTML = myClaims.map(c => `
    <tr>
      <td><code>${escapeHTML(c.id)}</code></td>
      <td>${escapeHTML(c.policyNo)}</td>
      <td>${escapeHTML(c.reason)}</td>
      <td>₹${c.amount.toLocaleString()}</td>
      <td><span class="badge ${c.status === 'Approved' ? 'badge-success' : 'badge-warning'}">${c.status}</span></td>
    </tr>
  `).join("");
}

function payPremium(polNo) {
  const pol = userPolicies.find(p => p.policyNo === polNo);
  if (pol) {
    pol.status = "Active";
    pol.dueDate = "2027-12-05";
    setStored("userPolicies", userPolicies);
    showToast(`Premium paid for ${polNo}! Policy renewed until ${pol.dueDate}.`, "success");
    renderUserPolicies();
  }
}

document.getElementById("form-file-claim").addEventListener("submit", (e) => {
  e.preventDefault();
  claims.unshift({
    id: "CLM-" + Math.floor(100 + Math.random() * 900),
    holderEmail: currentUser.email,
    policyNo: document.getElementById("cl-policy").value,
    reason: document.getElementById("cl-reason").value.trim(),
    amount: parseInt(document.getElementById("cl-amount").value),
    status: "Under Review"
  });
  setStored("claims", claims);
  closeModal("modal-file-claim");
  renderUserPolicies();
  showToast("Claim submitted for review!", "success");
});

function renderUserAlerts() {
  const myAlerts = alerts.filter(a => currentUser && a.toEmail === currentUser.email);
  document.getElementById("user-alerts-list").innerHTML = myAlerts.length ? myAlerts.map(a => `
    <div class="alert-card">
      <div style="font-size:0.75rem; color:#92400e; margin-bottom:0.25rem;">📩 From: <strong>${escapeHTML(a.sender)}</strong> &bull; ${a.date}</div>
      <div>${escapeHTML(a.message)}</div>
    </div>
  `).join("") : `<p class="subtitle">No SMS alerts received.</p>`;
}

function renderAgentDesk() {
  document.getElementById("cc-plan").innerHTML = plans.map(p => `<option value="${p.id}">${escapeHTML(p.name)} (₹${p.premium})</option>`).join("");
  document.getElementById("agent-policies-tbody").innerHTML = userPolicies.map(p => `
    <tr>
      <td><code>${escapeHTML(p.policyNo)}</code></td>
      <td><strong>${escapeHTML(p.holderName)}</strong><br><span style="font-size:0.75rem; color:#64748b;">${escapeHTML(p.holderEmail)}</span></td>
      <td>${escapeHTML(p.planName)}</td>
      <td>₹${p.premium.toLocaleString()}</td>
      <td>${p.dueDate}</td>
      <td><span class="badge ${p.status === 'Active' ? 'badge-success' : 'badge-warning'}">${p.status}</span></td>
      <td><button class="btn btn-outline btn-sm" onclick="sendSmsAlert('${p.policyNo}')">📲 Send SMS Alert</button></td>
    </tr>
  `).join("");
}

function sendSmsAlert(polNo) {
  const p = userPolicies.find(x => x.policyNo === polNo);
  if (!p) return;
  alerts.unshift({
    toEmail: p.holderEmail,
    date: new Date().toISOString().split("T")[0],
    sender: currentUser.name,
    message: `REMINDER: Policy ${p.policyNo} (${p.planName}) premium of ₹${p.premium} is due on ${p.dueDate}. Please renew promptly.`
  });
  setStored("alerts", alerts);
  showToast(`SMS Due Alert sent to ${p.holderName}!`, "success");
}

document.getElementById("form-create-customer").addEventListener("submit", (e) => {
  e.preventDefault();
  const plan = plans.find(p => p.id === document.getElementById("cc-plan").value);
  userPolicies.unshift({
    policyNo: "POL-" + Math.floor(1000 + Math.random() * 9000),
    holderEmail: document.getElementById("cc-email").value.trim().toLowerCase(),
    holderName: document.getElementById("cc-name").value.trim(),
    planName: plan.name,
    coverage: plan.sumInsured,
    premium: plan.premium,
    dueDate: document.getElementById("cc-due").value,
    status: "Due Soon"
  });
  setStored("userPolicies", userPolicies);
  closeModal("modal-create-customer");
  renderAgentDesk();
  showToast("Customer policy issued by Agent!", "success");
});

function renderAdminDesk() {
  const agentsList = users.filter(u => u.role === "agent");
  document.getElementById("admin-agents-tbody").innerHTML = agentsList.map(a => `
    <tr>
      <td><strong>${escapeHTML(a.name)}</strong></td>
      <td>${escapeHTML(a.email)}</td>
      <td>${escapeHTML(a.phone)}</td>
      <td><span class="badge ${a.approved ? 'badge-success' : 'badge-warning'}">${a.approved ? 'Approved' : 'Pending Approval'}</span></td>
      <td>
        ${!a.approved ? `<button class="btn btn-primary btn-sm" onclick="approveAgent('${a.email}')">Approve Agent</button>` : '✓ Active'}
      </td>
    </tr>
  `).join("");

  document.getElementById("admin-claims-tbody").innerHTML = claims.map(c => `
    <tr>
      <td><code>${escapeHTML(c.id)}</code></td>
      <td>${escapeHTML(c.holderEmail)}</td>
      <td>${escapeHTML(c.policyNo)}</td>
      <td>₹${c.amount.toLocaleString()}</td>
      <td><span class="badge ${c.status === 'Approved' ? 'badge-success' : 'badge-warning'}">${c.status}</span></td>
      <td>
        ${c.status === 'Under Review' ? `<button class="btn btn-outline btn-sm" onclick="approveClaim('${c.id}')">Approve Claim</button>` : 'Processed'}
      </td>
    </tr>
  `).join("");
}

function approveAgent(email) {
  const ag = users.find(u => u.email === email);
  if (ag) { ag.approved = true; setStored("users", users); renderAdminDesk(); showToast(`Approved agent ${ag.name}!`, "success"); }
}

function approveClaim(id) {
  const cl = claims.find(c => c.id === id);
  if (cl) { cl.status = "Approved"; setStored("claims", claims); renderAdminDesk(); showToast(`Claim ${id} approved!`, "success"); }
}

document.getElementById("form-login").addEventListener("submit", (e) => {
  e.preventDefault();
  const em = document.getElementById("login-email").value.trim().toLowerCase();
  const pw = document.getElementById("login-pass").value;
  const f = users.find(u => u.email === em && u.password === pw);
  if (!f) return showToast("Invalid credentials!", "danger");
  if (f.role === "agent" && !f.approved) return showToast("Agent login pending Admin approval.", "danger");
  currentUser = f; setStored("currentUser", f); closeModal("modal-login"); updateAuthUI();
  switchTab(f.role === "admin" ? "admin-desk" : f.role === "agent" ? "agent-desk" : "my-policies");
});

document.getElementById("form-register").addEventListener("submit", (e) => {
  e.preventDefault();
  const role = document.getElementById("reg-role").value;
  const nu = {
    name: document.getElementById("reg-name").value.trim(),
    email: document.getElementById("reg-email").value.trim().toLowerCase(),
    phone: document.getElementById("reg-phone").value.trim(),
    password: document.getElementById("reg-pass").value,
    role,
    approved: role !== "agent"
  };
  users.push(nu); setStored("users", users);
  closeModal("modal-register");
  if (role === "agent") showToast("Agent registered! Awaiting Admin approval.", "info");
  else { currentUser = nu; setStored("currentUser", nu); updateAuthUI(); showToast("Registered & logged in!", "success"); }
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null; setStored("currentUser", null); updateAuthUI(); switchTab("policies");
});
document.getElementById("btn-open-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-open-register").addEventListener("click", () => openModal("modal-register"));

function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
function escapeHTML(str) { return (str || "").toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

window.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  updateAuthUI();
  renderPolicies();
});
