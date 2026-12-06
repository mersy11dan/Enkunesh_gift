const STORAGE_USER = "enkunesh-user";
const STORAGE_CART = "enkunesh-cart";
const STORAGE_ORDERS = "enkunesh-orders";

// Replace these with the shop's real receiving accounts.
const PAYMENT_DETAILS = {
  bank: [
    ["Bank", "Commercial Bank of Ethiopia"],
    ["Account name", "Enkunesh Gifts"],
    ["Account number", "1000345678901"],
  ],
  telebirr: [
    ["Name", "Enkunesh Gifts"],
    ["Telebirr number", "0911 223 344"],
  ],
};

const state = {
  user: readStorage(STORAGE_USER),
  cart: readStorage(STORAGE_CART) || [],
  filter: "All",
  detailQty: 1,
  authMode: "signin",
  afterAuth: "",
  receiptData: "",
  receiptName: "",
  lastFocus: null,
};

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function formatETB(amount) {
  return `${Math.round(amount).toLocaleString("en-US")} ETB`;
}

function forSale(product) {
  return typeof product.price === "number";
}

function priceLabel(product) {
  if (!forSale(product)) return "Price on request";
  return product.priceSuffix ? `${formatETB(product.price)} ${product.priceSuffix}` : formatETB(product.price);
}

function findProduct(id) {
  return PRODUCTS.find((item) => item.id === id);
}

function cartCount() {
  return state.cart.reduce((sum, line) => sum + line.qty, 0);
}

function cartTotal() {
  return state.cart.reduce((sum, line) => {
    const product = findProduct(line.id);
    if (!product || !forSale(product)) return sum;
    return sum + product.price * line.qty;
  }, 0);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function announce(message) {
  const live = document.getElementById("live");
  live.textContent = "";
  window.setTimeout(() => {
    live.textContent = message;
  }, 30);
}

function prefersReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function nameFromEmail(email) {
  const local = email.split("@")[0].replace(/[._+-]+/g, " ").trim();
  if (!local) return "Friend";
  return local.replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());
}

function wireTelegram() {
  document.querySelectorAll("[data-telegram]").forEach((node) => {
    node.setAttribute("href", TELEGRAM_URL);
  });
}

function updateAccount() {
  const button = document.getElementById("account-btn");
  const nameEl = document.getElementById("account-name");
  const avatar = document.getElementById("account-avatar");
  const email = document.getElementById("account-email");
  if (state.user) {
    nameEl.textContent = state.user.name;
    avatar.hidden = false;
    avatar.textContent = state.user.name.slice(0, 1).toUpperCase();
    button.setAttribute("aria-label", `Account menu for ${state.user.name}`);
    email.textContent = state.user.email;
  } else {
    nameEl.textContent = "Sign in";
    avatar.hidden = true;
    avatar.textContent = "";
    button.setAttribute("aria-label", "Sign in");
    button.setAttribute("aria-expanded", "false");
    closePop();
  }
}

function updateCartBadge() {
  const count = cartCount();
  const badge = document.getElementById("cart-count");
  badge.textContent = String(count);
  badge.classList.toggle("has-items", count > 0);
  document.getElementById("cart-btn").setAttribute(
    "aria-label",
    `Open cart, ${count} ${count === 1 ? "item" : "items"}`
  );
  document.getElementById("cart-total").textContent = formatETB(cartTotal());
  document.getElementById("checkout-btn").disabled = count === 0;
}

function renderGrid() {
  const grid = document.getElementById("product-grid");
  const items = PRODUCTS.filter((product) => state.filter === "All" || product.category === state.filter);
  if (!items.length) {
    grid.innerHTML = "<p>Nothing in this category yet.</p>";
    return;
  }
  grid.innerHTML = items
    .map((product, index) => {
      const delay = Math.min(index, 6) * 50;
      return `
        <article class="product-card reveal" style="animation-delay:${delay}ms">
          <a class="product-link" href="#product/${product.id}">
            <img src="${product.images[0].src}" alt="${escapeHtml(product.images[0].alt)}" ${index < 3 ? 'loading="eager"' : 'loading="lazy"'} />
            <div class="product-meta">
              <p class="eyebrow">${escapeHtml(product.category)}</p>
              <h3>${escapeHtml(product.name)}</h3>
              <p class="price">${escapeHtml(priceLabel(product))}</p>
              <p class="desc">${escapeHtml(product.description)}</p>
            </div>
          </a>
        </article>`;
    })
    .join("");
}

function renderProduct(id) {
  const product = findProduct(id);
  const root = document.getElementById("product-root");
  if (!product) {
    root.innerHTML = `<p>That piece is no longer listed. <a href="#shop">Return to the shop</a>.</p>`;
    document.title = "Enkunesh | Jewelry and gifts";
    return;
  }
  state.detailQty = 1;
  document.title = `${product.name} | Enkunesh`;
  const thumbs =
    product.images.length > 1
      ? `<div class="thumbs" role="tablist" aria-label="More photos">
          ${product.images
            .map(
              (image, index) => `
                <button type="button" class="gallery-thumb" role="tab" data-index="${index}" aria-selected="${index === 0 ? "true" : "false"}" aria-label="Photo ${index + 1} of ${product.images.length}">
                  <img src="${image.src}" alt="" />
                </button>`
            )
            .join("")}
        </div>`
      : "";
  const buy = forSale(product)
    ? `<div class="buy-row">
        <div class="stepper">
          <button type="button" id="qty-dec" aria-label="Decrease quantity">−</button>
          <span id="detail-qty">1</span>
          <button type="button" id="qty-inc" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="btn btn-wine" id="detail-add">Add to cart</button>
      </div>`
    : `<div class="buy-row">
        <a class="btn btn-wine" id="detail-ask" data-telegram target="_blank" rel="noopener noreferrer">Ask on Telegram</a>
      </div>`;

  root.innerHTML = `
    <div class="gallery">
      <img class="gallery-main" id="gallery-main" src="${product.images[0].src}" alt="${escapeHtml(product.images[0].alt)}" />
      ${thumbs}
    </div>
    <div class="detail-copy">
      <p class="eyebrow">${escapeHtml(product.category)}</p>
      <h2>${escapeHtml(product.name)}</h2>
      <p class="detail-price">${escapeHtml(priceLabel(product))}</p>
      <p class="description">${escapeHtml(product.description)}</p>
      ${buy}
    </div>`;

  wireTelegram();
  root.querySelectorAll(".gallery-thumb").forEach((button) => {
    button.addEventListener("click", () => {
      const image = product.images[Number(button.dataset.index)];
      const main = document.getElementById("gallery-main");
      main.src = image.src;
      main.alt = image.alt;
      root.querySelectorAll(".gallery-thumb").forEach((tab) => {
        tab.setAttribute("aria-selected", tab === button ? "true" : "false");
      });
    });
  });

  const dec = document.getElementById("qty-dec");
  const inc = document.getElementById("qty-inc");
  if (dec && inc) {
    dec.addEventListener("click", () => setDetailQty(state.detailQty - 1));
    inc.addEventListener("click", () => setDetailQty(state.detailQty + 1));
  }
  const add = document.getElementById("detail-add");
  if (add) {
    add.addEventListener("click", () => {
      addToCart(product.id, state.detailQty);
      add.textContent = "Added to cart";
      window.setTimeout(() => {
        if (add.isConnected) add.textContent = "Add to cart";
      }, 1400);
    });
  }
}

function setDetailQty(next) {
  state.detailQty = Math.min(9, Math.max(1, next));
  const label = document.getElementById("detail-qty");
  if (label) label.textContent = String(state.detailQty);
}

function addToCart(id, qty) {
  const product = findProduct(id);
  if (!product || !forSale(product)) return;
  const line = state.cart.find((item) => item.id === id);
  if (line) line.qty = Math.min(9, line.qty + qty);
  else state.cart.push({ id, qty: Math.min(9, qty) });
  writeStorage(STORAGE_CART, state.cart);
  updateCartBadge();
  renderCart();
  announce(`${product.name} added to cart`);
}

function changeQty(id, delta) {
  const line = state.cart.find((item) => item.id === id);
  if (!line) return;
  line.qty = Math.min(9, Math.max(1, line.qty + delta));
  writeStorage(STORAGE_CART, state.cart);
  renderCart();
}

function removeLine(id) {
  state.cart = state.cart.filter((item) => item.id !== id);
  writeStorage(STORAGE_CART, state.cart);
  renderCart();
  announce("Item removed from cart");
}

function renderCart() {
  const body = document.getElementById("cart-body");
  if (!state.cart.length) {
    body.innerHTML = `<p class="empty-cart">Your cart is empty. The shop is full of small things worth giving.</p>`;
    updateCartBadge();
    return;
  }
  body.innerHTML = state.cart
    .map((line) => {
      const product = findProduct(line.id);
      if (!product) return "";
      return `
        <article class="cart-item">
          <img src="${product.images[0].src}" alt="" />
          <div>
            <h3>${escapeHtml(product.name)}</h3>
            <p class="price">${escapeHtml(priceLabel(product))}</p>
            <div class="cart-row">
              <div class="stepper">
                <button type="button" data-cart-dec="${product.id}" aria-label="Decrease quantity of ${escapeHtml(product.name)}">−</button>
                <span>${line.qty}</span>
                <button type="button" data-cart-inc="${product.id}" aria-label="Increase quantity of ${escapeHtml(product.name)}">+</button>
              </div>
              <button type="button" class="remove" data-remove="${product.id}">Remove</button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  body.querySelectorAll("[data-cart-dec]").forEach((button) => {
    button.addEventListener("click", () => changeQty(button.dataset.cartDec, -1));
  });
  body.querySelectorAll("[data-cart-inc]").forEach((button) => {
    button.addEventListener("click", () => changeQty(button.dataset.cartInc, 1));
  });
  body.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => removeLine(button.dataset.remove));
  });
  updateCartBadge();
}

function showView(view) {
  ["home", "product", "checkout", "order"].forEach((name) => {
    document.getElementById(`view-${name}`).hidden = name !== view;
  });
}

function closeMenu() {
  document.getElementById("primary-nav").classList.remove("is-open");
  document.querySelector(".nav-toggle").setAttribute("aria-expanded", "false");
}

function route() {
  const hash = decodeURIComponent(location.hash.replace(/^#/, ""));
  closeMenu();
  if (hash.startsWith("product/")) {
    showView("product");
    renderProduct(hash.slice("product/".length));
    window.scrollTo(0, 0);
    return;
  }
  if (hash === "checkout") {
    showView("checkout");
    renderCheckout();
    window.scrollTo(0, 0);
    document.title = "Checkout | Enkunesh";
    return;
  }
  if (hash.startsWith("order/")) {
    showView("order");
    renderOrder(decodeURIComponent(hash.slice("order/".length)));
    window.scrollTo(0, 0);
    document.title = "Order confirmed | Enkunesh";
    return;
  }
  showView("home");
  document.title = "Enkunesh | Jewelry and gifts";
  if (hash && document.getElementById(hash)) {
    window.setTimeout(() => {
      document.getElementById(hash).scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
    }, 40);
  }
}

function renderPayDetails() {
  const method = document.querySelector('input[name="payment"]:checked')?.value || "bank";
  const details = document.getElementById("pay-details");
  details.innerHTML = PAYMENT_DETAILS[method]
    .map(([label, value]) => `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`)
    .join("");
}

function renderCheckout() {
  const summary = document.getElementById("checkout-summary");
  if (!state.cart.length) {
    summary.innerHTML = `<p class="empty-cart">Your cart is empty.</p><p><a href="#shop">Return to the shop</a></p>`;
  } else {
    const lines = state.cart
      .map((line) => {
        const product = findProduct(line.id);
        if (!product || !forSale(product)) return "";
        return `<div class="summary-line"><span>${escapeHtml(product.name)} × ${line.qty}</span><span>${formatETB(product.price * line.qty)}</span></div>`;
      })
      .join("");
    summary.innerHTML = `${lines}<p class="summary-total"><span>Total</span><span>${formatETB(cartTotal())}</span></p>`;
  }
  const name = document.getElementById("delivery-name");
  if (state.user && name && !name.value) name.value = state.user.name;
  renderPayDetails();
  document.getElementById("place-order").disabled = state.cart.length === 0;
}

function renderOrder(id) {
  const orders = readStorage(STORAGE_ORDERS) || [];
  const order = orders.find((item) => item.id === id);
  const root = document.getElementById("order-root");
  if (!order) {
    root.innerHTML = `<h2>We could not find that order.</h2><p><a href="#shop">Back to the shop</a></p>`;
    return;
  }
  const first = (order.delivery.name || "friend").split(" ")[0];
  const lines = order.items
    .map(
      (line) =>
        `<div class="summary-line"><span>${escapeHtml(line.name)} × ${line.qty}</span><span>${formatETB(line.lineTotal)}</span></div>`
    )
    .join("");
  root.innerHTML = `
    <p class="eyebrow">Order confirmed</p>
    <h2>Thank you, ${escapeHtml(first)}.</h2>
    <p>Order number</p>
    <p class="order-number" id="order-number">${escapeHtml(order.id)}</p>
    <p class="status" id="order-status">${escapeHtml(order.status)}</p>
    ${lines}
    <p class="summary-total"><span>Total</span><span>${formatETB(order.total)}</span></p>
    <p class="hint">We have your payment screenshot${order.receiptName ? `, ${escapeHtml(order.receiptName)}` : ""}. The gift is being prepared, and we will confirm delivery with you.</p>
    <div class="hero-actions">
      <a class="btn btn-wine" id="order-to-telegram" href="#telegram">See more on Telegram</a>
      <a class="btn btn-outline" data-telegram target="_blank" rel="noopener noreferrer">Message us</a>
    </div>`;
  wireTelegram();
}

function openAuth() {
  state.lastFocus = document.activeElement;
  closePop();
  closeCart(false);
  document.getElementById("backdrop").hidden = false;
  document.getElementById("auth-modal").hidden = false;
  document.body.classList.add("lock");
  document.getElementById("auth-email").focus();
}

function closeAuth(restore = true) {
  const modal = document.getElementById("auth-modal");
  if (modal.hidden) return;
  modal.hidden = true;
  if (!document.getElementById("cart-drawer").classList.contains("is-open")) {
    document.getElementById("backdrop").hidden = true;
    document.body.classList.remove("lock");
  }
  if (restore && state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
}

function openCart() {
  state.lastFocus = document.activeElement;
  closePop();
  closeAuth(false);
  const drawer = document.getElementById("cart-drawer");
  renderCart();
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  drawer.removeAttribute("inert");
  document.getElementById("backdrop").hidden = false;
  document.body.classList.add("lock");
  document.getElementById("cart-close").focus();
}

function closeCart(restore = true) {
  const drawer = document.getElementById("cart-drawer");
  if (!drawer.classList.contains("is-open")) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.setAttribute("inert", "");
  if (document.getElementById("auth-modal").hidden) {
    document.getElementById("backdrop").hidden = true;
    document.body.classList.remove("lock");
  }
  if (restore && state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
}

function closePop() {
  document.getElementById("account-pop").hidden = true;
  if (state.user) document.getElementById("account-btn").setAttribute("aria-expanded", "false");
}

function showError(id, message) {
  const error = document.getElementById(id);
  error.hidden = false;
  error.textContent = message;
}

function clearReceipt() {
  state.receiptData = "";
  state.receiptName = "";
  const input = document.getElementById("receipt");
  input.value = "";
  document.getElementById("receipt-preview").removeAttribute("src");
  document.getElementById("receipt-preview-wrap").hidden = true;
}

function focusable(root) {
  return [...root.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled])")].filter(
    (el) => !el.closest("[hidden]")
  );
}

function init() {
  wireTelegram();
  updateAccount();
  renderGrid();
  renderCart();
  route();

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      document.querySelectorAll(".chip").forEach((item) => {
        const on = item === chip;
        item.classList.toggle("is-active", on);
        item.setAttribute("aria-pressed", String(on));
      });
      renderGrid();
    });
  });

  document.querySelector(".nav-toggle").addEventListener("click", () => {
    const nav = document.getElementById("primary-nav");
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    document.querySelector(".nav-toggle").setAttribute("aria-expanded", String(open));
  });

  document.getElementById("account-btn").addEventListener("click", () => {
    if (!state.user) {
      openAuth();
      return;
    }
    const pop = document.getElementById("account-pop");
    const willOpen = pop.hidden;
    pop.hidden = !willOpen;
    document.getElementById("account-btn").setAttribute("aria-expanded", String(willOpen));
    if (willOpen) document.getElementById("sign-out").focus();
  });

  document.getElementById("sign-out").addEventListener("click", () => {
    state.user = null;
    writeStorage(STORAGE_USER, null);
    localStorage.removeItem(STORAGE_USER);
    updateAccount();
    announce("Signed out");
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".account")) closePop();
  });

  document.getElementById("cart-btn").addEventListener("click", openCart);
  document.getElementById("cart-close").addEventListener("click", () => closeCart());
  document.getElementById("checkout-btn").addEventListener("click", () => {
    closeCart(false);
    if (!state.user) {
      state.afterAuth = "checkout";
      openAuth();
      return;
    }
    location.hash = "checkout";
  });

  document.getElementById("auth-close").addEventListener("click", () => closeAuth());
  document.getElementById("backdrop").addEventListener("click", () => {
    closeAuth();
    closeCart();
  });

  document.getElementById("auth-toggle").addEventListener("click", () => {
    const signup = state.authMode !== "signup";
    state.authMode = signup ? "signup" : "signin";
    document.getElementById("auth-name-wrap").hidden = !signup;
    document.getElementById("auth-title").textContent = signup ? "Create an account" : "Sign in";
    document.getElementById("auth-submit").textContent = signup ? "Create account" : "Sign in";
    document.getElementById("auth-toggle").textContent = signup ? "I already have an account" : "Create an account";
    document.getElementById("auth-password").setAttribute("autocomplete", signup ? "new-password" : "current-password");
    document.getElementById("auth-error").hidden = true;
  });

  document.getElementById("auth-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("auth-email").value.trim();
    const password = document.getElementById("auth-password").value;
    const givenName = document.getElementById("auth-name").value.trim();
    if (!email.includes("@") || !password.trim()) {
      showError("auth-error", "Enter an email and a password to continue.");
      return;
    }
    if (state.authMode === "signup" && !givenName) {
      showError("auth-error", "Add your name so we know what to call you.");
      return;
    }
    document.getElementById("auth-error").hidden = true;
    const name = state.authMode === "signup" ? givenName : nameFromEmail(email);
    state.user = { name, email };
    writeStorage(STORAGE_USER, state.user);
    updateAccount();
    closeAuth();
    announce(`Signed in as ${name}`);
    if (state.afterAuth === "checkout") {
      state.afterAuth = "";
      location.hash = "checkout";
    }
  });

  document.querySelectorAll('input[name="payment"]').forEach((input) => {
    input.addEventListener("change", renderPayDetails);
  });

  document.getElementById("receipt").addEventListener("change", () => {
    const file = document.getElementById("receipt").files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showError("checkout-error", "Upload an image of your transfer.");
      clearReceipt();
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      state.receiptData = String(reader.result || "");
      state.receiptName = file.name;
      const preview = document.getElementById("receipt-preview");
      preview.src = state.receiptData;
      document.getElementById("receipt-preview-wrap").hidden = false;
      document.getElementById("checkout-error").hidden = true;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("receipt-clear").addEventListener("click", clearReceipt);

  document.getElementById("checkout-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!state.user) {
      state.afterAuth = "checkout";
      openAuth();
      return;
    }
    const name = document.getElementById("delivery-name").value.trim();
    const phone = document.getElementById("delivery-phone").value.trim();
    const city = document.getElementById("delivery-city").value.trim();
    const address = document.getElementById("delivery-address").value.trim();
    const note = document.getElementById("delivery-note").value.trim();
    if (!name || !city || !address) {
      showError("checkout-error", "Add your name, city, and address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      showError("checkout-error", "Add a phone number we can reach you on.");
      return;
    }
    if (!state.receiptData) {
      showError("checkout-error", "Upload a screenshot of your transfer.");
      return;
    }
    if (!state.cart.length) {
      showError("checkout-error", "Your cart is empty.");
      return;
    }
    document.getElementById("checkout-error").hidden = true;
    const id = `ENK-${1000 + Math.floor(Math.random() * 9000)}`;
    const order = {
      id,
      status: "Payment received — preparing",
      createdAt: Date.now(),
      items: state.cart.map((line) => {
        const product = findProduct(line.id);
        return {
          id: line.id,
          name: product.name,
          qty: line.qty,
          lineTotal: product.price * line.qty,
        };
      }),
      total: cartTotal(),
      delivery: { name, phone, city, address, note },
      paymentMethod: document.querySelector('input[name="payment"]:checked').value,
      receiptName: state.receiptName,
    };
    const orders = readStorage(STORAGE_ORDERS) || [];
    orders.push(order);
    writeStorage(STORAGE_ORDERS, orders);
    state.cart = [];
    writeStorage(STORAGE_CART, state.cart);
    clearReceipt();
    updateCartBadge();
    renderCart();
    location.hash = `order/${encodeURIComponent(id)}`;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!document.getElementById("auth-modal").hidden) closeAuth();
      else if (document.getElementById("cart-drawer").classList.contains("is-open")) closeCart();
      closePop();
      closeMenu();
      return;
    }
    if (event.key !== "Tab") return;
    const modalOpen = !document.getElementById("auth-modal").hidden;
    const cartOpen = document.getElementById("cart-drawer").classList.contains("is-open");
    const root = modalOpen ? document.querySelector(".modal-card") : cartOpen ? document.getElementById("cart-drawer") : null;
    if (!root) return;
    const items = focusable(root);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("hashchange", route);
}

init();
