/**
 * Experiment 5: AeroGlobe International Flight Reservation System
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: GDS Inventory, 6-Abreast Aircraft Seat Matrix, PNR Status Tracking, Boarding Pass & Cancellation
 */

// ==========================================
// 1. DEFAULT SEED DATA
// ==========================================
const DEFAULT_FLIGHTS = [
  {
    id: "FL-AI504",
    flightNumber: "AI-504",
    airline: "Air India",
    aircraft: "Airbus A350-900",
    origin: "MAA",
    originName: "Chennai (MAA)",
    destination: "DEL",
    destName: "Delhi (DEL)",
    depTime: "06:15",
    arrTime: "09:00",
    duration: "2h 45m",
    economyFare: 5299,
    businessFare: 16500,
    totalSeats: 180,
    availableSeats: 142,
    occupiedSeats: ["1A", "1B", "2C", "3D", "4E", "4F", "5A", "6B"],
    status: "On Time"
  },
  {
    id: "FL-6E201",
    flightNumber: "6E-201",
    airline: "IndiGo Airlines",
    aircraft: "Airbus A321neo",
    origin: "MAA",
    originName: "Chennai (MAA)",
    destination: "DEL",
    depTime: "08:45",
    arrTime: "11:35",
    duration: "2h 50m",
    economyFare: 4799,
    businessFare: 13900,
    totalSeats: 186,
    availableSeats: 150,
    occupiedSeats: ["2A", "2B", "3C", "3D", "7A", "8F"],
    status: "On Time"
  },
  {
    id: "FL-UK832",
    flightNumber: "UK-832",
    airline: "Vistara",
    aircraft: "Boeing 787-9 Dreamliner",
    origin: "MAA",
    originName: "Chennai (MAA)",
    destination: "BOM",
    destName: "Mumbai (BOM)",
    depTime: "17:10",
    arrTime: "19:05",
    duration: "1h 55m",
    economyFare: 4299,
    businessFare: 14800,
    totalSeats: 174,
    availableSeats: 130,
    occupiedSeats: ["1A", "1C", "2E", "3B", "4C"],
    status: "On Time"
  },
  {
    id: "FL-EK547",
    flightNumber: "EK-547",
    airline: "Emirates",
    aircraft: "Boeing 777-300ER",
    origin: "MAA",
    originName: "Chennai (MAA)",
    destination: "DXB",
    destName: "Dubai (DXB)",
    depTime: "09:50",
    arrTime: "12:40",
    duration: "4h 20m",
    economyFare: 16999,
    businessFare: 48500,
    totalSeats: 240,
    availableSeats: 195,
    occupiedSeats: ["1A", "1B", "1E", "2A", "2F", "5C"],
    status: "On Time"
  },
  {
    id: "FL-SQ529",
    flightNumber: "SQ-529",
    airline: "Singapore Airlines",
    aircraft: "Airbus A350-900",
    origin: "MAA",
    originName: "Chennai (MAA)",
    destination: "SIN",
    destName: "Singapore (SIN)",
    depTime: "23:15",
    arrTime: "05:55",
    duration: "4h 10m",
    economyFare: 18500,
    businessFare: 52000,
    totalSeats: 210,
    availableSeats: 180,
    occupiedSeats: ["2A", "2B", "3E", "3F"],
    status: "On Time"
  }
];

const DEFAULT_USERS = [
  {
    email: "flyer@aeroglobe.com",
    password: "fly123",
    role: "user",
    name: "Aathi Vigneshwar",
    phone: "+91 98765 43210"
  },
  {
    email: "admin@aeroglobe.com",
    password: "admin123",
    role: "admin",
    name: "Aviation Operations Directorate",
    phone: "+91 44 2256 0000"
  }
];

const DEFAULT_TICKETS = [
  {
    pnr: "AG-8012",
    userEmail: "flyer@aeroglobe.com",
    flightNumber: "AI-504",
    airline: "Air India",
    origin: "MAA (Chennai Intl)",
    destination: "DEL (Indira Gandhi Intl)",
    journeyDate: "2026-11-12",
    departureTime: "06:15",
    arrivalTime: "09:00",
    cabinClass: "Economy",
    seatNumber: "4A (Window)",
    passengerName: "Aathi Vigneshwar",
    age: 22,
    meal: "Vegetarian Hindu Meal (AVML)",
    totalFare: 5299,
    paymentMethod: "Credit/Debit Card (Simulated)",
    gate: "Gate 14B",
    status: "Confirmed (Ticket Issued)"
  }
];

const DEFAULT_FEEDBACKS = [
  {
    id: "FB-01",
    name: "Rohit Malhotra",
    flight: "AI-504 (Air India)",
    rating: 5,
    date: "2026-10-19",
    comment: "The new Airbus A350 was super quiet and spacious! Meal served hot, on-time arrival at Delhi T3."
  },
  {
    id: "FB-02",
    name: "Dr. Ananya Sen",
    flight: "UK-832 (Vistara)",
    rating: 5,
    date: "2026-10-14",
    comment: "Vistara's business class hospitality is second to none. Quick check-in at Chennai and smooth landing."
  }
];

// ==========================================
// 2. STORAGE SYSTEM
// ==========================================
function getStored(key, fallback) {
  const d = localStorage.getItem(`flt_exp5_${key}`);
  return d ? JSON.parse(d) : fallback;
}

function setStored(key, val) {
  localStorage.setItem(`flt_exp5_${key}`, JSON.stringify(val));
}

let flights = getStored("flights", DEFAULT_FLIGHTS);
let users = getStored("users", DEFAULT_USERS);
let tickets = getStored("tickets", DEFAULT_TICKETS);
let feedbacks = getStored("feedbacks", DEFAULT_FEEDBACKS);

let currentUser = getStored("currentUser", users[0]);
let activeBookingFlight = null;
let chosenSeat = null;

// ==========================================
// 3. TOAST & NOTIFICATIONS
// ==========================================
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #0284c7";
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

  document.querySelectorAll(".adm-subtab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".adm-subtab-btn").forEach(b => b.classList.remove("active"));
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

  if (tabId === "search-flights") renderFlights();
  else if (tabId === "feedback") renderFeedbacks();
  else if (tabId === "my-tickets") renderUserTickets();
  else if (tabId === "admin-reports") renderAdminReports();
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
    document.getElementById("avatar-initial").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role === "admin" ? "Airline Admin" : "Passenger";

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
    showToast("Logged in as Airline Administrator", "success");
    updateAuthUI();
    switchTab("admin-reports");
  } else {
    currentUser = users.find(u => u.role === "user");
    setStored("currentUser", currentUser);
    showToast(`Logged in as Flyer: ${currentUser.name}`, "success");
    updateAuthUI();
    switchTab("search-flights");
  }
}

function resetToSampleData() {
  if (confirm("Reset flight reservation system back to sample state?")) {
    localStorage.removeItem("flt_exp5_flights");
    localStorage.removeItem("flt_exp5_users");
    localStorage.removeItem("flt_exp5_tickets");
    localStorage.removeItem("flt_exp5_feedbacks");
    localStorage.removeItem("flt_exp5_currentUser");

    flights = DEFAULT_FLIGHTS;
    users = DEFAULT_USERS;
    tickets = DEFAULT_TICKETS;
    feedbacks = DEFAULT_FEEDBACKS;
    currentUser = users[0];

    setStored("flights", flights);
    setStored("users", users);
    setStored("tickets", tickets);
    setStored("feedbacks", feedbacks);
    setStored("currentUser", currentUser);

    showToast("Flight system restored to default sample data!", "success");
    updateAuthUI();
    renderFlights();
    renderFeedbacks();
  }
}

// ==========================================
// 6. FLIGHT SEARCH & GDS INVENTORY
// ==========================================
function initSearch() {
  const today = new Date("2026-10-23");
  const depDate = new Date(today);
  depDate.setDate(depDate.getDate() + 6);
  document.getElementById("flight-dep-date").value = depDate.toISOString().split("T")[0];

  document.getElementById("flight-search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    renderFlights();
    showToast("GDS Inventory refreshed with live flights!", "success");
  });
}

function renderFlights() {
  const container = document.getElementById("flights-container");
  const origin = document.getElementById("flight-origin").value;
  const dest = document.getElementById("flight-destination").value;
  const chosenClass = document.getElementById("flight-cabin-class").value;
  const date = document.getElementById("flight-dep-date").value;

  const originText = document.getElementById("flight-origin").options[document.getElementById("flight-origin").selectedIndex].text;
  const destText = document.getElementById("flight-destination").options[document.getElementById("flight-destination").selectedIndex].text;

  document.getElementById("flight-results-subtitle").textContent =
    `Showing live schedules from ${originText} to ${destText} on ${date}.`;

  const filtered = flights.filter(f => {
    const matchRoute = (f.origin === origin && f.destination === dest) ||
                       (origin === "MAA" && dest === "DEL" && f.origin === "MAA" && f.destination === "DEL") ||
                       (origin === dest ? false : true);
    return matchRoute;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="background: #fff; border: 1px dashed #cbd5e1; border-radius: 12px; padding: 3rem; text-align: center;">
        <span style="font-size: 2.5rem;">✈️</span>
        <h4 style="margin-top: 0.5rem; color: #475569;">No flights operating on selected sector for this date</h4>
        <p style="font-size: 0.85rem; color: #94a3b8;">Try searching between Chennai (MAA) and Delhi (DEL) or Dubai (DXB).</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(f => {
    const isBusiness = chosenClass === "Business";
    const fare = isBusiness ? f.businessFare : f.economyFare;
    const cabinLabel = isBusiness ? "Business Class" : "Economy Class";

    return `
      <div class="flight-card">
        <div class="flight-airline-info">
          <h4>${escapeHTML(f.airline)}</h4>
          <span style="font-weight: 700; color: #0284c7; font-size: 0.9rem;">Flight #${escapeHTML(f.flightNumber)}</span>
          <div class="aircraft-type-text">${escapeHTML(f.aircraft)}</div>
        </div>

        <div class="flight-timeline">
          <div class="flight-point">
            <span class="time">${f.depTime}</span>
            <span class="airport">${escapeHTML(f.origin)}</span>
          </div>
          <div class="flight-mid">
            <span class="flight-duration">🕒 ${f.duration}</span>
            <span class="nonstop-badge">✈️ Non-Stop Flight</span>
          </div>
          <div class="flight-point">
            <span class="time">${f.arrTime}</span>
            <span class="airport">${escapeHTML(f.destination)}</span>
          </div>
        </div>

        <div class="flight-fare-action">
          <span class="flight-fare-val">₹${fare.toLocaleString()}</span>
          <span style="font-size: 0.75rem; color: #64748b;">${cabinLabel} / pax</span>
          <span class="flight-seats-left">✓ ${f.availableSeats} Seats Left</span>
          <button class="btn btn-primary btn-sm" onclick="openFlightBookingModal('${f.id}', '${isBusiness ? 'Business' : 'Economy'}')">
            Select & Book
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================
// 7. INTERACTIVE CABIN SEAT MATRIX & BOOKING
// ==========================================
function openFlightBookingModal(flightId, cabinClass) {
  if (!currentUser) {
    showToast("Please log in as passenger to reserve flight tickets", "warning");
    openModal("modal-login");
    return;
  }

  const flight = flights.find(f => f.id === flightId);
  if (!flight) return;

  activeBookingFlight = flight;
  chosenSeat = null;

  const fare = cabinClass === "Business" ? flight.businessFare : flight.economyFare;
  const travelDate = document.getElementById("flight-dep-date").value;

  document.getElementById("book-flight-id").value = flight.id;
  document.getElementById("book-flight-class").value = cabinClass;

  document.getElementById("book-flight-title").textContent = `Book Ticket: ${flight.airline} (${flight.flightNumber})`;
  document.getElementById("book-flight-route").textContent = `${flight.originName} → ${flight.destName} • Date: ${travelDate} • Cabin: ${cabinClass}`;

  document.getElementById("modal-flight-summary").innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
      <div>
        <strong>${flight.airline} #${flight.flightNumber}</strong> &bull; Aircraft: ${flight.aircraft}<br>
        <span style="font-size: 0.8rem; color: #64748b;">Dep: ${flight.depTime} &rarr; Arr: ${flight.arrTime} (${flight.duration})</span>
      </div>
      <div>
        <span style="font-size: 0.8rem; color: #64748b;">Base Fare (${cabinClass}):</span>
        <strong style="font-size: 1.3rem; color: #0284c7; display: block;">₹${fare.toLocaleString()}</strong>
      </div>
    </div>
  `;

  if (currentUser) {
    document.getElementById("flyer-name").value = currentUser.name || "";
    document.getElementById("flyer-email").value = currentUser.email || "";
    document.getElementById("flyer-phone").value = currentUser.phone || "";
  }

  renderAircraftSeatGrid();
  updateFlightBookingCalc();
  openModal("modal-book-flight");
}

function renderAircraftSeatGrid() {
  const container = document.getElementById("aircraft-seat-grid");
  if (!activeBookingFlight) return;

  // 6 rows of 3+3 configuration (Seats A, B, C | aisle | D, E, F)
  const rows = 6;
  const leftCols = ["A", "B", "C"];
  const rightCols = ["D", "E", "F"];
  let html = "";

  for (let r = 1; r <= rows; r++) {
    html += `<div class="fuselage-row">`;
    
    // Left triplet
    html += `<div class="seat-triplet">`;
    leftCols.forEach(c => {
      const seatId = `${r}${c}`;
      const isOcc = activeBookingFlight.occupiedSeats.includes(seatId);
      const isSelected = chosenSeat === seatId;
      let cls = "fl-seat-btn";
      if (isOcc) cls += " occ";
      else if (isSelected) cls += " picked";

      html += `<button type="button" class="${cls}" ${isOcc ? 'disabled' : ''} onclick="pickFlightSeat('${seatId}')">${seatId}</button>`;
    });
    html += `</div>`;

    // Aisle
    html += `<div class="aisle-gap">R${r}</div>`;

    // Right triplet
    html += `<div class="seat-triplet">`;
    rightCols.forEach(c => {
      const seatId = `${r}${c}`;
      const isOcc = activeBookingFlight.occupiedSeats.includes(seatId);
      const isSelected = chosenSeat === seatId;
      let cls = "fl-seat-btn";
      if (isOcc) cls += " occ";
      else if (isSelected) cls += " picked";

      html += `<button type="button" class="${cls}" ${isOcc ? 'disabled' : ''} onclick="pickFlightSeat('${seatId}')">${seatId}</button>`;
    });
    html += `</div>`;

    html += `</div>`;
  }

  container.innerHTML = html;
}

function pickFlightSeat(seatId) {
  if (!activeBookingFlight || activeBookingFlight.occupiedSeats.includes(seatId)) return;
  chosenSeat = seatId;
  renderAircraftSeatGrid();
  updateFlightBookingCalc();
}

function updateFlightBookingCalc() {
  const seatDisplay = document.getElementById("selected-seat-display");
  const fareDisplay = document.getElementById("modal-total-fare-display");
  const payBtn = document.getElementById("btn-pay-flight-ticket");

  if (!chosenSeat || !activeBookingFlight) {
    seatDisplay.textContent = "None selected";
    fareDisplay.textContent = "₹0";
    payBtn.disabled = true;
    payBtn.textContent = "Select a Seat on Aircraft Layout";
  } else {
    const cabin = document.getElementById("book-flight-class").value;
    const fare = cabin === "Business" ? activeBookingFlight.businessFare : activeBookingFlight.economyFare;
    const isWindow = chosenSeat.endsWith("A") || chosenSeat.endsWith("F");
    const isAisle = chosenSeat.endsWith("C") || chosenSeat.endsWith("D");
    const seatType = isWindow ? "Window" : isAisle ? "Aisle" : "Middle";

    seatDisplay.textContent = `${chosenSeat} (${seatType})`;
    fareDisplay.textContent = `₹${fare.toLocaleString()}`;
    payBtn.disabled = false;
    payBtn.textContent = `💳 Pay ₹${fare.toLocaleString()} & Issue E-Ticket`;
  }
}

document.getElementById("form-confirm-flight-booking").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) return;
  if (!activeBookingFlight || !chosenSeat) {
    showToast("Please choose your seat first!", "danger");
    return;
  }

  const name = document.getElementById("flyer-name").value.trim();
  const age = document.getElementById("flyer-age").value;
  const email = document.getElementById("flyer-email").value.trim();
  const phone = document.getElementById("flyer-phone").value.trim();
  const meal = document.getElementById("flyer-meal").value;
  const cabin = document.getElementById("book-flight-class").value;
  const payMethod = document.querySelector('input[name="flight-pay-method"]:checked').value;
  const travelDate = document.getElementById("flight-dep-date").value;
  const fare = cabin === "Business" ? activeBookingFlight.businessFare : activeBookingFlight.economyFare;

  // Generate 6-char flight PNR (e.g. AG-5421)
  const pnr = "AG-" + Math.floor(1000 + Math.random() * 9000);
  const gate = `Gate ${Math.floor(1 + Math.random() * 20)}${["A", "B", "C"][Math.floor(Math.random() * 3)]}`;

  const newTicket = {
    pnr,
    userEmail: email,
    flightNumber: activeBookingFlight.flightNumber,
    airline: activeBookingFlight.airline,
    origin: `${activeBookingFlight.origin} (${activeBookingFlight.originName})`,
    destination: `${activeBookingFlight.destination} (${activeBookingFlight.destName})`,
    journeyDate: travelDate,
    departureTime: activeBookingFlight.depTime,
    arrivalTime: activeBookingFlight.arrTime,
    cabinClass: cabin,
    seatNumber: chosenSeat,
    passengerName: name,
    age,
    meal,
    totalFare: fare,
    paymentMethod: `${payMethod} (Simulated)`,
    gate,
    status: "Confirmed (Ticket Issued)"
  };

  // Occupy seat
  activeBookingFlight.occupiedSeats.push(chosenSeat);
  activeBookingFlight.availableSeats = Math.max(0, activeBookingFlight.availableSeats - 1);

  tickets.unshift(newTicket);
  setStored("flights", flights);
  setStored("tickets", tickets);

  closeModal("modal-book-flight");
  showToast(`E-Ticket Issued Successfully! PNR: ${pnr}`, "success");

  renderFlights();
  switchTab("my-tickets");
});

// ==========================================
// 8. VIEW BOOKING STATUS (PNR ENQUIRY)
// ==========================================
document.getElementById("pnr-lookup-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const pnr = document.getElementById("flight-pnr-input").value.trim().toUpperCase();
  const card = document.getElementById("booking-status-result-card");
  card.classList.remove("hidden");

  const ticket = tickets.find(t => t.pnr.toUpperCase() === pnr);
  if (!ticket) {
    card.innerHTML = `
      <div style="text-align: center; color: #ef4444; padding: 1rem;">
        <span style="font-size: 2rem;">❌</span>
        <h4>Booking Reference Not Found</h4>
        <p style="font-size: 0.85rem; color: #64748b;">Please double check your 6-character PNR. Active sample: <code>AG-8012</code></p>
      </div>
    `;
    return;
  }

  const isCancelled = ticket.status.includes("Cancelled");

  card.innerHTML = `
    <div style="border-bottom: 1px solid #cbd5e1; padding-bottom: 0.75rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <span style="font-size: 0.75rem; color: #64748b;">ELECTRONIC TICKET PNR</span><br>
        <strong style="font-size: 1.4rem; color: #0284c7;">${ticket.pnr}</strong>
      </div>
      <div>
        <span class="badge ${isCancelled ? 'badge-danger' : 'badge-success'}" style="font-size: 0.85rem; padding: 0.35rem 0.75rem;">
          ${ticket.status}
        </span>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; font-size: 0.9rem;">
      <div><strong>Passenger:</strong> ${escapeHTML(ticket.passengerName)} (${ticket.age} yrs)</div>
      <div><strong>Flight:</strong> ${escapeHTML(ticket.airline)} #${escapeHTML(ticket.flightNumber)}</div>
      <div><strong>Route:</strong> ${escapeHTML(ticket.origin)} &rarr; ${escapeHTML(ticket.destination)}</div>
      <div><strong>Date & Time:</strong> ${ticket.journeyDate} &bull; ${ticket.departureTime}</div>
      <div><strong>Seat & Cabin:</strong> <span style="color: #0284c7; font-weight: 700;">Seat ${ticket.seatNumber}</span> (${ticket.cabinClass})</div>
      <div><strong>Boarding Gate:</strong> <strong>${ticket.gate}</strong></div>
      <div><strong>Meal:</strong> ${escapeHTML(ticket.meal)}</div>
      <div><strong>Total Fare:</strong> ₹${ticket.totalFare.toLocaleString()} (${ticket.paymentMethod})</div>
    </div>
  `;
});

// ==========================================
// 9. MY TICKETS & CANCELLATION
// ==========================================
function renderUserTickets() {
  if (!currentUser) return;
  const tbody = document.getElementById("user-tickets-tbody");
  const myTickets = tickets.filter(t => t.userEmail.toLowerCase() === currentUser.email.toLowerCase());

  if (myTickets.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 2rem; color: #94a3b8;">No flights booked yet. Search routes to fly!</td></tr>`;
    return;
  }

  tbody.innerHTML = myTickets.map(t => {
    const isCancelled = t.status.includes("Cancelled");
    return `
      <tr>
        <td><code>${escapeHTML(t.pnr)}</code></td>
        <td><strong>${escapeHTML(t.airline)}</strong><br>${escapeHTML(t.flightNumber)}</td>
        <td>${escapeHTML(t.origin)} &rarr; ${escapeHTML(t.destination)}</td>
        <td>${t.journeyDate} (${t.departureTime})</td>
        <td><strong>${t.seatNumber}</strong> (${t.cabinClass})</td>
        <td><strong>₹${t.totalFare.toLocaleString()}</strong></td>
        <td><span class="badge ${isCancelled ? 'badge-danger' : 'badge-success'}">${isCancelled ? 'Cancelled' : 'Confirmed'}</span></td>
        <td>
          <div style="display: flex; gap: 0.35rem;">
            <button class="btn btn-outline btn-sm" onclick="viewPrintableFlightTicket('${t.pnr}')">Boarding Pass</button>
            ${
              !isCancelled
                ? `<button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="quickCancelFlight('${t.pnr}')">Cancel</button>`
                : ''
            }
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function quickCancelFlight(pnr) {
  switchTab("cancel-flight");
  document.getElementById("cancel-flight-pnr").value = pnr;
  document.getElementById("form-cancel-flight").dispatchEvent(new Event("submit"));
}

document.getElementById("form-cancel-flight").addEventListener("submit", (e) => {
  e.preventDefault();
  const pnr = document.getElementById("cancel-flight-pnr").value.trim().toUpperCase();
  const reason = document.getElementById("cancel-flight-reason").value;
  const box = document.getElementById("cancel-success-box");
  box.classList.remove("hidden");

  const ticket = tickets.find(t => t.pnr.toUpperCase() === pnr);
  if (!ticket) {
    box.innerHTML = `<span style="color: #ef4444;">No flight reservation found matching PNR: ${escapeHTML(pnr)}.</span>`;
    return;
  }

  if (ticket.status.includes("Cancelled")) {
    box.innerHTML = `<span style="color: #ef4444;">Ticket ${ticket.pnr} has already been cancelled.</span>`;
    return;
  }

  if (confirm(`Confirm cancellation of Flight Ticket ${ticket.pnr} (${ticket.airline} #${ticket.flightNumber})?`)) {
    ticket.status = `Cancelled (Refund Processed - Reason: ${reason})`;

    // Release seat
    const flight = flights.find(f => f.flightNumber === ticket.flightNumber);
    if (flight) {
      flight.occupiedSeats = flight.occupiedSeats.filter(s => s !== ticket.seatNumber.split(" ")[0]);
      flight.availableSeats = Math.min(flight.totalSeats, flight.availableSeats + 1);
    }

    setStored("flights", flights);
    setStored("tickets", tickets);

    box.innerHTML = `
      <div style="color: #15803d; font-size: 0.95rem;">
        <strong>✓ Cancellation Request Executed!</strong><br>
        Flight Ticket PNR <code>${ticket.pnr}</code> is cancelled.<br>
        Simulated Refund of <strong>₹${ticket.totalFare.toLocaleString()}</strong> has been routed back to ${ticket.paymentMethod}. Seat ${ticket.seatNumber} has been returned to GDS inventory.
      </div>
    `;

    showToast(`Flight ${ticket.pnr} cancelled successfully.`, "info");
    renderUserTickets();
    renderFlights();
  }
});

function viewPrintableFlightTicket(pnr) {
  const t = tickets.find(item => item.pnr === pnr);
  if (!t) return;

  const content = document.getElementById("flight-ticket-printable-content");
  content.innerHTML = `
    <div style="border: 2px solid #0284c7; padding: 1.5rem; border-radius: 12px; background: #ffffff;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0284c7; padding-bottom: 0.75rem; margin-bottom: 1rem;">
        <div>
          <h2 style="font-family: var(--font-heading); color: #0284c7; margin: 0;">✈️ ${escapeHTML(t.airline)} Official Boarding Pass</h2>
          <span style="font-size: 0.8rem; color: #64748b;">International Electronic Flight Coupon &bull; ${t.status}</span>
        </div>
        <div style="text-align: right;">
          <span style="font-size: 0.75rem; color: #64748b;">BOOKING REF / PNR</span><br>
          <strong style="font-size: 1.5rem; color: #0f172a; letter-spacing: 0.05em;">${t.pnr}</strong>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; font-size: 0.9rem;">
        <div><strong>Passenger:</strong> ${escapeHTML(t.passengerName)}</div>
        <div><strong>Flight:</strong> ${escapeHTML(t.flightNumber)} (${t.cabinClass})</div>
        <div><strong>From:</strong> ${escapeHTML(t.origin)}</div>
        <div><strong>To:</strong> ${escapeHTML(t.destination)}</div>
        <div><strong>Flight Date:</strong> ${t.journeyDate}</div>
        <div><strong>Departure:</strong> ${t.departureTime} (Gate: <strong>${t.gate}</strong>)</div>
        <div><strong>Seat Assigned:</strong> <span style="color: #0284c7; font-size: 1.25rem; font-weight: 700;">${t.seatNumber}</span></div>
        <div><strong>Special Meal:</strong> ${escapeHTML(t.meal)}</div>
      </div>

      <div style="background: #f0f9ff; border: 1px dashed #0284c7; padding: 0.85rem; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
        <span>Fare Paid: <strong style="font-size: 1.2rem; color: #0369a1;">₹${t.totalFare.toLocaleString()}</strong> (${t.paymentMethod})</span>
        <span style="font-family: monospace; font-size: 1.2rem; letter-spacing: 0.2em; color: #0f172a;">||| | ||||| || |||||| |</span>
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.25rem;">
        <button class="btn btn-outline" onclick="closeModal('modal-flight-ticket-view')">Close</button>
        <button class="btn btn-primary" onclick="window.print()">🖨️ Print Boarding Pass</button>
      </div>
    </div>
  `;

  openModal("modal-flight-ticket-view");
}

// ==========================================
// 10. CUSTOMER FEEDBACK
// ==========================================
function renderFeedbacks() {
  const container = document.getElementById("feedbacks-container");
  const flightSelect = document.getElementById("fb-flight");

  flightSelect.innerHTML = flights.map(f => `<option value="${f.flightNumber}">${f.airline} - ${f.flightNumber} (${f.origin} → ${f.destination})</option>`).join("");

  container.innerHTML = feedbacks.map(f => `
    <div class="feedback-item">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <strong>${escapeHTML(f.name)}</strong>
        <span style="color: #eab308; font-size: 0.85rem;">${"⭐".repeat(f.rating)}</span>
      </div>
      <span style="font-size: 0.75rem; color: #0284c7; font-weight: 600;">✈️ ${escapeHTML(f.flight)}</span>
      <p style="font-size: 0.88rem; color: #475569; margin-top: 0.35rem;">"${escapeHTML(f.comment)}"</p>
      <span style="font-size: 0.7rem; color: #94a3b8; display: block; margin-top: 0.35rem;">Submitted on ${f.date}</span>
    </div>
  `).join("");
}

document.getElementById("form-customer-feedback").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fb-name").value.trim();
  const flight = document.getElementById("fb-flight").value;
  const rating = parseInt(document.getElementById("fb-rating").value);
  const comment = document.getElementById("fb-comment").value.trim();

  feedbacks.unshift({
    id: "FB-" + Math.floor(10 + Math.random() * 90),
    name,
    flight,
    rating,
    date: "2026-10-23",
    comment
  });

  setStored("feedbacks", feedbacks);
  showToast("Thank you for reviewing your flight!", "success");
  document.getElementById("form-customer-feedback").reset();
  renderFeedbacks();
});

// ==========================================
// 11. ADMIN REPORTS & SCHEDULE CRUD
// ==========================================
function renderAdminReports() {
  const totalFlt = flights.length;
  const confirmedTickets = tickets.filter(t => !t.status.includes("Cancelled"));
  let totalRevenue = 0;
  let totalBookedSeats = 0;
  let totalCapacity = 0;

  confirmedTickets.forEach(t => totalRevenue += t.totalFare);
  flights.forEach(f => {
    totalBookedSeats += (f.totalSeats - f.availableSeats);
    totalCapacity += f.totalSeats;
  });

  const loadFactor = totalCapacity > 0 ? Math.round((totalBookedSeats / totalCapacity) * 100) : 0;

  document.getElementById("adm-total-flights").textContent = totalFlt;
  document.getElementById("adm-total-bookings").textContent = confirmedTickets.length;
  document.getElementById("adm-total-revenue").textContent = `₹${totalRevenue.toLocaleString()}`;
  document.getElementById("adm-load-factor").textContent = `${loadFactor}%`;

  // Render Fleet Table
  const tbodyFleet = document.getElementById("admin-fleet-tbody");
  tbodyFleet.innerHTML = flights.map(f => `
    <tr>
      <td><code>${escapeHTML(f.flightNumber)}</code></td>
      <td><strong>${escapeHTML(f.airline)}</strong><br><span style="font-size: 0.75rem; color: #64748b;">${escapeHTML(f.aircraft)}</span></td>
      <td>${escapeHTML(f.origin)} &rarr; ${escapeHTML(f.destination)}</td>
      <td>${f.depTime} &rarr; ${f.arrTime}</td>
      <td>Econ: ₹${f.economyFare} | Biz: ₹${f.businessFare}</td>
      <td><strong>${f.availableSeats}</strong> / ${f.totalSeats}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="adminDeleteFlight('${f.id}')" style="color: #ef4444;">Delete</button>
      </td>
    </tr>
  `).join("");

  // Render Manifest Table
  const tbodyManifest = document.getElementById("admin-manifest-tbody");
  tbodyManifest.innerHTML = tickets.map(t => `
    <tr>
      <td><code>${escapeHTML(t.pnr)}</code></td>
      <td><strong>${escapeHTML(t.passengerName)}</strong><br><span style="font-size: 0.72rem; color: #64748b;">${escapeHTML(t.userEmail)}</span></td>
      <td>${escapeHTML(t.flightNumber)}</td>
      <td>${t.journeyDate}</td>
      <td>${t.seatNumber} (${t.cabinClass})</td>
      <td><strong>₹${t.totalFare.toLocaleString()}</strong></td>
      <td>${escapeHTML(t.paymentMethod)}</td>
      <td><span class="badge ${t.status.includes('Cancelled') ? 'badge-danger' : 'badge-success'}">${t.status.includes('Cancelled') ? 'Cancelled' : 'Confirmed'}</span></td>
    </tr>
  `).join("");
}

document.getElementById("btn-admin-add-flight").addEventListener("click", () => openModal("modal-flight-form"));

document.getElementById("form-save-flight").addEventListener("submit", (e) => {
  e.preventDefault();
  const fNo = document.getElementById("fl-in-no").value.trim().toUpperCase();
  const airline = document.getElementById("fl-in-airline").value.trim();
  const aircraft = document.getElementById("fl-in-aircraft").value.trim();
  const totalSeats = parseInt(document.getElementById("fl-in-seats").value);
  const origin = document.getElementById("fl-in-origin").value.trim().toUpperCase();
  const dest = document.getElementById("fl-in-dest").value.trim().toUpperCase();
  const depTime = document.getElementById("fl-in-deptime").value;
  const arrTime = document.getElementById("fl-in-arrtime").value;
  const economyFare = parseFloat(document.getElementById("fl-in-econ-fare").value);
  const businessFare = parseFloat(document.getElementById("fl-in-biz-fare").value);

  const newFlight = {
    id: "FL-" + fNo.replace(/[^A-Z0-9]/gi, ''),
    flightNumber: fNo,
    airline,
    aircraft,
    origin,
    originName: origin,
    destination: dest,
    destName: dest,
    depTime,
    arrTime,
    duration: "2h 30m",
    economyFare,
    businessFare,
    totalSeats,
    availableSeats: totalSeats,
    occupiedSeats: [],
    status: "On Time"
  };

  flights.unshift(newFlight);
  setStored("flights", flights);

  closeModal("modal-flight-form");
  showToast(`Flight ${fNo} successfully registered to global distribution!`, "success");
  renderFlights();
  renderAdminReports();
});

function adminDeleteFlight(flightId) {
  if (confirm("Remove flight schedule from active inventory?")) {
    flights = flights.filter(f => f.id !== flightId);
    setStored("flights", flights);
    showToast("Flight schedule deleted.", "info");
    renderFlights();
    renderAdminReports();
  }
}

// ==========================================
// 12. AUTH FORMS & FORGOT PASSWORD
// ==========================================
document.getElementById("form-login").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const pass = document.getElementById("login-pass").value;

  const found = users.find(u => u.email.toLowerCase() === email && u.password === pass);
  if (!found) {
    showToast("Invalid credentials! Please use demo credentials.", "danger");
    return;
  }

  currentUser = found;
  setStored("currentUser", currentUser);
  closeModal("modal-login");
  showToast(`Welcome back, ${currentUser.name}!`, "success");
  updateAuthUI();

  if (currentUser.role === "admin") switchTab("admin-reports");
  else switchTab("search-flights");
});

document.getElementById("form-register").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const phone = document.getElementById("reg-phone").value.trim();
  const password = document.getElementById("reg-pass").value;

  if (users.find(u => u.email.toLowerCase() === email)) {
    showToast("Account already exists with this email address!", "danger");
    return;
  }

  const newUser = { email, password, role: "user", name, phone };
  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast(`Welcome to AeroGlobe, ${name}!`, "success");
  updateAuthUI();
  switchTab("search-flights");
});

function openForgotModal() {
  closeModal("modal-login");
  openModal("modal-forgot-password");
}

document.getElementById("form-forgot-password").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("forgot-email").value.trim().toLowerCase();
  const newPass = document.getElementById("forgot-newpass").value;

  const user = users.find(u => u.email.toLowerCase() === email);
  if (!user) {
    showToast("No account found with this email.", "danger");
    return;
  }

  user.password = newPass;
  setStored("users", users);
  closeModal("modal-forgot-password");
  showToast("Password reset successfully! Please log in with your new password.", "success");
  openModal("modal-login");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  setStored("currentUser", null);
  updateAuthUI();
  showToast("Signed out.", "info");
  switchTab("search-flights");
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
  renderFlights();
  renderFeedbacks();
});
