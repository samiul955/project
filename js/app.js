const appConfig = {
  appName: "BiteHub",
  storageKey: "bitehub_cart",
  currencySymbol: "৳",
  currencyDecimalPlaces: 2,
  deliveryFee: 60,
  ...(window.BITEHUB_ENV || {})
};

const STORAGE_KEY = appConfig.storageKey;
const DELIVERY_FEE = Number(appConfig.deliveryFee);

const foods = {
  margherita: {
    id: "margherita",
    name: "Kacchi Biryani",
    price: 280,
    rating: "4.8",
    description: "Fragrant basmati rice layered with tender mutton, potato, saffron, and classic Dhaka kacchi spices.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80"
  },
  burger: {
    id: "burger",
    name: "Chicken Chaap",
    price: 180,
    rating: "4.7",
    description: "Juicy chicken chaap with warm paratha, onion salad, and a bright squeeze of lime.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80"
  },
  ramen: {
    id: "ramen",
    name: "Beef Tehari",
    price: 220,
    rating: "4.9",
    description: "Old Dhaka-style beef tehari cooked with mustard oil, aromatic rice, and soft spiced beef.",
    image: "https://fromykitchen.com/wp-content/uploads/2018/02/20180205_071348_wm.jpg"
  },
  cheesecake: {
    id: "cheesecake",
    name: "Mishti Doi",
    price: 90,
    rating: "4.6",
    description: "Creamy caramel-toned sweet yogurt served chilled, a soft finish after a rich meal.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=80"
  },
  tandooriPlatter: {
    id: "tandooriPlatter",
    name: "Chicken Grill Platter",
    price: 320,
    rating: "4.8",
    description: "Smoky grilled chicken, naan, salad, garlic sauce, and a side of spicy house chutney.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1000&q=80"
  },
  butterChicken: {
    id: "butterChicken",
    name: "Morog Polao",
    price: 260,
    rating: "4.7",
    description: "Tender chicken and fragrant polao rice with raisins, fried onion, and Bengali spices.",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1000&q=80"
  },
  pepperoniPizza: {
    id: "pepperoniPizza",
    name: "Fuchka Platter",
    price: 140,
    rating: "4.7",
    description: "Crispy fuchka shells, tangy tamarind water, chotpoti filling, and extra green chili kick.",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1000&q=80"
  },
  pestoPasta: {
    id: "pestoPasta",
    name: "Haleem Bowl",
    price: 170,
    rating: "4.6",
    description: "Slow-cooked lentils, wheat, beef, fried onion, ginger, lemon, and warming spices.",
    image: "https://images.unsplash.com/photo-1542367597-e0973a9dc6eb?auto=format&fit=crop&w=1000&q=80"
  },
  doubleBurger: {
    id: "doubleBurger",
    name: "Beef Chap Kabab",
    price: 190,
    rating: "4.6",
    description: "Pan-seared beef chap with paratha, cucumber salad, and a punchy mint chutney.",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1000&q=80"
  },
  chocolateShake: {
    id: "chocolateShake",
    name: "Borhani",
    price: 70,
    rating: "4.5",
    description: "A cool, spiced yogurt drink with mint and roasted cumin, perfect beside biryani.",
    image: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=1000&q=80"
  }
};

const restaurants = {
  "urban-tandoor": {
    name: "Dhaka Kacchi House",
    cuisine: "Kacchi, Tehari, Polao",
    categories: ["Bangladeshi", "Kacchi", "Rice Dishes"],
    rating: "4.8",
    reviews: "1,200+",
    deliveryTime: "25-35 min",
    offer: "Free delivery in Dhaka for first order",
    originalDeliveryFee: 99,
    minOrder: 150,
    status: "Old Dhaka favourites",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80",
    itemIds: ["margherita", "ramen", "butterChicken", "cheesecake"]
  },
  "slice-society": {
    name: "Puran Dhaka Kabab",
    cuisine: "Kabab, Grill, Paratha",
    categories: ["Kabab", "Grill", "Paratha"],
    rating: "4.7",
    reviews: "900+",
    deliveryTime: "20-30 min",
    offer: "Free delivery in Dhaka for first order",
    originalDeliveryFee: 99,
    minOrder: 150,
    status: "Smoky kabab plates",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80",
    itemIds: ["tandooriPlatter", "burger", "doubleBurger", "chocolateShake"]
  },
  "sunny-bites": {
    name: "Adda Snacks & Mishti",
    cuisine: "Fuchka, Haleem, Mishti",
    categories: ["Street Food", "Snacks", "Mishti"],
    rating: "4.6",
    reviews: "750+",
    deliveryTime: "30-40 min",
    offer: "Free delivery in Dhaka for first order",
    originalDeliveryFee: 99,
    minOrder: 120,
    status: "Evening adda snacks",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=700&q=80",
    itemIds: ["pepperoniPizza", "pestoPasta", "chocolateShake", "cheesecake"]
  }
};

function getCart() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]").map((item) => ({
    ...(foods[item.id] || item),
    quantity: item.quantity
  }));
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateCartCount();
}

function formatMoney(value) {
  return `${appConfig.currencySymbol}${Number(value).toFixed(appConfig.currencyDecimalPlaces)}`;
}

function formatMoneyHtml(value) {
  const amount = Number(value).toFixed(appConfig.currencyDecimalPlaces);
  return `<span class="currency-symbol">${appConfig.currencySymbol}</span>${amount}`;
}

function getSubtotal(cart = getCart()) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach((badge) => {
    badge.textContent = count;
  });
}

function addToCart(item, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((cartItem) => cartItem.id === item.id);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...item, quantity });
  }

  saveCart(cart);
  showToast(`${item.name} added to cart`);
}

function updateQuantity(id, change) {
  const cart = getCart()
    .map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item)
    .filter((item) => item.quantity > 0);

  saveCart(cart);
  renderCartPage();
  renderCheckoutSummary();
}

function removeFromCart(id) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
  renderCartPage();
  renderCheckoutSummary();
  showToast("Item removed");
}

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function bindAddToCart(container = document) {
  container.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      addToCart({
        id: button.dataset.id,
        name: button.dataset.name,
        price: Number(button.dataset.price),
        image: button.dataset.image
      });
    });
  });
}

function initHomeActions() {
  bindAddToCart();

  document.querySelectorAll(".filter-chip, .category-card").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.classList.contains("filter-chip") ? ".filter-chip" : ".category-card";
      document.querySelectorAll(group).forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });
}

function renderFoodCard(food) {
  return `
    <article class="food-card" data-food-card>
      <a href="food.html?id=${food.id}">
        <img src="${food.image}" alt="${food.name}">
      </a>
      <div class="food-card-body">
        <div>
          <h3>${food.name}</h3>
          <p>${food.description}</p>
        </div>
        <div class="food-bottom">
          <strong>${formatMoneyHtml(food.price)}</strong>
          <button class="small-button add-to-cart" type="button" data-id="${food.id}" data-name="${food.name}" data-price="${food.price}" data-image="${food.image}">Add</button>
        </div>
      </div>
    </article>
  `;
}

function renderRestaurantMenu() {
  const menu = document.querySelector("#restaurant-menu");
  if (!menu) return;

  const params = new URLSearchParams(window.location.search);
  const restaurant = restaurants[params.get("id")] || restaurants["urban-tandoor"];
  const menuItems = restaurant.itemIds.map((id) => foods[id]).filter(Boolean);
  document.title = `${restaurant.name} Menu | BiteHub`;

  menu.innerHTML = `
    <section class="restaurant-profile" aria-label="${restaurant.name} restaurant details">
      <img class="restaurant-profile-image" src="${restaurant.image}" alt="${restaurant.name}">
      <div class="restaurant-profile-main">
        <p class="restaurant-profile-cuisine">${restaurant.categories.join(" · ")}</p>
        <h1>${restaurant.name}</h1>

        <div class="restaurant-profile-offer">
          <span>${restaurant.offer}</span>
          <del>${formatMoneyHtml(restaurant.originalDeliveryFee)}</del>
          <span>Min. order ${formatMoneyHtml(restaurant.minOrder)}</span>
        </div>

        <div class="restaurant-profile-meta">
          <span>Rating ${restaurant.rating} (${restaurant.reviews})</span>
          <a href="#reviews">See reviews</a>
          <a href="#restaurant-info">More info</a>
          <span>${restaurant.deliveryTime}</span>
        </div>
      </div>

      <div class="restaurant-profile-actions">
        <button class="button button-soft" type="button" data-profile-action="group">Start group order</button>
        <button class="button button-soft" type="button" data-profile-action="favourite">Add to favourites</button>
      </div>
    </section>

    <div class="restaurant-menu-tabs" aria-label="Restaurant sections">
      <a href="#menu-items" class="active">Menu</a>
      <a href="#reviews">Reviews</a>
      <a href="#restaurant-info">Info</a>
    </div>

    <div class="section-heading restaurant-menu-heading" id="menu-items">
      <div>
        <p class="eyebrow">${restaurant.status}</p>
        <h2>Popular items</h2>
      </div>
    </div>

    <div class="food-grid">
      ${menuItems.map(renderFoodCard).join("")}
    </div>

    <section class="restaurant-info-grid" id="restaurant-info">
      <article>
        <h3>Delivery details</h3>
        <p>${restaurant.deliveryTime} delivery estimate with ${formatMoneyHtml(restaurant.minOrder)} minimum order.</p>
      </article>
      <article id="reviews">
        <h3>Guest rating</h3>
        <p>${restaurant.rating} rating from ${restaurant.reviews} orders and reviews.</p>
      </article>
    </section>
  `;

  bindAddToCart(menu);
  menu.querySelectorAll("[data-profile-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const message = button.dataset.profileAction === "group"
        ? "Group order started"
        : `${restaurant.name} added to favourites`;
      showToast(message);
    });
  });
}

function renderFoodDetail() {
  const detail = document.querySelector("#food-detail");
  if (!detail) return;

  const params = new URLSearchParams(window.location.search);
  const food = foods[params.get("id")] || foods.margherita;
  let quantity = 1;

  detail.innerHTML = `
    <img class="detail-image" src="${food.image}" alt="${food.name}">
    <div class="detail-panel">
      <p class="eyebrow">Food details</p>
      <h1>${food.name}</h1>
      <span class="rating-pill">★ ${food.rating} rating</span>
      <p>${food.description}</p>
      <strong class="price">${formatMoneyHtml(food.price)}</strong>
      <div class="detail-actions">
        <div class="qty-control" aria-label="Quantity selector">
          <button type="button" id="detail-minus" aria-label="Decrease quantity">-</button>
          <span id="detail-qty">1</span>
          <button type="button" id="detail-plus" aria-label="Increase quantity">+</button>
        </div>
        <button class="button button-primary" id="detail-add" type="button">Add to Cart</button>
      </div>
    </div>
  `;

  const qtyText = document.querySelector("#detail-qty");
  document.querySelector("#detail-minus").addEventListener("click", () => {
    quantity = Math.max(1, quantity - 1);
    qtyText.textContent = quantity;
  });
  document.querySelector("#detail-plus").addEventListener("click", () => {
    quantity += 1;
    qtyText.textContent = quantity;
  });
  document.querySelector("#detail-add").addEventListener("click", () => addToCart(food, quantity));
}

function renderCartPage() {
  const list = document.querySelector("#cart-items");
  if (!list) return;

  const cart = getCart();
  const subtotal = getSubtotal(cart);
  const total = cart.length ? subtotal + DELIVERY_FEE : 0;

  document.querySelector("#cart-subtotal").innerHTML = formatMoneyHtml(subtotal);
  document.querySelector("#delivery-fee").innerHTML = cart.length ? formatMoneyHtml(DELIVERY_FEE) : formatMoneyHtml(0);
  document.querySelector("#cart-total").innerHTML = formatMoneyHtml(total);

  const checkoutButton = document.querySelector(".checkout-button");
  if (checkoutButton) {
    checkoutButton.classList.toggle("disabled", cart.length === 0);
    checkoutButton.setAttribute("aria-disabled", String(cart.length === 0));
  }

  if (!cart.length) {
    list.innerHTML = `
      <div class="empty-state">
        <h2>Your cart is empty</h2>
        <p>Add a meal from the home page and it will appear here.</p>
        <a class="button button-primary" href="index.html#food">Browse food</a>
      </div>
    `;
    return;
  }

  list.innerHTML = cart.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-main">
        <div>
          <h3>${item.name}</h3>
          <p>${formatMoneyHtml(item.price)} each</p>
          <div class="qty-control">
            <button type="button" data-action="decrease" data-id="${item.id}" aria-label="Decrease ${item.name}">-</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="increase" data-id="${item.id}" aria-label="Increase ${item.name}">+</button>
          </div>
        </div>
        <div>
          <strong>${formatMoneyHtml(item.price * item.quantity)}</strong>
          <button class="remove-button" type="button" data-action="remove" data-id="${item.id}">Remove</button>
        </div>
      </div>
    </article>
  `).join("");

  list.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.action === "increase") updateQuantity(button.dataset.id, 1);
      if (button.dataset.action === "decrease") updateQuantity(button.dataset.id, -1);
      if (button.dataset.action === "remove") removeFromCart(button.dataset.id);
    });
  });
}

function renderCheckoutSummary() {
  const summary = document.querySelector("#checkout-summary");
  if (!summary) return;

  const cart = getCart();
  const subtotal = getSubtotal(cart);
  const total = cart.length ? subtotal + DELIVERY_FEE : 0;
  document.querySelector("#checkout-total").innerHTML = formatMoneyHtml(total);

  if (!cart.length) {
    summary.innerHTML = `<p class="empty-summary">Your cart is empty.</p>`;
    return;
  }

  summary.innerHTML = cart.map((item) => `
    <div class="checkout-summary-item">
      <span>${item.quantity} x ${item.name}</span>
      <strong>${formatMoneyHtml(item.price * item.quantity)}</strong>
    </div>
  `).join("") + `
    <div class="checkout-summary-item">
      <span>Delivery</span>
      <strong>${formatMoneyHtml(DELIVERY_FEE)}</strong>
    </div>
  `;
}

function setFieldError(field, message) {
  const error = field.parentElement.querySelector(".field-error");
  if (error) error.textContent = message;
}

function validateForm(form) {
  let isValid = true;
  form.querySelectorAll("input, textarea").forEach((field) => {
    let message = "";
    const value = field.value.trim();

    if (field.hasAttribute("required") && !value) {
      message = "This field is required.";
    } else if (field.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
      message = "Enter a valid email address.";
    } else if (field.name === "password" && value.length < 6) {
      message = "Password must be at least 6 characters.";
    } else if (field.name === "phone" && !/^[0-9+\-\s]{8,16}$/.test(value)) {
      message = "Enter a valid phone number.";
    }

    setFieldError(field, message);
    if (message) isValid = false;
  });
  return isValid;
}

function initForms() {
  const loginForm = document.querySelector("#login-form");
  const registerForm = document.querySelector("#register-form");
  const checkoutForm = document.querySelector("#checkout-form");

  [loginForm, registerForm].forEach((form) => {
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateForm(form)) return;
      form.querySelector(".success-message").textContent = form.id === "login-form"
        ? "Login validated successfully."
        : "Account form validated successfully.";
      form.reset();
    });
  });

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateForm(checkoutForm)) return;
      if (!getCart().length) {
        showToast("Add items before placing an order");
        return;
      }

      localStorage.removeItem(STORAGE_KEY);
      checkoutForm.reset();
      document.querySelector("#checkout-success").textContent = "Order placed successfully. Thank you!";
      updateCartCount();
      renderCheckoutSummary();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  initMobileNav();
  initHomeActions();
  renderRestaurantMenu();
  renderFoodDetail();
  renderCartPage();
  renderCheckoutSummary();
  initForms();
});
