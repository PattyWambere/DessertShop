export function renderCart(desserts, cart, onRemove, onConfirm) {
    const cartItems = Object.entries(cart)
        .map(([index, quantity]) => ({
        dessert: desserts[Number(index)],
        quantity,
        index: Number(index),
    }))
        .filter((item) => item.quantity > 0 && item.dessert !== undefined);
    const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + item.dessert.price * item.quantity, 0);
    if (cartItems.length === 0) {
        return `
      <div class="cart-container">
        <h2 class="cart-title">Your Cart (0)</h2>
        <div class="empty-cart">
          <img 
            src="/src/assets/images/illustration-empty-cart.svg" 
            alt="Empty cart" 
            class="empty-cart-image"
          />
          <p class="empty-cart-text">Your added items will appear here</p>
        </div>
      </div>
    `;
    }
    return `
    <div class="cart-container">
      <h2 class="cart-title">Your Cart (${totalItems})</h2>
      <div class="cart-items">
        ${cartItems
        .map((item) => `
          <div class="cart-item">
            <div class="cart-item-info">
              <span class="cart-item-name">${item.dessert.name}</span>
              <span class="cart-item-details">
                ${item.quantity}x @ $${item.dessert.price.toFixed(2)} 
                <span class="cart-item-total">$${(item.dessert.price * item.quantity).toFixed(2)}</span>
              </span>
            </div>
            <button 
              class="remove-item-btn" 
              data-index="${item.index}"
              aria-label="Remove ${item.dessert.name}"
            >
              <img 
                src="/src/assets/images/icon-remove-item.svg" 
                alt="Remove" 
                class="remove-icon"
              />
            </button>
          </div>
        `)
        .join("")}
      </div>
      <div class="cart-footer">
        <div class="cart-total">
          <span class="total-label">Order Total</span>
          <span class="total-amount">$${totalPrice.toFixed(2)}</span>
        </div>
        <div class="carbon-neutral">
          <img 
            src="/src/assets/images/icon-carbon-neutral.svg" 
            alt="Carbon neutral" 
            class="carbon-icon"
          />
          <span>This is a carbon-neutral delivery.</span>
        </div>
        <button class="btn-confirm-order" ${totalItems === 0 ? "disabled" : ""}>
          Confirm Order
        </button>
      </div>
    </div>
  `;
}
//# sourceMappingURL=Cart.js.map