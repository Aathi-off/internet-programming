/**
 * Experiment 6: SweetDelight Online Cake Ordering System
 * Pure Vanilla JavaScript (No frameworks, No backend)
 * Features: Cake Customization, Weight & Custom Message, Shopping Cart, Address Management, Order Status Tracking & Admin Inventory
 */

// ==========================================
// 1. DEFAULT SEED DATA
// ==========================================
const DEFAULT_CAKES = [
  {
    id: "CK-101",
    title: "Belgian Dark Truffle Cake",
    icon: "🍫",
    category: "Birthday",
    flavor: "Chocolate",
    price: 650, // Base price for 1 kg
    eggless: "100% Eggless",
    description: "Layers of moist Dutch cocoa sponge smothered with pure Belgian dark chocolate truffle ganache."
  },
  {
    id: "CK-102",
    title: "Red Velvet Royal Cream Cheese",
    icon: "❤️",
    category: "Anniversary",
    flavor: "Red Velvet",
    price: 750,
    eggless: "100% Eggless",
    description: "Velvety crimson sponge paired with silky Philadelphia cream cheese frosting and white chocolate curls."
  },
  {
    id: "CK-103",
    title: "Classic German Black Forest",
    icon: "🍒",
    category: "Birthday",
    flavor: "Black Forest",
    price: 550,
    eggless: "100% Eggless",
    description: "Fluffy chocolate cake loaded with whipped dairy cream, dark chocolate shavings, and imported Maraschino cherries."
  },
  {
    id: "CK-104",
    title: "Butterscotch Caramel Crunch",
    icon: "🍯",
    category: "Birthday",
    flavor: "Butterscotch",
    price: 520,
    eggless: "100% Eggless",
    description: "Vanilla butter sponge layered with homemade golden caramel drip and crunchy praline nuts."
  },
  {
    id: "CK-105",
    title: "Exotic Fresh Fruit Overload",
    icon: "🍓",
    category: "Festive",
    flavor: "Fruit & Berry",
    price: 800,
    eggless: "100% Eggless",
    description: "Light vanilla sponge infused with fresh kiwi, strawberry, pomegranate, and seasonal farm fruits."
  },
  {
    id: "CK-106",
    title: "New York Baked Blueberry Cheesecake",
    icon: "🫐",
    category: "Designer",
    flavor: "Cheesecake",
    price: 950,
    eggless: "Contains Egg",
    description: "Dense and creamy Philadelphia cheesecake on a crunchy graham cracker crust, crowned with wild blueberry compote."
  },
  {
    id: "CK-107",
    title: "Chota Bheem / Superhero Kids Cake",
    icon: "🦸",
    category: "Kids Theme",
    flavor: "Chocolate",
    price: 850,
    eggless: "100% Eggless",
    description: "Vibrant cartoon fondant art over rich double chocolate fudge, loved by children for birthday parties."
  },
  {
    id: "CK-108",
    title: "Golden Tier Wedding Romance Cake",
    icon: "💍",
    category: "Anniversary",
    flavor: "Red Velvet",
    price: 1400,
    eggless: "100% Eggless",
    description: "Two-tiered celebration masterpiece decorated with edible gold leaf, fresh roses, and champagne frosting."
  }
];

const DEFAULT_USERS = [
  {
    email: "customer@cakes.com",
    password: "cake123",
    role: "customer",
    name: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    address: {
      fullname: "Aathi Vigneshwar",
      mobile: "+91 98765 43210",
      street: "Plot 14, 2nd Main Road, Kasturibai Nagar",
      city: "Chennai",
      pin: "600020"
    }
  },
  {
    email: "admin@cakes.com",
    password: "admin123",
    role: "admin",
    name: "Master Chef Pierre (Bakery Admin)",
    phone: "+91 44 2445 1000"
  }
];

const DEFAULT_ORDERS = [
  {
    id: "ORD-9201",
    customerEmail: "customer@cakes.com",
    customerName: "Aathi Vigneshwar",
    phone: "+91 98765 43210",
    items: [
      { title: "Belgian Dark Truffle Cake", weight: "1.0 kg", msg: "Happy Birthday Brother!", price: 650, qty: 1 }
    ],
    totalBill: 650,
    shippingAddress: "Plot 14, 2nd Main Road, Kasturibai Nagar, Chennai - 600020",
    deliveryDate: "2026-11-28",
    paymentMethod: "UPI (GPay / PhonePe)",
    status: "Baking in Oven", // Stages: Order Placed -> Baking in Oven -> Out for Delivery -> Delivered
    orderDate: "2026-11-26"
  }
];

// ==========================================
// 2. STORAGE MANAGEMENT
// ==========================================
function getStored(key, fallback) {
  const d = localStorage.getItem(`cake_exp6_${key}`);
  return d ? JSON.parse(d) : fallback;
}

function setStored(key, val) {
  localStorage.setItem(`cake_exp6_${key}`, JSON.stringify(val));
}

let cakes = getStored("cakes", DEFAULT_CAKES);
let users = getStored("users", DEFAULT_USERS);
let orders = getStored("orders", DEFAULT_ORDERS);
let cart = getStored("cart", []);

let currentUser = getStored("currentUser", users[0]);
let activeModalCake = null;

// ==========================================
// 3. TOAST & NOTIFICATIONS
// ==========================================
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.borderLeft = type === "danger" ? "4px solid #ef4444" : "4px solid #ea580c";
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

  if (tabId === "catalog") renderCakes();
  else if (tabId === "cart") renderCart();
  else if (tabId === "my-orders") renderUserOrders();
  else if (tabId === "shipping-address") renderSavedAddress();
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
    document.getElementById("user-display-role").textContent = currentUser.role === "admin" ? "Cake Admin" : "Customer";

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
    showToast("Logged in as Bakery Admin", "success");
    updateAuthUI();
    switchTab("admin-panel");
  } else {
    currentUser = users.find(u => u.role === "customer");
    setStored("currentUser", currentUser);
    showToast(`Logged in as Customer: ${currentUser.name}`, "success");
    updateAuthUI();
    switchTab("catalog");
  }
}

function resetToSampleData() {
  if (confirm("Reset SweetDelight cake store database back to sample state?")) {
    localStorage.removeItem("cake_exp6_cakes");
    localStorage.removeItem("cake_exp6_users");
    localStorage.removeItem("cake_exp6_orders");
    localStorage.removeItem("cake_exp6_cart");
    localStorage.removeItem("cake_exp6_currentUser");

    cakes = DEFAULT_CAKES;
    users = DEFAULT_USERS;
    orders = DEFAULT_ORDERS;
    cart = [];
    currentUser = users[0];

    setStored("cakes", cakes);
    setStored("users", users);
    setStored("orders", orders);
    setStored("cart", cart);
    setStored("currentUser", currentUser);

    showToast("Cake store restored to sample data!", "success");
    updateAuthUI();
    updateCartCount();
    renderCakes();
  }
}

// ==========================================
// 6. CAKE CATALOG & FILTER ENGINE
// ==========================================
function initFilters() {
  document.getElementById("search-cake").addEventListener("input", renderCakes);
  document.getElementById("filter-category").addEventListener("change", renderCakes);
  document.getElementById("filter-flavor").addEventListener("change", renderCakes);
  document.getElementById("filter-price").addEventListener("change", renderCakes);
}

function renderCakes() {
  const container = document.getElementById("cakes-container");
  const query = document.getElementById("search-cake").value.toLowerCase().trim();
  const category = document.getElementById("filter-category").value;
  const flavor = document.getElementById("filter-flavor").value;
  const maxPrice = document.getElementById("filter-price").value;

  const filtered = cakes.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(query) || c.flavor.toLowerCase().includes(query);
    const matchCat = (category === "all" || c.category === category);
    const matchFlavor = (flavor === "all" || c.flavor === flavor);
    const matchPrice = (maxPrice === "all" || c.price <= parseInt(maxPrice));
    return matchSearch && matchCat && matchFlavor && matchPrice;
  });

  document.getElementById("catalog-count-heading").textContent = `${filtered.length} Delicious Cake${filtered.length === 1 ? '' : 's'} Available`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; background: #fff; border: 1px dashed #f5e6d3; border-radius: 12px; padding: 3rem; text-align: center;">
        <span style="font-size: 2.5rem;">🎂</span>
        <h4 style="margin-top: 0.5rem; color: #78350f;">No cakes match your flavor or budget filter</h4>
        <p style="font-size: 0.85rem; color: #a8a29e;">Try changing the category or price range dropdown.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(c => `
    <div class="cake-card">
      <div class="cake-card-img">
        <span>${c.icon}</span>
        <span class="cake-tag">${escapeHTML(c.category)}</span>
      </div>
      <div class="cake-card-body">
        <h4>${escapeHTML(c.title)}</h4>
        <span class="cake-flavor-tag">${escapeHTML(c.flavor)} &bull; ${escapeHTML(c.eggless)}</span>
        <p class="cake-desc">${escapeHTML(c.description)}</p>
        <div class="cake-card-footer">
          <div>
            <span style="font-size: 0.72rem; color: #78716c;">From</span>
            <span class="cake-price">₹${c.price}</span>
            <span style="font-size: 0.72rem; color: #78716c;">/ kg</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="openCakeDetailModal('${c.id}')">
            Customize & Order
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

// ==========================================
// 7. CAKE CUSTOMIZATION & CART LOGIC
// ==========================================
function openCakeDetailModal(cakeId) {
  const cake = cakes.find(c => c.id === cakeId);
  if (!cake) return;

  activeModalCake = cake;
  document.getElementById("custom-cake-id").value = cake.id;
  document.getElementById("cake-modal-title").textContent = cake.title;
  document.getElementById("cake-modal-meta").textContent = `Category: ${cake.category} • Flavor: ${cake.flavor} • ${cake.eggless}`;
  document.getElementById("cake-modal-desc").textContent = cake.description;
  document.getElementById("cake-modal-icon").textContent = cake.icon;
  document.getElementById("custom-cake-weight").value = "1";
  document.getElementById("custom-cake-msg").value = "";

  updateModalPrice();
  openModal("modal-cake-detail");
}

function updateModalPrice() {
  if (!activeModalCake) return;
  const weight = parseFloat(document.getElementById("custom-cake-weight").value);
  const total = Math.round(activeModalCake.price * weight);
  document.getElementById("custom-cake-price-display").textContent = `₹${total}`;
}

document.getElementById("form-add-custom-cake").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!activeModalCake) return;

  const weight = parseFloat(document.getElementById("custom-cake-weight").value);
  const msg = document.getElementById("custom-cake-msg").value.trim() || "Best Wishes!";
  const calculatedPrice = Math.round(activeModalCake.price * weight);

  const cartItem = {
    cartId: "CRT-" + Math.floor(1000 + Math.random() * 9000),
    cakeId: activeModalCake.id,
    title: activeModalCake.title,
    icon: activeModalCake.icon,
    weight: `${weight} kg`,
    msg,
    price: calculatedPrice,
    qty: 1
  };

  cart.push(cartItem);
  setStored("cart", cart);

  closeModal("modal-cake-detail");
  updateCartCount();
  showToast(`Added "${activeModalCake.title} (${weight} kg)" to cart!`, "success");
});

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalItems;
  document.getElementById("cart-item-count-text").textContent = `${totalItems} item${totalItems === 1 ? '' : 's'}`;
}

function renderCart() {
  updateCartCount();
  const list = document.getElementById("cart-items-list");
  const checkoutBtn = document.getElementById("btn-place-order");

  if (cart.length === 0) {
    list.innerHTML = `
      <div style="text-align: center; padding: 2.5rem; color: #a8a29e;">
        <span style="font-size: 2.5rem;">🛒</span>
        <h4 style="margin-top: 0.5rem; color: #78350f;">Your cake cart is empty</h4>
        <p style="font-size: 0.85rem;">Browse the catalog to add freshly baked cakes.</p>
      </div>
    `;
    document.getElementById("cart-subtotal").textContent = "₹0";
    document.getElementById("cart-grand-total").textContent = "₹0";
    checkoutBtn.disabled = true;
    return;
  }

  let subtotal = 0;
  list.innerHTML = cart.map((item, index) => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;

    return `
      <div class="cart-row-item">
        <span style="font-size: 2rem;">${item.icon || '🎂'}</span>
        <div class="cart-item-info" style="flex: 1;">
          <h5>${escapeHTML(item.title)}</h5>
          <div class="cart-item-meta">
            <span>Weight: <strong>${item.weight}</strong></span> &bull; 
            <span>Message: <em>"${escapeHTML(item.msg)}"</em></span>
          </div>
        </div>
        <div style="text-align: right;">
          <strong style="color: #ea580c; font-size: 1.1rem;">₹${itemTotal}</strong>
          <div style="margin-top: 0.25rem;">
            <button class="btn btn-outline btn-sm" onclick="changeCartQty(${index}, -1)">-</button>
            <span style="padding: 0 0.4rem; font-weight: 700;">${item.qty}</span>
            <button class="btn btn-outline btn-sm" onclick="changeCartQty(${index}, 1)">+</button>
            <button class="btn btn-sm" style="color: #ef4444; background: none; border: none; margin-left: 0.35rem;" onclick="removeCartItem(${index})">✕</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("cart-subtotal").textContent = `₹${subtotal}`;
  document.getElementById("cart-grand-total").textContent = `₹${subtotal}`;
  checkoutBtn.disabled = false;

  // Pre-fill user delivery details
  if (currentUser) {
    document.getElementById("chk-name").value = currentUser.name || "";
    document.getElementById("chk-phone").value = currentUser.phone || "";
    if (currentUser.address) {
      document.getElementById("chk-address").value = `${currentUser.address.street}, ${currentUser.address.city} - ${currentUser.address.pin}`;
    }
  }

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById("chk-date").value = tomorrow.toISOString().split("T")[0];
}

function changeCartQty(index, delta) {
  if (cart[index]) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    setStored("cart", cart);
    renderCart();
  }
}

function removeCartItem(index) {
  cart.splice(index, 1);
  setStored("cart", cart);
  renderCart();
}

function clearCart() {
  cart = [];
  setStored("cart", cart);
  renderCart();
  showToast("Cart cleared.", "info");
}

// ==========================================
// 8. ORDER PLACEMENT & SHIPPING STATUS
// ==========================================
document.getElementById("form-checkout").addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) return;

  const name = document.getElementById("chk-name").value.trim();
  const phone = document.getElementById("chk-phone").value.trim();
  const address = document.getElementById("chk-address").value.trim();
  const deliveryDate = document.getElementById("chk-date").value;
  const payMethod = document.querySelector('input[name="pay-method"]:checked').value;

  const totalBill = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const newOrder = {
    id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
    customerEmail: currentUser ? currentUser.email : "guest@cakes.com",
    customerName: name,
    phone,
    items: [...cart],
    totalBill,
    shippingAddress: address,
    deliveryDate,
    paymentMethod: `${payMethod} (Simulated)`,
    status: "Order Placed",
    orderDate: new Date().toISOString().split("T")[0]
  };

  orders.unshift(newOrder);
  setStored("orders", orders);

  cart = [];
  setStored("cart", cart);
  updateCartCount();

  showToast(`Cake Order ${newOrder.id} Placed Successfully!`, "success");
  switchTab("my-orders");
});

function renderUserOrders() {
  const container = document.getElementById("user-orders-container");
  const myOrders = orders.filter(o => currentUser && o.customerEmail.toLowerCase() === currentUser.email.toLowerCase());

  if (myOrders.length === 0) {
    container.innerHTML = `
      <div style="background: #fff; border: 1px dashed #f5e6d3; border-radius: 12px; padding: 3rem; text-align: center;">
        <span style="font-size: 2.5rem;">📦</span>
        <h4 style="margin-top: 0.5rem; color: #78350f;">No cake orders placed yet</h4>
        <p style="font-size: 0.85rem; color: #a8a29e;">Explore our cake catalog to place an order!</p>
      </div>
    `;
    return;
  }

  const stages = ["Order Placed", "Baking in Oven", "Out for Delivery", "Delivered"];

  container.innerHTML = myOrders.map(order => {
    const curStageIdx = stages.indexOf(order.status) !== -1 ? stages.indexOf(order.status) : 0;

    return `
      <div class="order-box">
        <div class="order-header-bar">
          <div>
            <strong style="color: #78350f; font-size: 1.1rem;">Order #${order.id}</strong><br>
            <span style="font-size: 0.8rem; color: #78716c;">Placed on ${order.orderDate} &bull; Delivery: <strong>${order.deliveryDate}</strong></span>
          </div>
          <div>
            <span class="badge badge-accent" style="font-size: 0.85rem; padding: 0.35rem 0.75rem;">${order.status}</span>
          </div>
        </div>

        <!-- 4-Step Shipping Stepper -->
        <div class="tracking-stepper">
          ${stages.map((stage, sIdx) => {
            const isCompleted = sIdx < curStageIdx;
            const isActive = sIdx === curStageIdx;
            const nodeClass = isCompleted ? "completed" : isActive ? "active" : "";
            const icons = ["📝", "👨‍🍳", "🚚", "🎉"];

            return `
              <div class="step-node ${nodeClass}">
                <div class="step-icon">${icons[sIdx]}</div>
                <span class="step-label">${stage}</span>
              </div>
            `;
          }).join("")}
        </div>

        <div style="background: #fffaf5; border: 1px solid #f5e6d3; padding: 0.85rem; border-radius: 8px; margin-top: 1rem;">
          <h5 style="margin-bottom: 0.4rem; color: #78350f;">Items in Order:</h5>
          ${order.items.map(item => `
            <div style="font-size: 0.85rem; display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
              <span>${item.qty}x ${escapeHTML(item.title)} (${item.weight}) &bull; <em>"${escapeHTML(item.msg)}"</em></span>
              <strong>₹${item.price * item.qty}</strong>
            </div>
          `).join("")}
          <div style="border-top: 1px dashed #e7e5e4; padding-top: 0.5rem; margin-top: 0.5rem; display: flex; justify-content: space-between;">
            <span>Delivery Address: <strong>${escapeHTML(order.shippingAddress)}</strong></span>
            <span style="color: #ea580c; font-size: 1.15rem; font-weight: 700;">Total: ₹${order.totalBill}</span>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================
// 9. SHIPPING ADDRESS (CUSTOMER ONLY)
// ==========================================
function renderSavedAddress() {
  if (currentUser && currentUser.address) {
    document.getElementById("addr-fullname").value = currentUser.address.fullname || "";
    document.getElementById("addr-mobile").value = currentUser.address.mobile || "";
    document.getElementById("addr-street").value = currentUser.address.street || "";
    document.getElementById("addr-city").value = currentUser.address.city || "";
    document.getElementById("addr-pin").value = currentUser.address.pin || "";
  }
}

document.getElementById("form-save-address").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) return;

  currentUser.address = {
    fullname: document.getElementById("addr-fullname").value.trim(),
    mobile: document.getElementById("addr-mobile").value.trim(),
    street: document.getElementById("addr-street").value.trim(),
    city: document.getElementById("addr-city").value.trim(),
    pin: document.getElementById("addr-pin").value.trim()
  };

  const idx = users.findIndex(u => u.email === currentUser.email);
  if (idx !== -1) users[idx] = { ...currentUser };

  setStored("users", users);
  setStored("currentUser", currentUser);
  showToast("Default shipping address updated successfully!", "success");
});

// ==========================================
// 10. ADMIN DASHBOARD & PRODUCT CRUD
// ==========================================
function renderAdminPanel() {
  renderAdminOrders();
  renderAdminInventory();
}

function renderAdminOrders() {
  const tbody = document.getElementById("admin-orders-tbody");
  tbody.innerHTML = orders.map(o => {
    const itemsSummary = o.items.map(it => `${it.qty}x ${it.title} (${it.weight})`).join("<br>");

    return `
      <tr>
        <td><code>${escapeHTML(o.id)}</code></td>
        <td><strong>${escapeHTML(o.customerName)}</strong><br><span style="font-size: 0.72rem; color: #78716c;">${escapeHTML(o.phone)}</span></td>
        <td><span style="font-size: 0.8rem;">${itemsSummary}</span></td>
        <td>${o.deliveryDate}</td>
        <td><strong>₹${o.totalBill}</strong></td>
        <td><span class="badge badge-accent">${escapeHTML(o.status)}</span></td>
        <td>
          <select onchange="adminUpdateOrderStatus('${o.id}', this.value)" style="font-size: 0.75rem; padding: 0.25rem 0.4rem;">
            <option value="Order Placed" ${o.status === 'Order Placed' ? 'selected' : ''}>Order Placed</option>
            <option value="Baking in Oven" ${o.status === 'Baking in Oven' ? 'selected' : ''}>Baking in Oven</option>
            <option value="Out for Delivery" ${o.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
            <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          </select>
        </td>
      </tr>
    `;
  }).join("");
}

function adminUpdateOrderStatus(orderId, newStatus) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    setStored("orders", orders);
    showToast(`Order #${order.id} status updated to: ${newStatus}`, "success");
    renderAdminOrders();
  }
}

function renderAdminInventory() {
  const tbody = document.getElementById("admin-inventory-tbody");
  tbody.innerHTML = cakes.map(c => `
    <tr>
      <td><span style="font-size: 1.25rem;">${c.icon}</span> <strong>${escapeHTML(c.title)}</strong></td>
      <td><span class="badge badge-info">${escapeHTML(c.category)}</span></td>
      <td>${escapeHTML(c.flavor)}</td>
      <td><strong style="color: #ea580c;">₹${c.price}</strong></td>
      <td>${escapeHTML(c.eggless)}</td>
      <td>
        <button class="btn btn-outline btn-sm" style="color: #ef4444;" onclick="adminDeleteCake('${c.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

document.getElementById("btn-admin-add-cake").addEventListener("click", () => {
  document.getElementById("form-save-cake").reset();
  document.getElementById("admin-cake-id").value = "";
  openModal("modal-admin-cake");
});

document.getElementById("form-save-cake").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("ac-title").value.trim();
  const icon = document.getElementById("ac-icon").value.trim() || "🎂";
  const category = document.getElementById("ac-category").value;
  const flavor = document.getElementById("ac-flavor").value;
  const price = parseInt(document.getElementById("ac-price").value);
  const eggless = document.getElementById("ac-eggless").value;
  const desc = document.getElementById("ac-desc").value.trim();

  const newCake = {
    id: "CK-" + Math.floor(100 + Math.random() * 900),
    title,
    icon,
    category,
    flavor,
    price,
    eggless,
    description: desc
  };

  cakes.unshift(newCake);
  setStored("cakes", cakes);

  closeModal("modal-admin-cake");
  showToast(`New Cake "${title}" added to store catalog!`, "success");
  renderCakes();
  renderAdminInventory();
});

function adminDeleteCake(cakeId) {
  if (confirm("Remove this cake product from store?")) {
    cakes = cakes.filter(c => c.id !== cakeId);
    setStored("cakes", cakes);
    showToast("Cake removed from catalog.", "info");
    renderCakes();
    renderAdminInventory();
  }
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

  if (currentUser.role === "admin") switchTab("admin-panel");
  else switchTab("catalog");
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
    role: "customer",
    name,
    phone,
    address: null
  };

  users.push(newUser);
  currentUser = newUser;
  setStored("users", users);
  setStored("currentUser", currentUser);

  closeModal("modal-register");
  showToast(`Welcome to SweetDelight, ${name}!`, "success");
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
  updateCartCount();
  renderCakes();
});
