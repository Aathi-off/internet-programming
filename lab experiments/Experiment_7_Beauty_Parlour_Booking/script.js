/**
 * Experiment 7: GlamourAura Luxury Salon & Beauty Parlour
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: Reservations Calendar, Stylist Slots, Real-time Slot Lockout, Simulated Stripe/PayPal, SMS Notifications & Staff Dashboard
 */

// ==========================================
// 1. DEFAULT SEED DATA
// ==========================================
const DEFAULT_SERVICES = [
  {
    id: "SRV-101",
    name: "HydraGlow Vitamin C Facial",
    category: "Skin & Facial",
    duration: "60 mins",
    price: 1800,
    icon: "✨",
    description: "Deep pore ultrasonic extraction, antioxidant Vitamin C infusion, and cooling jade roller lymphatic drainage."
  },
  {
    id: "SRV-102",
    name: "Moroccan Argan Oil Hair Spa",
    category: "Hair",
    duration: "75 mins",
    price: 2200,
    icon: "💇‍♀️",
    description: "Intense moisture repair treatment with pure Moroccan argan elixir, steam therapy, and head/shoulder acupressure."
  },
  {
    id: "SRV-103",
    name: "Gel Nail Extensions & Art",
    category: "Nails",
    duration: "90 mins",
    price: 1500,
    icon: "💅",
    description: "Sculpted gel extensions with custom chrome, glitter, or French ombre tips using chip-resistant salon polishes."
  },
  {
    id: "SRV-104",
    name: "Aromatherapy Deep Tissue Body Massage",
    category: "Spa & Massage",
    duration: "60 mins",
    price: 2800,
    icon: "🌿",
    description: "Holistic Swedish and deep tissue pressure techniques using therapeutic lavender and eucalyptus essential oils."
  },
  {
    id: "SRV-105",
    name: "Bridal HD Airbrush Makeup & Draping",
    category: "Bridal & Makeup",
    duration: "120 mins",
    price: 6500,
    icon: "👰",
    description: "Waterproof HD airbrush application, lashes, sophisticated hair updo, and bridal saree/lehenga draping."
  },
  {
    id: "SRV-106",
    name: "Keratin Smooth Hair Straightening",
    category: "Hair",
    duration: "150 mins",
    price: 4500,
    icon: "✂️",
    description: "Formaldehyde-free keratin bonding treatment for frizz-free, mirror-gloss hair lasting up to 5 months."
  }
];

const DEFAULT_STYLISTS = [
  { id: "STY-1", name: "Natasha Roy", specialty: "Master Hair Stylist & Colorist", exp: "8 Years Exp", avatar: "👩‍🦰" },
  { id: "STY-2", name: "Pooja Varma", specialty: "Senior Aesthetician & Skin Expert", exp: "6 Years Exp", avatar: "👩" },
  { id: "STY-3", name: "Mehak Khan", specialty: "Celebrity Bridal Makeup Artist", exp: "10 Years Exp", avatar: "👸" }
];

const DEFAULT_USERS = [
  {
    email: "client@glamour.com",
    password: "glam123",
    role: "client",
    name: "Radhika Sharma",
    phone: "+91 98765 43210"
  },
  {
    email: "manager@glamour.com",
    password: "admin123",
    role: "manager",
    name: "Elena Gilbert (Salon Director)",
    phone: "+91 44 2822 5500"
  }
];

const DEFAULT_APPOINTMENTS = [
  {
    id: "APT-401",
    clientEmail: "client@glamour.com",
    clientName: "Radhika Sharma",
    phone: "+91 98765 43210",
    serviceId: "SRV-101",
    serviceName: "HydraGlow Vitamin C Facial",
    stylistName: "Pooja Varma",
    date: "2026-11-28",
    slot: "11:30 AM",
    feePaid: 1800,
    paymentMode: "Full Payment (Stripe)",
    status: "Confirmed",
    reminderSent: true
  }
];

const DEFAULT_LOCKED_SLOTS = [
  { date: "2026-11-28", stylistName: "Natasha Roy", slot: "01:00 PM", reason: "Stylist Lunch Break" }
];

const DEFAULT_REVIEWS = [
  {
    author: "Sneha Nair",
    stylist: "Natasha Roy",
    rating: 5,
    date: "2026-11-24",
    text: "Natasha is incredible with balayage and curls! The salon ambiance is serene and luxurious."
  },
  {
    author: "Divya Krishnan",
    stylist: "Pooja Varma",
    rating: 5,
    date: "2026-11-20",
    text: "The HydraGlow facial took away months of work stress and dull skin. Super polite staff!"
  }
];

// ==========================================
// 2. STORAGE MANAGEMENT
// ==========================================
function getStored(key, fallback) {
  const d = localStorage.getItem(`parlour_exp7_${key}`);
  return d ? JSON.parse(d) : fallback;
}

function setStored(key, val) {
  localStorage.setItem(`parlour_exp7_${key}`, JSON.stringify(val));
}

let services = getStored("services", DEFAULT_SERVICES);
let stylists = getStored("stylists", DEFAULT_STYLISTS);
let users = getStored("users", DEFAULT_USERS);
let appointments = getStored("appointments", DEFAULT_APPOINTMENTS);
let lockedSlots = getStored("lockedSlots", DEFAULT_LOCKED_SLOTS);
let reviews = getStored("reviews", DEFAULT_REVIEWS);

let currentUser = getStored("currentUser", users[0]);
let activeSelectedSlot = null;

// ==========================================
// 3. TOAST HELPER
// ==========================================
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #db2777";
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

  document.querySelectorAll(".mgr-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mgr-tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".mgr-pane").forEach(p => p.classList.remove("active"));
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

  if (tabId === "services") renderServices();
  else if (tabId === "calendar-slots") renderCalendarTab();
  else if (tabId === "reviews") renderReviews();
  else if (tabId === "my-account") renderClientAppointments();
  else if (tabId === "manager-panel") renderManagerPanel();
}

// ==========================================
// 5. AUTHENTICATION & DEMO LOGIN
// ==========================================
function updateAuthUI() {
  const loggedOut = document.getElementById("auth-logged-out");
  const loggedIn = document.getElementById("auth-logged-in");
  const userNavs = document.querySelectorAll(".user-only");
  const managerNavs = document.querySelectorAll(".manager-only");

  if (currentUser) {
    loggedOut.classList.add("hidden");
    loggedIn.classList.remove("hidden");
    document.getElementById("avatar-char").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role === "manager" ? "Salon Manager" : "Client";

    if (currentUser.role === "manager") {
      userNavs.forEach(el => el.classList.add("hidden"));
      managerNavs.forEach(el => el.classList.remove("hidden"));
    } else {
      userNavs.forEach(el => el.classList.remove("hidden"));
      managerNavs.forEach(el => el.classList.add("hidden"));
    }
  } else {
    loggedOut.classList.remove("hidden");
    loggedIn.classList.add("hidden");
    userNavs.forEach(el => el.classList.add("hidden"));
    managerNavs.forEach(el => el.classList.add("hidden"));
  }
}

function quickLogin(role) {
  if (role === "manager") {
    currentUser = users.find(u => u.role === "manager");
    setStored("currentUser", currentUser);
    showToast("Logged in as Salon Manager", "success");
    updateAuthUI();
    switchTab("manager-panel");
  } else {
    currentUser = users.find(u => u.role === "client");
    setStored("currentUser", currentUser);
    showToast(`Logged in as Client: ${currentUser.name}`, "success");
    updateAuthUI();
    switchTab("services");
  }
}

function resetToSampleData() {
  if (confirm("Reset beauty parlour database back to factory sample state?")) {
    localStorage.removeItem("parlour_exp7_services");
    localStorage.removeItem("parlour_exp7_stylists");
    localStorage.removeItem("parlour_exp7_users");
    localStorage.removeItem("parlour_exp7_appointments");
    localStorage.removeItem("parlour_exp7_lockedSlots");
    localStorage.removeItem("parlour_exp7_reviews");
    localStorage.removeItem("parlour_exp7_currentUser");

    services = DEFAULT_SERVICES;
    stylists = DEFAULT_STYLISTS;
    users = DEFAULT_USERS;
    appointments = DEFAULT_APPOINTMENTS;
    lockedSlots = DEFAULT_LOCKED_SLOTS;
    reviews = DEFAULT_REVIEWS;
    currentUser = users[0];

    setStored("services", services);
    setStored("stylists", stylists);
    setStored("users", users);
    setStored("appointments", appointments);
    setStored("lockedSlots", lockedSlots);
    setStored("reviews", reviews);
    setStored("currentUser", currentUser);

    showToast("Salon database restored to sample data!", "success");
    updateAuthUI();
    renderServices();
    renderStylists();
    renderReviews();
  }
}

// ==========================================
// 6. SERVICES & STYLISTS DISPLAY
// ==========================================
function filterServices(category) {
  document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
  event.target.classList.add("active");
  renderServices(category);
}

function renderServices(selectedCat = "all") {
  const container = document.getElementById("services-container");
  const filtered = selectedCat === "all" ? services : services.filter(s => s.category === selectedCat);

  container.innerHTML = filtered.map(s => `
    <div class="service-card">
      <div class="service-header-row">
        <span class="service-icon">${s.icon || '💆‍♀️'}</span>
        <span class="badge badge-accent">${escapeHTML(s.duration)}</span>
      </div>
      <h4>${escapeHTML(s.name)}</h4>
      <p class="service-desc">${escapeHTML(s.description)}</p>
      <div class="service-footer">
        <span class="service-price">₹${s.price.toLocaleString()}</span>
        <button class="btn btn-primary btn-sm" onclick="selectServiceAndBook('${s.id}')">Book Appointment</button>
      </div>
    </div>
  `).join("");
}

function renderStylists() {
  const container = document.getElementById("stylists-container");
  container.innerHTML = stylists.map(st => `
    <div class="stylist-card">
      <div class="stylist-avatar">${st.avatar}</div>
      <h4>${escapeHTML(st.name)}</h4>
      <p class="stylist-specialty">${escapeHTML(st.specialty)}</p>
      <span style="font-size: 0.75rem; color: #71717a;">${escapeHTML(st.exp)}</span>
    </div>
  `).join("");
}

function selectServiceAndBook(serviceId) {
  switchTab("calendar-slots");
  document.getElementById("b-service").value = serviceId;
  updateBookingFareDisplay();
}

// ==========================================
// 7. RESERVATIONS CALENDAR & SLOT MATRIX
// ==========================================
const DAILY_HOURS = ["10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM", "07:00 PM"];

function renderCalendarTab() {
  // Populate stylists in pickers
  const stPicker = document.getElementById("slot-stylist-picker");
  const lockStylist = document.getElementById("lock-stylist");
  const revStylist = document.getElementById("rev-stylist");

  const stOptions = stylists.map(s => `<option value="${escapeHTML(s.name)}">${escapeHTML(s.name)} (${escapeHTML(s.specialty)})</option>`).join("");
  stPicker.innerHTML = stOptions;
  if (lockStylist) lockStylist.innerHTML = stOptions;
  if (revStylist) revStylist.innerHTML = stylists.map(s => `<option value="${escapeHTML(s.name)}">${escapeHTML(s.name)}</option>`).join("");

  // Populate services dropdown
  const srvDropdown = document.getElementById("b-service");
  srvDropdown.innerHTML = services.map(s => `<option value="${s.id}">${escapeHTML(s.name)} (₹${s.price})</option>`).join("");

  // Date default to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateStr = tomorrow.toISOString().split("T")[0];
  document.getElementById("slot-date-picker").value = dateStr;
  if (document.getElementById("lock-date")) document.getElementById("lock-date").value = dateStr;

  if (currentUser) {
    document.getElementById("b-client-name").value = currentUser.name || "";
    document.getElementById("b-client-phone").value = currentUser.phone || "";
    document.getElementById("b-client-email").value = currentUser.email || "";
  }

  renderSlotsForSelectedDate();
  updateBookingFareDisplay();
}

function renderSlotsForSelectedDate() {
  const chosenDate = document.getElementById("slot-date-picker").value;
  const chosenStylist = document.getElementById("slot-stylist-picker").value;
  const matrix = document.getElementById("daily-slots-matrix");

  activeSelectedSlot = null;
  document.getElementById("b-selected-slot-text").textContent = "Please click a slot on the left";
  document.getElementById("btn-confirm-booking").disabled = true;

  matrix.innerHTML = DAILY_HOURS.map(hour => {
    // Check if slot is booked by appointment
    const isBooked = appointments.some(a => a.date === chosenDate && a.stylistName === chosenStylist && a.slot === hour && a.status === "Confirmed");
    // Check if slot is locked out by manager
    const isLocked = lockedSlots.some(l => l.date === chosenDate && l.stylistName === chosenStylist && l.slot === hour);

    const isUnavailable = isBooked || isLocked;
    const lockReason = isBooked ? "Booked by Client" : isLocked ? "Locked Out by Staff" : "";

    return `
      <button type="button" class="slot-btn ${isUnavailable ? 'locked' : ''}" 
        ${isUnavailable ? `disabled title="${lockReason}"` : ''} 
        onclick="chooseTimeSlot('${hour}', this)">
        ${hour}
      </button>
    `;
  }).join("");
}

function chooseTimeSlot(slotStr, btnElem) {
  document.querySelectorAll(".slot-btn").forEach(b => b.classList.remove("selected"));
  btnElem.classList.add("selected");
  activeSelectedSlot = slotStr;

  const chosenDate = document.getElementById("slot-date-picker").value;
  document.getElementById("b-selected-slot-text").textContent = `${chosenDate} at ${slotStr}`;
  document.getElementById("btn-confirm-booking").disabled = false;
}

function updateBookingFareDisplay() {
  const srvId = document.getElementById("b-service").value;
  const srv = services.find(s => s.id === srvId);
  if (!srv) return;

  const payMode = document.querySelector('input[name="salon-pay-mode"]:checked').value;
  const isDeposit = payMode.includes("Deposit");
  const payable = isDeposit ? Math.round(srv.price * 0.3) : srv.price;

  document.getElementById("b-service-fare").textContent = `₹${srv.price.toLocaleString()}`;
  document.getElementById("b-payable-amount").textContent = `₹${payable.toLocaleString()} ${isDeposit ? '(30% Deposit)' : '(Full)'}`;
}

document.querySelectorAll('input[name="salon-pay-mode"]').forEach(r => {
  r.addEventListener("change", updateBookingFareDisplay);
});

// Confirm Booking Form
document.getElementById("form-book-appointment").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) {
    showToast("Please sign in to complete your appointment booking.", "warning");
    openModal("modal-login");
    return;
  }

  if (!activeSelectedSlot) {
    showToast("Please select an available appointment time slot!", "danger");
    return;
  }

  const srvId = document.getElementById("b-service").value;
  const service = services.find(s => s.id === srvId);
  const chosenDate = document.getElementById("slot-date-picker").value;
  const chosenStylist = document.getElementById("slot-stylist-picker").value;
  const name = document.getElementById("b-client-name").value.trim();
  const phone = document.getElementById("b-client-phone").value.trim();
  const email = document.getElementById("b-client-email").value.trim();
  const payMode = document.querySelector('input[name="salon-pay-mode"]:checked').value;

  const isDeposit = payMode.includes("Deposit");
  const feePaid = isDeposit ? Math.round(service.price * 0.3) : service.price;

  const newAppt = {
    id: "APT-" + Math.floor(100 + Math.random() * 900),
    clientEmail: email,
    clientName: name,
    phone,
    serviceId: service.id,
    serviceName: service.name,
    stylistName: chosenStylist,
    date: chosenDate,
    slot: activeSelectedSlot,
    feePaid,
    paymentMode: payMode,
    status: "Confirmed",
    reminderSent: true
  };

  appointments.unshift(newAppt);
  setStored("appointments", appointments);

  showToast(`Appointment #${newAppt.id} Confirmed! SMS reminder dispatched to ${phone}.`, "success");
  renderSlotsForSelectedDate();
  switchTab("my-account");
});

// ==========================================
// 8. CLIENT APPOINTMENTS (RESCHEDULE / CANCEL)
// ==========================================
function renderClientAppointments() {
  const tbody = document.getElementById("client-bookings-tbody");
  const myAppts = appointments.filter(a => currentUser && a.clientEmail.toLowerCase() === currentUser.email.toLowerCase());

  if (myAppts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 2rem; color: #71717a;">No salon appointments booked. Check calendar to reserve a slot!</td></tr>`;
    return;
  }

  tbody.innerHTML = myAppts.map(a => `
    <tr>
      <td><code>${escapeHTML(a.id)}</code></td>
      <td><strong>${escapeHTML(a.serviceName)}</strong></td>
      <td>${escapeHTML(a.stylistName)}</td>
      <td><strong>${a.date}</strong> &bull; ${a.slot}</td>
      <td>₹${a.feePaid.toLocaleString()}</td>
      <td>${escapeHTML(a.paymentMode)}</td>
      <td><span class="badge ${a.status === 'Cancelled' ? 'badge-danger' : 'badge-success'}">${a.status}</span></td>
      <td>
        ${
          a.status !== "Cancelled"
            ? `<button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="cancelAppointment('${a.id}')">Cancel</button>`
            : `<span style="font-size: 0.75rem; color: #a1a1aa;">Cancelled</span>`
        }
      </td>
    </tr>
  `).join("");
}

function cancelAppointment(apptId) {
  const appt = appointments.find(a => a.id === apptId);
  if (!appt) return;

  if (confirm(`Cancel appointment #${appt.id} for ${appt.serviceName}? Simulated refund of ₹${appt.feePaid} will be processed.`)) {
    appt.status = "Cancelled";
    setStored("appointments", appointments);
    showToast(`Appointment #${appt.id} cancelled. Slot released.`, "info");
    renderClientAppointments();
  }
}

// ==========================================
// 9. CLIENT REVIEWS & FEEDBACK
// ==========================================
function renderReviews() {
  const container = document.getElementById("reviews-feed-container");
  container.innerHTML = reviews.map(r => `
    <div class="feedback-item">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <strong>${escapeHTML(r.author)}</strong>
        <span style="color: #eab308; font-size: 0.85rem;">${"⭐".repeat(r.rating)}</span>
      </div>
      <span style="font-size: 0.75rem; color: #db2777; font-weight: 600;">Stylist: ${escapeHTML(r.stylist)}</span>
      <p style="font-size: 0.85rem; color: #52525b; margin-top: 0.35rem;">"${escapeHTML(r.text)}"</p>
      <span style="font-size: 0.7rem; color: #a1a1aa; display: block; margin-top: 0.35rem;">Posted on ${r.date}</span>
    </div>
  `).join("");
}

document.getElementById("form-salon-review").addEventListener("submit", (e) => {
  e.preventDefault();
  const author = document.getElementById("rev-author").value.trim();
  const stylist = document.getElementById("rev-stylist").value;
  const rating = parseInt(document.getElementById("rev-stars").value);
  const text = document.getElementById("rev-text").value.trim();

  reviews.unshift({
    author,
    stylist,
    rating,
    date: new Date().toISOString().split("T")[0],
    text
  });

  setStored("reviews", reviews);
  showToast("Thank you for reviewing your beauty treatment!", "success");
  document.getElementById("form-salon-review").reset();
  renderReviews();
});

// ==========================================
// 10. SALON MANAGER DASHBOARD & LOCKOUT
// ==========================================
function renderManagerPanel() {
  renderManagerReservations();
  renderManagerServices();
  renderLockedSlots();
}

function renderManagerReservations() {
  const tbody = document.getElementById("mgr-reservations-tbody");
  tbody.innerHTML = appointments.map(a => `
    <tr>
      <td><code>${escapeHTML(a.id)}</code></td>
      <td><strong>${escapeHTML(a.clientName)}</strong><br><span style="font-size: 0.72rem; color: #71717a;">${escapeHTML(a.phone)}</span></td>
      <td>${escapeHTML(a.serviceName)}<br><span style="font-size: 0.75rem; color: #db2777;">Stylist: ${escapeHTML(a.stylistName)}</span></td>
      <td>${a.date} (${a.slot})</td>
      <td>₹${a.feePaid.toLocaleString()}</td>
      <td><span class="badge ${a.status === 'Cancelled' ? 'badge-danger' : 'badge-success'}">${a.status}</span></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="sendSmsReminder('${a.id}')">📲 Send SMS</button>
      </td>
    </tr>
  `).join("");
}

function sendSmsReminder(apptId) {
  const appt = appointments.find(a => a.id === apptId);
  if (!appt) return;
  alert(`SIMULATED SMS SENT TO ${appt.phone}:\n"Dear ${appt.clientName}, your appointment at GlamourAura for ${appt.serviceName} with ${appt.stylistName} is scheduled for ${appt.date} at ${appt.slot}. See you soon!"`);
  showToast(`Reminder SMS dispatched to ${appt.clientName}!`, "success");
}

function renderManagerServices() {
  const tbody = document.getElementById("mgr-services-tbody");
  tbody.innerHTML = services.map(s => `
    <tr>
      <td><strong>${escapeHTML(s.name)}</strong></td>
      <td><span class="badge badge-accent">${escapeHTML(s.category)}</span></td>
      <td>${escapeHTML(s.duration)}</td>
      <td><strong style="color: #db2777;">₹${s.price.toLocaleString()}</strong></td>
      <td>
        <button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="deleteService('${s.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

function deleteService(sId) {
  if (confirm("Remove this service from salon offerings?")) {
    services = services.filter(s => s.id !== sId);
    setStored("services", services);
    showToast("Service removed.", "info");
    renderServices();
    renderManagerServices();
  }
}

document.getElementById("btn-admin-add-service").addEventListener("click", () => {
  document.getElementById("form-save-service").reset();
  openModal("modal-service-form");
});

document.getElementById("form-save-service").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("s-title").value.trim();
  const category = document.getElementById("s-cat").value;
  const duration = document.getElementById("s-duration").value.trim();
  const price = parseInt(document.getElementById("s-price").value);
  const description = document.getElementById("s-desc").value.trim();

  const newSrv = {
    id: "SRV-" + Math.floor(100 + Math.random() * 900),
    name,
    category,
    duration,
    price,
    icon: category === "Hair" ? "💇‍♀️" : category === "Nails" ? "💅" : "✨",
    description
  };

  services.push(newSrv);
  setStored("services", services);

  closeModal("modal-service-form");
  showToast(`New Service "${name}" added to salon menu!`, "success");
  renderServices();
  renderManagerServices();
});

// Lockout hours
function renderLockedSlots() {
  const container = document.getElementById("locked-slots-list");
  if (lockedSlots.length === 0) {
    container.innerHTML = `<span style="font-size: 0.82rem; color: #71717a;">No lockout hours set. All standard hours open.</span>`;
    return;
  }

  container.innerHTML = lockedSlots.map((l, idx) => `
    <div style="display: flex; justify-content: space-between; align-items: center; background: #faf7f5; padding: 0.5rem 0.85rem; border-radius: 6px; margin-bottom: 0.4rem; font-size: 0.85rem;">
      <span>🔒 <strong>${l.date}</strong> &bull; ${l.slot} (${l.stylistName}) - <em>${l.reason}</em></span>
      <button class="btn btn-sm" style="color: #ef4444; background: none; border: none;" onclick="removeLockout(${idx})">✕ Unlock</button>
    </div>
  `).join("");
}

document.getElementById("form-lockout-slot").addEventListener("submit", (e) => {
  e.preventDefault();
  const date = document.getElementById("lock-date").value;
  const stylistName = document.getElementById("lock-stylist").value;
  const slot = document.getElementById("lock-slot").value;

  lockedSlots.push({ date, stylistName, slot, reason: "Manager Lockout" });
  setStored("lockedSlots", lockedSlots);

  showToast(`Locked out ${slot} on ${date} for ${stylistName}`, "info");
  renderLockedSlots();
});

function removeLockout(idx) {
  lockedSlots.splice(idx, 1);
  setStored("lockedSlots", lockedSlots);
  renderLockedSlots();
  showToast("Time slot unlocked.", "success");
}

// ==========================================
// 11. AUTH FORMS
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

  if (currentUser.role === "manager") switchTab("manager-panel");
  else switchTab("services");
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

  const newUser = { email, password, role: "client", name, phone };
  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast(`Welcome to GlamourAura, ${name}!`, "success");
  updateAuthUI();
  switchTab("services");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  setStored("currentUser", null);
  updateAuthUI();
  showToast("Logged out.", "info");
  switchTab("services");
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
  updateAuthUI();
  renderServices();
  renderStylists();
  renderReviews();
});
