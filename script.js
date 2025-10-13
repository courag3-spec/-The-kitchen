/* ---------- Configuration ---------- */
// Change this number to your business WhatsApp number (no +, country code included)
const WHATSAPP_PHONE = "2347082854789";

/* ---------- DOM Refs ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const cartBtn = document.getElementById("cartBtn");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItemsEl = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeModal = document.getElementById("closeModal");
const cancelCheckout = document.getElementById("cancelCheckout");

const checkoutForm = document.getElementById("checkoutForm");
const toast = document.getElementById("toast");
const yearSpan = document.getElementById("year");

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightboxImg");
const lbName = document.getElementById("lightboxName");
const lbPrice = document.getElementById("lightboxPrice");
const lbCategory = document.getElementById("lightboxCategory");
const lbQty = document.getElementById("lbQty");
const lbQtyPlus = document.getElementById("lbQtyPlus");
const lbQtyMinus = document.getElementById("lbQtyMinus");
const lbAddToCart = document.getElementById("lbAddToCart");
const closeLightbox = document.getElementById("closeLightbox");

const dotsContainer = document.getElementById("dots");
const slides = document.getElementsByClassName("slides");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const orderNow = document.getElementById("orderNow");

const paymentOption = document.getElementById("paymentOption");
const bankDetails = document.getElementById("bankDetails");
const receiptInput = document.getElementById("receiptInput");
const receiptPreview = document.getElementById("receiptPreview");
const scrollTopBtn = document.getElementById("scrollTop");

/* ---------- Year ---------- */
yearSpan.textContent = new Date().getFullYear();

/* ---------- Mobile Nav ---------- */
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  hamburger.classList.toggle("open");
});

/* ---------- Sample Menu Data ---------- */
const sampleMenu = [
  { id: 1, name: "Jollof Rice", category: "main", price: 1800, img: "img/dish2.jpg", desc: "Spicy & savory Jollof rice served with chicken." },
  { id: 2, name: "Fried Rice", category: "main", price: 2000, img: "img/rice.jfif", desc: "Colorful fried rice with mixed vegetables." },
  { id: 3, name: "White Rice & Stew", category: "main", price: 2500, img: "img/white rice.jfif", desc: "Classic white rice served with rich tomato stew." },
  { id: 4, name: "Pounded Yam & Egusi", category: "main", price: 3500, img: "img/pounded yam.jfif", desc: "Traditional pounded yam and egusi soup." },
  { id: 5, name: "Amala & Ewedu", category: "main", price: 3000, img: "img/amala.jpg", desc: "Yam flour with ewedu & stew." },
  { id: 6, name: "Spaghetti Bolognese", category: "main", price: 1700, img: "img/spag.webp", desc: "Rich Italian-style bolognese." },
  { id: 7, name: "Beans & Plantain", category: "main", price: 2000, img: "img/beans.jfif", desc: "Comfort beans with sweet fried plantain." },
  { id: 8, name: "Shawarma Wrap", category: "main", price: 3500, img: "img/shawarma.jpeg", desc: "Chicken shawarma in warm flatbread." },

  { id: 9, name: "Chicken Wings", category: "side", price: 3000, img: "img/wings.jfif", desc: "Crispy seasoned wings." },
  { id: 10, name: "Grilled Fish", category: "side", price: 2500, img: "img/fish.jfif", desc: "Fresh fish grilled to perfection." },
  { id: 11, name: "Fruit Salad", category: "side", price: 1500, img: "img/fruit.jfif", desc: "Seasonal fruits with a honey drizzle." },
  { id: 12, name: "Moi Moi", category: "side", price: 700, img: "img/moi moi.webp", desc: "Steamed bean pudding." },
  { id: 13, name: "Spring Rolls", category: "side", price: 500, img: "img/spring.jfif", desc: "Crispy spring rolls." },
  { id: 14, name: "Fried Plantain", category: "side", price: 600, img: "img/plantain.jfif", desc: "Sweet fried plantain slices." },
  { id: 15, name: "French Fries", category: "side", price: 1000, img: "img/dish3.jpg", desc: "Golden fries." },
  { id: 16, name: "Samosa", category: "side", price: 500, img: "img/samosa.jfif", desc: "Spiced samosas." },

  { id: 17, name: "Egusi Soup", category: "soup", price: 500, img: "img/egusi.jfif", desc: "Egusi with assorted meats." },
  { id: 18, name: "Okra Soup", category: "soup", price: 600, img: "img/okro.jpg", desc: "Okra soup with light spices." },
  { id: 19, name: "Ogbono Soup", category: "soup", price: 500, img: "img/ogbono.jfif", desc: "Delicious ogbono soup." },
  { id: 20, name: "Afang Soup", category: "soup", price: 700, img: "img/afang.jfif", desc: "Hearty afang soup." },
  { id: 21, name: "Oha Soup", category: "soup", price: 500, img: "img/oha.jfif", desc: "Traditional oha soup." },
  { id: 22, name: "Nsala Soup", category: "soup", price: 500, img: "img/nsala.jfif", desc: "Nsala with fresh pepper." },
  { id: 23, name: "Bitterleaf Soup", category: "soup", price: 400, img: "img/bitter leaf.jfif", desc: "Bitterleaf with assorted meats." },
  { id: 24, name: "Pepper Soup", category: "soup", price: 700, img: "img/hero4.jpg", desc: "Hot pepper soup." },

  { id: 25, name: "Coke", category: "drinks", price: 500, img: "img/coke.jfif", desc: "Chilled coke." },
  { id: 26, name: "Chapman", category: "drinks", price: 600, img: "img/dish4.jpg", desc: "Refreshing Chapman." },
  { id: 27, name: "Sprite", category: "drinks", price: 500, img: "img/sprite.jpg", desc: "Chilled sprite." },
  { id: 28, name: "Malt", category: "drinks", price: 700, img: "img/malt.webp", desc: "Chilled malt drink." },
  { id: 29, name: "Zobo", category: "drinks", price: 500, img: "img/zobo.jfif", desc: "Homemade zobo." },
  { id: 30, name: "Kunu Aya", category: "drinks", price: 500, img: "img/kunu aya.png", desc: "Local Kunu Aya." },
  { id: 31, name: "Fanta", category: "drinks", price: 400, img: "img/fanta.jfif", desc: "Chilled fanta." },
  { id: 32, name: "Pepsi", category: "drinks", price: 700, img: "img/pepsi.webp", desc: "Chilled pepsi." }
];

/* ---------- Cart (localStorage) ---------- */
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let uploadedReceiptFile = null; // hold File object for preview & filename

/* ---------- Utility Functions ---------- */
function showToast(message, time = 2500) {
  toast.textContent = message;
  toast.style.display = "block";
  toast.style.opacity = "0";
  setTimeout(() => (toast.style.opacity = "1"), 20);
  clearTimeout(toast._hide);
  toast._hide = setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => (toast.style.display = "none"), 300);
  }, time);
}

function formatCurrency(n) {
  return "₦" + Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* ---------- Render Menu ---------- */
function renderMenu(items) {
  menuGrid.innerHTML = "";
  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-item";
    card.innerHTML = `
      <div class="menu-item-img" data-id="${item.id}" tabindex="0" role="button" aria-pressed="false">
        <img src="${item.img}" alt="${item.name}">
      </div>
      <h4>${item.name}</h4>
      <p class="muted">${item.desc}</p>
      <div class="meta">
        <div class="price">${formatCurrency(item.price)}</div>
        <div>
          <button class="btn ghost small" data-id="${item.id}" aria-label="Details">Details</button>
          <button class="btn primary small add-btn" data-id="${item.id}">Add</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });

  // attach listeners for images and add buttons
  document.querySelectorAll(".menu-item-img").forEach(el => {
    el.addEventListener("click", () => openLightbox(Number(el.dataset.id)));
    el.addEventListener("keypress", (e) => { if (e.key === "Enter") openLightbox(Number(el.dataset.id)); });
  });

  document.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.id)));
  });

  document.querySelectorAll(".btn.ghost").forEach(btn => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.id)));
  });
}

/* ---------- Search / Filter ---------- */
searchInput.addEventListener("input", filterMenu);
categoryFilter.addEventListener("change", filterMenu);

function filterMenu() {
  const q = searchInput.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  const filtered = sampleMenu.filter(i => {
    const matchesCat = cat === "all" || i.category === cat;
    const matchesQ = i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });
  renderMenu(filtered);
}

/* ---------- Cart Operations ---------- */
function saveCart() { localStorage.setItem("cart", JSON.stringify(cart)); }

function updateCartUI() {
  cartItemsEl.innerHTML = "";
  let total = 0;
  cart.forEach((it, idx) => {
    total += it.price * it.qty;
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="item-left">
        <img src="${it.img}" alt="${it.name}">
        <div>
          <div style="font-weight:600">${it.name}</div>
          <div class="muted">${formatCurrency(it.price)} • x ${it.qty}</div>
        </div>
      </div>
      <div>
        <div style="display:flex;gap:6px;flex-direction:column;align-items:flex-end">
          <div>
            <button class="btn small ghost" data-idx="${idx}" data-op="-">-</button>
            <button class="btn small" data-idx="${idx}" data-op="+">+</button>
          </div>
          <div style="margin-top:6px;font-weight:700">${formatCurrency(it.price * it.qty)}</div>
        </div>
      </div>
    `;
    cartItemsEl.appendChild(li);
  });

  cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);
  cartTotalEl.textContent = formatCurrency(total);
  saveCart();

  // attach qty handlers
  cartItemsEl.querySelectorAll("button[data-idx]").forEach(b => {
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.idx);
      const op = b.dataset.op;
      if (op === "+") cart[idx].qty++;
      else cart[idx].qty--;
      if (cart[idx] && cart[idx].qty <= 0) cart.splice(idx, 1);
      updateCartUI();
    });
  });
}

function addToCart(id, qty = 1) {
  const item = sampleMenu.find(i => i.id === id);
  if (!item) return;
  const found = cart.find(i => i.id === id);
  if (found) {
    found.qty += qty;
  } else {
    cart.push({ ...item, qty });
  }
  updateCartUI();
  showToast(`${item.name} added to cart`);
}

/* ---------- Lightbox (image zoom + quick order) ---------- */
let currentLightboxItem = null;
function openLightbox(id) {
  const item = sampleMenu.find(i => i.id === id);
  if (!item) return;
  currentLightboxItem = item;
  lbImg.src = item.img;
  lbName.textContent = item.name;
  lbPrice.textContent = formatCurrency(item.price);
  lbCategory.textContent = item.desc;
  lbQty.textContent = "1";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightboxFn() {
  currentLightboxItem = null;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
lbQtyPlus.addEventListener("click", () => { lbQty.textContent = String(Number(lbQty.textContent) + 1); });
lbQtyMinus.addEventListener("click", () => { if (Number(lbQty.textContent) > 1) lbQty.textContent = String(Number(lbQty.textContent) - 1); });

lbAddToCart.addEventListener("click", () => {
  if (!currentLightboxItem) return;
  const q = Number(lbQty.textContent) || 1;
  addToCart(currentLightboxItem.id, q);
  closeLightboxFn();
});

closeLightbox.addEventListener("click", closeLightboxFn);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightboxFn(); });

/* ---------- Cart Panel open/close ---------- */
cartBtn.addEventListener("click", () => {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
});
closeCart.addEventListener("click", () => {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
});

/* ---------- Checkout flow -> modal with form; sends WhatsApp message ---------- */
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }
  // reset receipt area when opening
  uploadedReceiptFile = null;
  receiptPreview.innerHTML = "";
  receiptPreview.classList.add("hidden");
  receiptInput.value = "";
  bankDetails.classList.toggle("hidden", paymentOption.value !== "BANK");

  checkoutModal.classList.add("open");
  checkoutModal.setAttribute("aria-hidden", "false");
});

closeModal.addEventListener("click", () => {
  checkoutModal.classList.remove("open");
});
cancelCheckout.addEventListener("click", () => {
  checkoutModal.classList.remove("open");
});

/* show/hide bank details when payment option changes */
paymentOption.addEventListener("change", () => {
  if (paymentOption.value === "BANK") {
    bankDetails.classList.remove("hidden");
  } else {
    bankDetails.classList.add("hidden");
    uploadedReceiptFile = null;
    receiptPreview.innerHTML = "";
    receiptPreview.classList.add("hidden");
    receiptInput.value = "";
  }
});

/* receipt preview */
receiptInput.addEventListener("change", (e) => {
  const f = e.target.files[0];
  if (!f) {
    uploadedReceiptFile = null;
    receiptPreview.innerHTML = "";
    receiptPreview.classList.add("hidden");
    return;
  }
  if (!f.type.startsWith("image/")) {
    showToast("Only image screenshots allowed for receipt");
    receiptInput.value = "";
    return;
  }
  uploadedReceiptFile = f;
  const url = URL.createObjectURL(f);
  receiptPreview.innerHTML = `<strong>Selected:</strong> ${f.name}<br><img src="${url}" alt="receipt" />`;
  receiptPreview.classList.remove("hidden");
});

/* form submission */
checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const payment = paymentOption.value;

  if (!name || !phone || !address) {
    showToast("Please fill all required fields");
    return;
  }

  if (payment === "BANK" && !uploadedReceiptFile) {
    showToast("Please upload payment screenshot for Bank Transfer");
    return;
  }

  // Build message using qty consistently (cart uses .qty)
  let message = `Hello Pookie's Kitchen! I would like to place an order.%0A%0ACustomer: ${name}%0APhone: ${phone}%0AAddress: ${address}%0A%0AOrder:%0A`;
  cart.forEach(it => {
    message += `- ${it.name} x ${it.qty} = ${formatCurrency(it.price * it.qty)}%0A`;
  });

  const subtotal = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
  message += `%0ASubtotal: ${formatCurrency(subtotal)}%0A`;

  // For simplicity there's no separate shipping; grand total = subtotal
  const grandTotal = subtotal;
  message += `Grand Total: ${formatCurrency(grandTotal)}%0A%0APayment Method: ${payment === "POD" ? "Pay on Delivery" : "Bank Transfer"}%0A`;

  if (payment === "BANK") {
    message += `%0ABank Details:%0ABank Name: Pookie's Kitchen%0ABank: First Bank%0AAccount Number: 1234567890%0A%0A`;
    message += `Receipt: Please attach the payment screenshot in the WhatsApp chat before sending. (Uploaded file name: ${uploadedReceiptFile ? uploadedReceiptFile.name : "none"})%0A`;
  }

  message += `%0AThank you!`;

  // open whatsapp
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${message}`;
  window.open(url, "_blank");

  // clear cart after sending
  cart = [];
  saveCart();
  updateCartUI();
  checkoutModal.classList.remove("open");
  showToast("Order prepared and opened in WhatsApp. Please attach the receipt (if any) and send.");
});

/* ---------- Slider Implementation ---------- */
let slideIndex = 0, slideTimer = null;
function initSlider() {
  // create dots
  dotsContainer.innerHTML = "";
  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.addEventListener("click", () => showSlide(i));
    dotsContainer.appendChild(dot);
  }
  prevBtn.addEventListener("click", () => showSlide(slideIndex - 1));
  nextBtn.addEventListener("click", () => showSlide(slideIndex + 1));

  showSlide(0);
  slideTimer = setInterval(() => showSlide(slideIndex + 1), 4000);

  // pause on hover
  const sliderEl = document.querySelector(".hero-slider");
  sliderEl.addEventListener("mouseenter", () => clearInterval(slideTimer));
  sliderEl.addEventListener("mouseleave", () => slideTimer = setInterval(() => showSlide(slideIndex + 1), 4000));
}

function showSlide(n) {
  if (slides.length === 0) return;
  slideIndex = (n + slides.length) % slides.length;
  for (let i = 0; i < slides.length; i++) slides[i].classList.remove("active");
  for (let d = 0; d < dotsContainer.children.length; d++) dotsContainer.children[d].classList.remove("active");
  slides[slideIndex].classList.add("active");
  if (dotsContainer.children[slideIndex]) dotsContainer.children[slideIndex].classList.add("active");
}

/* ---------- Scroll to top ---------- */
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) scrollTopBtn.style.display = "block";
  else scrollTopBtn.style.display = "none";
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Initialize ---------- */
function init() {
  renderMenu(sampleMenu);
  updateCartUI();

  // attach search defaults
  filterMenu();

  // hero slider controls
  initSlider();

  // order now action
  orderNow.addEventListener("click", () => {
    if (cart.length > 0) cartBtn.click();
    else document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  });

  // accessibility: Esc to close modals/lightbox
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      checkoutModal.classList.remove("open");
      closeLightboxFn();
      navLinks.classList.remove("show");
      hamburger.classList.remove("open");
    }
  });
}

document.addEventListener("DOMContentLoaded", init);