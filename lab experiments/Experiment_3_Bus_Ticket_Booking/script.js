/**
 * Experiment 3: ExpressRide Online Bus Ticket Booking System
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: Interactive Seat Layout Matrix, Report Generation, News, Comments & Full CRUD
 */

// ==========================================
// 1. DEFAULT SEED DATA
// ==========================================
const DEFAULT_CATEGORIES = [
  {
    id: "CAT-VOLVO",
    name: "Volvo B11R Multi-Axle",
    type: "Semi-Sleeper",
    description: "Ultra-luxury air suspension coach with reclining ergonomic leather seats, personal USB charging ports, and Wi-Fi."
  },
  {
    id: "CAT-SLEEPER",
    name: "Scania AC Sleeper Coach (2+1)",
    type: "Sleeper",
    description: "Private single and double spacious sleeper berths with sanitized blankets, curtains, and reading lamps."
  },
  {
    id: "CAT-BHARATBENZ",
    name: "BharatBenz AC Executive Seater",
    type: "Seater",
    description: "Economical and punctual daytime express coach with panoramic windows and dual LCD entertainment screens."
  }
];

const DEFAULT_BUSES = [
  {
    id: "BUS-101",
    busNumber: "TN-01-EXP-9001",
    name: "ExpressRide Night Rider (Volvo)",
    category: "Volvo B11R Multi-Axle",
    origin: "Chennai",
    destination: "Bangalore",
    depTime: "21:30",
    arrTime: "05:30",
    duration: "8h 00m",
    fare: 850,
    totalSeats: 32,
    availableSeats: 26,
    bookedSeats: ["1A", "1B", "3C", "4D", "6A", "7B"],
    amenities: "AC, Semi-Sleeper, USB Charging, Water Bottle, Blanket",
    rating: 4.8
  },
  {
    id: "BUS-102",
    busNumber: "KA-05-EXP-3210",
    name: "Royal Horizon Grand Sleeper",
    category: "Scania AC Sleeper Coach (2+1)",
    origin: "Chennai",
    destination: "Bangalore",
    depTime: "22:45",
    arrTime: "06:15",
    duration: "7h 30m",
    fare: 1150,
    totalSeats: 30,
    availableSeats: 22,
    bookedSeats: ["L1", "L2", "U1", "U2", "L5", "L6", "U7", "U8"],
    amenities: "AC Sleeper, Clean Linens, Live GPS, Charging Port",
    rating: 4.9
  },
  {
    id: "BUS-103",
    busNumber: "TN-02-EXP-4402",
    name: "ExpressRide City Express Seater",
    category: "BharatBenz AC Executive Seater",
    origin: "Chennai",
    destination: "Bangalore",
    depTime: "06:00",
    arrTime: "13:30",
    duration: "7h 30m",
    fare: 599,
    totalSeats: 40,
    availableSeats: 34,
    bookedSeats: ["2A", "2B", "5C", "5D", "8A", "8B"],
    amenities: "AC Push-Back, Movie Entertainment, Snacks Halts",
    rating: 4.4
  },
  {
    id: "BUS-104",
    busNumber: "TS-09-EXP-1100",
    name: "Deccan Express Sleeper (AC)",
    category: "Scania AC Sleeper Coach (2+1)",
    origin: "Chennai",
    destination: "Hyderabad",
    depTime: "19:00",
    arrTime: "07:30",
    duration: "12h 30m",
    fare: 1450,
    totalSeats: 30,
    availableSeats: 25,
    bookedSeats: ["L3", "U3", "L4", "U4", "L9"],
    amenities: "Individual Berths, Blankets, Mineral Water, GPS Tracking",
    rating: 4.7
  },
  {
    id: "BUS-105",
    busNumber: "TN-38-EXP-7721",
    name: "Kongu Highway Cruiser (Volvo)",
    category: "Volvo B11R Multi-Axle",
    origin: "Chennai",
    destination: "Coimbatore",
    depTime: "22:00",
    arrTime: "06:00",
    duration: "8h 00m",
    fare: 920,
    totalSeats: 36,
    availableSeats: 30,
    bookedSeats: ["1A", "1B", "2C", "2D", "5A", "5B"],
    amenities: "AC Semi-Sleeper, Reclining Seats, Reading Light",
    rating: 4.6
  }
];

const DEFAULT_USERS = [
  {
    email: "passenger@bus.com",
    password: "pass123",
    role: "user",
    name: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    registeredDate: "2026-09-15",
    status: "Active"
  },
  {
    email: "admin@bus.com",
    password: "admin123",
    role: "admin",
    name: "R. Krishnan (Operations Director)",
    phone: "+91 44 2470 5000",
    registeredDate: "2026-01-01",
    status: "Active"
  }
];

const DEFAULT_TICKETS = [
  {
    id: "TKT-8801",
    userEmail: "passenger@bus.com",
    busId: "BUS-101",
    busName: "ExpressRide Night Rider (Volvo)",
    route: "Chennai → Bangalore",
    journeyDate: "2026-11-05",
    journeyTime: "21:30",
    seats: ["2A", "2B"],
    passengerName: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    boardingPoint: "Koyambedu Omni Bus Stand",
    totalFare: 1700,
    paymentMethod: "UPI (Simulated)",
    status: "Confirmed"
  }
];

const DEFAULT_NEWS = [
  {
    id: "N101",
    title: "Diwali Special Buses Schedule Announced",
    tag: "Festival Special",
    date: "2026-10-20",
    body: "ExpressRide has added 45 additional Volvo Multi-Axle and Sleeper coaches between Chennai, Bangalore, and Madurai for peak holiday travel."
  },
  {
    id: "N102",
    title: "New Electric AC Luxury Coaches Inducted",
    tag: "Safety Notice",
    date: "2026-10-14",
    body: "We have inducted 10 zero-emission electric luxury coaches on the Chennai-Bangalore expressway with ultra-quiet cabins."
  }
];

const DEFAULT_COMMENTS = [
  {
    id: "C101",
    busId: "BUS-101",
    busName: "ExpressRide Night Rider (Volvo)",
    author: "K. Karthik",
    rating: 5,
    date: "2026-10-18",
    comment: "Excellent on-time departure from Koyambedu. Clean blankets and smooth ride without sudden braking."
  },
  {
    id: "C102",
    busId: "BUS-102",
    busName: "Royal Horizon Grand Sleeper",
    author: "Meera Subramanian",
    rating: 5,
    date: "2026-10-15",
    comment: "Very spacious sleeper berth. Loved the privacy curtains and the phone charging port worked flawlessly."
  }
];

// ==========================================
// 2. STORAGE SYSTEM
// ==========================================
function getStored(key, fallback) {
  const d = localStorage.getItem(`bus_exp3_${key}`);
  return d ? JSON.parse(d) : fallback;
}

function setStored(key, val) {
  localStorage.setItem(`bus_exp3_${key}`, JSON.stringify(val));
}

let categories = getStored("categories", DEFAULT_CATEGORIES);
let buses = getStored("buses", DEFAULT_BUSES);
let users = getStored("users", DEFAULT_USERS);
let tickets = getStored("tickets", DEFAULT_TICKETS);
let news = getStored("news", DEFAULT_NEWS);
let comments = getStored("comments", DEFAULT_COMMENTS);

let currentUser = getStored("currentUser", users[0]); // default passenger
let activeBusBooking = null; // currently opened bus for seat selection
let selectedSeats = []; // seats chosen in interactive modal

// ==========================================
// 3. TOAST & NOTIFICATIONS
// ==========================================
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #10b981";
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

  document.querySelectorAll(".subtab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".subtab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".admin-subview").forEach(v => v.classList.remove("active"));
      btn.classList.add("active");
      const sub = document.getElementById(btn.getAttribute("data-sub"));
      if (sub) sub.classList.add("active");
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("active", item.getAttribute("data-tab") === tabId);
  });

  document.querySelectorAll(".page-view").forEach(view => {
    view.classList.toggle("active", view.id === `tab-${tabId}`);
  });

  if (tabId === "search") renderBuses();
  else if (tabId === "news") renderNews();
  else if (tabId === "comments") renderComments();
  else if (tabId === "my-tickets") renderUserTickets();
  else if (tabId === "admin-panel") renderAdminPanel();
}

// ==========================================
// 5. AUTHENTICATION & DEMO LOGIN
// ==========================================
function updateAuthUI() {
  const loggedOut = document.getElementById("logged-out-box");
  const loggedIn = document.getElementById("logged-in-box");
  const userNavs = document.querySelectorAll(".user-only");
  const adminNavs = document.querySelectorAll(".admin-only");

  if (currentUser) {
    loggedOut.classList.add("hidden");
    loggedIn.classList.remove("hidden");
    document.getElementById("avatar-char").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("display-user-name").textContent = currentUser.name;
    document.getElementById("display-user-role").textContent = currentUser.role === "admin" ? "Bus Admin" : "Passenger";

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
    showToast("Logged in as ExpressRide Administrator", "success");
    updateAuthUI();
    switchTab("admin-panel");
  } else {
    currentUser = users.find(u => u.role === "user");
    setStored("currentUser", currentUser);
    showToast(`Logged in as Passenger (${currentUser.name})`, "success");
    updateAuthUI();
    switchTab("search");
  }
}

function resetToSampleData() {
  if (confirm("Reset bus ticket booking system to initial factory state?")) {
    localStorage.removeItem("bus_exp3_categories");
    localStorage.removeItem("bus_exp3_buses");
    localStorage.removeItem("bus_exp3_users");
    localStorage.removeItem("bus_exp3_tickets");
    localStorage.removeItem("bus_exp3_news");
    localStorage.removeItem("bus_exp3_comments");
    localStorage.removeItem("bus_exp3_currentUser");

    categories = DEFAULT_CATEGORIES;
    buses = DEFAULT_BUSES;
    users = DEFAULT_USERS;
    tickets = DEFAULT_TICKETS;
    news = DEFAULT_NEWS;
    comments = DEFAULT_COMMENTS;
    currentUser = users[0];

    setStored("categories", categories);
    setStored("buses", buses);
    setStored("users", users);
    setStored("tickets", tickets);
    setStored("news", news);
    setStored("comments", comments);
    setStored("currentUser", currentUser);

    showToast("Bus system restored to default data!", "success");
    updateAuthUI();
    populateCategoryDropdowns();
    renderBuses();
    renderNews();
    renderComments();
  }
}

// ==========================================
// 6. CATEGORIES & BUS SEARCH
// ==========================================
function populateCategoryDropdowns() {
  const filterSelect = document.getElementById("search-category");
  filterSelect.innerHTML = `<option value="all">All Categories</option>` +
    categories.map(c => `<option value="${escapeHTML(c.name)}">${escapeHTML(c.name)}</option>`).join("");

  const busFormSelect = document.getElementById("bus-in-category");
  if (busFormSelect) {
    busFormSelect.innerHTML = categories.map(c => `<option value="${escapeHTML(c.name)}">${escapeHTML(c.name)}</option>`).join("");
  }
}

function initSearchForm() {
  const today = new Date("2026-10-23");
  const travelDate = new Date(today);
  travelDate.setDate(travelDate.getDate() + 3);
  document.getElementById("search-date").value = travelDate.toISOString().split("T")[0];

  document.getElementById("bus-search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    renderBuses();
    showToast("Updated bus schedules for selected route!", "success");
  });
}

function renderBuses() {
  const container = document.getElementById("bus-results-container");
  const from = document.getElementById("search-from").value;
  const to = document.getElementById("search-to").value;
  const cat = document.getElementById("search-category").value;
  const date = document.getElementById("search-date").value;

  document.getElementById("search-route-summary").textContent =
    `Showing scheduled buses from ${from} to ${to} on ${date}.`;

  const filtered = buses.filter(b => {
    const matchRoute = b.origin.toLowerCase() === from.toLowerCase() && b.destination.toLowerCase() === to.toLowerCase();
    const matchCat = (cat === "all" || b.category === cat);
    return matchRoute && matchCat;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="background: #fff; border: 1px dashed #cbd5e1; border-radius: 12px; padding: 3rem; text-align: center;">
        <span style="font-size: 2.5rem;">🚌</span>
        <h4 style="margin-top: 0.5rem; color: #475569;">No direct buses found for ${escapeHTML(from)} → ${escapeHTML(to)}</h4>
        <p style="font-size: 0.85rem; color: #94a3b8;">Try searching for Chennai ⇄ Bangalore or select "All Categories".</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(b => {
    const availClass = b.availableSeats > 10 ? 'good' : b.availableSeats > 0 ? 'low' : 'full';

    return `
      <div class="bus-card">
        <div class="bus-info">
          <h4>${escapeHTML(b.name)}</h4>
          <span class="bus-cat-badge">${escapeHTML(b.category)}</span>
          <p class="bus-amenities-text">✨ ${escapeHTML(b.amenities)}</p>
          <div style="font-size: 0.8rem; color: #64748b; margin-top: 0.35rem;">
            <span>⭐ ${b.rating} / 5</span> &bull; <span>Reg: ${escapeHTML(b.busNumber)}</span>
          </div>
        </div>

        <div class="bus-schedule-timeline">
          <div class="timeline-point">
            <span class="time">${b.depTime}</span>
            <span class="city">${escapeHTML(b.origin)}</span>
          </div>
          <div class="timeline-divider">
            <span class="duration-pill">🕒 ${b.duration}</span>
            <span style="font-size: 0.75rem; color: #94a3b8;">Non-Stop Expressway</span>
          </div>
          <div class="timeline-point">
            <span class="time">${b.arrTime}</span>
            <span class="city">${escapeHTML(b.destination)}</span>
          </div>
        </div>

        <div class="bus-action-box">
          <span class="bus-fare">₹${b.fare}</span>
          <span class="bus-seats-avail ${availClass}">
            ${b.availableSeats > 0 ? `✓ ${b.availableSeats} Seats Left` : '✗ Sold Out'}
          </span>
          <button class="btn btn-primary btn-sm" onclick="openSeatSelectionModal('${b.id}')"
            ${b.availableSeats === 0 ? 'disabled' : ''}>
            Select Seats & Book
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================
// 7. INTERACTIVE SEAT SELECTION & BOOKING
// ==========================================
function openSeatSelectionModal(busId) {
  const bus = buses.find(b => b.id === busId);
  if (!bus) return;

  activeBusBooking = bus;
  selectedSeats = [];

  document.getElementById("seat-modal-bus-name").textContent = `Select Seats - ${bus.name}`;
  document.getElementById("seat-modal-bus-route").textContent = `${bus.origin} → ${bus.destination} • Dep: ${bus.depTime} • Fare: ₹${bus.fare}/seat`;
  document.getElementById("per-seat-fare-label").textContent = `₹${bus.fare}`;

  if (currentUser) {
    document.getElementById("pass-name").value = currentUser.name || "";
    document.getElementById("pass-phone").value = currentUser.phone || "";
    document.getElementById("pass-email").value = currentUser.email || "";
  }

  updateSeatMatrix();
  updateSeatCalculation();
  openModal("modal-select-seat");
}

function updateSeatMatrix() {
  const matrix = document.getElementById("interactive-seats-matrix");
  if (!activeBusBooking) return;

  // Generate 32 seats (Rows 1 to 8, Seats A, B, C, D)
  const rows = 8;
  const cols = ["A", "B", "C", "D"];
  let html = "";

  for (let r = 1; r <= rows; r++) {
    cols.forEach(col => {
      const seatNo = `${r}${col}`;
      const isBooked = activeBusBooking.bookedSeats.includes(seatNo);
      const isSelected = selectedSeats.includes(seatNo);

      let seatClass = "seat-btn";
      if (isBooked) seatClass += " booked";
      else if (isSelected) seatClass += " selected";

      html += `
        <button type="button" class="${seatClass}" 
          ${isBooked ? 'disabled' : ''} 
          onclick="toggleSeatSelection('${seatNo}')">
          ${seatNo}
        </button>
      `;
    });
  }

  matrix.innerHTML = html;
}

function toggleSeatSelection(seatNo) {
  if (!activeBusBooking) return;
  if (activeBusBooking.bookedSeats.includes(seatNo)) return;

  const idx = selectedSeats.indexOf(seatNo);
  if (idx > -1) {
    selectedSeats.splice(idx, 1);
  } else {
    if (selectedSeats.length >= 6) {
      showToast("Maximum 6 seats can be selected per booking.", "warning");
      return;
    }
    selectedSeats.push(seatNo);
  }

  updateSeatMatrix();
  updateSeatCalculation();
}

function updateSeatCalculation() {
  const seatsLabel = document.getElementById("selected-seats-label");
  const totalLabel = document.getElementById("total-fare-label");
  const payBtn = document.getElementById("btn-pay-bus-ticket");

  if (selectedSeats.length === 0) {
    seatsLabel.textContent = "None selected";
    totalLabel.textContent = "₹0";
    payBtn.disabled = true;
    payBtn.textContent = "Select Seat(s) on Left to Continue";
  } else {
    seatsLabel.textContent = selectedSeats.join(", ");
    const total = selectedSeats.length * activeBusBooking.fare;
    totalLabel.textContent = `₹${total.toLocaleString()}`;
    payBtn.disabled = false;
    payBtn.textContent = `💳 Pay ₹${total.toLocaleString()} & Confirm ${selectedSeats.length} Seat(s)`;
  }
}

document.getElementById("bus-passenger-booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) {
    showToast("Please login as passenger to complete booking", "warning");
    openModal("modal-login");
    return;
  }

  if (selectedSeats.length === 0 || !activeBusBooking) {
    showToast("Please choose at least 1 seat!", "danger");
    return;
  }

  const passName = document.getElementById("pass-name").value.trim();
  const passPhone = document.getElementById("pass-phone").value.trim();
  const passEmail = document.getElementById("pass-email").value.trim();
  const boarding = document.getElementById("pass-boarding").value;
  const payMethod = document.querySelector('input[name="bus-pay-method"]:checked').value;

  const totalFare = selectedSeats.length * activeBusBooking.fare;
  const journeyDate = document.getElementById("search-date").value;

  const newTicket = {
    id: "TKT-" + Math.floor(1000 + Math.random() * 9000),
    userEmail: passEmail,
    busId: activeBusBooking.id,
    busName: activeBusBooking.name,
    route: `${activeBusBooking.origin} → ${activeBusBooking.destination}`,
    journeyDate,
    journeyTime: activeBusBooking.depTime,
    seats: [...selectedSeats],
    passengerName: passName,
    phone: passPhone,
    boardingPoint: boarding,
    totalFare,
    paymentMethod: `${payMethod} (Simulated)`,
    status: "Confirmed"
  };

  // Update bus booked seats
  activeBusBooking.bookedSeats.push(...selectedSeats);
  activeBusBooking.availableSeats = Math.max(0, activeBusBooking.availableSeats - selectedSeats.length);

  tickets.unshift(newTicket);
  setStored("buses", buses);
  setStored("tickets", tickets);

  closeModal("modal-select-seat");
  showToast(`Booking Successful! PNR: ${newTicket.id} (${selectedSeats.join(', ')})`, "success");

  renderBuses();
  switchTab("my-tickets");
});

// ==========================================
// 8. MY TICKETS & CANCELLATION
// ==========================================
function renderUserTickets() {
  if (!currentUser) return;
  const tbody = document.getElementById("user-tickets-tbody");
  const myTickets = tickets.filter(t => t.userEmail.toLowerCase() === currentUser.email.toLowerCase());

  if (myTickets.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align: center; padding: 2rem; color: #94a3b8;">No bus tickets found. Search routes above to book your journey!</td></tr>`;
    return;
  }

  tbody.innerHTML = myTickets.map(t => `
    <tr>
      <td><code>${escapeHTML(t.id)}</code></td>
      <td><strong>${escapeHTML(t.busName)}</strong></td>
      <td>${escapeHTML(t.route)}</td>
      <td>${t.journeyDate} (${t.journeyTime})</td>
      <td><span class="badge badge-info">${t.seats.join(", ")}</span></td>
      <td>${escapeHTML(t.passengerName)}</td>
      <td><strong>₹${t.totalFare.toLocaleString()}</strong></td>
      <td><span class="badge ${t.status === 'Cancelled' ? 'badge-danger' : 'badge-success'}">${t.status}</span></td>
      <td>
        <div style="display: flex; gap: 0.35rem;">
          <button class="btn btn-outline btn-sm" onclick="viewPrintableTicket('${t.id}')">Print / View</button>
          ${
            t.status !== "Cancelled"
              ? `<button class="btn btn-outline btn-sm" style="color: #ef4444; border-color: #fca5a5;" onclick="userCancelTicket('${t.id}')">Cancel</button>`
              : ''
          }
        </div>
      </td>
    </tr>
  `).join("");
}

function userCancelTicket(ticketId) {
  const t = tickets.find(item => item.id === ticketId);
  if (!t) return;

  if (confirm(`Are you sure you want to cancel Ticket PNR ${t.id}? Full simulated refund of ₹${t.totalFare} will be credited.`)) {
    t.status = "Cancelled";

    // Release seats back to bus
    const bus = buses.find(b => b.id === t.busId);
    if (bus) {
      bus.bookedSeats = bus.bookedSeats.filter(s => !t.seats.includes(s));
      bus.availableSeats = Math.min(bus.totalSeats, bus.availableSeats + t.seats.length);
    }

    setStored("buses", buses);
    setStored("tickets", tickets);

    showToast(`Ticket ${t.id} cancelled. 100% refund of ₹${t.totalFare} simulated.`, "info");
    renderUserTickets();
    renderBuses();
  }
}

function viewPrintableTicket(ticketId) {
  const t = tickets.find(item => item.id === ticketId);
  if (!t) return;

  const content = document.getElementById("ticket-printable-content");
  content.innerHTML = `
    <div style="border: 2px dashed #059669; padding: 1.5rem; border-radius: 12px; background: #fafafa;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #059669; padding-bottom: 0.75rem; margin-bottom: 1rem;">
        <div>
          <h2 style="font-family: var(--font-heading); color: #059669; margin: 0;">🚌 ExpressRide Boarding Pass</h2>
          <span style="font-size: 0.8rem; color: #64748b;">Official E-Ticket Confirmation &bull; Status: ${t.status}</span>
        </div>
        <div style="text-align: right;">
          <strong style="font-size: 1.25rem; color: #0f172a;">PNR: ${t.id}</strong>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem;">
        <div>
          <span style="font-size: 0.75rem; color: #64748b;">PASSENGER NAME</span><br>
          <strong>${escapeHTML(t.passengerName)}</strong> (${t.phone})
        </div>
        <div>
          <span style="font-size: 0.75rem; color: #64748b;">BUS SERVICE</span><br>
          <strong>${escapeHTML(t.busName)}</strong>
        </div>
        <div>
          <span style="font-size: 0.75rem; color: #64748b;">JOURNEY ROUTE</span><br>
          <strong>${escapeHTML(t.route)}</strong>
        </div>
        <div>
          <span style="font-size: 0.75rem; color: #64748b;">DATE & TIME OF DEPARTURE</span><br>
          <strong>${t.journeyDate} at ${t.journeyTime}</strong>
        </div>
        <div>
          <span style="font-size: 0.75rem; color: #64748b;">RESERVED SEAT(S)</span><br>
          <strong style="color: #059669; font-size: 1.1rem;">${t.seats.join(", ")}</strong>
        </div>
        <div>
          <span style="font-size: 0.75rem; color: #64748b;">BOARDING POINT</span><br>
          <strong>${escapeHTML(t.boardingPoint)}</strong>
        </div>
      </div>

      <div style="background: #ecfdf5; border: 1px solid #a7f3d0; padding: 0.75rem 1rem; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
        <span>Payment Method: <strong>${t.paymentMethod}</strong></span>
        <span>Total Fare Paid: <strong style="color: #047857; font-size: 1.2rem;">₹${t.totalFare.toLocaleString()}</strong></span>
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.25rem;">
        <button class="btn btn-outline" onclick="closeModal('modal-ticket-view')">Close</button>
        <button class="btn btn-primary" onclick="window.print()">🖨️ Print Ticket</button>
      </div>
    </div>
  `;

  openModal("modal-ticket-view");
}

// ==========================================
// 9. COMMENTS & REVIEWS
// ==========================================
function renderComments() {
  const container = document.getElementById("comments-container");
  container.innerHTML = comments.map(c => `
    <div class="comment-card">
      <div class="comment-header">
        <span class="comment-author">${escapeHTML(c.author)}</span>
        <span style="color: #eab308; font-size: 0.85rem;">${"⭐".repeat(c.rating)}</span>
      </div>
      <span class="comment-bus">🚌 ${escapeHTML(c.busName)}</span>
      <p style="font-size: 0.88rem; color: #475569; margin-top: 0.5rem;">"${escapeHTML(c.comment)}"</p>
      <span style="font-size: 0.72rem; color: #94a3b8; display: block; margin-top: 0.5rem;">Posted on ${c.date}</span>
    </div>
  `).join("");
}

document.getElementById("btn-add-comment").addEventListener("click", () => {
  const select = document.getElementById("comm-bus-select");
  select.innerHTML = buses.map(b => `<option value="${b.id}">${escapeHTML(b.name)} (${escapeHTML(b.origin)} → ${escapeHTML(b.destination)})</option>`).join("");

  if (currentUser) {
    document.getElementById("comm-author").value = currentUser.name || "";
  }
  openModal("modal-comment-form");
});

document.getElementById("form-post-comment").addEventListener("submit", (e) => {
  e.preventDefault();
  const busId = document.getElementById("comm-bus-select").value;
  const author = document.getElementById("comm-author").value.trim();
  const rating = parseInt(document.getElementById("comm-rating").value);
  const commentText = document.getElementById("comm-text").value.trim();

  const bus = buses.find(b => b.id === busId);
  const busName = bus ? bus.name : "ExpressRide Bus";

  const newComm = {
    id: "C" + Math.floor(100 + Math.random() * 900),
    busId,
    busName,
    author,
    rating,
    date: "2026-10-23",
    comment: commentText
  };

  comments.unshift(newComm);
  setStored("comments", comments);

  closeModal("modal-comment-form");
  showToast("Your comment on the bus has been published!", "success");
  renderComments();
});

// ==========================================
// 10. NEWS & ANNOUNCEMENTS
// ==========================================
function renderNews() {
  const container = document.getElementById("news-container");
  container.innerHTML = news.map(n => `
    <div class="news-card">
      <div class="news-meta">
        <span class="badge badge-info">${escapeHTML(n.tag)}</span>
        <span>Published on ${n.date}</span>
      </div>
      <h4>${escapeHTML(n.title)}</h4>
      <p>${escapeHTML(n.body)}</p>
    </div>
  `).join("");
}

document.getElementById("btn-add-news").addEventListener("click", () => openModal("modal-news-form"));

document.getElementById("form-save-news").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("news-in-title").value.trim();
  const tag = document.getElementById("news-in-tag").value;
  const body = document.getElementById("news-in-body").value.trim();

  const newN = {
    id: "N" + Math.floor(100 + Math.random() * 900),
    title,
    tag,
    date: "2026-10-23",
    body
  };

  news.unshift(newN);
  setStored("news", news);

  closeModal("modal-news-form");
  showToast("Service news update published!", "success");
  renderNews();
});

// ==========================================
// 11. ADMIN FLEET & CATEGORY CRUD
// ==========================================
function renderAdminPanel() {
  renderAdminBuses();
  renderAdminCategories();
  renderAdminUsers();
  generateAdminReport();
}

function renderAdminBuses() {
  const tbody = document.getElementById("admin-buses-tbody");
  tbody.innerHTML = buses.map(b => `
    <tr>
      <td><code>${escapeHTML(b.busNumber)}</code></td>
      <td><strong>${escapeHTML(b.name)}</strong></td>
      <td><span class="badge badge-info">${escapeHTML(b.category)}</span></td>
      <td>${escapeHTML(b.origin)} &rarr; ${escapeHTML(b.destination)}</td>
      <td>${b.depTime} &rarr; ${b.arrTime}</td>
      <td><strong>${b.availableSeats}</strong> / ${b.totalSeats}</td>
      <td>₹${b.fare}</td>
      <td>
        <div style="display: flex; gap: 0.35rem;">
          <button class="btn btn-outline btn-sm" onclick="openEditBusModal('${b.id}')">Edit</button>
          <button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="adminDeleteBus('${b.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function openEditBusModal(busId) {
  const form = document.getElementById("form-save-bus");
  populateCategoryDropdowns();

  if (busId) {
    const bus = buses.find(b => b.id === busId);
    if (!bus) return;
    document.getElementById("bus-form-title").textContent = "Update Bus Schedule & Info";
    document.getElementById("edit-bus-id").value = bus.id;
    document.getElementById("bus-in-number").value = bus.busNumber;
    document.getElementById("bus-in-name").value = bus.name;
    document.getElementById("bus-in-category").value = bus.category;
    document.getElementById("bus-in-seats").value = bus.totalSeats;
    document.getElementById("bus-in-origin").value = bus.origin;
    document.getElementById("bus-in-dest").value = bus.destination;
    document.getElementById("bus-in-deptime").value = bus.depTime;
    document.getElementById("bus-in-arrtime").value = bus.arrTime;
    document.getElementById("bus-in-fare").value = bus.fare;
    document.getElementById("bus-in-rating").value = bus.rating;
    document.getElementById("bus-in-desc").value = bus.amenities;
  } else {
    document.getElementById("bus-form-title").textContent = "Add New Bus Schedule";
    form.reset();
    document.getElementById("edit-bus-id").value = "";
  }

  openModal("modal-bus-form");
}

document.getElementById("form-save-bus").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = document.getElementById("edit-bus-id").value;
  const busNumber = document.getElementById("bus-in-number").value.trim();
  const name = document.getElementById("bus-in-name").value.trim();
  const category = document.getElementById("bus-in-category").value;
  const totalSeats = parseInt(document.getElementById("bus-in-seats").value);
  const origin = document.getElementById("bus-in-origin").value.trim();
  const destination = document.getElementById("bus-in-dest").value.trim();
  const depTime = document.getElementById("bus-in-deptime").value;
  const arrTime = document.getElementById("bus-in-arrtime").value;
  const fare = parseFloat(document.getElementById("bus-in-fare").value);
  const rating = parseFloat(document.getElementById("bus-in-rating").value);
  const amenities = document.getElementById("bus-in-desc").value.trim();

  if (editId) {
    const bus = buses.find(b => b.id === editId);
    if (bus) {
      bus.busNumber = busNumber;
      bus.name = name;
      bus.category = category;
      bus.totalSeats = totalSeats;
      bus.origin = origin;
      bus.destination = destination;
      bus.depTime = depTime;
      bus.arrTime = arrTime;
      bus.fare = fare;
      bus.rating = rating;
      bus.amenities = amenities;
      showToast("Bus information updated successfully!", "success");
    }
  } else {
    const newBus = {
      id: "BUS-" + Math.floor(100 + Math.random() * 900),
      busNumber,
      name,
      category,
      origin,
      destination,
      depTime,
      arrTime,
      duration: "7h 30m",
      fare,
      totalSeats,
      availableSeats: totalSeats,
      bookedSeats: [],
      amenities: amenities || "AC, Reclining Seats, Mobile Charging",
      rating
    };
    buses.unshift(newBus);
    showToast(`New Bus "${name}" added to fleet!`, "success");
  }

  setStored("buses", buses);
  closeModal("modal-bus-form");
  renderAdminBuses();
  renderBuses();
});

function adminDeleteBus(busId) {
  const bus = buses.find(b => b.id === busId);
  if (!bus) return;

  if (confirm(`Delete bus schedule "${bus.name}" (${bus.busNumber})?`)) {
    buses = buses.filter(b => b.id !== busId);
    setStored("buses", buses);
    showToast("Bus deleted from fleet.", "info");
    renderAdminBuses();
    renderBuses();
  }
}

// Add Category
document.getElementById("btn-admin-add-category").addEventListener("click", () => openModal("modal-category-form"));
document.getElementById("btn-admin-add-bus").addEventListener("click", () => openEditBusModal());

document.getElementById("form-save-category").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cat-in-name").value.trim();
  const type = document.getElementById("cat-in-type").value;
  const description = document.getElementById("cat-in-desc").value.trim();

  const newCat = {
    id: "CAT-" + Math.floor(100 + Math.random() * 900),
    name,
    type,
    description
  };

  categories.push(newCat);
  setStored("categories", categories);

  closeModal("modal-category-form");
  showToast(`New category "${name}" registered!`, "success");
  populateCategoryDropdowns();
  renderAdminCategories();
});

function renderAdminCategories() {
  const container = document.getElementById("admin-categories-container");
  container.innerHTML = categories.map(c => `
    <div class="category-card">
      <span class="badge badge-info">${escapeHTML(c.type)}</span>
      <h4 class="mt-2">${escapeHTML(c.name)}</h4>
      <p style="font-size: 0.85rem; color: #64748b; margin-top: 0.35rem;">${escapeHTML(c.description)}</p>
    </div>
  `).join("");
}

function renderAdminUsers() {
  const tbody = document.getElementById("admin-users-tbody");
  tbody.innerHTML = users.map(u => `
    <tr>
      <td><strong>${escapeHTML(u.name)}</strong></td>
      <td>${escapeHTML(u.email)}</td>
      <td>${escapeHTML(u.phone)}</td>
      <td><span class="badge ${u.role === 'admin' ? 'badge-warning' : 'badge-info'}">${u.role.toUpperCase()}</span></td>
      <td>${u.registeredDate || '2026-10-23'}</td>
      <td><span class="badge badge-success">${u.status || 'Active'}</span></td>
    </tr>
  `).join("");
}

// ==========================================
// 12. ADMIN REPORT GENERATION
// ==========================================
function generateAdminReport() {
  const totalBuses = buses.length;
  const totalConfirmed = tickets.filter(t => t.status === "Confirmed").length;
  
  let totalRevenue = 0;
  let totalBookedSeats = 0;
  let totalCapacity = 0;

  tickets.filter(t => t.status === "Confirmed").forEach(t => totalRevenue += t.totalFare);
  buses.forEach(b => {
    totalBookedSeats += (b.totalSeats - b.availableSeats);
    totalCapacity += b.totalSeats;
  });

  const avgOccupancy = totalCapacity > 0 ? Math.round((totalBookedSeats / totalCapacity) * 100) : 0;

  document.getElementById("rep-total-buses").textContent = totalBuses;
  document.getElementById("rep-total-bookings").textContent = totalConfirmed;
  document.getElementById("rep-total-revenue").textContent = `₹${totalRevenue.toLocaleString()}`;
  document.getElementById("rep-avg-occupancy").textContent = `${avgOccupancy}%`;

  // Route breakdown
  const routeStats = {};
  buses.forEach(b => {
    const routeKey = `${b.origin} → ${b.destination}`;
    if (!routeStats[routeKey]) {
      routeStats[routeKey] = { buses: 0, reservedSeats: 0, totalCapacity: 0, revenue: 0 };
    }
    routeStats[routeKey].buses++;
    routeStats[routeKey].reservedSeats += (b.totalSeats - b.availableSeats);
    routeStats[routeKey].totalCapacity += b.totalSeats;
  });

  tickets.filter(t => t.status === "Confirmed").forEach(t => {
    if (routeStats[t.route]) {
      routeStats[t.route].revenue += t.totalFare;
    }
  });

  const tbody = document.getElementById("report-route-tbody");
  tbody.innerHTML = Object.keys(routeStats).map(r => {
    const stat = routeStats[r];
    const occ = stat.totalCapacity > 0 ? Math.round((stat.reservedSeats / stat.totalCapacity) * 100) : 0;
    return `
      <tr>
        <td><strong>${escapeHTML(r)}</strong></td>
        <td>${stat.buses} Coach(es)</td>
        <td>${stat.reservedSeats} Seats</td>
        <td><strong style="color: #059669;">₹${stat.revenue.toLocaleString()}</strong></td>
        <td><span class="badge ${occ > 70 ? 'badge-success' : 'badge-info'}">${occ}% Occupancy</span></td>
      </tr>
    `;
  }).join("");
}

// ==========================================
// 13. AUTH & PASSWORD UTILITIES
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
  else switchTab("search");
});

document.getElementById("form-register").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const phone = document.getElementById("reg-phone").value.trim();
  const password = document.getElementById("reg-pass").value;

  if (users.find(u => u.email.toLowerCase() === email)) {
    showToast("An account with this email already exists!", "danger");
    return;
  }

  const newUser = {
    email,
    password,
    role: "user",
    name,
    phone,
    registeredDate: "2026-10-23",
    status: "Active"
  };

  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast(`Welcome to ExpressRide, ${name}!`, "success");
  updateAuthUI();
  switchTab("search");
});

document.getElementById("change-password-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) return;

  const oldP = document.getElementById("old-pass").value;
  const newP = document.getElementById("new-pass").value;
  const confP = document.getElementById("confirm-pass").value;

  if (currentUser.password !== oldP) {
    showToast("Current password is incorrect!", "danger");
    return;
  }

  if (newP !== confP) {
    showToast("New passwords do not match!", "danger");
    return;
  }

  currentUser.password = newP;
  const idx = users.findIndex(u => u.email === currentUser.email);
  if (idx !== -1) users[idx].password = newP;

  setStored("users", users);
  setStored("currentUser", currentUser);

  showToast("Password updated successfully!", "success");
  document.getElementById("change-password-form").reset();
});

function openForgotPasswordModal() {
  closeModal("modal-login");
  openModal("modal-forgot-password");
}

document.getElementById("form-forgot-password").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("forgot-email").value.trim().toLowerCase();
  const newPass = document.getElementById("forgot-new-pass").value;

  const user = users.find(u => u.email.toLowerCase() === email);
  if (!user) {
    showToast("No account found with this email address.", "danger");
    return;
  }

  user.password = newPass;
  setStored("users", users);
  closeModal("modal-forgot-password");
  showToast(`Password successfully reset for ${email}! Please sign in.`, "success");
  openModal("modal-login");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  setStored("currentUser", null);
  updateAuthUI();
  showToast("Signed out.", "info");
  switchTab("search");
});

document.getElementById("btn-open-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-open-register").addEventListener("click", () => openModal("modal-register"));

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
  populateCategoryDropdowns();
  initSearchForm();
  updateAuthUI();
  renderBuses();
  renderNews();
  renderComments();
});
