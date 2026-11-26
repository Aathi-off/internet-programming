/**
 * Experiment 8: MedCare Hospital Online Appointment Booking System
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: Doctor Search by Specialty & Location, Digital Check-in Form, Simulated Map, Appointment Status & Admin Stats
 */

// ==========================================
// 1. DEFAULT SEED DATA
// ==========================================
const DEFAULT_DOCTORS = [
  {
    id: "DOC-101",
    name: "Dr. Karthik Subramanian",
    specialty: "Cardiology",
    location: "Chennai - Adyar",
    qualifications: "MBBS, MD, DM (Cardiology) • 15 Yrs Exp",
    timings: "09:00 AM - 02:00 PM",
    fee: 800,
    rating: 4.9,
    avatar: "👨‍⚕️"
  },
  {
    id: "DOC-102",
    name: "Dr. Priya Natarajan",
    specialty: "Pediatrics",
    location: "Chennai - Anna Nagar",
    qualifications: "MBBS, DCH, DNB (Pediatrics) • 11 Yrs Exp",
    timings: "10:00 AM - 04:00 PM",
    fee: 600,
    rating: 4.8,
    avatar: "👩‍⚕️"
  },
  {
    id: "DOC-103",
    name: "Dr. Arvind Krishnan",
    specialty: "Orthopedics",
    location: "Bangalore - Indiranagar",
    qualifications: "MBBS, MS (Ortho), Joint Replacement Specialist • 14 Yrs Exp",
    timings: "11:00 AM - 06:00 PM",
    fee: 900,
    rating: 4.7,
    avatar: "👨‍⚕️"
  },
  {
    id: "DOC-104",
    name: "Dr. Divya Raghavan",
    specialty: "Dermatology",
    location: "Chennai - Adyar",
    qualifications: "MBBS, MD (Dermatology & Cosmetology) • 9 Yrs Exp",
    timings: "02:00 PM - 07:00 PM",
    fee: 650,
    rating: 4.9,
    avatar: "👩‍⚕️"
  },
  {
    id: "DOC-105",
    name: "Dr. Sanjay Menon",
    specialty: "Neurology",
    location: "Coimbatore - RS Puram",
    qualifications: "MBBS, DM (Neurology) • 18 Yrs Exp",
    timings: "09:30 AM - 03:30 PM",
    fee: 1000,
    rating: 4.8,
    avatar: "👨‍⚕️"
  },
  {
    id: "DOC-106",
    name: "Dr. Kavitha Venkat",
    specialty: "General Medicine",
    location: "Chennai - Anna Nagar",
    qualifications: "MBBS, MD (Internal Medicine) • 12 Yrs Exp",
    timings: "08:30 AM - 01:30 PM",
    fee: 500,
    rating: 4.6,
    avatar: "👩‍⚕️"
  }
];

const DEFAULT_HOSPITALS = [
  {
    id: "HOSP-01",
    name: "MedCare Heart & Multispecialty Center - Adyar",
    location: "Chennai - Adyar",
    address: "42 Sardar Patel Road, Adyar, Chennai - 600020",
    helpline: "044-2441-9999",
    coords: "13.0068° N, 80.2574° E"
  },
  {
    id: "HOSP-02",
    name: "MedCare Mother & Child Care - Anna Nagar",
    location: "Chennai - Anna Nagar",
    address: "18 2nd Avenue, Anna Nagar East, Chennai - 600102",
    helpline: "044-2620-8888",
    coords: "13.0850° N, 80.2101° E"
  },
  {
    id: "HOSP-03",
    name: "MedCare Ortho & Trauma Institute - Indiranagar",
    location: "Bangalore - Indiranagar",
    address: "100 Feet Road, HAL 2nd Stage, Bangalore - 560038",
    helpline: "080-4123-7777",
    coords: "12.9784° N, 77.6408° E"
  },
  {
    id: "HOSP-04",
    name: "MedCare Neuro & Wellness Wing - RS Puram",
    location: "Coimbatore - RS Puram",
    address: "55 DB Road, RS Puram, Coimbatore - 641002",
    helpline: "0422-254-6666",
    coords: "11.0086° N, 76.9506° E"
  }
];

const DEFAULT_USERS = [
  {
    email: "patient@medcare.org",
    password: "med123",
    role: "patient",
    name: "Aathi Vigneshwar",
    phone: "+91 98765 43210"
  },
  {
    email: "admin@medcare.org",
    password: "admin123",
    role: "admin",
    name: "Dr. R. Sundar (Medical Superintendent)",
    phone: "+91 44 2441 9000"
  }
];

const DEFAULT_APPOINTMENTS = [
  {
    id: "MC-5001",
    patientEmail: "patient@medcare.org",
    patientName: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    docId: "DOC-101",
    docName: "Dr. Karthik Subramanian",
    specialty: "Cardiology",
    location: "Chennai - Adyar",
    date: "2026-11-28",
    slot: "11:00 AM",
    symptoms: "Annual cardiac wellness checkup and ECG review.",
    fee: 800,
    checkInSubmitted: true,
    status: "Confirmed"
  }
];

const DEFAULT_REVIEWS = [
  {
    docName: "Dr. Karthik Subramanian",
    patientName: "Suresh Babu",
    rating: 5,
    date: "2026-11-22",
    comment: "Very calm and thorough diagnosis. Explained my echocardiogram report clearly without rushing."
  },
  {
    docName: "Dr. Priya Natarajan",
    patientName: "Lakshmi Narayanan",
    rating: 5,
    date: "2026-11-18",
    comment: "Best pediatrician in Anna Nagar! My daughter felt completely comfortable during vaccination."
  }
];

// ==========================================
// 2. STORAGE SYSTEM
// ==========================================
function getStored(key, fallback) {
  const d = localStorage.getItem(`med_exp8_${key}`);
  return d ? JSON.parse(d) : fallback;
}

function setStored(key, val) {
  localStorage.setItem(`med_exp8_${key}`, JSON.stringify(val));
}

let doctors = getStored("doctors", DEFAULT_DOCTORS);
let hospitals = getStored("hospitals", DEFAULT_HOSPITALS);
let users = getStored("users", DEFAULT_USERS);
let appointments = getStored("appointments", DEFAULT_APPOINTMENTS);
let reviews = getStored("reviews", DEFAULT_REVIEWS);

let currentUser = getStored("currentUser", users[0]);

// ==========================================
// 3. TOAST HELPER
// ==========================================
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #0d9488";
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

  if (tabId === "doctors") renderDoctors();
  else if (tabId === "hospitals") renderHospitals();
  else if (tabId === "reviews") renderReviews();
  else if (tabId === "my-appointments") renderPatientAppointments();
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
    document.getElementById("user-display-role").textContent = currentUser.role === "admin" ? "Hospital Admin" : "Patient";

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
    showToast("Logged in as Hospital Administrator", "success");
    updateAuthUI();
    switchTab("admin-panel");
  } else {
    currentUser = users.find(u => u.role === "patient");
    setStored("currentUser", currentUser);
    showToast(`Logged in as Patient: ${currentUser.name}`, "success");
    updateAuthUI();
    switchTab("doctors");
  }
}

function resetToSampleData() {
  if (confirm("Reset MedCare hospital data back to sample state?")) {
    localStorage.removeItem("med_exp8_doctors");
    localStorage.removeItem("med_exp8_hospitals");
    localStorage.removeItem("med_exp8_users");
    localStorage.removeItem("med_exp8_appointments");
    localStorage.removeItem("med_exp8_reviews");
    localStorage.removeItem("med_exp8_currentUser");

    doctors = DEFAULT_DOCTORS;
    hospitals = DEFAULT_HOSPITALS;
    users = DEFAULT_USERS;
    appointments = DEFAULT_APPOINTMENTS;
    reviews = DEFAULT_REVIEWS;
    currentUser = users[0];

    setStored("doctors", doctors);
    setStored("hospitals", hospitals);
    setStored("users", users);
    setStored("appointments", appointments);
    setStored("reviews", reviews);
    setStored("currentUser", currentUser);

    showToast("Hospital records reset to sample data!", "success");
    updateAuthUI();
    renderDoctors();
    renderHospitals();
    renderReviews();
  }
}

// ==========================================
// 6. DOCTORS SEARCH & FILTER
// ==========================================
function initFilters() {
  document.getElementById("search-doc-query").addEventListener("input", renderDoctors);
  document.getElementById("filter-specialty").addEventListener("change", renderDoctors);
  document.getElementById("filter-location").addEventListener("change", renderDoctors);
}

function renderDoctors() {
  const container = document.getElementById("doctors-container");
  const query = document.getElementById("search-doc-query").value.toLowerCase().trim();
  const spec = document.getElementById("filter-specialty").value;
  const loc = document.getElementById("filter-location").value;

  const filtered = doctors.filter(d => {
    const matchQ = d.name.toLowerCase().includes(query) || d.specialty.toLowerCase().includes(query);
    const matchS = (spec === "all" || d.specialty === spec);
    const matchL = (loc === "all" || d.location === loc);
    return matchQ && matchS && matchL;
  });

  document.getElementById("doctor-count-heading").textContent = `${filtered.length} Specialist${filtered.length === 1 ? '' : 's'} Available`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; background: #fff; border: 1px dashed #cbd5e1; border-radius: 12px; padding: 3rem; text-align: center;">
        <span style="font-size: 2.5rem;">🩺</span>
        <h4 style="margin-top: 0.5rem; color: #0f766e;">No specialists match your search criteria</h4>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(d => `
    <div class="doc-card">
      <div class="doc-top">
        <div class="doc-avatar">${d.avatar || '👨‍⚕️'}</div>
        <div>
          <h4>${escapeHTML(d.name)}</h4>
          <span class="doc-spec">${escapeHTML(d.specialty)} &bull; ⭐ ${d.rating}</span>
        </div>
      </div>
      <div class="doc-meta">
        <div>🎓 ${escapeHTML(d.qualifications)}</div>
        <div>📍 <strong>${escapeHTML(d.location)}</strong></div>
        <div>🕒 OPD: ${escapeHTML(d.timings)}</div>
      </div>
      <div class="doc-footer">
        <span class="doc-fee">₹${d.fee} <span style="font-size: 0.72rem; color: #64748b; font-weight: 400;">/ visit</span></span>
        <button class="btn btn-primary btn-sm" onclick="openBookApptModal('${d.id}')">Book Slot</button>
      </div>
    </div>
  `).join("");
}

// ==========================================
// 7. APPOINTMENT BOOKING & CHECK-IN
// ==========================================
function openBookApptModal(docId) {
  if (!currentUser) {
    showToast("Please sign in as patient to book an appointment", "warning");
    openModal("modal-login");
    return;
  }

  const doc = doctors.find(d => d.id === docId);
  if (!doc) return;

  document.getElementById("book-doc-id").value = doc.id;
  document.getElementById("modal-doc-name").textContent = `Book Appointment with ${doc.name}`;
  document.getElementById("modal-doc-meta").textContent = `${doc.specialty} • ${doc.location}`;
  document.getElementById("modal-doc-fee").textContent = `₹${doc.fee}`;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById("appt-date").value = tomorrow.toISOString().split("T")[0];

  if (currentUser) {
    document.getElementById("appt-patient-name").value = currentUser.name || "";
    document.getElementById("appt-patient-phone").value = currentUser.phone || "";
  }
  document.getElementById("appt-symptoms").value = "";

  openModal("modal-book-appt");
}

document.getElementById("form-book-appt").addEventListener("submit", (e) => {
  e.preventDefault();
  const docId = document.getElementById("book-doc-id").value;
  const doc = doctors.find(d => d.id === docId);
  if (!doc) return;

  const date = document.getElementById("appt-date").value;
  const slot = document.getElementById("appt-slot").value;
  const pName = document.getElementById("appt-patient-name").value.trim();
  const pPhone = document.getElementById("appt-patient-phone").value.trim();
  const symptoms = document.getElementById("appt-symptoms").value.trim();

  const newAppt = {
    id: "MC-" + Math.floor(1000 + Math.random() * 9000),
    patientEmail: currentUser ? currentUser.email : "patient@medcare.org",
    patientName: pName,
    phone: pPhone,
    docId: doc.id,
    docName: doc.name,
    specialty: doc.specialty,
    location: doc.location,
    date,
    slot,
    symptoms,
    fee: doc.fee,
    checkInSubmitted: true,
    status: "Confirmed"
  };

  appointments.unshift(newAppt);
  setStored("appointments", appointments);

  closeModal("modal-book-appt");
  showToast(`Appointment #${newAppt.id} Confirmed! Check-in form recorded & SMS reminder sent to ${pPhone}.`, "success");
  switchTab("my-appointments");
});

// ==========================================
// 8. HOSPITALS & SIMULATED MAP LOCATOR
// ==========================================
function renderHospitals() {
  const container = document.getElementById("hospitals-container");
  container.innerHTML = hospitals.map(h => `
    <div class="hospital-card">
      <span class="badge badge-accent">${escapeHTML(h.location)}</span>
      <h4 class="mt-2">${escapeHTML(h.name)}</h4>
      <p style="font-size: 0.85rem; color: #64748b; margin: 0.5rem 0;">📍 ${escapeHTML(h.address)}</p>
      <p style="font-size: 0.85rem; color: #0f766e; font-weight: 600;">📞 Emergency: ${escapeHTML(h.helpline)}</p>
      <button class="btn btn-outline btn-sm mt-3" onclick="openHospitalMapModal('${h.id}')">🗺️ View Google Map</button>
    </div>
  `).join("");
}

function openHospitalMapModal(hospId) {
  const hosp = hospitals.find(h => h.id === hospId);
  if (!hosp) return;

  document.getElementById("map-hosp-name").textContent = hosp.name;
  document.getElementById("map-hosp-addr").textContent = hosp.address;
  document.getElementById("map-coords").textContent = hosp.coords;
  document.getElementById("map-external-link").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hosp.address)}`;

  openModal("modal-hospital-map");
}

// ==========================================
// 9. PATIENT APPOINTMENTS & CANCELLATION
// ==========================================
function renderPatientAppointments() {
  const tbody = document.getElementById("patient-appts-tbody");
  const myAppts = appointments.filter(a => currentUser && a.patientEmail.toLowerCase() === currentUser.email.toLowerCase());

  if (myAppts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #94a3b8;">No appointments scheduled. Book a consultation in the Find Doctors tab!</td></tr>`;
    return;
  }

  tbody.innerHTML = myAppts.map(a => `
    <tr>
      <td><code>${escapeHTML(a.id)}</code></td>
      <td><strong>${escapeHTML(a.docName)}</strong><br><span style="font-size: 0.75rem; color: #0d9488;">${escapeHTML(a.specialty)}</span></td>
      <td>${escapeHTML(a.location)}</td>
      <td><strong>${a.date}</strong> &bull; ${a.slot}</td>
      <td><span class="badge badge-success">✓ Submitted</span><br><span style="font-size: 0.72rem; color: #64748b;">${escapeHTML(a.symptoms.substring(0, 32))}...</span></td>
      <td><span class="badge ${a.status === 'Cancelled' ? 'badge-danger' : a.status === 'Completed' ? 'badge-accent' : 'badge-success'}">${a.status}</span></td>
      <td>
        ${
          a.status === "Confirmed"
            ? `<button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="patientCancelAppt('${a.id}')">Cancel</button>`
            : `<span style="font-size: 0.75rem; color: #94a3b8;">${a.status}</span>`
        }
      </td>
    </tr>
  `).join("");
}

function patientCancelAppt(apptId) {
  const appt = appointments.find(a => a.id === apptId);
  if (!appt) return;
  if (confirm(`Cancel appointment #${appt.id} with ${appt.docName}?`)) {
    appt.status = "Cancelled";
    setStored("appointments", appointments);
    showToast(`Appointment #${appt.id} cancelled.`, "info");
    renderPatientAppointments();
  }
}

// ==========================================
// 10. REVIEWS & RATINGS
// ==========================================
function renderReviews() {
  const select = document.getElementById("rev-doc-select");
  select.innerHTML = doctors.map(d => `<option value="${escapeHTML(d.name)}">${escapeHTML(d.name)} (${escapeHTML(d.specialty)})</option>`).join("");

  const container = document.getElementById("doc-reviews-list");
  container.innerHTML = reviews.map(r => `
    <div class="review-item">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <strong>${escapeHTML(r.patientName)}</strong>
        <span style="color: #eab308; font-size: 0.85rem;">${"⭐".repeat(r.rating)}</span>
      </div>
      <span style="font-size: 0.75rem; color: #0d9488; font-weight: 600;">Doctor: ${escapeHTML(r.docName)}</span>
      <p style="font-size: 0.85rem; color: #475569; margin-top: 0.35rem;">"${escapeHTML(r.comment)}"</p>
      <span style="font-size: 0.7rem; color: #94a3b8; display: block; margin-top: 0.25rem;">Reviewed on ${r.date}</span>
    </div>
  `).join("");
}

document.getElementById("form-doc-review").addEventListener("submit", (e) => {
  e.preventDefault();
  const docName = document.getElementById("rev-doc-select").value;
  const patientName = document.getElementById("rev-patient-name").value.trim();
  const rating = parseInt(document.getElementById("rev-rating").value);
  const comment = document.getElementById("rev-comment").value.trim();

  reviews.unshift({
    docName,
    patientName,
    rating,
    date: new Date().toISOString().split("T")[0],
    comment
  });

  setStored("reviews", reviews);
  showToast("Thank you for submitting your doctor feedback!", "success");
  document.getElementById("form-doc-review").reset();
  renderReviews();
});

// ==========================================
// 11. ADMIN PANEL & STATISTICS
// ==========================================
function renderAdminPanel() {
  document.getElementById("stat-total-appts").textContent = appointments.length;
  document.getElementById("stat-confirmed-appts").textContent = appointments.filter(a => a.status === "Confirmed").length;
  document.getElementById("stat-total-docs").textContent = doctors.length;

  const avgRat = (doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length).toFixed(1);
  document.getElementById("stat-avg-rating").textContent = `${avgRat}★`;

  // Admin Appointments Table
  document.getElementById("admin-appts-tbody").innerHTML = appointments.map(a => `
    <tr>
      <td><code>${escapeHTML(a.id)}</code></td>
      <td><strong>${escapeHTML(a.patientName)}</strong><br><span style="font-size: 0.72rem; color: #64748b;">${escapeHTML(a.symptoms)}</span></td>
      <td>${escapeHTML(a.docName)}</td>
      <td>${a.date} (${a.slot})</td>
      <td><span class="badge badge-success">Checked In</span></td>
      <td><span class="badge ${a.status === 'Cancelled' ? 'badge-danger' : 'badge-success'}">${a.status}</span></td>
      <td>
        <select onchange="adminUpdateApptStatus('${a.id}', this.value)" style="font-size: 0.75rem; padding: 0.25rem;">
          <option value="Confirmed" ${a.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
          <option value="Completed" ${a.status === 'Completed' ? 'selected' : ''}>Completed</option>
          <option value="Cancelled" ${a.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
      </td>
    </tr>
  `).join("");

  // Admin Doctors Table
  document.getElementById("admin-doctors-tbody").innerHTML = doctors.map(d => `
    <tr>
      <td><strong>${escapeHTML(d.name)}</strong></td>
      <td><span class="badge badge-accent">${escapeHTML(d.specialty)}</span></td>
      <td>${escapeHTML(d.location)}</td>
      <td>₹${d.fee}</td>
      <td>${escapeHTML(d.timings)}</td>
      <td>⭐ ${d.rating}</td>
      <td><button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="adminDeleteDoctor('${d.id}')">Remove</button></td>
    </tr>
  `).join("");

  // Admin Hospitals Table
  document.getElementById("admin-hospitals-tbody").innerHTML = hospitals.map(h => `
    <tr>
      <td><strong>${escapeHTML(h.name)}</strong></td>
      <td>${escapeHTML(h.address)}</td>
      <td>${escapeHTML(h.helpline)}</td>
      <td><button class="btn btn-outline btn-sm" onclick="openHospitalMapModal('${h.id}')">View Coords</button></td>
    </tr>
  `).join("");
}

function adminUpdateApptStatus(apptId, newStatus) {
  const appt = appointments.find(a => a.id === apptId);
  if (appt) {
    appt.status = newStatus;
    setStored("appointments", appointments);
    showToast(`Appointment #${appt.id} updated to ${newStatus}`, "success");
    renderAdminPanel();
  }
}

function adminDeleteDoctor(docId) {
  if (confirm("Remove this doctor from the hospital roster?")) {
    doctors = doctors.filter(d => d.id !== docId);
    setStored("doctors", doctors);
    showToast("Doctor removed.", "info");
    renderDoctors();
    renderAdminPanel();
  }
}

document.getElementById("btn-admin-add-doctor").addEventListener("click", () => {
  document.getElementById("form-add-doctor").reset();
  openModal("modal-add-doctor");
});

document.getElementById("form-add-doctor").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("ad-name").value.trim();
  const specialty = document.getElementById("ad-spec").value;
  const location = document.getElementById("ad-loc").value;
  const fee = parseInt(document.getElementById("ad-fee").value);
  const timings = document.getElementById("ad-time").value.trim();
  const qualifications = document.getElementById("ad-qual").value.trim();

  const newDoc = {
    id: "DOC-" + Math.floor(100 + Math.random() * 900),
    name,
    specialty,
    location,
    qualifications,
    timings,
    fee,
    rating: 4.8,
    avatar: "👨‍⚕️"
  };

  doctors.unshift(newDoc);
  setStored("doctors", doctors);

  closeModal("modal-add-doctor");
  showToast(`Added ${name} (${specialty}) to roster!`, "success");
  renderDoctors();
  renderAdminPanel();
});

// ==========================================
// 12. AUTH FORMS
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
  else switchTab("doctors");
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

  const newUser = { email, password, role: "patient", name, phone };
  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast(`Welcome to MedCare, ${name}!`, "success");
  updateAuthUI();
  switchTab("doctors");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  setStored("currentUser", null);
  updateAuthUI();
  showToast("Logged out.", "info");
  switchTab("doctors");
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
  initFilters();
  updateAuthUI();
  renderDoctors();
  renderHospitals();
  renderReviews();
});
