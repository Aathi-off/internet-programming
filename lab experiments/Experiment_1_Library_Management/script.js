/**
 * Experiment 1: Central College Library Management System
 * Pure Vanilla JavaScript (No libraries, No backend)
 * Uses localStorage for persistent data storage
 */

// ==========================================
// 1. DEFAULT SAMPLE DATA
// ==========================================
const DEFAULT_BOOKS = [
  {
    id: "B101",
    title: "Computer Networks: A Top-Down Approach",
    author: "James Kurose & Keith Ross",
    isbn: "978-0133594140",
    category: "Computer Science",
    shelf: "Rack CS-01",
    totalCopies: 6,
    availableCopies: 4,
    description: "Covers layered architecture, application layer protocols (HTTP, DNS), transport layer (TCP/UDP), and routing algorithms in modern networking."
  },
  {
    id: "B102",
    title: "Database System Concepts (7th Edition)",
    author: "Silberschatz, Korth & Sudarshan",
    isbn: "978-0078022159",
    category: "Information Technology",
    shelf: "Rack IT-03",
    totalCopies: 5,
    availableCopies: 5,
    description: "Fundamental concepts of database design, relational algebra, SQL querying, transaction management, indexing, and NoSQL databases."
  },
  {
    id: "B103",
    title: "Introduction to Algorithms (CLRS)",
    author: "Cormen, Leiserson, Rivest & Stein",
    isbn: "978-0262033848",
    category: "Computer Science",
    shelf: "Rack CS-02",
    totalCopies: 4,
    availableCopies: 2,
    description: "Comprehensive guide to algorithm design, sorting, graph traversal, greedy techniques, dynamic programming, and computational complexity."
  },
  {
    id: "B104",
    title: "Modern Operating Systems (4th Edition)",
    author: "Andrew S. Tanenbaum",
    isbn: "978-0133591620",
    category: "Computer Science",
    shelf: "Rack CS-04",
    totalCopies: 5,
    availableCopies: 3,
    description: "In-depth treatment of process scheduling, synchronization primitives, memory management, virtual memory, and security."
  },
  {
    id: "B105",
    title: "Web Technologies: HTML, CSS, JavaScript & PHP",
    author: "Jeffrey C. Jackson",
    isbn: "978-0131856035",
    category: "Information Technology",
    shelf: "Rack IT-05",
    totalCopies: 8,
    availableCopies: 6,
    description: "A complete textbook covering frontend technologies, DOM manipulation, client-side scripting, responsive CSS, and web architectures."
  },
  {
    id: "B106",
    title: "Higher Engineering Mathematics",
    author: "Dr. B.S. Grewal",
    isbn: "978-8174091955",
    category: "Mathematics",
    shelf: "Rack MATH-02",
    totalCopies: 10,
    availableCopies: 7,
    description: "Standard engineering mathematics guide covering differential equations, Laplace transforms, Fourier series, and matrix computations."
  },
  {
    id: "B107",
    title: "Artificial Intelligence: A Modern Approach",
    author: "Stuart Russell & Peter Norvig",
    isbn: "978-0136042594",
    category: "Computer Science",
    shelf: "Rack AI-01",
    totalCopies: 4,
    availableCopies: 3,
    description: "Authoritative exploration of search strategies, knowledge representation, probabilistic reasoning, machine learning, and deep neural nets."
  },
  {
    id: "B108",
    title: "Digital Logic and Microprocessor Design",
    author: "M. Morris Mano",
    isbn: "978-0132774208",
    category: "Electronics",
    shelf: "Rack EC-03",
    totalCopies: 5,
    availableCopies: 4,
    description: "Combinational and sequential circuits, Boolean algebra, flip-flops, registers, counters, and 8086 microcomputer hardware architecture."
  }
];

const DEFAULT_USERS = [
  {
    email: "student@college.edu",
    password: "student123",
    role: "student",
    name: "Aathi Vignesh",
    rollNo: "2026-CS-101",
    phone: "+91 98765 43210",
    department: "Computer Science & Engineering",
    semester: "Semester 6"
  },
  {
    email: "admin@college.edu",
    password: "admin123",
    role: "admin",
    name: "Dr. S. Sundaram (Chief Librarian)",
    rollNo: "STAFF-LIB-01",
    phone: "+91 94444 12345",
    department: "Library & Information Science",
    semester: "N/A"
  }
];

const DEFAULT_MATERIALS = [
  {
    id: "MAT-01",
    year: "Year 3",
    semester: "Sem 6",
    subject: "Internet Programming",
    title: "Unit 1 to 5 Comprehensive Lecture Notes & Lab Manual",
    type: "Lecture Notes",
    size: "4.2 MB",
    downloadCount: 142
  },
  {
    id: "MAT-02",
    year: "Year 3",
    semester: "Sem 6",
    subject: "Internet Programming",
    title: "Previous 5 Years University Solved Question Papers",
    type: "Question Bank",
    size: "2.8 MB",
    downloadCount: 98
  },
  {
    id: "MAT-03",
    year: "Year 2",
    semester: "Sem 4",
    subject: "Operating Systems",
    title: "Kernel Architecture, CPU Scheduling Algorithms & Shell Lab Codes",
    type: "Lab Manual",
    size: "3.5 MB",
    downloadCount: 215
  },
  {
    id: "MAT-04",
    year: "Year 1",
    semester: "Sem 1",
    subject: "Engineering Mathematics I",
    title: "Calculus & Linear Algebra Formula Sheet & Solved Problems",
    type: "Question Bank",
    size: "1.9 MB",
    downloadCount: 310
  },
  {
    id: "MAT-05",
    year: "Year 4",
    semester: "Sem 7",
    subject: "Cloud Computing & DevOps",
    title: "Cloud Service Models (IaaS, PaaS, SaaS) & Docker Deployment Guide",
    type: "Lecture Notes",
    size: "5.1 MB",
    downloadCount: 88
  }
];

const DEFAULT_BORROWS = [
  {
    id: "ISS-1001",
    studentEmail: "student@college.edu",
    bookId: "B101",
    bookTitle: "Computer Networks: A Top-Down Approach",
    issueDate: "2026-10-01",
    dueDate: "2026-10-15",
    returnDate: null,
    status: "Issued",
    finePaid: false
  },
  {
    id: "ISS-1002",
    studentEmail: "student@college.edu",
    bookId: "B104",
    bookTitle: "Modern Operating Systems (4th Edition)",
    issueDate: "2026-09-10",
    dueDate: "2026-09-24",
    returnDate: "2026-09-22",
    status: "Returned",
    finePaid: true
  },
  {
    id: "ISS-1003",
    studentEmail: "student@college.edu",
    bookId: "B103",
    bookTitle: "Introduction to Algorithms (CLRS)",
    issueDate: "2026-09-20",
    dueDate: "2026-10-04", // overdue by ~19 days from Oct 23
    returnDate: null,
    status: "Issued",
    finePaid: false
  }
];

const DEFAULT_SETTINGS = {
  fineRatePerDay: 5,
  defaultBorrowDays: 14
};

// ==========================================
// 2. STATE INITIALIZATION & LOCALSTORAGE
// ==========================================
function getStored(key, defaultValue) {
  const data = localStorage.getItem(`lib_exp1_${key}`);
  return data ? JSON.parse(data) : defaultValue;
}

function setStored(key, value) {
  localStorage.setItem(`lib_exp1_${key}`, JSON.stringify(value));
}

let books = getStored("books", DEFAULT_BOOKS);
let users = getStored("users", DEFAULT_USERS);
let materials = getStored("materials", DEFAULT_MATERIALS);
let borrows = getStored("borrows", DEFAULT_BORROWS);
let settings = getStored("settings", DEFAULT_SETTINGS);

// Current Session State
let currentUser = getStored("currentUser", users[0]); // default logged in as demo student

// ==========================================
// 3. TOAST NOTIFICATION HELPER
// ==========================================
function showToast(message, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast toast-${type}`;
  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

// ==========================================
// 4. NAVIGATION & TABS
// ==========================================
function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const targetTab = link.getAttribute("data-tab");
      switchTab(targetTab);
    });
  });

  // Admin Subtabs
  const subTabBtns = document.querySelectorAll(".sub-tab-btn");
  subTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      subTabBtns.forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".subtab-content").forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      const target = document.getElementById(btn.getAttribute("data-subtab"));
      if (target) target.classList.add("active");
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("data-tab") === tabId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  document.querySelectorAll(".tab-pane").forEach(pane => {
    if (pane.id === `tab-${tabId}`) {
      pane.classList.add("active");
    } else {
      pane.classList.remove("active");
    }
  });

  // Trigger re-renders based on active tab
  if (tabId === "catalog") renderCatalog();
  if (tabId === "materials") renderMaterials();
  if (tabId === "my-borrows") renderStudentBorrows();
  if (tabId === "my-fines") renderStudentFines();
  if (tabId === "profile") renderProfile();
  if (tabId === "admin-dashboard") renderAdminDashboard();
}

// ==========================================
// 5. AUTHENTICATION & ROLE MANAGEMENT
// ==========================================
function updateAuthUI() {
  const authButtons = document.getElementById("auth-buttons");
  const userPill = document.getElementById("user-pill");
  const studentLinks = document.querySelectorAll(".student-only");
  const adminLinks = document.querySelectorAll(".admin-only");

  if (currentUser) {
    authButtons.classList.add("hidden");
    userPill.classList.remove("hidden");
    document.getElementById("avatar-initials").textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById("display-user-name").textContent = currentUser.name;
    document.getElementById("display-user-role").textContent = currentUser.role === "admin" ? "Librarian Admin" : "Student";

    if (currentUser.role === "admin") {
      studentLinks.forEach(el => el.classList.add("hidden"));
      adminLinks.forEach(el => el.classList.remove("hidden"));
    } else {
      studentLinks.forEach(el => el.classList.remove("hidden"));
      adminLinks.forEach(el => el.classList.add("hidden"));
    }
  } else {
    authButtons.classList.remove("hidden");
    userPill.classList.add("hidden");
    studentLinks.forEach(el => el.classList.add("hidden"));
    adminLinks.forEach(el => el.classList.add("hidden"));
  }
}

function quickLogin(role) {
  if (role === "admin") {
    currentUser = users.find(u => u.role === "admin");
    setStored("currentUser", currentUser);
    showToast("Logged in as Librarian Administrator", "success");
    updateAuthUI();
    switchTab("admin-dashboard");
  } else {
    currentUser = users.find(u => u.role === "student");
    setStored("currentUser", currentUser);
    showToast("Logged in as Student (" + currentUser.name + ")", "success");
    updateAuthUI();
    switchTab("catalog");
  }
}

function resetToSampleData() {
  if (confirm("Reset library data back to factory defaults? Any new books/issues will be refreshed.")) {
    localStorage.removeItem("lib_exp1_books");
    localStorage.removeItem("lib_exp1_users");
    localStorage.removeItem("lib_exp1_materials");
    localStorage.removeItem("lib_exp1_borrows");
    localStorage.removeItem("lib_exp1_settings");
    localStorage.removeItem("lib_exp1_currentUser");

    books = DEFAULT_BOOKS;
    users = DEFAULT_USERS;
    materials = DEFAULT_MATERIALS;
    borrows = DEFAULT_BORROWS;
    settings = DEFAULT_SETTINGS;
    currentUser = users[0];

    setStored("books", books);
    setStored("users", users);
    setStored("materials", materials);
    setStored("borrows", borrows);
    setStored("settings", settings);
    setStored("currentUser", currentUser);

    showToast("Sample data successfully restored!", "success");
    updateAuthUI();
    renderCatalog();
    renderMaterials();
  }
}

// ==========================================
// 6. FINE CALCULATION HELPER
// ==========================================
function calculateFineForBorrow(borrow) {
  if (borrow.finePaid) return 0;
  const now = new Date("2026-10-23"); // use simulated system current date
  const due = new Date(borrow.dueDate);
  const checkEnd = borrow.returnDate ? new Date(borrow.returnDate) : now;

  if (checkEnd > due) {
    const diffTime = checkEnd - due;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays * settings.fineRatePerDay;
  }
  return 0;
}

function getDaysOverdue(borrow) {
  const now = new Date("2026-10-23");
  const due = new Date(borrow.dueDate);
  const checkEnd = borrow.returnDate ? new Date(borrow.returnDate) : now;

  if (checkEnd > due) {
    const diffTime = checkEnd - due;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
  return 0;
}

// ==========================================
// 7. BOOK CATALOG & SEARCH
// ==========================================
function renderCatalog() {
  const grid = document.getElementById("book-grid");
  const search = document.getElementById("catalog-search").value.toLowerCase().trim();
  const catFilter = document.getElementById("catalog-category-filter").value;
  const availFilter = document.getElementById("catalog-avail-filter").value;

  const filtered = books.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(search) ||
                          b.author.toLowerCase().includes(search) ||
                          b.category.toLowerCase().includes(search) ||
                          b.isbn.toLowerCase().includes(search);
    const matchesCat = (catFilter === "all" || b.category === catFilter);
    const isAvail = b.availableCopies > 0;
    const matchesAvail = (availFilter === "all") ||
                         (availFilter === "available" && isAvail) ||
                         (availFilter === "issued" && !isAvail);
    return matchesSearch && matchesCat && matchesAvail;
  });

  document.getElementById("catalog-count-badge").textContent = `${filtered.length} Book${filtered.length === 1 ? '' : 's'} Found`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: #fff; border-radius: 12px; border: 1px dashed #cbd5e1;">
        <span style="font-size: 2.5rem;">🔍</span>
        <h4 style="margin-top: 0.5rem; color: #475569;">No books matching your query</h4>
        <p style="font-size: 0.85rem; color: #94a3b8;">Try clearing search keywords or category filters.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(b => {
    const isAvailable = b.availableCopies > 0;
    return `
      <div class="book-card">
        <div class="book-card-header">
          <span class="book-badge">${escapeHTML(b.category)}</span>
          <span class="avail-badge ${isAvailable ? 'available' : 'issued'}">
            ${isAvailable ? `✓ ${b.availableCopies} Copies Available` : '✗ Currently Issued Out'}
          </span>
        </div>
        <div class="book-card-body">
          <h4>${escapeHTML(b.title)}</h4>
          <p class="book-author">By ${escapeHTML(b.author)}</p>
          <div class="book-meta-list">
            <span><strong>ISBN:</strong> ${escapeHTML(b.isbn)}</span>
            <span><strong>Shelf Location:</strong> ${escapeHTML(b.shelf)}</span>
            <span><strong>Total Inventory:</strong> ${b.totalCopies} copies</span>
          </div>
        </div>
        <div class="book-card-footer">
          <button class="btn btn-outline btn-sm" onclick="showBookDetails('${b.id}')">View Details</button>
          ${
            currentUser && currentUser.role === "student" && isAvailable
              ? `<button class="btn btn-primary btn-sm" onclick="borrowBookOnline('${b.id}')">Borrow Book</button>`
              : ''
          }
          ${
            currentUser && currentUser.role === "admin"
              ? `<button class="btn btn-outline btn-sm" onclick="openEditBookModal('${b.id}')">Edit</button>`
              : ''
          }
        </div>
      </div>
    `;
  }).join("");
}

function showBookDetails(bookId) {
  const book = books.find(b => b.id === bookId);
  if (!book) return;

  const content = document.getElementById("book-detail-content");
  const isAvailable = book.availableCopies > 0;

  content.innerHTML = `
    <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.25rem;">
      <span style="font-size: 3rem; background: #eff6ff; padding: 0.5rem 0.8rem; border-radius: 12px;">📖</span>
      <div>
        <span class="book-badge">${escapeHTML(book.category)}</span>
        <h2 style="font-family: var(--font-heading); font-size: 1.5rem; margin-top: 0.25rem;">${escapeHTML(book.title)}</h2>
        <p style="color: #64748b;">By ${escapeHTML(book.author)}</p>
      </div>
    </div>
    
    <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 1rem;">
      <h4 style="margin-bottom: 0.5rem; font-size: 0.95rem;">Book Synopsis</h4>
      <p style="font-size: 0.9rem; color: #334155;">${escapeHTML(book.description || "No overview available.")}</p>
    </div>

    <div class="stats-grid" style="margin-bottom: 1.5rem;">
      <div class="stat-card">
        <span class="stat-num" style="font-size: 1.4rem;">${book.availableCopies}</span>
        <span class="stat-label">Available Copies</span>
      </div>
      <div class="stat-card">
        <span class="stat-num" style="font-size: 1.4rem;">${book.totalCopies}</span>
        <span class="stat-label">Total in Library</span>
      </div>
      <div class="stat-card">
        <span class="stat-num" style="font-size: 1.4rem; color: #2563eb;">${escapeHTML(book.shelf)}</span>
        <span class="stat-label">Shelf / Rack</span>
      </div>
      <div class="stat-card">
        <span class="stat-num" style="font-size: 1.1rem; color: #64748b;">${escapeHTML(book.isbn)}</span>
        <span class="stat-label">ISBN Reference</span>
      </div>
    </div>

    <div style="display: flex; justify-content: flex-end; gap: 0.75rem;">
      <button class="btn btn-outline" onclick="closeModal('modal-book-detail')">Close</button>
      ${
        currentUser && currentUser.role === "student" && isAvailable
          ? `<button class="btn btn-primary" onclick="borrowBookOnline('${book.id}')">Borrow This Book Now</button>`
          : ''
      }
    </div>
  `;

  openModal("modal-book-detail");
}

function borrowBookOnline(bookId) {
  if (!currentUser) {
    showToast("Please login as student to borrow books", "warning");
    openModal("modal-login");
    return;
  }

  const book = books.find(b => b.id === bookId);
  if (!book || book.availableCopies < 1) {
    showToast("Sorry, this book has no copies available currently.", "warning");
    return;
  }

  // Check if student already has this book borrowed
  const existingActive = borrows.find(b => b.studentEmail === currentUser.email && b.bookId === bookId && b.status === "Issued");
  if (existingActive) {
    showToast("You have already borrowed a copy of this book!", "warning");
    return;
  }

  // Create borrow record
  const today = new Date("2026-10-23");
  const due = new Date(today);
  due.setDate(due.getDate() + settings.defaultBorrowDays);

  const newBorrow = {
    id: "ISS-" + Math.floor(1000 + Math.random() * 9000),
    studentEmail: currentUser.email,
    bookId: book.id,
    bookTitle: book.title,
    issueDate: today.toISOString().split("T")[0],
    dueDate: due.toISOString().split("T")[0],
    returnDate: null,
    status: "Issued",
    finePaid: false
  };

  book.availableCopies--;
  borrows.unshift(newBorrow);

  setStored("books", books);
  setStored("borrows", borrows);

  closeModal("modal-book-detail");
  showToast(`Book "${book.title}" successfully issued! Due date: ${newBorrow.dueDate}`, "success");
  renderCatalog();
}

// ==========================================
// 8. STUDY MATERIALS (Year / Semester wise)
// ==========================================
function renderMaterials() {
  const tbody = document.getElementById("materials-tbody");
  const yearFilter = document.getElementById("material-year-filter").value;
  const semFilter = document.getElementById("material-sem-filter").value;
  const search = document.getElementById("material-search").value.toLowerCase().trim();

  const filtered = materials.filter(m => {
    const matchesYear = (yearFilter === "all" || m.year === yearFilter);
    const matchesSem = (semFilter === "all" || m.semester === semFilter);
    const matchesSearch = m.subject.toLowerCase().includes(search) || m.title.toLowerCase().includes(search);
    return matchesYear && matchesSem && matchesSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 2rem; color: #94a3b8;">No study materials found for selected filters.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(m => `
    <tr>
      <td><span class="badge badge-info">${escapeHTML(m.year)}</span></td>
      <td><strong>${escapeHTML(m.semester)}</strong></td>
      <td>${escapeHTML(m.subject)}</td>
      <td><strong>${escapeHTML(m.title)}</strong></td>
      <td><span class="badge badge-warning">${escapeHTML(m.type)}</span></td>
      <td>${m.size}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="downloadMaterial('${m.id}')">
          📥 Download
        </button>
      </td>
    </tr>
  `).join("");
}

function downloadMaterial(matId) {
  const mat = materials.find(m => m.id === matId);
  if (!mat) return;

  mat.downloadCount = (mat.downloadCount || 0) + 1;
  setStored("materials", materials);

  // Simulate instant file download using Blob
  const dummyContent = `======================================================
CENTRAL COLLEGE LIBRARY DIGITAL RESOURCE
Document: ${mat.title}
Course/Subject: ${mat.subject} (${mat.year}, ${mat.semester})
Resource Type: ${mat.type}
======================================================

TABLE OF CONTENTS:
1. Fundamental Definitions & Core Concepts
2. Unit-wise Detailed Lecture Notes
3. Solved University Examples & Numerical Exercises
4. Previous Examination Question Bank & Model Answers
5. References and Recommended Textbooks

Generated by College Library Management System.
(c) 2026 Central College Knowledge Portal.
`;

  const blob = new Blob([dummyContent], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${mat.subject.replace(/[^a-z0-9]/gi, '_')}_${mat.semester}_${mat.type}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast(`Material "${mat.title}" downloaded successfully!`, "success");
}

// ==========================================
// 9. STUDENT BORROW HISTORY & FINES
// ==========================================
function renderStudentBorrows() {
  if (!currentUser) return;
  const tbody = document.getElementById("student-borrows-tbody");
  const myBorrows = borrows.filter(b => b.studentEmail === currentUser.email);

  let activeCount = 0;
  let returnedCount = 0;
  let overdueCount = 0;
  let totalFine = 0;

  myBorrows.forEach(b => {
    const fine = calculateFineForBorrow(b);
    if (b.status === "Issued") {
      activeCount++;
      if (fine > 0) overdueCount++;
    } else {
      returnedCount++;
    }
    totalFine += fine;
  });

  document.getElementById("stat-active-borrows").textContent = activeCount;
  document.getElementById("stat-returned-borrows").textContent = returnedCount;
  document.getElementById("stat-overdue-borrows").textContent = overdueCount;
  document.getElementById("stat-total-fines").textContent = `₹${totalFine}`;

  if (myBorrows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 2rem; color: #94a3b8;">You haven't borrowed any books yet. Visit the catalog to borrow textbooks!</td></tr>`;
    return;
  }

  tbody.innerHTML = myBorrows.map(b => {
    const fine = calculateFineForBorrow(b);
    const isOverdue = b.status === "Issued" && fine > 0;
    const statusBadge = b.status === "Returned"
      ? `<span class="badge badge-success">Returned</span>`
      : isOverdue
        ? `<span class="badge badge-danger">Overdue</span>`
        : `<span class="badge badge-info">Active Issue</span>`;

    return `
      <tr>
        <td><code>${escapeHTML(b.id)}</code></td>
        <td><strong>${escapeHTML(b.bookTitle)}</strong></td>
        <td>${b.issueDate}</td>
        <td><strong style="color: ${isOverdue ? '#ef4444' : 'inherit'};">${b.dueDate}</strong></td>
        <td>${b.returnDate ? b.returnDate : '—'}</td>
        <td>${statusBadge}</td>
        <td>${fine > 0 ? `<strong style="color: #ef4444;">₹${fine}</strong>` : '₹0'}</td>
        <td>
          ${
            b.status === "Issued"
              ? `<button class="btn btn-outline btn-sm" onclick="studentReturnBook('${b.id}')">Return Book</button>`
              : `<span style="font-size: 0.8rem; color: #10b981;">✓ Completed</span>`
          }
        </td>
      </tr>
    `;
  }).join("");
}

function studentReturnBook(borrowId) {
  const borrow = borrows.find(b => b.id === borrowId);
  if (!borrow) return;

  const today = "2026-10-23";
  borrow.returnDate = today;
  borrow.status = "Returned";

  // Restore book copy
  const book = books.find(b => b.id === borrow.bookId);
  if (book && book.availableCopies < book.totalCopies) {
    book.availableCopies++;
  }

  setStored("books", books);
  setStored("borrows", borrows);

  showToast(`Book "${borrow.bookTitle}" has been returned!`, "success");
  renderStudentBorrows();
  renderStudentFines();
  renderCatalog();
}

function renderStudentFines() {
  if (!currentUser) return;
  const tbody = document.getElementById("fines-breakdown-tbody");
  const myBorrows = borrows.filter(b => b.studentEmail === currentUser.email);

  let totalUnpaidFine = 0;
  const fineItems = [];

  myBorrows.forEach(b => {
    const fine = calculateFineForBorrow(b);
    const overdueDays = getDaysOverdue(b);
    if (overdueDays > 0 || fine > 0 || b.finePaid) {
      fineItems.push({
        borrow: b,
        fine,
        overdueDays
      });
      if (!b.finePaid) {
        totalUnpaidFine += fine;
      }
    }
  });

  document.getElementById("outstanding-fine-val").textContent = `₹${totalUnpaidFine.toFixed(2)}`;
  const payBtn = document.getElementById("btn-pay-fine");
  payBtn.disabled = totalUnpaidFine === 0;

  if (fineItems.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #10b981;">🎉 No overdue fines recorded on your library account! You are in good standing.</td></tr>`;
    return;
  }

  tbody.innerHTML = fineItems.map(item => `
    <tr>
      <td><strong>${escapeHTML(item.borrow.bookTitle)}</strong></td>
      <td>${item.borrow.dueDate}</td>
      <td>${item.borrow.status}</td>
      <td><span style="color: #ef4444; font-weight: 600;">${item.overdueDays} Days</span></td>
      <td>₹${settings.fineRatePerDay} / day</td>
      <td><strong style="color: #ef4444;">₹${item.fine}</strong></td>
      <td>
        ${
          item.borrow.finePaid
            ? `<span class="badge badge-success">✓ Cleared</span>`
            : `<span class="badge badge-danger">Unpaid Due</span>`
        }
      </td>
    </tr>
  `).join("");
}

// Simulated Fine Payment
document.getElementById("btn-pay-fine").addEventListener("click", () => {
  if (!currentUser) return;
  const myBorrows = borrows.filter(b => b.studentEmail === currentUser.email);

  let paidAmount = 0;
  myBorrows.forEach(b => {
    const f = calculateFineForBorrow(b);
    if (f > 0 && !b.finePaid) {
      paidAmount += f;
      b.finePaid = true;
    }
  });

  setStored("borrows", borrows);
  showToast(`Simulated Payment of ₹${paidAmount} Successful! All overdue fines cleared.`, "success");
  renderStudentFines();
  renderStudentBorrows();
});

// ==========================================
// 10. STUDENT PROFILE
// ==========================================
function renderProfile() {
  if (!currentUser) return;
  document.getElementById("profile-avatar").textContent = currentUser.name.charAt(0).toUpperCase();
  document.getElementById("profile-display-name").textContent = currentUser.name;
  document.getElementById("profile-display-roll").textContent = `Roll / ID: ${currentUser.rollNo}`;

  document.getElementById("prof-name").value = currentUser.name;
  document.getElementById("prof-email").value = currentUser.email;
  document.getElementById("prof-roll").value = currentUser.rollNo || "";
  document.getElementById("prof-phone").value = currentUser.phone || "";
  document.getElementById("prof-department").value = currentUser.department || "Computer Science & Engineering";
  document.getElementById("prof-semester").value = currentUser.semester || "Semester 6";
}

document.getElementById("profile-edit-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) return;

  currentUser.name = document.getElementById("prof-name").value.trim();
  currentUser.rollNo = document.getElementById("prof-roll").value.trim();
  currentUser.phone = document.getElementById("prof-phone").value.trim();
  currentUser.department = document.getElementById("prof-department").value;
  currentUser.semester = document.getElementById("prof-semester").value;

  // Update in users array
  const uIdx = users.findIndex(u => u.email === currentUser.email);
  if (uIdx !== -1) {
    users[uIdx] = { ...currentUser };
  }

  setStored("users", users);
  setStored("currentUser", currentUser);

  updateAuthUI();
  renderProfile();
  showToast("Profile details updated successfully!", "success");
});

// ==========================================
// 11. ADMIN DASHBOARD & BOOK CRUD
// ==========================================
function renderAdminDashboard() {
  renderAdminInventory();
  renderAdminIssues();
  document.getElementById("admin-fine-rate").value = settings.fineRatePerDay;
  document.getElementById("admin-borrow-days").value = settings.defaultBorrowDays;
}

function renderAdminInventory() {
  const tbody = document.getElementById("admin-inventory-tbody");
  tbody.innerHTML = books.map(b => `
    <tr>
      <td><code>${escapeHTML(b.isbn)}</code></td>
      <td><strong>${escapeHTML(b.title)}</strong></td>
      <td>${escapeHTML(b.author)}</td>
      <td><span class="badge badge-info">${escapeHTML(b.category)}</span></td>
      <td>${escapeHTML(b.shelf)}</td>
      <td><strong>${b.availableCopies}</strong> / ${b.totalCopies}</td>
      <td>
        <div style="display: flex; gap: 0.35rem;">
          <button class="btn btn-outline btn-sm" onclick="openEditBookModal('${b.id}')">Edit</button>
          <button class="btn btn-outline-danger btn-sm" onclick="deleteBook('${b.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function renderAdminIssues() {
  const tbody = document.getElementById("admin-issues-tbody");
  tbody.innerHTML = borrows.map(b => {
    const fine = calculateFineForBorrow(b);
    const isOverdue = b.status === "Issued" && fine > 0;
    return `
      <tr>
        <td><code>${escapeHTML(b.id)}</code></td>
        <td>${escapeHTML(b.studentEmail)}</td>
        <td><strong>${escapeHTML(b.bookTitle)}</strong></td>
        <td>${b.issueDate}</td>
        <td><span style="color: ${isOverdue ? '#ef4444' : 'inherit'}; font-weight: ${isOverdue ? '700' : 'normal'};">${b.dueDate}</span></td>
        <td>
          <span class="badge ${b.status === 'Returned' ? 'badge-success' : isOverdue ? 'badge-danger' : 'badge-info'}">
            ${b.status}
          </span>
        </td>
        <td>${fine > 0 ? `<strong style="color: #ef4444;">₹${fine}</strong>` : '₹0'}</td>
        <td>
          ${
            b.status === "Issued"
              ? `<button class="btn btn-success btn-sm" onclick="adminMarkReturned('${b.id}')">Mark Returned</button>`
              : `<span style="color: #10b981; font-size: 0.8rem;">Returned on ${b.returnDate}</span>`
          }
        </td>
      </tr>
    `;
  }).join("");
}

function openEditBookModal(bookId) {
  const modal = document.getElementById("modal-edit-book");
  const formTitle = document.getElementById("modal-book-form-title");
  const form = document.getElementById("form-save-book");

  if (bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    formTitle.textContent = "Edit Book Details";
    document.getElementById("edit-book-id").value = book.id;
    document.getElementById("book-input-title").value = book.title;
    document.getElementById("book-input-author").value = book.author;
    document.getElementById("book-input-isbn").value = book.isbn;
    document.getElementById("book-input-category").value = book.category;
    document.getElementById("book-input-shelf").value = book.shelf;
    document.getElementById("book-input-copies").value = book.totalCopies;
    document.getElementById("book-input-desc").value = book.description || "";
  } else {
    formTitle.textContent = "Add New Library Book";
    form.reset();
    document.getElementById("edit-book-id").value = "";
  }

  openModal("modal-edit-book");
}

document.getElementById("form-save-book").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = document.getElementById("edit-book-id").value;
  const title = document.getElementById("book-input-title").value.trim();
  const author = document.getElementById("book-input-author").value.trim();
  const isbn = document.getElementById("book-input-isbn").value.trim();
  const category = document.getElementById("book-input-category").value;
  const shelf = document.getElementById("book-input-shelf").value.trim();
  const totalCopies = parseInt(document.getElementById("book-input-copies").value) || 1;
  const desc = document.getElementById("book-input-desc").value.trim();

  if (editId) {
    const book = books.find(b => b.id === editId);
    if (book) {
      const diff = totalCopies - book.totalCopies;
      book.title = title;
      book.author = author;
      book.isbn = isbn;
      book.category = category;
      book.shelf = shelf;
      book.totalCopies = totalCopies;
      book.availableCopies = Math.max(0, book.availableCopies + diff);
      book.description = desc;
      showToast("Book details updated successfully!", "success");
    }
  } else {
    const newBook = {
      id: "B" + Math.floor(100 + Math.random() * 900),
      title,
      author,
      isbn,
      category,
      shelf,
      totalCopies,
      availableCopies: totalCopies,
      description: desc
    };
    books.unshift(newBook);
    showToast(`New book "${title}" added to inventory!`, "success");
  }

  setStored("books", books);
  closeModal("modal-edit-book");
  renderCatalog();
  renderAdminDashboard();
});

function deleteBook(bookId) {
  const book = books.find(b => b.id === bookId);
  if (!book) return;

  if (confirm(`Are you sure you want to delete "${book.title}" from library records?`)) {
    books = books.filter(b => b.id !== bookId);
    setStored("books", books);
    showToast("Book deleted from library records.", "info");
    renderCatalog();
    renderAdminDashboard();
  }
}

function adminMarkReturned(borrowId) {
  const borrow = borrows.find(b => b.id === borrowId);
  if (!borrow) return;

  const today = "2026-10-23";
  borrow.returnDate = today;
  borrow.status = "Returned";

  const book = books.find(b => b.id === borrow.bookId);
  if (book && book.availableCopies < book.totalCopies) {
    book.availableCopies++;
  }

  setStored("books", books);
  setStored("borrows", borrows);

  showToast(`Book marked as returned for ${borrow.studentEmail}`, "success");
  renderAdminIssues();
  renderCatalog();
}

function saveFineSettings() {
  const rate = parseFloat(document.getElementById("admin-fine-rate").value) || 5;
  const days = parseInt(document.getElementById("admin-borrow-days").value) || 14;

  settings.fineRatePerDay = rate;
  settings.defaultBorrowDays = days;
  setStored("settings", settings);

  showToast(`Fine policy updated: ₹${rate}/day penalty, ${days} days borrow period.`, "success");
}

// Issue Book Modal (Admin)
function openIssueBookModal() {
  const studentSelect = document.getElementById("issue-select-student");
  const bookSelect = document.getElementById("issue-select-book");

  // Populate students
  const students = users.filter(u => u.role === "student");
  studentSelect.innerHTML = students.map(s => `
    <option value="${escapeHTML(s.email)}">${escapeHTML(s.name)} (${escapeHTML(s.rollNo || s.email)})</option>
  `).join("");

  // Populate available books
  const availBooks = books.filter(b => b.availableCopies > 0);
  if (availBooks.length === 0) {
    bookSelect.innerHTML = `<option value="">No books currently available</option>`;
  } else {
    bookSelect.innerHTML = availBooks.map(b => `
      <option value="${b.id}">${escapeHTML(b.title)} (${b.availableCopies} available)</option>
    `).join("");
  }

  const today = new Date("2026-10-23");
  const due = new Date(today);
  due.setDate(due.getDate() + settings.defaultBorrowDays);

  document.getElementById("issue-date").value = today.toISOString().split("T")[0];
  document.getElementById("issue-due-date").value = due.toISOString().split("T")[0];

  openModal("modal-issue-book");
}

document.getElementById("form-issue-book").addEventListener("submit", (e) => {
  e.preventDefault();
  const studentEmail = document.getElementById("issue-select-student").value;
  const bookId = document.getElementById("issue-select-book").value;
  const issueDate = document.getElementById("issue-date").value;
  const dueDate = document.getElementById("issue-due-date").value;

  const book = books.find(b => b.id === bookId);
  if (!book || book.availableCopies < 1) {
    showToast("Selected book is not available!", "warning");
    return;
  }

  const newBorrow = {
    id: "ISS-" + Math.floor(1000 + Math.random() * 9000),
    studentEmail,
    bookId: book.id,
    bookTitle: book.title,
    issueDate,
    dueDate,
    returnDate: null,
    status: "Issued",
    finePaid: false
  };

  book.availableCopies--;
  borrows.unshift(newBorrow);

  setStored("books", books);
  setStored("borrows", borrows);

  closeModal("modal-issue-book");
  showToast(`Book issued to ${studentEmail} successfully!`, "success");
  renderAdminDashboard();
  renderCatalog();
});

// Upload Study Material Modal
document.getElementById("form-add-material").addEventListener("submit", (e) => {
  e.preventDefault();
  const year = document.getElementById("mat-year").value;
  const semester = document.getElementById("mat-sem").value;
  const subject = document.getElementById("mat-subject").value.trim();
  const title = document.getElementById("mat-title").value.trim();
  const type = document.getElementById("mat-type").value;

  const newMat = {
    id: "MAT-" + Math.floor(10 + Math.random() * 90),
    year,
    semester,
    subject,
    title,
    type,
    size: "3.4 MB",
    downloadCount: 0
  };

  materials.unshift(newMat);
  setStored("materials", materials);

  closeModal("modal-add-material");
  showToast(`Material "${title}" uploaded successfully!`, "success");
  renderMaterials();
});

// ==========================================
// 12. CONTACT FORM & HELP DESK
// ==========================================
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const category = document.getElementById("contact-category").value;

  showToast(`Thank you, ${name}! Your inquiry regarding "${category}" has been sent to the Chief Librarian.`, "success");
  document.getElementById("contact-form").reset();
});

// ==========================================
// 13. AUTH FORMS (LOGIN / REGISTER / LOGOUT)
// ==========================================
document.getElementById("form-login").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) {
    showToast("Invalid email or password! Please check demo credentials.", "danger");
    return;
  }

  currentUser = user;
  setStored("currentUser", currentUser);
  closeModal("modal-login");
  showToast(`Welcome back, ${user.name}!`, "success");
  updateAuthUI();

  if (user.role === "admin") {
    switchTab("admin-dashboard");
  } else {
    switchTab("catalog");
  }
});

document.getElementById("form-register").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const rollNo = document.getElementById("reg-roll").value.trim();
  const password = document.getElementById("reg-password").value;

  const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    showToast("An account with this email already exists!", "warning");
    return;
  }

  const newUser = {
    email,
    password,
    role: "student",
    name,
    rollNo,
    phone: "",
    department: "Computer Science & Engineering",
    semester: "Semester 6"
  };

  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast("Registration successful! Welcome to the Central Library.", "success");
  updateAuthUI();
  switchTab("catalog");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  setStored("currentUser", null);
  updateAuthUI();
  showToast("Logged out successfully.", "info");
  switchTab("catalog");
});

// Modal triggers
document.getElementById("btn-show-login").addEventListener("click", () => openModal("modal-login"));
document.getElementById("btn-show-register").addEventListener("click", () => openModal("modal-register"));
document.getElementById("btn-admin-add-book").addEventListener("click", () => openEditBookModal());
document.getElementById("btn-admin-issue-book").addEventListener("click", () => openIssueBookModal());
document.getElementById("btn-add-material").addEventListener("click", () => openModal("modal-add-material"));

// Filter listeners
document.getElementById("catalog-search").addEventListener("input", renderCatalog);
document.getElementById("catalog-category-filter").addEventListener("change", renderCatalog);
document.getElementById("catalog-avail-filter").addEventListener("change", renderCatalog);

document.getElementById("material-year-filter").addEventListener("change", renderMaterials);
document.getElementById("material-sem-filter").addEventListener("change", renderMaterials);
document.getElementById("material-search").addEventListener("input", renderMaterials);

// Modal Helpers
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
  updateAuthUI();
  renderCatalog();
  renderMaterials();
});
