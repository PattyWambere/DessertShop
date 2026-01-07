import { desserts } from "./data/desserts.js";
const dessertsGridEl = document.getElementById("desserts-grid");
const cartContainerEl = document.getElementById("cart-container");
const orderModalEl = document.getElementById("order-modal");
const modalContentEl = document.getElementById("modal-content");
if (!dessertsGridEl || !cartContainerEl || !orderModalEl || !modalContentEl) {
    throw new Error("Missing required elements");
}
const dessertsGrid = dessertsGridEl;
const cartContainer = cartContainerEl;
const orderModal = orderModalEl;
const modalContent = modalContentEl;
const cart = {};
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}
function findDessert(id) {
    return desserts.find((d) => d.id === id);
}
function getThumbnail(img) {
    return img.replace("-desktop.jpg", "-thumbnail.jpg");
}
function renderDesserts() {
    dessertsGrid.innerHTML = desserts
        .map((dessert) => {
        const qty = cart[dessert.id] || 0;
        let buttonHtml = "";
        if (qty === 0) {
            buttonHtml = `
          <button class="add-cart-btn" data-id="${dessert.id}">
            <img src="/src/assets/images/icon-add-to-cart.svg" alt="Add to cart" class="cart-icon" />
            Add to Cart
          </button>
        `;
        }
        else {
            buttonHtml = `
          <div class="qty-controls" data-id="${dessert.id}">
            <button class="decrease" data-id="${dessert.id}">
              <img src="/src/assets/images/icon-decrement-quantity.svg" alt="Decrease" class="control-icon" />
            </button>
            <span class="qty">${qty}</span>
            <button class="increase" data-id="${dessert.id}">
              <img src="/src/assets/images/icon-increment-quantity.svg" alt="Increase" class="control-icon" />
            </button>
          </div>
        `;
        }
        return `
        <div class="dessert-card" data-id="${dessert.id}">
          <img src="${dessert.image}" alt="${dessert.name}" class="dessert-image" width="600" height="360" loading="lazy" />
          <div class="dessert-card-content">
            <span class="category">${dessert.category}</span>
            <h3>${dessert.name}</h3>
            <p class="price">${formatPrice(dessert.price)}</p>
          </div>
          ${buttonHtml}
        </div>
      `;
    })
        .join("");
}
function renderCart() {
    const items = Object.entries(cart).filter(([, qty]) => qty > 0);
    if (items.length === 0) {
        cartContainer.innerHTML = `
      <div class="cart-container">
        <h2 class="cart-title">Your Cart (0)</h2>
        <div class="empty-cart">
          <img src="/src/assets/images/illustration-empty-cart.svg" alt="Empty cart" class="empty-cart-image" />
          <p class="empty-cart-text">Your added items will appear here</p>
        </div>
      </div>
    `;
        return;
    }
    let total = 0;
    const itemsHtml = items
        .map(([id, qty]) => {
        const dessert = findDessert(id);
        if (!dessert)
            return "";
        const itemTotal = dessert.price * qty;
        total += itemTotal;
        return `
        <div class="cart-item">
          <div class="cart-item-info">
            <span class="cart-item-name">${dessert.name}</span>
            <span class="cart-item-details">
              ${qty}x @ ${formatPrice(dessert.price)} <span class="cart-item-total">${formatPrice(itemTotal)}</span>
            </span>
          </div>
          <button class="remove-item-btn" data-id="${id}" aria-label="Remove ${dessert.name}">
            <img src="/src/assets/images/icon-remove-item.svg" alt="Remove" class="remove-icon" />
          </button>
        </div>
      `;
    })
        .join("");
    const totalItems = items.reduce((sum, [, qty]) => sum + qty, 0);
    cartContainer.innerHTML = `
    <div class="cart-container">
      <h2 class="cart-title">Your Cart (${totalItems})</h2>
      <div class="cart-items">
        ${itemsHtml}
      </div>
      <div class="cart-footer">
        <div class="cart-total">
          <span class="total-label">Order Total</span>
          <span class="total-amount">${formatPrice(total)}</span>
        </div>
        <div class="carbon-neutral">
          <img src="/src/assets/images/icon-carbon-neutral.svg" alt="Carbon neutral" class="carbon-icon" />
          <span>This is a carbon-neutral delivery.</span>
        </div>
        <button class="btn-confirm-order">Confirm Order</button>
      </div>
    </div>
  `;
}
function updateButton(id) {
    const card = dessertsGrid.querySelector(`[data-id="${id}"]`);
    if (!card)
        return;
    const oldBtn = card.querySelector(".add-cart-btn, .qty-controls");
    if (!oldBtn)
        return;
    const qty = cart[id] || 0;
    let newBtnHtml = "";
    if (qty === 0) {
        newBtnHtml = `
      <button class="add-cart-btn" data-id="${id}">
        <img src="/src/assets/images/icon-add-to-cart.svg" alt="Add to cart" class="cart-icon" />
        Add to Cart
      </button>
    `;
    }
    else {
        newBtnHtml = `
      <div class="qty-controls" data-id="${id}">
        <button class="decrease" data-id="${id}">
          <img src="/src/assets/images/icon-decrement-quantity.svg" alt="Decrease" class="control-icon" />
        </button>
        <span class="qty">${qty}</span>
        <button class="increase" data-id="${id}">
          <img src="/src/assets/images/icon-increment-quantity.svg" alt="Increase" class="control-icon" />
        </button>
      </div>
    `;
    }
    const temp = document.createElement("div");
    temp.innerHTML = newBtnHtml;
    oldBtn.replaceWith(temp.firstElementChild);
}
function addItem(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateButton(id);
    renderCart();
}
function removeItem(id) {
    delete cart[id];
    updateButton(id);
    renderCart();
}
function increaseQty(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateButton(id);
    renderCart();
}
function decreaseQty(id) {
    cart[id] = (cart[id] || 0) - 1;
    if (cart[id] <= 0) {
        delete cart[id];
    }
    updateButton(id);
    renderCart();
}
function showModal() {
    const items = Object.entries(cart).filter(([, qty]) => qty > 0);
    if (items.length === 0)
        return;
    let total = 0;
    const itemsHtml = items
        .map(([id, qty]) => {
        const dessert = findDessert(id);
        if (!dessert)
            return "";
        const itemTotal = dessert.price * qty;
        total += itemTotal;
        return `
        <div class="order-item">
          <img src="${getThumbnail(dessert.image)}" alt="${dessert.name}" class="order-item-thumbnail" />
          <div class="order-item-details">
            <span class="order-item-name">${dessert.name}</span>
            <span class="order-item-quantity">
              <span class="qty-number">${qty}x</span> @ ${formatPrice(dessert.price)}
            </span>
          </div>
          <span class="order-item-price">${formatPrice(itemTotal)}</span>
        </div>
      `;
    })
        .join("");
    modalContent.innerHTML = `
    <div class="modal-header">
      <div class="success-icon">
        <img src="/src/assets/images/icon-order-confirmed.svg" alt="Order confirmed" class="success-checkmark" />
      </div>
      <h2>Order Confirmed</h2>
      <p class="modal-subtitle">We hope you enjoy your food!</p>
    </div>
    <div class="order-summary">
      ${itemsHtml}
      <div class="order-total-row">
        <span class="order-total-label">Order Total</span>
        <span class="order-total-amount">${formatPrice(total)}</span>
      </div>
    </div>
    <div class="modal-footer">
      <button id="start-new-order" class="btn-primary">Start New Order</button>
    </div>
  `;
    const startBtn = modalContent.querySelector("#start-new-order");
    if (startBtn) {
        startBtn.onclick = () => {
            Object.keys(cart).forEach((key) => delete cart[key]);
            renderDesserts();
            renderCart();
            setupEvents();
            orderModal.classList.add("hidden");
            document.body.style.overflow = "";
        };
    }
    orderModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}
function setupEvents() {
    dessertsGrid.onclick = (e) => {
        const target = e.target;
        const addBtn = target.closest(".add-cart-btn");
        if (addBtn) {
            const id = addBtn.getAttribute("data-id");
            if (id)
                addItem(id);
            return;
        }
        const incBtn = target.closest(".increase");
        if (incBtn) {
            const id = incBtn.getAttribute("data-id");
            if (id)
                increaseQty(id);
            return;
        }
        const decBtn = target.closest(".decrease");
        if (decBtn) {
            const id = decBtn.getAttribute("data-id");
            if (id)
                decreaseQty(id);
        }
    };
    cartContainer.onclick = (e) => {
        const target = e.target;
        const removeBtn = target.closest(".remove-item-btn");
        if (removeBtn) {
            const id = removeBtn.getAttribute("data-id");
            if (id)
                removeItem(id);
            return;
        }
        const confirmBtn = target.closest(".btn-confirm-order");
        if (confirmBtn) {
            showModal();
        }
    };
    orderModal.onclick = (e) => {
        if (e.target === orderModal) {
            orderModal.classList.add("hidden");
            document.body.style.overflow = "";
        }
    };
}
renderDesserts();
renderCart();
setupEvents();
//# sourceMappingURL=main.js.map