// Realistic Custom SVG Graphics for Large Depth-of-Field Floating Ingredients
const svgAssets = {
  leaf: `<svg viewBox="0 0 120 120"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#84cc16"/><stop offset="100%" stop-color="#15803d"/></linearGradient></defs><path d="M15 95 C20 35, 70 15, 108 15 C105 60, 80 100, 15 95 Z" fill="url(#lg1)"/><path d="M18 92 Q62 55 104 19" stroke="#d9f99d" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  ice: `<svg viewBox="0 0 120 120"><defs><linearGradient id="iceG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="rgba(255,255,255,0.85)"/><stop offset="100%" stop-color="rgba(186,230,253,0.35)"/></linearGradient></defs><rect x="22" y="22" width="76" height="76" rx="18" transform="rotate(14 60 60)" fill="url(#iceG)" stroke="rgba(255,255,255,0.8)" stroke-width="2.5"/><path d="M36 42 L68 34 L76 54" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.8"/></svg>`,
  matchaSwirl: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="42" fill="#65a30d" opacity="0.85"/><path d="M32 60 C32 38, 88 38, 88 60 C88 80, 42 80, 42 60 C42 48, 72 48, 72 60" stroke="#ecfccb" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`,
  caramelCube: `<svg viewBox="0 0 120 120"><defs><linearGradient id="carG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></linearGradient></defs><rect x="24" y="24" width="72" height="72" rx="16" transform="rotate(-12 60 60)" fill="url(#carG)"/><path d="M34 38 L74 30" stroke="#fde68a" stroke-width="4" stroke-linecap="round" opacity="0.7"/></svg>`,
  coffeeBean: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="60" rx="34" ry="46" transform="rotate(22 60 60)" fill="#3e1f0d"/><path d="M46 22 Q68 60 44 98" stroke="#1c0d05" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="48" cy="44" rx="7" ry="16" transform="rotate(22 48 44)" fill="#78350f" opacity="0.5"/></svg>`,
  mangoSlice: `<svg viewBox="0 0 120 120"><defs><linearGradient id="manG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#ea580c"/></linearGradient></defs><path d="M20 75 C20 25, 100 25, 100 75 C85 95, 35 95, 20 75 Z" fill="url(#manG)"/><path d="M32 68 L88 68 M42 52 L78 52 M60 36 L60 84" stroke="#fef9c3" stroke-width="2.5" opacity="0.7"/></svg>`,
  passionFruit: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="#581c87"/><circle cx="60" cy="60" r="38" fill="#facc15"/><circle cx="50" cy="48" r="4" fill="#1e1b4b"/><circle cx="70" cy="52" r="4" fill="#1e1b4b"/><circle cx="58" cy="68" r="4.5" fill="#1e1b4b"/><circle cx="44" cy="66" r="3.5" fill="#1e1b4b"/><circle cx="72" cy="70" r="3.5" fill="#1e1b4b"/></svg>`,
  blueberry: `<svg viewBox="0 0 120 120"><defs><radialGradient id="bluG" cx="35%" cy="35%"><stop offset="0%" stop-color="#818cf8"/><stop offset="70%" stop-color="#312e81"/><stop offset="100%" stop-color="#1e1b4b"/></radialGradient></defs><circle cx="60" cy="62" r="42" fill="url(#bluG)"/><path d="M48 24 L55 32 L60 22 L65 32 L72 24 L68 36 L52 36 Z" fill="#1e1b4b"/></svg>`,
  lavenderPetal: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="36" rx="14" ry="22" fill="#c084fc"/><ellipse cx="42" cy="56" rx="14" ry="20" transform="rotate(-30 42 56)" fill="#a855f7"/><ellipse cx="78" cy="56" rx="14" ry="20" transform="rotate(30 78 56)" fill="#a855f7"/><ellipse cx="60" cy="78" rx="13" ry="20" fill="#9333ea"/></svg>`,
  chocoCurl: `<svg viewBox="0 0 120 120"><defs><linearGradient id="choG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#78350f"/><stop offset="100%" stop-color="#27130a"/></linearGradient></defs><path d="M25 80 C20 35, 85 20, 95 55 C102 80, 55 95, 48 70 C44 55, 72 48, 76 62" stroke="url(#choG)" stroke-width="22" fill="none" stroke-linecap="round"/></svg>`
};

const flavours = [
  {
    id: "matcha",
    index: "01",
    category: "ICED MATCHA LATTE",
    title: "Matcha<br>Ritual",
    watermark: "MATCHA",
    tagline: "FIND YOUR GREEN MOMENT.",
    desc: "Earthy ceremonial-grade Uji matcha whisked to perfection and layered over creamy oat milk and crystal ice.",
    ingredients: ["UJI MATCHA", "OAT MILK", "ORGANIC AGAVE"],
    price: 6.25,
    bgColor: "#2d4c2b",
    bgGradient: "radial-gradient(circle at 52% 48%, #4d7c47 0%, #274425 58%, #182b17 100%)",
    accentColor: "#bef264",
    image: "images/matcha.png",
    floatingSet: ["leaf", "ice", "leaf", "matchaSwirl", "ice", "leaf"]
  },
  {
    id: "caramel",
    index: "02",
    category: "SALTED CARAMEL MACCHIATO",
    title: "Caramel<br>Cloud",
    watermark: "CARAMEL",
    tagline: "VELVETY SWEET INDULGENCE.",
    desc: "Rich single-origin espresso poured over cold-frothed vanilla milk and finished with house-made sea salt caramel drizzle.",
    ingredients: ["ARABICA ESPRESSO", "SEA SALT CARAMEL", "VANILLA FOAM"],
    price: 6.50,
    bgColor: "#5c3419",
    bgGradient: "radial-gradient(circle at 52% 48%, #854d27 0%, #522d14 58%, #331a0a 100%)",
    accentColor: "#fcd34d",
    image: "images/caramel.png",
    floatingSet: ["caramelCube", "coffeeBean", "caramelCube", "ice", "coffeeBean", "caramelCube"]
  },
  {
    id: "tropical",
    index: "03",
    category: "MANGO PASSION FRUIT COOLER",
    title: "Tropical<br>Escape",
    watermark: "TROPICAL",
    tagline: "A LITTLE TASTE OF PARADISE.",
    desc: "Sun-ripened Alphonso mango and tart passion fruit shaken with sparkling botanicals and chilled spring water.",
    ingredients: ["ALPHONSO MANGO", "PASSION FRUIT", "MINT LEAF"],
    price: 5.95,
    bgColor: "#d97706",
    bgGradient: "radial-gradient(circle at 52% 48%, #f59e0b 0%, #b45309 60%, #78350f 100%)",
    accentColor: "#fef08a",
    image: "images/tropical.png",
    floatingSet: ["passionFruit", "mangoSlice", "leaf", "ice", "passionFruit", "mangoSlice"]
  },
  {
    id: "berry",
    index: "04",
    category: "BLUEBERRY LAVENDER CREAM",
    title: "Berry<br>Dream",
    watermark: "BERRY",
    tagline: "SIP INTO SOMETHING DREAMY.",
    desc: "A delightful combination of crushed wild blueberries, delicate culinary lavender, and silky sweet cream cold foam.",
    ingredients: ["WILD BLUEBERRY", "LAVENDER", "SWEET CREAM"],
    price: 6.50,
    bgColor: "#4c2882",
    bgGradient: "radial-gradient(circle at 52% 48%, #6d3cb8 0%, #432175 60%, #28114a 100%)",
    accentColor: "#e9d5ff",
    image: "images/berry.png",
    floatingSet: ["blueberry", "lavenderPetal", "blueberry", "ice", "lavenderPetal", "blueberry"]
  },
  {
    id: "mocha",
    index: "05",
    category: "DARK CHOCOLATE COLD BREW",
    title: "Midnight<br>Mocha",
    watermark: "MOCHA",
    tagline: "BOLD, DARK & SMOOTH.",
    desc: "18-hour steeped dark roast cold brew infused with 70% Belgian dark cocoa and topped with whipped cacao nibs.",
    ingredients: ["70% DARK CACAO", "COLD BREW", "CACAO NIBS"],
    price: 6.75,
    bgColor: "#1f1614",
    bgGradient: "radial-gradient(circle at 52% 48%, #3d2b26 0%, #1f1614 60%, #120c0b 100%)",
    accentColor: "#f59e0b",
    image: "images/mocha.png",
    floatingSet: ["coffeeBean", "chocoCurl", "chocoCurl", "coffeeBean", "ice", "coffeeBean"]
  }
];

let currentIndex = 0;
let selectedSizeExtra = 0;
let selectedAddons = [];
let selectedOptions = {
  size: "Regular",
  ice: "Regular Ice",
  sweet: "100%"
};
let cart = [];

// DOM Elements
const bgWatermark = document.getElementById("bgWatermark");
const drinkIndex = document.getElementById("drinkIndex");
const drinkCategory = document.getElementById("drinkCategory");
const drinkTitle = document.getElementById("drinkTitle");
const drinkTagline = document.getElementById("drinkTagline");
const drinkDesc = document.getElementById("drinkDesc");
const ingredientTags = document.getElementById("ingredientTags");
const drinkPrice = document.getElementById("drinkPrice");
const btnPrice = document.getElementById("btnPrice");
const drinkImage = document.getElementById("drinkImage");
const flavourDock = document.getElementById("flavourDock");
const menuGrid = document.getElementById("menuGrid");
const dockCounter = document.getElementById("dockCounter");
const floatingNodes = [
  document.getElementById("float1"),
  document.getElementById("float2"),
  document.getElementById("float3"),
  document.getElementById("float4"),
  document.getElementById("float5"),
  document.getElementById("float6")
];

// Render Floating Ingredients SVGs
function renderFloatingIngredients(setKeys) {
  floatingNodes.forEach((node, i) => {
    const key = setKeys[i] || "ice";
    node.innerHTML = svgAssets[key];
  });
}

// Initialize Miniature Drink Image Dock & Menu Grid
function initUI() {
  flavourDock.innerHTML = "";
  menuGrid.innerHTML = "";

  flavours.forEach((item, idx) => {
    // Bottom Miniature Drink Image Button
    const thumbBtn = document.createElement("button");
    thumbBtn.className = `dock-thumb ${idx === 0 ? "active" : ""}`;
    thumbBtn.title = item.title.replace("<br>", " ");
    thumbBtn.innerHTML = `<img src="${item.image}" alt="${item.watermark}" />`;
    thumbBtn.addEventListener("click", () => switchFlavour(idx));
    flavourDock.appendChild(thumbBtn);

    // Menu Section Card
    const card = document.createElement("div");
    card.className = "menu-card";
    card.style.backgroundColor = item.bgColor;
    card.innerHTML = `
      <div>
        <small style="opacity:0.75; letter-spacing:1.5px; font-weight:700;">${item.index} / ${item.category}</small>
        <h4 style="margin-top:6px;">${item.title.replace("<br>", " ")}</h4>
      </div>
      <img src="${item.image}" alt="${item.watermark}" />
      <div class="menu-card-bottom">
        <span>$${item.price.toFixed(2)}</span>
        <span style="background:rgba(255,255,255,0.2); padding:6px 14px; border-radius:20px; font-size:0.8rem;">Select →</span>
      </div>
    `;
    card.addEventListener("click", () => {
      switchFlavour(idx);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    menuGrid.appendChild(card);
  });

  renderFloatingIngredients(flavours[0].floatingSet);
  updatePriceDisplay();
}

// Switch Active Flavour
function switchFlavour(newIndex) {
  if (newIndex < 0) newIndex = flavours.length - 1;
  if (newIndex >= flavours.length) newIndex = 0;

  currentIndex = newIndex;
  const data = flavours[currentIndex];

  drinkImage.classList.add("switching");
  floatingNodes.forEach((n) => n.classList.add("switching"));

  document.documentElement.style.setProperty("--bg-color", data.bgColor);
  document.documentElement.style.setProperty("--bg-gradient", data.bgGradient);
  document.documentElement.style.setProperty("--accent-color", data.accentColor);

  setTimeout(() => {
    bgWatermark.textContent = data.watermark;
    drinkIndex.textContent = data.index;
    dockCounter.textContent = `${data.index} / 05`;
    drinkCategory.textContent = data.category;
    drinkTitle.innerHTML = data.title;
    drinkTagline.textContent = data.tagline;
    drinkDesc.textContent = data.desc;

    ingredientTags.innerHTML = data.ingredients
      .map((ing) => `<span>${ing}</span>`)
      .join("");

    renderFloatingIngredients(data.floatingSet);
    drinkImage.src = data.image;

    document.querySelectorAll(".dock-thumb").forEach((el, idx) => {
      el.classList.toggle("active", idx === currentIndex);
    });

    updatePriceDisplay();
    drinkImage.classList.remove("switching");
    floatingNodes.forEach((n) => n.classList.remove("switching"));
  }, 240);
}

// Price Calculation
function updatePriceDisplay() {
  const addonsCost = selectedAddons.length * 0.75;
  const total = flavours[currentIndex].price + selectedSizeExtra + addonsCost;
  drinkPrice.textContent = `$${total.toFixed(2)}`;
  btnPrice.textContent = `$${total.toFixed(2)}`;
}

// Size / Ice / Sweetness Pills
document.querySelectorAll(".pill-group").forEach((group) => {
  const optionType = group.dataset.option;
  group.querySelectorAll(".pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      group.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedOptions[optionType] = btn.dataset.val;

      if (optionType === "size") {
        selectedSizeExtra = parseFloat(btn.dataset.extra || 0);
        updatePriceDisplay();
      }
    });
  });
});

// Multi-select Addon Toppings
document.querySelectorAll(".addon-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    const addon = btn.dataset.addon;
    btn.classList.toggle("active");
    if (selectedAddons.includes(addon)) {
      selectedAddons = selectedAddons.filter((item) => item !== addon);
    } else {
      selectedAddons.push(addon);
    }
    updatePriceDisplay();
  });
});

// Full-Screen Parallax & 3D Cup Tilt on Mouse Move
const swipeArea = document.getElementById("swipeArea");
const tiltWrapper = document.getElementById("tiltWrapper");
const splashAura = document.getElementById("splashAura");
const cursorGlow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", (e) => {
  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const offsetX = e.clientX - centerX;
  const offsetY = e.clientY - centerY;

  floatingNodes.forEach((node) => {
    const speed = parseFloat(node.dataset.speed || 0.04);
    node.style.marginLeft = `${offsetX * speed}px`;
    node.style.marginTop = `${offsetY * speed}px`;
  });
});

swipeArea.addEventListener("mousemove", (e) => {
  const rect = swipeArea.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  tiltWrapper.style.transform = `rotateY(${x * 26}deg) rotateX(${-y * 26}deg)`;
  splashAura.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
});

swipeArea.addEventListener("mouseleave", () => {
  tiltWrapper.style.transform = `rotateY(0deg) rotateX(0deg)`;
  splashAura.style.transform = `translate(0px, 0px)`;
});

// Arrow & Keyboard Navigation
document.getElementById("prevBtn").addEventListener("click", () => switchFlavour(currentIndex - 1));
document.getElementById("nextBtn").addEventListener("click", () => switchFlavour(currentIndex + 1));

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") switchFlavour(currentIndex + 1);
  if (e.key === "ArrowLeft") switchFlavour(currentIndex - 1);
});

// Swipe / Drag Gesture
let startX = 0;
swipeArea.addEventListener("mousedown", (e) => (startX = e.clientX));
swipeArea.addEventListener("mouseup", (e) => {
  const diff = e.clientX - startX;
  if (diff < -45) switchFlavour(currentIndex + 1);
  if (diff > 45) switchFlavour(currentIndex - 1);
});

swipeArea.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX));
swipeArea.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].clientX - startX;
  if (diff < -45) switchFlavour(currentIndex + 1);
  if (diff > 45) switchFlavour(currentIndex - 1);
});

// Vibe Matcher Modal
const vibeModal = document.getElementById("vibeModal");
document.getElementById("openVibeBtn").addEventListener("click", () => vibeModal.classList.add("open"));
document.getElementById("closeVibeBtn").addEventListener("click", () => vibeModal.classList.remove("open"));

document.querySelectorAll(".vibe-choice").forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = parseInt(btn.dataset.target);
    switchFlavour(idx);
    vibeModal.classList.remove("open");
    showToast(`Matched you with ${flavours[idx].title.replace("<br>", " ")}!`);
  });
});

// Toast Helper
function showToast(msg) {
  const toast = document.getElementById("toastMsg");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

// Cart / Bag Functionality
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

document.getElementById("openCartBtn").addEventListener("click", () => cartDrawer.classList.add("open"));
document.getElementById("closeCartBtn").addEventListener("click", () => cartDrawer.classList.remove("open"));

document.getElementById("addToBagBtn").addEventListener("click", () => {
  const currentDrink = flavours[currentIndex];
  const cleanName = currentDrink.title.replace("<br>", " ");
  const addonsCost = selectedAddons.length * 0.75;
  const itemPrice = currentDrink.price + selectedSizeExtra + addonsCost;
  const addonText = selectedAddons.length ? ` • +${selectedAddons.join(", ")}` : "";

  cart.push({
    name: cleanName,
    details: `${selectedOptions.size} • ${selectedOptions.ice} • ${selectedOptions.sweet}${addonText}`,
    price: itemPrice
  });

  renderCart();
  cartDrawer.classList.add("open");
  showToast(`${cleanName} added to your bag!`);
});

function renderCart() {
  cartCount.textContent = cart.length;
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Your bag is currently empty.</p>`;
    cartTotal.textContent = "$0.00";
    return;
  }

  let total = 0;
  cartItemsContainer.innerHTML = cart
    .map((item, idx) => {
      total += item.price;
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <h5>${item.name}</h5>
            <p>${item.details}</p>
          </div>
          <div style="text-align:right;">
            <strong>$${item.price.toFixed(2)}</strong><br/>
            <small style="color:#f87171; cursor:pointer;" onclick="removeCartItem(${idx})">Remove</small>
          </div>
        </div>
      `;
    })
    .join("");

  cartTotal.textContent = `$${total.toFixed(2)}`;
}

window.removeCartItem = function (index) {
  cart.splice(index, 1);
  renderCart();
};

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return showToast("Please add a drink first!");
  showToast("Order placed! Thank you for sipping with SIP THEORY.");
  cart = [];
  renderCart();
  cartDrawer.classList.remove("open");
});

initUI();