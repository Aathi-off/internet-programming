/**
 * Experiment 4: National Railway Reservation System (IRCTC Simulator)
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: 10-Digit PNR Engine, Status Verification (CNF/RAC/WL), Zone Fares & Cancellation Refund Rules
 */

// ==========================================
// 1. DEFAULT SEED DATA
// ==========================================
const DEFAULT_ZONE_FARES = [
  { zone: "Southern Railway (SR)", c1A: 2150, c2A: 1350, c3A: 950, cSL: 360, cCC: 680 },
  { zone: "South Western Railway (SWR)", zoneCode: "SWR", c1A: 2200, c2A: 1400, c3A: 980, cSL: 375, cCC: 710 },
  { zone: "Northern Railway (NR)", zoneCode: "NR", c1A: 3100, c2A: 1950, c3A: 1380, cSL: 520, cCC: 950 },
  { zone: "South Central Railway (SCR)", zoneCode: "SCR", c1A: 2400, c2A: 1550, c3A: 1080, cSL: 410, cCC: 790 }
];

const DEFAULT_TRAINS = [
  {
    id: "TR-12675",
    trainNumber: "12675",
    name: "Kovai Superfast Express",
    zone: "Southern Railway (SR)",
    origin: "MAS",
    originName: "Chennai Central",
    destination: "CBE",
    destName: "Coimbatore Jn",
    via: "Arakkonam (AJJ), Katpadi (KPD), Jolarpettai (JTJ), Salem (SA), Erode (ED), Tiruppur (TUP)",
    depTime: "06:10",
    arrTime: "14:05",
    duration: "7h 55m",
    classes: {
      "CC": { fare: 680, quota: 48, booked: 12, status: "AVAILABLE-36" },
      "2A": { fare: 1350, quota: 24, booked: 20, status: "AVAILABLE-4" },
      "SL": { fare: 360, quota: 120, booked: 118, status: "RAC-2" }
    }
  },
  {
    id: "TR-12027",
    trainNumber: "12027",
    name: "Chennai - Bengaluru Shatabdi Express",
    zone: "Southern Railway (SR)",
    origin: "MAS",
    originName: "Chennai Central",
    destination: "SBC",
    destName: "KSR Bengaluru",
    via: "Katpadi (KPD), Jolarpettai (JTJ), Bangarapet (BWT), Bengaluru Cantt (BNC)",
    depTime: "17:30",
    arrTime: "22:25",
    duration: "4h 55m",
    classes: {
      "1A": { fare: 2150, quota: 18, booked: 6, status: "AVAILABLE-12" },
      "CC": { fare: 780, quota: 90, booked: 42, status: "AVAILABLE-48" }
    }
  },
  {
    id: "TR-12607",
    trainNumber: "12607",
    name: "Lalbagh Express Superfast",
    zone: "South Western Railway (SWR)",
    origin: "MAS",
    originName: "Chennai Central",
    destination: "SBC",
    destName: "KSR Bengaluru",
    via: "Arakkonam (AJJ), Sholinghur, Walajah Road, Katpadi (KPD), Ambur, Vaniyambadi, Jolarpettai, Kuppam, Bangarapet",
    depTime: "15:30",
    arrTime: "21:35",
    duration: "6h 05m",
    classes: {
      "2A": { fare: 1250, quota: 20, booked: 18, status: "AVAILABLE-2" },
      "3A": { fare: 890, quota: 64, booked: 45, status: "AVAILABLE-19" },
      "SL": { fare: 310, quota: 140, booked: 140, status: "WL-6" }
    }
  },
  {
    id: "TR-12621",
    trainNumber: "12621",
    name: "Tamil Nadu Superfast Express",
    zone: "Northern Railway (NR)",
    origin: "MAS",
    originName: "Chennai Central",
    destination: "NDLS",
    destName: "New Delhi",
    via: "Vijayawada, Warangal, Balharshah, Nagpur, Itarsi, Bhopal, Jhansi, Gwalior, Agra Cantt",
    depTime: "22:00",
    arrTime: "06:30",
    duration: "32h 30m",
    classes: {
      "1A": { fare: 3950, quota: 12, booked: 10, status: "AVAILABLE-2" },
      "2A": { fare: 2450, quota: 36, booked: 28, status: "AVAILABLE-8" },
      "3A": { fare: 1680, quota: 96, booked: 70, status: "AVAILABLE-26" },
      "SL": { fare: 650, quota: 180, booked: 165, status: "AVAILABLE-15" }
    }
  },
  {
    id: "TR-12759",
    trainNumber: "12759",
    name: "Charminar Express",
    zone: "South Central Railway (SCR)",
    origin: "MAS",
    originName: "Chennai Central",
    destination: "HYB",
    destName: "Hyderabad Deccan",
    via: "Nayudupeta, Gudur, Nellore, Ongole, Chirala, Tenali, Vijayawada, Khammam, Warangal, Kazipet, Secunderabad",
    depTime: "18:10",
    arrTime: "08:00",
    duration: "13h 50m",
    classes: {
      "1A": { fare: 2600, quota: 10, booked: 4, status: "AVAILABLE-6" },
      "2A": { fare: 1650, quota: 28, booked: 18, status: "AVAILABLE-10" },
      "3A": { fare: 1150, quota: 84, booked: 62, status: "AVAILABLE-22" },
      "SL": { fare: 440, quota: 150, booked: 130, status: "AVAILABLE-20" }
    }
  }
];

const DEFAULT_USERS = [
  {
    email: "passenger@rail.gov.in",
    password: "rail123",
    role: "user",
    name: "Aathi Vigneshwar",
    phone: "+91 98765 43210"
  },
  {
    email: "admin@rail.gov.in",
    password: "admin123",
    role: "admin",
    name: "Chief Commercial Manager (Railways)",
    phone: "+91 44 2535 3000"
  }
];

const DEFAULT_TICKETS = [
  {
    pnr: "4829103847",
    userEmail: "passenger@rail.gov.in",
    trainNumber: "12027",
    trainName: "Chennai - Bengaluru Shatabdi Express",
    origin: "MAS (Chennai Central)",
    destination: "SBC (KSR Bengaluru)",
    journeyDate: "2026-11-08",
    departureTime: "17:30",
    classType: "CC",
    passengers: [
      { name: "Aathi Vigneshwar", age: 21, gender: "Male", berth: "Window (Seat 24)" }
    ],
    totalFare: 780,
    paymentMode: "Online - UPI / Card",
    bookingDate: "2026-10-20",
    pnrStatus: "CONFIRMED (CNF - Coach C2 / Seat 24)",
    rawStatus: "CNF"
  }
];

const DEFAULT_ADMIN_PAYMENTS = [
  {
    txnId: "TXN-RAIL-9901",
    pnr: "4829103847",
    passengerEmail: "passenger@rail.gov.in",
    paymentMode: "Online - UPI / Card",
    totalFare: 780,
    dateTime: "2026-10-20 14:32:10",
    status: "Captured & Remitted to Railway Board"
  }
];

// ==========================================
// 2. STORAGE SYSTEM
// ==========================================
function getStored(key, fallback) {
  const d = localStorage.getItem(`rail_exp4_${key}`);
  return d ? JSON.parse(d) : fallback;
}

function setStored(key, val) {
  localStorage.setItem(`rail_exp4_${key}`, JSON.stringify(val));
}

let zoneFares = getStored("zoneFares", DEFAULT_ZONE_FARES);
let trains = getStored("trains", DEFAULT_TRAINS);
let users = getStored("users", DEFAULT_USERS);
let tickets = getStored("tickets", DEFAULT_TICKETS);
let adminPayments = getStored("payments", DEFAULT_ADMIN_PAYMENTS);

let currentUser = getStored("currentUser", users[0]);
let activeBookingContext = null; // currently opened train & class

// ==========================================
// 3. TOAST & NOTIFICATIONS
// ==========================================
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #1e3a8a";
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3500);
}

// ==========================================
// 4. NAVIGATION
// ==========================================
function initNavigation() {
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
      const tab = item.getAttribute("data-tab");
      switchTab(tab);
    });
  });

  document.querySelectorAll(".admin-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".admin-pane").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.getAttribute("data-atab"));
      if (target) target.classList.add("active");
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("active", item.getAttribute("data-tab") === tabId);
  });

  document.querySelectorAll(".tab-view").forEach(view => {
    view.classList.toggle("active", view.id === `tab-${tabId}`);
  });

  if (tabId === "train-search") renderTrains();
  else if (tabId === "my-bookings") renderUserTickets();
  else if (tabId === "admin-dashboard") renderAdminDashboard();
}

// ==========================================
// 5. AUTHENTICATION & DEMO LOGIN
// ==========================================
function updateAuthUI() {
  const authButtons = document.getElementById("auth-buttons");
  const userPill = document.getElementById("user-info-pill");
  const userNavs = document.querySelectorAll(".user-only");
  const adminNavs = document.querySelectorAll(".admin-only");

  if (currentUser) {
    authButtons.classList.add("hidden");
    userPill.classList.remove("hidden");
    document.getElementById("user-avatar-initial").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role === "admin" ? "Railway Admin" : "Passenger";

    if (currentUser.role === "admin") {
      userNavs.forEach(el => el.classList.add("hidden"));
      adminNavs.forEach(el => el.classList.remove("hidden"));
    } else {
      userNavs.forEach(el => el.classList.remove("hidden"));
      adminNavs.forEach(el => el.classList.add("hidden"));
    }
  } else {
    authButtons.classList.remove("hidden");
    userPill.classList.add("hidden");
    userNavs.forEach(el => el.classList.add("hidden"));
    adminNavs.forEach(el => el.classList.add("hidden"));
  }
}

function quickLogin(role) {
  if (role === "admin") {
    currentUser = users.find(u => u.role === "admin");
    setStored("currentUser", currentUser);
    showToast("Logged in as Railway Administrator", "success");
    updateAuthUI();
    switchTab("admin-dashboard");
  } else {
    currentUser = users.find(u => u.role === "user");
    setStored("currentUser", currentUser);
    showToast(`Logged in as Passenger (${currentUser.name})`, "success");
    updateAuthUI();
    switchTab("train-search");
  }
}

function resetToSampleData() {
  if (confirm("Reset Railway Reservation Database back to default state?")) {
    localStorage.removeItem("rail_exp4_zoneFares");
    localStorage.removeItem("rail_exp4_trains");
    localStorage.removeItem("rail_exp4_users");
    localStorage.removeItem("rail_exp4_tickets");
    localStorage.removeItem("rail_exp4_payments");
    localStorage.removeItem("rail_exp4_currentUser");

    zoneFares = DEFAULT_ZONE_FARES;
    trains = DEFAULT_TRAINS;
    users = DEFAULT_USERS;
    tickets = DEFAULT_TICKETS;
    adminPayments = DEFAULT_ADMIN_PAYMENTS;
    currentUser = users[0];

    setStored("zoneFares", zoneFares);
    setStored("trains", trains);
    setStored("users", users);
    setStored("tickets", tickets);
    setStored("payments", adminPayments);
    setStored("currentUser", currentUser);

    showToast("Railway system reset to sample data!", "success");
    updateAuthUI();
    renderTrains();
  }
}

// ==========================================
// 6. TRAIN SEARCH & AVAILABILITY ENGINE
// ==========================================
function initSearch() {
  const today = new Date("2026-10-23");
  const travelDate = new Date(today);
  travelDate.setDate(travelDate.getDate() + 5);
  document.getElementById("search-journey-date").value = travelDate.toISOString().split("T")[0];

  document.getElementById("train-search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    renderTrains();
    showToast("Found train schedules for selected sector!", "success");
  });
}

function renderTrains() {
  const container = document.getElementById("trains-container");
  const origin = document.getElementById("search-origin").value;
  const dest = document.getElementById("search-dest").value;
  const chosenClass = document.getElementById("search-class").value;
  const jDate = document.getElementById("search-journey-date").value;

  const originEl = document.getElementById("search-origin");
  const destEl = document.getElementById("search-dest");
  const origText = originEl.options[originEl.selectedIndex].text;
  const destText = destEl.options[destEl.selectedIndex].text;

  document.getElementById("train-results-subtitle").textContent =
    `Showing trains between ${origText} and ${destText} for journey on ${jDate}.`;

  const filtered = trains.filter(t => {
    const matchRoute = (t.origin === origin && t.destination === dest) ||
                       (origin === "MAS" && dest === "SBC" && t.origin === "MAS" && t.destination === "SBC") ||
                       (origin === dest ? false : true); // allow flexible demo searching
    const matchClass = (chosenClass === "ALL" || (t.classes && t.classes[chosenClass]));
    return matchClass;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="background: #fff; border: 1px dashed #cbd5e1; border-radius: 12px; padding: 3rem; text-align: center;">
        <span style="font-size: 2.5rem;">🚆</span>
        <h4 style="margin-top: 0.5rem; color: #475569;">No trains found for this route or class filter</h4>
        <p style="font-size: 0.85rem; color: #94a3b8;">Try searching between Chennai Central (MAS) and KSR Bengaluru (SBC).</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(t => {
    const classEntries = Object.keys(t.classes || {});

    return `
      <div class="train-card">
        <div class="train-header-row">
          <div class="train-title-box">
            <h4>#${escapeHTML(t.trainNumber)} &bull; ${escapeHTML(t.name)}</h4>
            <span class="train-zone-tag">${escapeHTML(t.zone)} &bull; Runs All 7 Days</span>
          </div>
          <div>
            <span class="badge badge-accent">⚡ Superfast Express</span>
          </div>
        </div>

        <div class="train-route-timeline">
          <div class="station-point">
            <span class="time">${t.depTime}</span>
            <span class="code">${escapeHTML(t.origin)}</span>
            <span class="name">${escapeHTML(t.originName)}</span>
          </div>
          <div class="via-info">
            <span class="badge badge-info">🕒 ${t.duration}</span>
            <div class="via-text"><strong>Via:</strong> ${escapeHTML(t.via)}</div>
          </div>
          <div class="station-point">
            <span class="time">${t.arrTime}</span>
            <span class="code">${escapeHTML(t.destination)}</span>
            <span class="name">${escapeHTML(t.destName)}</span>
          </div>
        </div>

        <div>
          <span style="font-size: 0.8rem; font-weight: 600; color: #64748b; margin-bottom: 0.4rem; display: block;">
            Select Class to Reserve Seats:
          </span>
          <div class="classes-grid">
            ${classEntries.map(cls => {
              const cData = t.classes[cls];
              const isAvail = cData.status.startsWith("AVAILABLE");
              const isRAC = cData.status.startsWith("RAC");
              const availClass = isAvail ? 'avail' : isRAC ? 'rac' : 'wl';

              return `
                <div class="class-card" onclick="openTrainBookingModal('${t.id}', '${cls}')">
                  <span class="class-code">${cls}</span>
                  <span class="class-fare">₹${cData.fare}</span>
                  <span class="class-avail ${availClass}">${cData.status}</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================
// 7. BOOKING & PAYMENT DISPATCH TO ADMIN
// ==========================================
function openTrainBookingModal(trainId, classType) {
  if (!currentUser) {
    showToast("Please log in with valid credentials to reserve tickets", "warning");
    openModal("modal-login");
    return;
  }

  const train = trains.find(t => t.id === trainId);
  if (!train || !train.classes[classType]) return;

  activeBookingContext = { train, classType };
  const cData = train.classes[classType];
  const jDate = document.getElementById("search-journey-date").value;

  document.getElementById("book-train-id").value = train.id;
  document.getElementById("book-chosen-class").value = classType;

  document.getElementById("modal-train-title").textContent = `Book Ticket: #${train.trainNumber} - ${train.name}`;
  document.getElementById("modal-train-subtitle").textContent = `${train.originName} (${train.origin}) → ${train.destName} (${train.destination}) • Class: ${classType}`;

  document.getElementById("modal-booking-summary").innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
      <div>
        <strong>Class ${classType}</strong> &bull; Quota Status: <span style="color: #15803d; font-weight: 700;">${cData.status}</span><br>
        <span style="font-size: 0.82rem; color: #64748b;">Journey Date: ${jDate} &bull; Departure: ${train.depTime}</span>
      </div>
      <div style="text-align: right;">
        <span style="font-size: 0.8rem; color: #64748b;">Fare per Passenger:</span><br>
        <span style="font-size: 1.4rem; font-weight: 700; color: #ea580c;">₹${cData.fare}</span>
      </div>
    </div>
  `;

  if (currentUser) {
    document.getElementById("pass-name").value = currentUser.name || "";
    document.getElementById("pass-contact-email").value = currentUser.email || "";
    document.getElementById("pass-contact-phone").value = currentUser.phone || "";
  }

  openModal("modal-book-train");
}

document.getElementById("train-passenger-booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) {
    showToast("Please login as passenger first", "warning");
    openModal("modal-login");
    return;
  }

  if (!activeBookingContext) return;

  const train = activeBookingContext.train;
  const classType = activeBookingContext.classType;
  const cData = train.classes[classType];

  const passName = document.getElementById("pass-name").value.trim();
  const passAge = document.getElementById("pass-age").value;
  const passGender = document.getElementById("pass-gender").value;
  const passBerth = document.getElementById("pass-berth").value;
  const email = document.getElementById("pass-contact-email").value.trim();
  const phone = document.getElementById("pass-contact-phone").value.trim();
  const payMode = document.querySelector('input[name="rail-pay-mode"]:checked').value;
  const jDate = document.getElementById("search-journey-date").value;

  // Generate 10-digit unique PNR
  const pnr = Math.floor(1000000000 + Math.random() * 9000000000).toString();
  const coachCode = classType === "1A" ? "H1" : classType === "2A" ? "A1" : classType === "3A" ? "B1" : classType === "CC" ? "C1" : "S1";
  const seatNo = Math.floor(1 + Math.random() * 64);
  const pnrStatus = `CONFIRMED (CNF - Coach ${coachCode} / Berth ${seatNo} - ${passBerth})`;

  const newTicket = {
    pnr,
    userEmail: email,
    trainNumber: train.trainNumber,
    trainName: train.name,
    origin: `${train.origin} (${train.originName})`,
    destination: `${train.destination} (${train.destName})`,
    journeyDate: jDate,
    departureTime: train.depTime,
    classType,
    passengers: [
      { name: passName, age: passAge, gender: passGender, berth: `${passBerth} (Coach ${coachCode}/${seatNo})` }
    ],
    totalFare: cData.fare,
    paymentMode: payMode,
    bookingDate: "2026-10-23",
    pnrStatus,
    rawStatus: "CNF"
  };

  // Requirement: Keep payment details and send them to System Admin
  const adminPaymentLog = {
    txnId: "TXN-RAIL-" + Math.floor(1000 + Math.random() * 9000),
    pnr,
    passengerEmail: email,
    paymentMode: payMode,
    totalFare: cData.fare,
    dateTime: new Date().toISOString().replace("T", " ").substring(0, 19),
    status: payMode.startsWith("Online") ? "Captured Online & Dispatched to Railway Board" : "Pending PRS Counter Collection"
  };

  tickets.unshift(newTicket);
  adminPayments.unshift(adminPaymentLog);

  // Decrement quota
  cData.booked++;
  const left = Math.max(0, cData.quota - cData.booked);
  cData.status = left > 0 ? `AVAILABLE-${left}` : "RAC-1";

  setStored("trains", trains);
  setStored("tickets", tickets);
  setStored("payments", adminPayments);

  closeModal("modal-book-train");
  showToast(`Ticket Reserved Successfully! PNR: ${pnr}`, "success");

  renderTrains();
  switchTab("my-bookings");
});

// ==========================================
// 8. PNR STATUS ENQUIRY (CONFIRMED / RAC / WL)
// ==========================================
document.getElementById("pnr-search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const pnrQuery = document.getElementById("pnr-input").value.trim();
  const resultCard = document.getElementById("pnr-result-box");

  const ticket = tickets.find(t => t.pnr === pnrQuery);
  resultCard.classList.remove("hidden");

  if (!ticket) {
    resultCard.innerHTML = `
      <div style="text-align: center; color: #ef4444; padding: 1rem;">
        <span style="font-size: 2rem;">❌</span>
        <h4>PNR Not Found in Railway Database</h4>
        <p style="font-size: 0.85rem; color: #64748b;">Please verify the 10-digit number. Active sample PNR: <code>4829103847</code></p>
      </div>
    `;
    return;
  }

  const isCancelled = ticket.rawStatus === "CAN";
  const badgeClass = isCancelled ? "badge-danger" : ticket.rawStatus === "CNF" ? "badge-success" : "badge-warning";

  resultCard.innerHTML = `
    <div style="border-bottom: 1px solid #cbd5e1; padding-bottom: 0.75rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <span style="font-size: 0.75rem; color: #64748b;">PNR NUMBER</span><br>
        <strong style="font-size: 1.35rem; color: #1e3a8a;">${ticket.pnr}</strong>
      </div>
      <div>
        <span class="badge ${badgeClass}" style="font-size: 0.85rem; padding: 0.35rem 0.75rem;">
          ${ticket.pnrStatus}
        </span>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; font-size: 0.9rem;">
      <div><strong>Train:</strong> #${escapeHTML(ticket.trainNumber)} - ${escapeHTML(ticket.trainName)}</div>
      <div><strong>Class:</strong> ${ticket.classType}</div>
      <div><strong>From:</strong> ${escapeHTML(ticket.origin)}</div>
      <div><strong>To:</strong> ${escapeHTML(ticket.destination)}</div>
      <div><strong>Journey Date:</strong> ${ticket.journeyDate} (${ticket.departureTime})</div>
      <div><strong>Total Fare:</strong> ₹${ticket.totalFare} (${ticket.paymentMode})</div>
    </div>

    <div style="margin-top: 1rem; padding-top: 0.75rem; border-top: 1px dashed #cbd5e1;">
      <h5 style="margin-bottom: 0.35rem;">Passenger Booking Status:</h5>
      ${ticket.passengers.map((p, i) => `
        <div style="font-size: 0.85rem; color: #334155;">
          ${i + 1}. <strong>${escapeHTML(p.name)}</strong> (${p.age}y, ${p.gender}) &bull; Booking Status: <strong>${escapeHTML(p.berth)}</strong>
        </div>
      `).join("")}
    </div>
  `;
});

// ==========================================
// 9. CANCELLATION & REFUND RULE CALCULATION
// ==========================================
function calculateRefundDetails(ticket) {
  const simulatedToday = new Date("2026-10-23T09:00:00");
  const journey = new Date(`${ticket.journeyDate}T${ticket.departureTime || '06:00:00'}`);
  const diffHours = (journey - simulatedToday) / (1000 * 60 * 60);

  let refundPct = 0;
  let ruleText = "";

  if (diffHours >= 48) {
    refundPct = 90;
    ruleText = "More than 48 Hours before departure (Flat Clerkage deducted)";
  } else if (diffHours >= 12) {
    refundPct = 75;
    ruleText = "Between 12 to 48 Hours before departure (25% base fare deduction)";
  } else if (diffHours >= 4) {
    refundPct = 50;
    ruleText = "Between 4 to 12 Hours before departure (50% base fare deduction)";
  } else {
    refundPct = 0;
    ruleText = "Less than 4 Hours before departure (Chart Prepared - No Refund)";
  }

  const refundableAmount = Math.round((ticket.totalFare * refundPct) / 100);
  const clerkage = ticket.totalFare - refundableAmount;

  return { diffHours, refundPct, refundableAmount, clerkage, ruleText };
}

document.getElementById("ticket-cancellation-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const pnr = document.getElementById("cancel-pnr-input").value.trim();
  const quoteBox = document.getElementById("cancellation-quote-box");

  const ticket = tickets.find(t => t.pnr === pnr);
  quoteBox.classList.remove("hidden");

  if (!ticket) {
    quoteBox.innerHTML = `<span style="color: #ef4444;">No ticket found for PNR: ${escapeHTML(pnr)}. Please check your booking.</span>`;
    return;
  }

  if (ticket.rawStatus === "CAN") {
    quoteBox.innerHTML = `<span style="color: #ef4444;">Ticket PNR ${ticket.pnr} is already cancelled and refunded.</span>`;
    return;
  }

  const refund = calculateRefundDetails(ticket);

  quoteBox.innerHTML = `
    <div>
      <h4 style="color: #b91c1c; margin-bottom: 0.35rem;">Cancellation Breakdown for PNR ${ticket.pnr}</h4>
      <p style="font-size: 0.85rem; color: #475569;">${refund.ruleText}</p>
      
      <div style="margin: 0.75rem 0; font-size: 0.9rem;">
        <div>Original Fare: <strong>₹${ticket.totalFare}</strong></div>
        <div>Applicable Refund %: <strong style="color: #15803d;">${refund.refundPct}%</strong></div>
        <div>Railway Clerkage Fee: <strong>₹${refund.clerkage}</strong></div>
        <div style="font-size: 1.1rem; color: #15803d; margin-top: 0.25rem;">
          Total Refundable Amount: <strong>₹${refund.refundableAmount}</strong>
        </div>
      </div>

      <button class="btn btn-danger btn-sm" onclick="confirmExecuteCancellation('${ticket.pnr}', ${refund.refundableAmount})">
        Confirm Cancellation & Credit ₹${refund.refundableAmount}
      </button>
    </div>
  `;
});

function confirmExecuteCancellation(pnr, refundAmount) {
  const ticket = tickets.find(t => t.pnr === pnr);
  if (!ticket) return;

  ticket.rawStatus = "CAN";
  ticket.pnrStatus = `CANCELLED (Refunded ₹${refundAmount} via ${ticket.paymentMode})`;

  setStored("tickets", tickets);

  // Send refund record to admin log
  adminPayments.unshift({
    txnId: "TXN-REFUND-" + Math.floor(1000 + Math.random() * 9000),
    pnr: ticket.pnr,
    passengerEmail: ticket.userEmail,
    paymentMode: `Refund to ${ticket.paymentMode}`,
    totalFare: refundAmount,
    dateTime: new Date().toISOString().replace("T", " ").substring(0, 19),
    status: `Refund Passed by Admin to Passenger (${ticket.pnr})`
  });

  setStored("payments", adminPayments);

  showToast(`Ticket PNR ${ticket.pnr} successfully cancelled! Refund of ₹${refundAmount} simulated.`, "success");
  document.getElementById("cancellation-quote-box").classList.add("hidden");
  document.getElementById("ticket-cancellation-form").reset();

  renderUserTickets();
}

// ==========================================
// 10. MY BOOKINGS & PRINT E-TICKET
// ==========================================
function renderUserTickets() {
  if (!currentUser) return;
  const tbody = document.getElementById("user-tickets-tbody");
  const myTickets = tickets.filter(t => t.userEmail.toLowerCase() === currentUser.email.toLowerCase());

  if (myTickets.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 2rem; color: #94a3b8;">No train tickets booked yet. Use the search tab to find trains!</td></tr>`;
    return;
  }

  tbody.innerHTML = myTickets.map(t => {
    const isCancelled = t.rawStatus === "CAN";
    const badgeClass = isCancelled ? "badge-danger" : "badge-success";

    return `
      <tr>
        <td><code>${escapeHTML(t.pnr)}</code></td>
        <td><strong>#${escapeHTML(t.trainNumber)}</strong><br>${escapeHTML(t.trainName)}</td>
        <td>${escapeHTML(t.origin)} &rarr; ${escapeHTML(t.destination)}</td>
        <td>${t.journeyDate} (${t.classType})</td>
        <td>${t.passengers.map(p => escapeHTML(p.name)).join(", ")}</td>
        <td><strong>₹${t.totalFare}</strong></td>
        <td><span class="badge ${badgeClass}">${t.rawStatus === 'CAN' ? 'Cancelled' : 'CNF'}</span></td>
        <td>
          <div style="display: flex; gap: 0.35rem;">
            <button class="btn btn-outline btn-sm" onclick="viewPrintableRailTicket('${t.pnr}')">Print E-Ticket</button>
            ${
              !isCancelled
                ? `<button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="quickCancelFromTable('${t.pnr}')">Cancel</button>`
                : ''
            }
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function quickCancelFromTable(pnr) {
  switchTab("cancel-ticket");
  document.getElementById("cancel-pnr-input").value = pnr;
  document.getElementById("ticket-cancellation-form").dispatchEvent(new Event("submit"));
}

function viewPrintableRailTicket(pnr) {
  const t = tickets.find(item => item.pnr === pnr);
  if (!t) return;

  const content = document.getElementById("rail-ticket-printable-content");
  content.innerHTML = `
    <div style="border: 2px solid #1e3a8a; padding: 1.5rem; border-radius: 8px; background: #ffffff;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #1e3a8a; padding-bottom: 0.75rem; margin-bottom: 1rem;">
        <div>
          <h2 style="font-family: var(--font-heading); color: #1e3a8a; margin: 0;">🇮🇳 Electronic Reservation Slip (ERS)</h2>
          <span style="font-size: 0.8rem; color: #64748b;">Indian Railways Passenger Boarding Ticket</span>
        </div>
        <div style="text-align: right;">
          <span style="font-size: 0.75rem; color: #64748b;">PNR NUMBER</span><br>
          <strong style="font-size: 1.4rem; color: #ea580c;">${t.pnr}</strong>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; font-size: 0.9rem;">
        <div><strong>Train:</strong> #${escapeHTML(t.trainNumber)} / ${escapeHTML(t.trainName)}</div>
        <div><strong>Class:</strong> ${t.classType}</div>
        <div><strong>From:</strong> ${escapeHTML(t.origin)}</div>
        <div><strong>To:</strong> ${escapeHTML(t.destination)}</div>
        <div><strong>Date of Journey:</strong> ${t.journeyDate} &bull; ${t.departureTime}</div>
        <div><strong>Booking Status:</strong> <span style="color: #15803d; font-weight: 700;">${t.pnrStatus}</span></div>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 0.85rem; border-radius: 6px; margin-bottom: 1rem;">
        <h5 style="margin-bottom: 0.35rem;">Passenger Details:</h5>
        ${t.passengers.map((p, i) => `
          <div>${i + 1}. <strong>${escapeHTML(p.name)}</strong> (${p.age} Yrs, ${p.gender}) &bull; Allocation: <strong>${escapeHTML(p.berth)}</strong></div>
        `).join("")}
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; background: #eff6ff; padding: 0.75rem; border-radius: 6px;">
        <span>Payment: <strong>${t.paymentMode}</strong></span>
        <span>Ticket Fare: <strong style="font-size: 1.25rem; color: #1e3a8a;">₹${t.totalFare}</strong></span>
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.25rem;">
        <button class="btn btn-outline" onclick="closeModal('modal-rail-ticket-view')">Close</button>
        <button class="btn btn-primary" onclick="window.print()">🖨️ Print Ticket</button>
      </div>
    </div>
  `;

  openModal("modal-rail-ticket-view");
}

// ==========================================
// 11. ADMIN DASHBOARD & ZONE FARES
// ==========================================
function renderAdminDashboard() {
  renderAdminTrains();
  renderAdminFares();
  renderAdminPayments();
}

function renderAdminTrains() {
  const tbody = document.getElementById("admin-trains-tbody");
  tbody.innerHTML = trains.map(t => {
    const classList = Object.keys(t.classes).map(c => `${c} (${t.classes[c].status})`).join(", ");

    return `
      <tr>
        <td><code>${escapeHTML(t.trainNumber)}</code></td>
        <td><strong>${escapeHTML(t.name)}</strong></td>
        <td><span class="badge badge-info">${escapeHTML(t.zone)}</span></td>
        <td>${escapeHTML(t.origin)} &rarr; ${escapeHTML(t.destination)}<br><span style="font-size: 0.72rem; color: #64748b;">Via: ${escapeHTML(t.via)}</span></td>
        <td>${t.depTime} &rarr; ${t.arrTime}</td>
        <td><span style="font-size: 0.8rem;">${classList}</span></td>
        <td>
          <button class="btn btn-outline btn-sm" onclick="adminDeleteTrain('${t.id}')" style="color: #ef4444;">Delete</button>
        </td>
      </tr>
    `;
  }).join("");
}

function renderAdminFares() {
  const tbody = document.getElementById("admin-fares-tbody");
  tbody.innerHTML = zoneFares.map(z => `
    <tr>
      <td><strong>${escapeHTML(z.zone)}</strong></td>
      <td>₹${z.c1A}</td>
      <td>₹${z.c2A}</td>
      <td>₹${z.c3A}</td>
      <td>₹${z.cSL}</td>
      <td>₹${z.cCC}</td>
    </tr>
  `).join("");
}

function renderAdminPayments() {
  const tbody = document.getElementById("admin-payments-tbody");
  tbody.innerHTML = adminPayments.map(p => `
    <tr>
      <td><code>${escapeHTML(p.txnId)}</code></td>
      <td><strong>${escapeHTML(p.pnr)}</strong></td>
      <td>${escapeHTML(p.passengerEmail)}</td>
      <td>${escapeHTML(p.paymentMode)}</td>
      <td><strong style="color: #1e3a8a;">₹${p.totalFare}</strong></td>
      <td>${p.dateTime}</td>
      <td><span class="badge badge-success">${escapeHTML(p.status)}</span></td>
    </tr>
  `).join("");
}

document.getElementById("btn-admin-add-train").addEventListener("click", () => openModal("modal-admin-train-form"));

document.getElementById("form-save-train").addEventListener("submit", (e) => {
  e.preventDefault();
  const trNo = document.getElementById("tr-in-no").value.trim();
  const name = document.getElementById("tr-in-name").value.trim();
  const zone = document.getElementById("tr-in-zone").value;
  const origin = document.getElementById("tr-in-origin").value.trim().toUpperCase();
  const dest = document.getElementById("tr-in-dest").value.trim().toUpperCase();
  const via = document.getElementById("tr-in-via").value.trim();
  const depTime = document.getElementById("tr-in-deptime").value;
  const arrTime = document.getElementById("tr-in-arrtime").value;

  const q1A = parseInt(document.getElementById("tr-in-1a").value) || 0;
  const q2A = parseInt(document.getElementById("tr-in-2a").value) || 0;
  const q3A = parseInt(document.getElementById("tr-in-3a").value) || 0;
  const qSL = parseInt(document.getElementById("tr-in-sl").value) || 0;
  const qCC = parseInt(document.getElementById("tr-in-cc").value) || 0;

  const newTrain = {
    id: "TR-" + trNo,
    trainNumber: trNo,
    name,
    zone,
    origin,
    originName: origin,
    destination: dest,
    destName: dest,
    via,
    depTime,
    arrTime,
    duration: "6h 00m",
    classes: {
      "1A": { fare: 2150, quota: q1A, booked: 0, status: `AVAILABLE-${q1A}` },
      "2A": { fare: 1350, quota: q2A, booked: 0, status: `AVAILABLE-${q2A}` },
      "3A": { fare: 950, quota: q3A, booked: 0, status: `AVAILABLE-${q3A}` },
      "SL": { fare: 360, quota: qSL, booked: 0, status: `AVAILABLE-${qSL}` },
      "CC": { fare: 680, quota: qCC, booked: 0, status: `AVAILABLE-${qCC}` }
    }
  };

  trains.unshift(newTrain);
  setStored("trains", trains);

  closeModal("modal-admin-train-form");
  showToast(`New train #${trNo} added to railway master!`, "success");
  renderAdminTrains();
  renderTrains();
});

function adminDeleteTrain(trainId) {
  if (confirm("Remove this train from active timetables?")) {
    trains = trains.filter(t => t.id !== trainId);
    setStored("trains", trains);
    showToast("Train removed.", "info");
    renderAdminTrains();
    renderTrains();
  }
}

// ==========================================
// 12. AUTH FORMS
// ==========================================
document.getElementById("form-login").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const pass = document.getElementById("login-pass").value;

  const found = users.find(u => u.email.toLowerCase() === email && u.password === pass);
  if (!found) {
    showToast("Invalid email or password! Please check demo credentials.", "danger");
    return;
  }

  currentUser = found;
  setStored("currentUser", currentUser);
  closeModal("modal-login");
  showToast(`Welcome back, ${currentUser.name}!`, "success");
  updateAuthUI();

  if (currentUser.role === "admin") switchTab("admin-dashboard");
  else switchTab("train-search");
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

  const newUser = { email, password, role: "user", name, phone };
  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast(`Registration successful! Welcome, ${name}.`, "success");
  updateAuthUI();
  switchTab("train-search");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  setStored("currentUser", null);
  updateAuthUI();
  showToast("Logged out successfully.", "info");
  switchTab("train-search");
});

document.getElementById("btn-show-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-show-register").addEventListener("click", () => openModal("modal-register"));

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
  initSearch();
  updateAuthUI();
  renderTrains();
});
