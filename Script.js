/* ============================================================
   VELOFORGE — BIKE TOOLS WEBSITE
   script.js
   ============================================================ */

/* ---------- PRODUCTS DATA ---------- */
const products = [
  {
    id: 1, cat: "wrench",
    icon: "🔧",
    name: "Hex Key Set Pro",
    desc: "8-piece ball-end hex key set, chrome-vanadium steel. Sizes 1.5–10mm.",
    price: 1299
  },
  {
    id: 2, cat: "wrench",
    icon: "🔩",
    name: "Torque Wrench 2–25Nm",
    desc: "Click-style torque wrench for precise tightening on carbon and alloy.",
    price: 3499
  },
  {
    id: 3, cat: "chain",
    icon: "⛓️",
    name: "Chain Breaker Tool",
    desc: "Works with 8–12 speed chains. Hardened pin, ergonomic handle.",
    price: 899
  },
  {
    id: 4, cat: "chain",
    icon: "📏",
    name: "Chain Wear Indicator",
    desc: "Dual-sided gauge checks 0.5% and 0.75% stretch. Lightweight steel.",
    price: 399
  },
  {
    id: 5, cat: "pump",
    icon: "💨",
    name: "Floor Pump 160psi",
    desc: "Dual-head Presta & Schrader, steel barrel, easy-read gauge.",
    price: 2199
  },
  {
    id: 6, cat: "pump",
    icon: "🧪",
    name: "Digital Pressure Gauge",
    desc: "LCD display, ±1% accuracy, works with all valve types.",
    price: 799
  },
  {
    id: 7, cat: "stand",
    icon: "🏗️",
    name: "Pro Repair Stand",
    desc: "Adjustable clamp 100mm–40mm tubes, folds flat, 25kg rated.",
    price: 5999
  },
  {
    id: 8, cat: "stand",
    icon: "🔄",
    name: "Portable Mini Stand",
    desc: "Compact frame bracket stand. Perfect for travel or small workshops.",
    price: 1899
  }
];

/* ---------- CART STATE ---------- */
let cart = [];

/* ---------- DOM REFS ---------- */
const productsGrid  = document.getElementById("productsGrid");
const filterBtns    = document.querySelectorAll(".filter-btn");
const cartDrawer    = document.getElementById("cartDrawer");
const cartOverlay   = document.getElementById("cartOverlay");
const cartItemsEl   = document.getElementById("cartItems");
const cartTotalEl   = document.getElementById("cartTotal");
const cartCountEl   = document.getElementById("cartCount");
const cartFab       = document.getElementById("cartFab");
const closeCartBtn  = document.getElementById("closeCart");
const burger        = document.getElementById("burger");
const mobileMenu    = document.getElementById("mobileMenu");

/* ---------- RENDER PRODUCTS ---------- */
function renderProducts(filter = "all") {
  const filtered = filter === "all"
    ? products
    : products.filter(p => p.cat === filter);

  productsGrid.innerHTML = "";

  filtered.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <div class="product-card__img">${p.icon}</div>
      <div class="product-card__body">
        <p class="product-card__cat">${p.cat}</p>
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__footer">
          <span class="product-card__price">₹${p.price.toLocaleString("en-IN")}</span>
          <button class="add-cart-btn" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    `;
    productsGrid.appendChild(card);
  });

  // Attach add-to-cart listeners
  document.querySelectorAll(".add-cart-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      addToCart(id);
      animateBtn(btn);
    });
  });
}

/* ---------- FILTER BUTTONS ---------- */
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.cat);
  });
});

/* ---------- CART FUNCTIONS ---------- */
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const totalQty   = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = `₹${totalPrice.toLocaleString("en-IN")}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <span class="cart-item__icon">${item.icon}</span>
      <div class="cart-item__info">
        <p class="cart-item__name">${item.name} ${item.qty > 1 ? `×${item.qty}` : ""}</p>
        <p class="cart-item__price">₹${(item.price * item.qty).toLocaleString("en-IN")}</p>
      </div>
      <button class="cart-item__remove" data-id="${item.id}">✕</button>
    </div>
  `).join("");

  document.querySelectorAll(".cart-item__remove").forEach(btn => {
    btn.addEventListener("click", () => removeFromCart(parseInt(btn.dataset.id)));
  });
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

cartFab.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function animateBtn(btn) {
  btn.textContent = "✓ Added";
  btn.style.background = "#2a8a2a";
  setTimeout(() => {
    btn.textContent = "Add to Cart";
    btn.style.background = "";
  }, 1200);
}

/* ---------- MOBILE NAV ---------- */
burger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
  mobileMenu.style.display = mobileMenu.classList.contains("open") ? "block" : "none";
});
function closeMobile() {
  mobileMenu.classList.remove("open");
  mobileMenu.style.display = "none";
}

/* ---------- COUNTING STATS ANIMATION ---------- */
function animateCount(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const steps = 60;
  const inc = target / steps;
  let current = 0;
  const interval = setInterval(() => {
    current += inc;
    if (current >= target) {
      el.textContent = target.toLocaleString("en-IN");
      clearInterval(interval);
    } else {
      el.textContent = Math.floor(current).toLocaleString("en-IN");
    }
  }, duration / steps);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".stat__num").forEach(el => animateCount(el));
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.4 });

const aboutSection = document.getElementById("about");
if (aboutSection) statsObserver.observe(aboutSection);

/* ---------- SCROLL FADE-IN ---------- */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".tool-card, .stat").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition = "opacity .5s, transform .5s";
  fadeObserver.observe(el);
});

/* ---------- NAV BACKGROUND ON SCROLL ---------- */
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".nav");
  if (window.scrollY > 50) {
    nav.style.background = "rgba(14,13,12,.98)";
  } else {
    nav.style.background = "rgba(14,13,12,.92)";
  }
});

/* ---------- INIT ---------- */
renderProducts();
updateCartUI();