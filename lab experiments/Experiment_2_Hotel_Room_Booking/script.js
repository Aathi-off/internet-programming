/**
 * Experiment 2: Grand Horizon Hotel Room Booking System
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Uses localStorage for full persistence and includes 3-day arrival policy logic
 */

// ==========================================
// 1. DEFAULT SEED DATA
// ==========================================
const DEFAULT_ROOMS = [
  {
    id: "standard",
    name: "Standard Comfort Room",
    category: "Standard",
    price: 3499,
    totalQuantity: 20,
    availableQuantity: 14,
    capacity: 2,
    bedType: "Queen Bed",
    size: "280 sq.ft",
    amenities: ["Free High-speed Wi-Fi", "Air Conditioning", "HD Smart TV", "Coffee/Tea Maker", "Work Desk"],
    description: "Ideal for business executives and solo travelers. Features comfortable bedding, ergonomic workspace, and en-suite rain shower."
  },
  {
    id: "deluxe",
    name: "Deluxe Ocean View Room",
    category: "Deluxe",
    price: 5499,
    totalQuantity: 15,
    availableQuantity: 8,
    capacity: 3,
    bedType: "King Bed + Rollaway",
    size: "420 sq.ft",
    amenities: ["Panoramic Ocean Balcony", "Complimentary Buffet Breakfast", "Mini Bar", "Luxury Bathrobe", "24/7 Room Service"],
    description: "Sunlit expansive room offering private balcony views of the horizon, king-size mattress, marble bathroom, and complimentary breakfast."
  },
  {
    id: "suite",
    name: "Executive Horizon Suite",
    category: "Suite",
    price: 8999,
    totalQuantity: 8,
    availableQuantity: 4,
    capacity: 3,
    bedType: "King Master Bed",
    size: "650 sq.ft",
    amenities: ["Separate Living Lounge", "Jacuzzi Bathtub", "Executive Club Lounge Access", "Cocktail Hour", "Express Check-In"],
    description: "Tailored for luxury seekers. Includes a separated designer living room, soaking jacuzzi, floor-to-ceiling windows, and private lounge privileges."
  },
  {
    id: "presidential",
    name: "Presidential Royal Family Suite",
    category: "Presidential",
    price: 15999,
    totalQuantity: 4,
    availableQuantity: 2,
    capacity: 5,
    bedType: "2 King Bedrooms + Sofa Bed",
    size: "1200 sq.ft",
    amenities: ["Personal Butler Service", "Private Terrace", "Kitchenette & Dining Area", "Complimentary Airport Limousine", "Private Spa Tub"],
    description: "The pinnacle of grand hospitality. Features dual opulent bedrooms, butler pantry, dining room for six, and complimentary limousine airport transit."
  }
];

const DEFAULT_USERS = [
  {
    email: "guest@hotel.com",
    password: "guest123",
    role: "user",
    name: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    city: "Chennai, India",
    idProof: "AADHAAR-8902-1244",
    preferences: "High floor room preferred, quiet corner, extra towels."
  },
  {
    email: "admin@hotel.com",
    password: "admin123",
    role: "admin",
    name: "Vikram Rathore (General Manager)",
    phone: "+91 44 2855 9010",
    city: "Chennai, India",
    idProof: "STAFF-GM-001",
    preferences: "Management Console"
  }
];

const DEFAULT_BOOKINGS = [
  {
    id: "BK-701",
    userEmail: "guest@hotel.com",
    guestName: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    destination: "Goa",
    roomId: "deluxe",
    roomName: "Deluxe Ocean View Room",
    checkIn: "2026-11-15", // Far in future (> 3 days) -> Editable & Cancellable
    checkOut: "2026-11-18",
    nights: 3,
    guests: 2,
    totalFare: 16497,
    paymentMethod: "Credit Card (Simulated)",
    status: "Confirmed",
    specialReq: "Late check-in at 7 PM"
  },
  {
    id: "BK-702",
    userEmail: "guest@hotel.com",
    guestName: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    destination: "Chennai",
    roomId: "standard",
    roomName: "Standard Comfort Room",
    checkIn: "2026-10-24", // Tomorrow (< 3 days from Oct 23) -> Locked by 3-day policy!
    checkOut: "2026-10-26",
    nights: 2,
    guests: 1,
    totalFare: 6998,
    paymentMethod: "UPI (Simulated)",
    status: "Confirmed",
    specialReq: "Early morning breakfast"
  }
];

const DEFAULT_PAGES = {
  about: {
    title: "About Grand Horizon Luxury Hotels & Resorts",
    content: `Established in 2012, Grand Horizon Luxury Suites is celebrated for combining world-class architectural grandeur with warm, intuitive hospitality. 

Across our premier coastal resorts and bustling metropolitan business hotels, we provide discerning travelers with peaceful sanctuaries, Michelin-inspired dining, and tailored wellness spas.

Our core pillars:
1. Unmatched Comfort & Curated Elegance: Every suite is soundproofed and tailored with bespoke bedding.
2. Sustainability & Green Living: 100% solar powered heating and single-use plastic free hospitality.
3. Dedicated Concierge & Travel Desks: Personalized city excursions and round-the-clock airport transfers.`
  },
  faq: {
    title: "Customer Service Q&A & Reservation FAQs",
    content: `Q1: What are the standard check-in and check-out timings?
A: Check-in begins at 2:00 PM and check-out is by 11:00 AM. Early check-in or late check-out is subject to room availability upon request.

Q2: What is the hotel's cancellation and modification policy?
A: Guests can cancel or modify their reservation free of charge up to 3 days (72 hours) before the scheduled arrival date. Inside the 3-day window, reservations are locked to maintain room holding guarantees.

Q3: Is high-speed Wi-Fi and breakfast complimentary?
A: Yes, all room categories feature high-speed optical fiber Wi-Fi. Complimentary gourmet breakfast is included for Deluxe, Executive and Presidential suite bookings.

Q4: Do you offer airport pickup and drop services?
A: Yes. Executive and Presidential guests receive complimentary airport transit, while other room types can easily book private sedan transfers through the concierge.`
  },
  guide: {
    title: "Local Travel & Express Luggage Shipping Guide",
    content: `Welcome to Grand Horizon! Our concierge team has assembled this comprehensive guide for your trip:

1. LOCAL SIGHTSEEING & CITY TRANSIT:
- Marina Promenade: 1.5 km (Sunset beach walk, historical lighthouses)
- Heritage Arts & Crafts Village: 5 km (Handloom exhibitions and traditional cuisine)
- Downtown Financial District: 4 km (Shopping malls and corporate parks)
- Private chauffeur cabs can be hired from the lobby for half-day (₹1,500) or full-day (₹2,800) tours.

2. LUGGAGE & PARCEL SHIPPING SERVICES:
- Concierge Luggage Holding: Complimentary luggage storage before check-in and after check-out.
- Express Courier & Freight: We partner with DHL, BlueDart and FedEx for domestic and international courier pickups directly from the hotel front desk.`
  },
  contact: {
    title: "Contact Information & Concierge Desk",
    content: `Grand Horizon Flagship Hotel & Conference Centre
Address: 100 Marine Boulevard, Chennai, Tamil Nadu - 600001
Reservation Hotline: +91 (044) 2855-9000
Concierge & Luggage Desk: +91 (044) 2855-9005
Email Support: reservations@grandhorizon.com / frontdesk@grandhorizon.com
Working Hours: Front Desk & Security operational 24 hours a day, 365 days a year.`
  },
  privacy: {
    title: "Privacy Policy & 3-Day Cancellation Terms",
    content: `1. DATA PROTECTION GUARANTEE:
Grand Horizon is committed to protecting guest privacy. Personal data including contact numbers, emails, and identification documents are used exclusively for verification and stay management.

2. THREE-DAY CANCELLATION & MODIFICATION RULE:
- Cancellations requested 3 or more days prior to check-in date receive a full 100% refund.
- Date modifications requested 3 or more days prior to check-in date are executed without any penalty charge.
- Inside 3 days (less than 72 hours) from arrival, bookings are confirmed and locked against cancellations or date shifts.`
  }
};

const DEFAULT_REVIEWS = [
  {
    name: "Priyanshu Mukherjee",
    room: "Executive Horizon Suite",
    rating: 5,
    comment: "The panoramic sea view from the living room and jacuzzi was truly world class. Impeccable room service and polite staff."
  },
  {
    name: "Sneha Ramanathan",
    room: "Deluxe Ocean View Room",
    rating: 5,
    comment: "Check-in was smooth, the buffet breakfast spread was fabulous, and the 3-day flexible booking feature gave us peace of mind."
  },
  {
    name: "Dr. Alok Verma",
    room: "Standard Comfort Room",
    rating: 4,
    comment: "Very clean and quiet room. Great Wi-Fi speed for remote work, and comfortable king bed."
  }
];

// ==========================================
// 2. STORAGE MANAGEMENT
// ==========================================
function getStored(key, fallback) {
  const data = localStorage.getItem(`hotel_exp2_${key}`);
  return data ? JSON.parse(data) : fallback;
}

function setStored(key, value) {
  localStorage.setItem(`hotel_exp2_${key}`, JSON.stringify(value));
}

let rooms = getStored("rooms", DEFAULT_ROOMS);
let users = getStored("users", DEFAULT_USERS);
let bookings = getStored("bookings", DEFAULT_BOOKINGS);
let staticPages = getStored("pages", DEFAULT_PAGES);
let reviews = getStored("reviews", DEFAULT_REVIEWS);

let currentUser = getStored("currentUser", users[0]); // default demo guest
let currentSearch = {
  destination: "Chennai",
  checkIn: "2026-11-01",
  checkOut: "2026-11-03",
  guests: 2
};

// ==========================================
// 3. TOAST & NOTIFICATIONS
// ==========================================
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.borderLeft = type === "danger" ? "4px solid #ef4444" : type === "warning" ? "4px solid #f59e0b" : "4px solid #22c55e";
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3500);
}

// ==========================================
// 4. NAVIGATION & TABS
// ==========================================
function initNavigation() {
  const navBtns = document.querySelectorAll(".nav-btn");
  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      switchTab(tab);
    });
  });

  // Admin sub-panes
  const adminBtns = document.querySelectorAll(".admin-tab-btn");
  adminBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      adminBtns.forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".admin-pane").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.getAttribute("data-atab"));
      if (target) target.classList.add("active");
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
  });

  document.querySelectorAll(".view").forEach(view => {
    view.classList.toggle("active", view.id === `tab-${tabId}`);
  });

  if (tabId === "home") {
    renderRooms();
    renderReviews();
  } else if (tabId === "rooms") {
    renderDetailedRooms();
  } else if (tabId === "about" || tabId === "faq" || tabId === "guide" || tabId === "contact") {
    renderStaticPages();
  } else if (tabId === "my-bookings") {
    renderUserBookings();
  } else if (tabId === "profile") {
    renderProfile();
  } else if (tabId === "admin-panel") {
    renderAdminPanel();
  }
}

// ==========================================
// 5. AUTHENTICATION & DEMO SWITCHER
// ==========================================
function updateAuthUI() {
  const loggedOutActions = document.getElementById("logged-out-actions");
  const loggedInUser = document.getElementById("logged-in-user");
  const userLinks = document.querySelectorAll(".user-only");
  const adminLinks = document.querySelectorAll(".admin-only");

  if (currentUser) {
    loggedOutActions.classList.add("hidden");
    loggedInUser.classList.remove("hidden");
    document.getElementById("user-avatar-char").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role === "admin" ? "Hotel Admin" : "Guest";

    if (currentUser.role === "admin") {
      userLinks.forEach(el => el.classList.add("hidden"));
      adminLinks.forEach(el => el.classList.remove("hidden"));
    } else {
      userLinks.forEach(el => el.classList.remove("hidden"));
      adminLinks.forEach(el => el.classList.add("hidden"));
    }
  } else {
    loggedOutActions.classList.remove("hidden");
    loggedInUser.classList.add("hidden");
    userLinks.forEach(el => el.classList.add("hidden"));
    adminLinks.forEach(el => el.classList.add("hidden"));
  }
}

function quickLogin(role) {
  if (role === "admin") {
    currentUser = users.find(u => u.role === "admin");
    setStored("currentUser", currentUser);
    showToast("Logged in as Hotel Administrator", "success");
    updateAuthUI();
    switchTab("admin-panel");
  } else {
    currentUser = users.find(u => u.role === "user");
    setStored("currentUser", currentUser);
    showToast(`Logged in as Guest: ${currentUser.name}`, "success");
    updateAuthUI();
    switchTab("home");
  }
}

function resetToSampleData() {
  if (confirm("Reset hotel room booking data to initial state?")) {
    localStorage.removeItem("hotel_exp2_rooms");
    localStorage.removeItem("hotel_exp2_users");
    localStorage.removeItem("hotel_exp2_bookings");
    localStorage.removeItem("hotel_exp2_pages");
    localStorage.removeItem("hotel_exp2_reviews");
    localStorage.removeItem("hotel_exp2_currentUser");

    rooms = DEFAULT_ROOMS;
    users = DEFAULT_USERS;
    bookings = DEFAULT_BOOKINGS;
    staticPages = DEFAULT_PAGES;
    reviews = DEFAULT_REVIEWS;
    currentUser = users[0];

    setStored("rooms", rooms);
    setStored("users", users);
    setStored("bookings", bookings);
    setStored("pages", staticPages);
    setStored("reviews", reviews);
    setStored("currentUser", currentUser);

    showToast("Hotel database reset to factory sample data!", "success");
    updateAuthUI();
    renderRooms();
    renderReviews();
    renderStaticPages();
  }
}

// ==========================================
// 6. ROOM SEARCH & AVAILABILITY CHECK
// ==========================================
function initSearchWidget() {
  const form = document.getElementById("search-availability-form");
  const today = new Date("2026-10-23");
  const inDate = new Date(today);
  inDate.setDate(inDate.getDate() + 7);
  const outDate = new Date(inDate);
  outDate.setDate(outDate.getDate() + 3);

  document.getElementById("search-checkin").value = inDate.toISOString().split("T")[0];
  document.getElementById("search-checkout").value = outDate.toISOString().split("T")[0];

  currentSearch.checkIn = inDate.toISOString().split("T")[0];
  currentSearch.checkOut = outDate.toISOString().split("T")[0];

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dest = document.getElementById("search-destination").value;
    const cin = document.getElementById("search-checkin").value;
    const cout = document.getElementById("search-checkout").value;
    const guests = parseInt(document.getElementById("search-guests").value);

    if (new Date(cout) <= new Date(cin)) {
      showToast("Check-out date must be after check-in date!", "danger");
      return;
    }

    currentSearch = { destination: dest, checkIn: cin, checkOut: cout, guests };
    const nights = calculateNights(cin, cout);

    document.getElementById("search-summary-text").textContent =
      `Availability verified for ${dest} from ${cin} to ${cout} (${nights} night${nights > 1 ? 's' : ''}, ${guests} guest${guests > 1 ? 's' : ''}).`;

    showToast(`Found available suites in ${dest}! Check room rates below.`, "success");
    renderRooms();
  });
}

function calculateNights(d1, d2) {
  const t1 = new Date(d1);
  const t2 = new Date(d2);
  const diffTime = t2 - t1;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays);
}

// ==========================================
// 7. RENDER ROOMS & CARDS
// ==========================================
function renderRooms() {
  const container = document.getElementById("rooms-list-container");
  const nights = calculateNights(currentSearch.checkIn, currentSearch.checkOut);

  container.innerHTML = rooms.map(room => {
    const isAvail = room.availableQuantity > 0;
    const totalEst = room.price * nights;

    return `
      <div class="room-card">
        <div class="room-img-box">
          <span class="room-type-tag">${escapeHTML(room.category)} Category</span>
          <span class="room-avail-pill ${isAvail ? 'available' : 'booked-out'}">
            ${isAvail ? `✓ ${room.availableQuantity} Rooms Available` : '✗ Sold Out for Dates'}
          </span>
        </div>
        <div class="room-body">
          <h4>${escapeHTML(room.name)}</h4>
          <p class="room-desc">${escapeHTML(room.description)}</p>
          
          <div class="room-amenities">
            ${room.amenities.slice(0, 3).map(a => `<span class="amenity-chip">✓ ${escapeHTML(a)}</span>`).join("")}
          </div>

          <div style="font-size: 0.8rem; color: #64748b; margin-bottom: 0.75rem;">
            <span>🛏️ ${escapeHTML(room.bedType)}</span> &bull; 
            <span>📏 ${escapeHTML(room.size)}</span> &bull; 
            <span>👥 Up to ${room.capacity} Guests</span>
          </div>

          <div class="room-footer">
            <div class="room-price-box">
              <span class="price">₹${room.price.toLocaleString()}</span>
              <span class="per-night">/ night (₹${totalEst.toLocaleString()} for ${nights} nights)</span>
            </div>
            ${
              isAvail
                ? `<button class="btn btn-primary btn-sm" onclick="openBookingModal('${room.id}')">Book Room</button>`
                : `<button class="btn btn-outline btn-sm" disabled>Sold Out</button>`
            }
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderDetailedRooms() {
  const container = document.getElementById("room-types-detailed");
  container.innerHTML = rooms.map(room => `
    <div class="static-page-card" style="margin-bottom: 1.5rem;">
      <div class="page-header-row">
        <div>
          <h3>${escapeHTML(room.name)} (${escapeHTML(room.category)})</h3>
          <p style="color: #c59b27; font-weight: 700; font-size: 1.1rem; margin-top: 0.25rem;">
            ₹${room.price.toLocaleString()} Per Night &bull; Capacity: Up to ${room.capacity} Guests
          </p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="openBookingModal('${room.id}')">Book This Room Type</button>
      </div>
      <p style="margin-bottom: 1rem; color: #475569;">${escapeHTML(room.description)}</p>
      <h5 style="margin-bottom: 0.5rem;">Included Signature Amenities:</h5>
      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        ${room.amenities.map(a => `<span class="amenity-chip" style="font-size: 0.85rem; padding: 0.35rem 0.65rem;">✨ ${escapeHTML(a)}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

// ==========================================
// 8. BOOKING PROCESS & PAYMENT GATEWAY MODAL
// ==========================================
function openBookingModal(roomId) {
  if (!currentUser) {
    showToast("Please sign in or register to book a room", "warning");
    openModal("modal-login");
    return;
  }

  const room = rooms.find(r => r.id === roomId);
  if (!room || room.availableQuantity < 1) {
    showToast("Selected room is currently sold out.", "warning");
    return;
  }

  const nights = calculateNights(currentSearch.checkIn, currentSearch.checkOut);
  const totalFare = room.price * nights;

  document.getElementById("book-room-id").value = room.id;
  document.getElementById("book-guest-name").value = currentUser.name || "";
  document.getElementById("book-guest-email").value = currentUser.email || "";
  document.getElementById("book-guest-phone").value = currentUser.phone || "";

  document.getElementById("booking-modal-summary").innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
      <div>
        <strong>${escapeHTML(room.name)}</strong> in <strong>${escapeHTML(currentSearch.destination)}</strong><br>
        <span style="font-size: 0.82rem; color: #475569;">
          Dates: ${currentSearch.checkIn} to ${currentSearch.checkOut} (${nights} Night${nights > 1 ? 's' : ''}, ${currentSearch.guests} Guests)
        </span>
      </div>
      <div style="text-align: right;">
        <span style="font-size: 0.8rem; color: #64748b;">Total Payable:</span><br>
        <span style="font-size: 1.35rem; font-weight: 700; color: #c59b27;">₹${totalFare.toLocaleString()}</span>
      </div>
    </div>
  `;

  openModal("modal-book-room");
}

document.getElementById("booking-payment-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const roomId = document.getElementById("book-room-id").value;
  const guestName = document.getElementById("book-guest-name").value.trim();
  const guestEmail = document.getElementById("book-guest-email").value.trim();
  const phone = document.getElementById("book-guest-phone").value.trim();
  const specialReq = document.getElementById("book-special-req").value.trim();
  const payMethod = document.querySelector('input[name="pay-method"]:checked').value;

  const room = rooms.find(r => r.id === roomId);
  if (!room || room.availableQuantity < 1) {
    showToast("Room is no longer available.", "danger");
    return;
  }

  const nights = calculateNights(currentSearch.checkIn, currentSearch.checkOut);
  const totalFare = room.price * nights;

  const newBooking = {
    id: "BK-" + Math.floor(100 + Math.random() * 900),
    userEmail: guestEmail,
    guestName,
    phone,
    destination: currentSearch.destination,
    roomId: room.id,
    roomName: room.name,
    checkIn: currentSearch.checkIn,
    checkOut: currentSearch.checkOut,
    nights,
    guests: currentSearch.guests,
    totalFare,
    paymentMethod: `${payMethod} (Simulated)`,
    status: "Confirmed",
    specialReq: specialReq || "None"
  };

  room.availableQuantity--;
  bookings.unshift(newBooking);

  setStored("rooms", rooms);
  setStored("bookings", bookings);

  closeModal("modal-book-room");
  showToast(`Booking ${newBooking.id} Confirmed! A confirmation receipt has been issued.`, "success");

  renderRooms();
  switchTab("my-bookings");
});

// ==========================================
// 9. 3-DAY MODIFICATION & CANCELLATION LOGIC
// ==========================================
// Function that checks if a booking is at least 3 days before arrival
function isAtLeast3DaysBefore(arrivalDateStr) {
  const simulatedToday = new Date("2026-10-23"); // Reference lab environment date
  const arrivalDate = new Date(arrivalDateStr);
  const diffTime = arrivalDate - simulatedToday;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  return diffDays >= 3;
}

function getDaysUntilArrival(arrivalDateStr) {
  const simulatedToday = new Date("2026-10-23");
  const arrivalDate = new Date(arrivalDateStr);
  const diffTime = arrivalDate - simulatedToday;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function renderUserBookings() {
  if (!currentUser) return;
  const tbody = document.getElementById("user-bookings-tbody");
  const userBookings = bookings.filter(b => b.userEmail.toLowerCase() === currentUser.email.toLowerCase());

  if (userBookings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align: center; padding: 2rem; color: #94a3b8;">No bookings found. Use the search bar to reserve a room!</td></tr>`;
    return;
  }

  tbody.innerHTML = userBookings.map(b => {
    const canModifyOrCancel = b.status === "Confirmed" && isAtLeast3DaysBefore(b.checkIn);
    const daysLeft = getDaysUntilArrival(b.checkIn);

    let statusBadge = `<span class="badge badge-success">Confirmed</span>`;
    if (b.status === "Cancelled") statusBadge = `<span class="badge badge-danger">Cancelled</span>`;
    else if (b.status === "Modified") statusBadge = `<span class="badge badge-primary">Modified</span>`;

    return `
      <tr>
        <td><code>${escapeHTML(b.id)}</code></td>
        <td><strong>${escapeHTML(b.destination)}</strong></td>
        <td>${escapeHTML(b.roomName)}</td>
        <td><strong>${b.checkIn}</strong></td>
        <td>${b.checkOut}</td>
        <td>${b.guests} Guests (${b.nights} N)</td>
        <td><strong style="color: #c59b27;">₹${b.totalFare.toLocaleString()}</strong></td>
        <td>${statusBadge}</td>
        <td>
          ${
            b.status !== "Cancelled"
              ? `
                <div style="display: flex; gap: 0.35rem; flex-wrap: wrap;">
                  <button class="btn btn-outline btn-sm" onclick="openModifyBookingModal('${b.id}')"
                    ${!canModifyOrCancel ? 'disabled title="Cannot modify within 3 days of arrival"' : ''}>
                    Change
                  </button>
                  <button class="btn btn-outline btn-sm" style="color: #ef4444; border-color: #fca5a5;" onclick="userCancelBooking('${b.id}')"
                    ${!canModifyOrCancel ? 'disabled title="Cannot cancel within 3 days of arrival"' : ''}>
                    Cancel
                  </button>
                  ${
                    !canModifyOrCancel && b.status !== "Cancelled"
                      ? `<span style="font-size: 0.7rem; color: #ef4444; display: block; width: 100%;">Locked (Arrival in ${daysLeft} day${daysLeft === 1 ? '' : 's'})</span>`
                      : ''
                  }
                </div>
              `
              : `<span style="font-size: 0.78rem; color: #94a3b8;">Booking Cancelled</span>`
          }
        </td>
      </tr>
    `;
  }).join("");
}

function userCancelBooking(bookingId) {
  const booking = bookings.find(b => b.id === bookingId);
  if (!booking) return;

  if (!isAtLeast3DaysBefore(booking.checkIn)) {
    alert("Cancellation Denied: Hotel policy permits cancellations strictly 3 or more days before arrival.");
    return;
  }

  if (confirm(`Confirm cancellation of booking ${booking.id} (${booking.roomName})? Full simulated refund of ₹${booking.totalFare} will be initiated.`)) {
    booking.status = "Cancelled";

    // Restore room availability
    const room = rooms.find(r => r.id === booking.roomId);
    if (room && room.availableQuantity < room.totalQuantity) {
      room.availableQuantity++;
    }

    setStored("rooms", rooms);
    setStored("bookings", bookings);

    showToast(`Booking ${booking.id} cancelled. 100% refund of ₹${booking.totalFare} initiated.`, "info");
    renderUserBookings();
    renderRooms();
  }
}

function openModifyBookingModal(bookingId) {
  const booking = bookings.find(b => b.id === bookingId);
  if (!booking) return;

  // If user is guest, verify 3-day rule
  if (currentUser && currentUser.role !== "admin" && !isAtLeast3DaysBefore(booking.checkIn)) {
    alert("Modification Denied: Hotel policy permits date changes strictly 3 or more days before arrival date.");
    return;
  }

  document.getElementById("modify-booking-id").value = booking.id;
  document.getElementById("modify-checkin").value = booking.checkIn;
  document.getElementById("modify-checkout").value = booking.checkOut;
  document.getElementById("modify-guests").value = booking.guests;

  document.getElementById("modify-modal-desc").textContent = `Modifying ${booking.roomName} (Booking ID: ${booking.id})`;
  openModal("modal-modify-booking");
}

document.getElementById("modify-booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const bookingId = document.getElementById("modify-booking-id").value;
  const newCheckIn = document.getElementById("modify-checkin").value;
  const newCheckOut = document.getElementById("modify-checkout").value;
  const newGuests = parseInt(document.getElementById("modify-guests").value);

  if (new Date(newCheckOut) <= new Date(newCheckIn)) {
    showToast("Check-out date must be after check-in date!", "danger");
    return;
  }

  const booking = bookings.find(b => b.id === bookingId);
  if (!booking) return;

  // Validate 3 days for user
  if (currentUser && currentUser.role !== "admin" && !isAtLeast3DaysBefore(booking.checkIn)) {
    showToast("Cannot modify: Within 3 days of arrival.", "danger");
    return;
  }

  const newNights = calculateNights(newCheckIn, newCheckOut);
  const room = rooms.find(r => r.id === booking.roomId);
  const pricePerNight = room ? room.price : (booking.totalFare / booking.nights);

  booking.checkIn = newCheckIn;
  booking.checkOut = newCheckOut;
  booking.nights = newNights;
  booking.guests = newGuests;
  booking.totalFare = pricePerNight * newNights;
  booking.status = "Modified";

  setStored("bookings", bookings);
  closeModal("modal-modify-booking");
  showToast(`Booking ${booking.id} updated! New total: ₹${booking.totalFare}`, "success");

  if (currentUser && currentUser.role === "admin") {
    renderAdminPanel();
  } else {
    renderUserBookings();
  }
});

// ==========================================
// 10. REVIEWS & RATINGS
// ==========================================
function renderReviews() {
  const container = document.getElementById("reviews-container");
  container.innerHTML = reviews.map(rev => `
    <div class="review-card">
      <div class="rev-header">
        <span class="rev-user">${escapeHTML(rev.name)}</span>
        <span class="rev-stars">${"⭐".repeat(rev.rating)}</span>
      </div>
      <div class="rev-room">${escapeHTML(rev.room)}</div>
      <p class="rev-text mt-2">"${escapeHTML(rev.comment)}"</p>
    </div>
  `).join("");
}

document.getElementById("btn-leave-review").addEventListener("click", () => {
  if (!currentUser) {
    showToast("Please sign in to submit a review", "warning");
    openModal("modal-login");
    return;
  }
  document.getElementById("rev-name").value = currentUser.name || "";
  openModal("modal-review");
});

document.getElementById("review-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("rev-name").value.trim();
  const room = document.getElementById("rev-room").value;
  const rating = parseInt(document.getElementById("rev-rating").value);
  const comment = document.getElementById("rev-comment").value.trim();

  reviews.unshift({ name, room, rating, comment });
  setStored("reviews", reviews);

  closeModal("modal-review");
  showToast("Thank you for your rating and feedback!", "success");
  renderReviews();
});

// ==========================================
// 11. STATIC PAGES (ABOUT, FAQ, GUIDE, CONTACT, PRIVACY)
// ==========================================
function renderStaticPages() {
  document.getElementById("about-heading").textContent = staticPages.about.title;
  document.getElementById("about-content").textContent = staticPages.about.content;

  document.getElementById("faq-heading").textContent = staticPages.faq.title;
  document.getElementById("faq-content").innerHTML = `<pre style="white-space: pre-wrap; font-family: inherit; font-size: 0.95rem; line-height: 1.8;">${escapeHTML(staticPages.faq.content)}</pre>`;

  document.getElementById("guide-heading").textContent = staticPages.guide.title;
  document.getElementById("guide-content").innerHTML = `<pre style="white-space: pre-wrap; font-family: inherit; font-size: 0.95rem; line-height: 1.8;">${escapeHTML(staticPages.guide.content)}</pre>`;

  document.getElementById("contact-heading").textContent = staticPages.contact.title;
  document.getElementById("contact-info-content").innerHTML = `<pre style="white-space: pre-wrap; font-family: inherit; font-size: 0.95rem; line-height: 1.8;">${escapeHTML(staticPages.contact.content)}</pre>`;

  document.getElementById("privacy-heading").textContent = staticPages.privacy.title;
  document.getElementById("privacy-content").innerHTML = `<pre style="white-space: pre-wrap; font-family: inherit; font-size: 0.95rem; line-height: 1.8;">${escapeHTML(staticPages.privacy.content)}</pre>`;
}

function openEditPageModal(pageKey) {
  const page = staticPages[pageKey];
  if (!page) return;

  document.getElementById("static-page-key").value = pageKey;
  document.getElementById("static-page-title-input").value = page.title;
  document.getElementById("static-page-body-input").value = page.content;
  document.getElementById("static-page-modal-title").textContent = `Edit "${page.title}"`;

  openModal("modal-edit-static-page");
}

document.getElementById("static-page-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const key = document.getElementById("static-page-key").value;
  const title = document.getElementById("static-page-title-input").value.trim();
  const content = document.getElementById("static-page-body-input").value.trim();

  if (staticPages[key]) {
    staticPages[key].title = title;
    staticPages[key].content = content;
    setStored("pages", staticPages);
    showToast(`Content for "${title}" updated successfully!`, "success");
    closeModal("modal-edit-static-page");
    renderStaticPages();
  }
});

// Front desk contact message
document.getElementById("hotel-contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("c-name").value.trim();
  showToast(`Thank you, ${name}! Your message has been routed to the Chief Concierge.`, "success");
  document.getElementById("hotel-contact-form").reset();
});

// ==========================================
// 12. GUEST PROFILE MANAGEMENT
// ==========================================
function renderProfile() {
  if (!currentUser) return;
  document.getElementById("prof-avatar").textContent = currentUser.name.charAt(0).toUpperCase();
  document.getElementById("prof-name-display").textContent = currentUser.name;
  document.getElementById("prof-email-display").textContent = currentUser.email;

  document.getElementById("prof-fullname").value = currentUser.name || "";
  document.getElementById("prof-phone").value = currentUser.phone || "";
  document.getElementById("prof-city").value = currentUser.city || "";
  document.getElementById("prof-idproof").value = currentUser.idProof || "";
  document.getElementById("prof-pref").value = currentUser.preferences || "";
}

document.getElementById("profile-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) return;

  currentUser.name = document.getElementById("prof-fullname").value.trim();
  currentUser.phone = document.getElementById("prof-phone").value.trim();
  currentUser.city = document.getElementById("prof-city").value.trim();
  currentUser.idProof = document.getElementById("prof-idproof").value.trim();
  currentUser.preferences = document.getElementById("prof-pref").value.trim();

  const idx = users.findIndex(u => u.email === currentUser.email);
  if (idx !== -1) users[idx] = { ...currentUser };

  setStored("users", users);
  setStored("currentUser", currentUser);

  updateAuthUI();
  renderProfile();
  showToast("Your hotel guest profile has been updated!", "success");
});

// ==========================================
// 13. ADMINISTRATOR CONSOLE
// ==========================================
function renderAdminPanel() {
  renderAdminRooms();
  renderAdminAllBookings();
}

function renderAdminRooms() {
  const tbody = document.getElementById("admin-rooms-tbody");
  tbody.innerHTML = rooms.map(room => `
    <tr>
      <td><strong>${escapeHTML(room.name)}</strong><br><span style="font-size: 0.75rem; color: #64748b;">${escapeHTML(room.category)}</span></td>
      <td><strong style="color: #c59b27;">₹${room.price.toLocaleString()}</strong></td>
      <td>${room.totalQuantity} Rooms</td>
      <td><span class="badge ${room.availableQuantity > 0 ? 'badge-success' : 'badge-danger'}">${room.availableQuantity} Avail</span></td>
      <td>${room.capacity} Guests</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openAdminEditRoomModal('${room.id}')">⚙️ Update Price / Qty</button>
      </td>
    </tr>
  `).join("");
}

function renderAdminAllBookings() {
  const tbody = document.getElementById("admin-all-bookings-tbody");
  tbody.innerHTML = bookings.map(b => `
    <tr>
      <td><code>${escapeHTML(b.id)}</code></td>
      <td><strong>${escapeHTML(b.guestName)}</strong><br><span style="font-size: 0.75rem; color: #64748b;">${escapeHTML(b.userEmail)}</span></td>
      <td>${escapeHTML(b.destination)}</td>
      <td>${escapeHTML(b.roomName)}</td>
      <td>${b.checkIn} to ${b.checkOut}</td>
      <td><strong>₹${b.totalFare.toLocaleString()}</strong></td>
      <td><span class="badge ${b.status === 'Cancelled' ? 'badge-danger' : b.status === 'Modified' ? 'badge-primary' : 'badge-success'}">${b.status}</span></td>
      <td>
        <div style="display: flex; gap: 0.35rem;">
          <button class="btn btn-outline btn-sm" onclick="openModifyBookingModal('${b.id}')">Modify</button>
          ${
            b.status !== "Cancelled"
              ? `<button class="btn btn-outline btn-sm" style="color: #ef4444; border-color: #fca5a5;" onclick="adminCancelBooking('${b.id}')">Cancel</button>`
              : ''
          }
        </div>
      </td>
    </tr>
  `).join("");
}

function openAdminEditRoomModal(roomId) {
  const room = rooms.find(r => r.id === roomId);
  if (!room) return;

  document.getElementById("admin-room-id").value = room.id;
  document.getElementById("admin-room-title").textContent = `Update ${room.name}`;
  document.getElementById("admin-room-price").value = room.price;
  document.getElementById("admin-room-total").value = room.totalQuantity;
  document.getElementById("admin-room-avail").value = room.availableQuantity;

  openModal("modal-admin-edit-room");
}

document.getElementById("admin-edit-room-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const roomId = document.getElementById("admin-room-id").value;
  const price = parseFloat(document.getElementById("admin-room-price").value);
  const total = parseInt(document.getElementById("admin-room-total").value);
  const avail = parseInt(document.getElementById("admin-room-avail").value);

  const room = rooms.find(r => r.id === roomId);
  if (room) {
    room.price = price;
    room.totalQuantity = total;
    room.availableQuantity = Math.min(total, Math.max(0, avail));
    setStored("rooms", rooms);
    showToast(`Updated ${room.name}: ₹${price}/night, ${avail}/${total} inventory`, "success");
    closeModal("modal-admin-edit-room");
    renderAdminRooms();
    renderRooms();
  }
});

function adminCancelBooking(bookingId) {
  const b = bookings.find(item => item.id === bookingId);
  if (!b) return;

  if (confirm(`ADMIN OVERRIDE: Cancel booking ${b.id} for guest ${b.guestName}?`)) {
    b.status = "Cancelled";
    const room = rooms.find(r => r.id === b.roomId);
    if (room && room.availableQuantity < room.totalQuantity) {
      room.availableQuantity++;
    }
    setStored("rooms", rooms);
    setStored("bookings", bookings);
    showToast(`Booking ${b.id} cancelled by Administrator.`, "info");
    renderAdminAllBookings();
    renderRooms();
  }
}

// ==========================================
// 14. AUTH EVENT HANDLERS
// ==========================================
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const pass = document.getElementById("login-pass").value;

  const found = users.find(u => u.email.toLowerCase() === email && u.password === pass);
  if (!found) {
    showToast("Invalid credentials. Please use demo hints.", "danger");
    return;
  }

  currentUser = found;
  setStored("currentUser", currentUser);
  closeModal("modal-login");
  showToast(`Welcome back, ${currentUser.name}!`, "success");
  updateAuthUI();

  if (currentUser.role === "admin") {
    switchTab("admin-panel");
  } else {
    switchTab("home");
  }
});

document.getElementById("register-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const phone = document.getElementById("reg-phone").value.trim();
  const password = document.getElementById("reg-pass").value;

  const exists = users.find(u => u.email.toLowerCase() === email);
  if (exists) {
    showToast("An account with this email already exists!", "danger");
    return;
  }

  const newUser = {
    email,
    password,
    role: "user",
    name,
    phone,
    city: "Chennai, India",
    idProof: "AADHAAR-PENDING",
    preferences: "Standard preference"
  };

  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast(`Registration successful! Welcome to Grand Horizon, ${name}.`, "success");
  updateAuthUI();
  switchTab("home");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  setStored("currentUser", null);
  updateAuthUI();
  showToast("Logged out.", "info");
  switchTab("home");
});

document.getElementById("btn-open-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-open-register").addEventListener("click", () => openModal("modal-register"));

// Modal Utility Helpers
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("hidden");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add("hidden");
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
  initSearchWidget();
  updateAuthUI();
  renderRooms();
  renderReviews();
  renderStaticPages();
});
