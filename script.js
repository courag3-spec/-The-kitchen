
/* ======== Mobile Navbar Toggle ======== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  hamburger.classList.toggle("open");
});

/* ======== Hero Slider ======== */
let slideIndex = 0;
const slides = document.getElementsByClassName("slides");
const dotsContainer = document.getElementById("dots");

function showSlides() {
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }
  for (let j = 0; j < dotsContainer.children.length; j++) {
    dotsContainer.children[j].classList.remove("active-dot");
  }
  slides[slideIndex - 1].style.display = "block";
  dotsContainer.children[slideIndex - 1].classList.add("active-dot");
  setTimeout(showSlides, 4000);
}

// Create dots
for (let i = 0; i < slides.length; i++) {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  dot.addEventListener("click", () => {
    slideIndex = i;
    for (let s = 0; s < slides.length; s++) {
      slides[s].style.display = "none";
    }
    for (let d = 0; d < dotsContainer.children.length; d++) {
      dotsContainer.children[d].classList.remove("active-dot");
    }
    slides[i].style.display = "block";
    dotsContainer.children[i].classList.add("active-dot");
  });
  dotsContainer.appendChild(dot);
}

showSlides();

/* ======== Dark Mode Toggle ======== */
const darkToggle = document.getElementById("darkToggle");
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// Persist theme
window.onload = () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
};


/* ======== Menu Items (Expanded) ======== */
const sampleMenu = [
  // ==== Main Meals (8) ====
  { id: 1, name: "Jollof Rice", category: "main", price: 1800, img: "img/dish2.jpg" },
  { id: 2, name: "Fried Rice", category: "main", price: 2000, img: "img/rice.jfif" },
  { id: 3, name: "White Rice & Stew", category: "main", price: 2500, img: "img/white rice.jfif" },
  { id: 4, name: "Pounded Yam & Egusi", category: "main", price: 3500, img: "img/pounded yam.jfif" },
  { id: 5, name: "Amala & Ewedu", category: "main", price: 3000, img: "img/amala.jpg" },
  { id: 6, name: "Spaghetti Bolognese", category: "main", price: 1700, img: "img/spag.webp" },
  { id: 7, name: "Beans & Plantain", category: "main", price: 2000, img: "img/beans.jfif" },
  { id: 8, name: "Shawarma Wrap", category: "main", price: 3500, img: "img/shawarma.jpeg" },

  // ==== Side Dishes (8) ====
  { id: 9, name: "Chicken Wings", category: "side", price: 3000, img: "img/wings.jfif" },
  { id: 10, name: "Grilled Fish", category: "side", price: 2500, img: "img/fish.jfif" },
  { id: 11, name: "Fruit Salad", category: "side", price: 1500, img: "img/fruit.jfif" },
  { id: 12, name: "Moi Moi", category: "side", price: 700, img: "img/moi moi.webp" },
  { id: 13, name: "Spring Rolls", category: "side", price: 500, img: "img/spring.jfif" },
  { id: 14, name: "Fried Plantain", category: "side", price: 600, img: "img/plantain.jfif" },
  { id: 15, name: "French Fries", category: "side", price: 1000, img: "img/dish3.jpg" },
  { id: 16, name: "Samosa", category: "side", price: 500, img: "img/samosa.jfif" },

  // ==== Soups (8) ====
  { id: 17, name: "Egusi Soup", category: "soup", price: 500, img: "img/egusi.jfif" },
  { id: 18, name: "Okra Soup", category: "soup", price: 600, img: "img/okro.jpg" },
  { id: 19, name: "Ogbono Soup", category: "soup", price: 500, img: "img/ogbono.jfif" },
  { id: 20, name: "Afang Soup", category: "soup", price: 700, img: "img/afang.jfif" },
  { id: 21, name: "Oha Soup", category: "soup", price:  500, img: "img/oha.jfif" },
  { id: 22, name: "Nsala Soup", category: "soup", price: 500, img: "img/nsala.jfif" },
  { id: 23, name: "Bitterleaf Soup", category: "soup", price: 400, img: "img/bitter leaf.jfif" },
  { id: 24, name: "Pepper Soup", category: "soup", price: 700, img: "img/hero4.jpg" },

  // ==== Drinks (8) ====
  { id: 25, name: "Coke", category: "drinks", price: 500, img: "img/coke.jfif" },
  { id: 26, name: "Chapman", category: "drinks", price: 600, img: "img/dish4.jpg" },
  { id: 27, name: "Sprite", category: "drinks", price: 500, img: "img/sprite.jpg" },
  { id: 28, name: "Malt", category: "drinks", price: 700, img: "img/malt.webp" },
  { id: 29, name: "Zobo", category: "drinks", price:  500, img: "img/zobo.jfif" },
  { id: 30, name: "Kunu Aya", category: "drinks", price: 500, img: "img/kunu aya.png" },
  { id: 31, name: "Fanta", category: "drinks", price: 400, img: "img/fanta.jfif" },
  { id: 32, name: "Pepsi", category: "drinks", price: 700, img: "img/pepsi.webp" },
];

function renderMenu(items) {
  menuGrid.innerHTML = "";
  items.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("menu-item");
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <h4>${item.name}</h4>
      <p>₦${item.price.toFixed(2)}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;
    menuGrid.appendChild(div);
  });
}

renderMenu(sampleMenu);

/* ======== Search + Filter ======== */
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

searchInput.addEventListener("input", filterMenu);
categoryFilter.addEventListener("change", filterMenu);

function filterMenu() {
  const searchVal = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const filtered = sampleMenu.filter(item => {
    const matchCategory = category === "all" || item.category === category;
    const matchSearch = item.name.toLowerCase().includes(searchVal);
    return matchCategory && matchSearch;
  });
  renderMenu(filtered);
}

/* ======== Cart Logic ======== */
/* ======== Cart Logic (Improved UI + WhatsApp Checkout) ======== */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartBtn = document.getElementById("cartBtn");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `<li class="empty">🛒 Your cart is empty</li>`;
  }

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    const li = document.createElement("li");
    li.classList.add("cart-item");
    li.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="cart-img">
      <div class="cart-info">
        <h4>${item.name}</h4>
        <p>₦${item.price.toLocaleString()}</p>
        <div class="qty-controls">
          <button onclick="changeQty(${index}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
        </div>
      </div>
      <p class="cart-subtotal">₦${itemTotal.toLocaleString()}</p>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = total.toLocaleString();
  cartCount.textContent = cart.reduce((a, b) => a + b.qty, 0);
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  const item = sampleMenu.find(i => i.id === id);
  const found = cart.find(i => i.id === id);
  if (found) {
    found.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCart();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCart();
}

cartBtn.addEventListener("click", () => cartPanel.classList.add("open"));
closeCart.addEventListener("click", () => cartPanel.classList.remove("open"));

/* ======== WhatsApp Checkout ======== */
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let orderMessage = "🍽 *New Order from Pookie's Kitchen*\n\n";
  cart.forEach(item => {
    orderMessage += `• ${item.name} x ${item.qty} = ₦${(item.price * item.qty).toLocaleString()}\n`;
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  orderMessage += `\n🧾 *Total:* ₦${total.toLocaleString()}\n\nPlease type your name and delivery address below 👇🏽`;

  const phoneNumber = "2347082854789";
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderMessage)}`;
  window.open(whatsappURL, "_blank");

  alert("✅ Order summary sent to WhatsApp!");
  cart = [];
  updateCart();
});

updateCart();

