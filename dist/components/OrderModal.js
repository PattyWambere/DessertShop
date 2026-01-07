export function renderOrderModal(desserts, cart) {
    const cartItems = Object.entries(cart)
        .map(([index, quantity]) => ({
        dessert: desserts[Number(index)],
        quantity,
        index: Number(index),
    }))
        .filter((item) => item.quantity > 0 && item.dessert !== undefined);
    const totalPrice = cartItems.reduce((sum, item) => sum + item.dessert.price * item.quantity, 0);
    // Get thumbnail images (fallback to desktop if thumbnail doesn't exist)
    const getThumbnail = (imagePath) => {
        return imagePath.replace("-desktop.jpg", "-thumbnail.jpg");
    };
    return `
    <div class="modal-header">
      <div class="success-icon">
        <img 
          src="/src/assets/images/icon-order-confirmed.svg" 
          alt="Order confirmed" 
          class="success-checkmark"
        />
      </div>
      <h2>Order Confirmed</h2>
      <p class="modal-subtitle">We hope you enjoy your food!</p>
    </div>
    
    <div class="order-summary">
      ${cartItems
        .map((item) => `
        <div class="order-item">
          <img 
            src="${getThumbnail(item.dessert.image)}" 
            alt="${item.dessert.name}" 
            class="order-item-thumbnail"
          />
          <div class="order-item-details">
            <span class="order-item-name">${item.dessert.name}</span>
            <span class="order-item-quantity">
              <span class="qty-number">${item.quantity}x</span> 
              @ $${item.dessert.price.toFixed(2)}
            </span>
          </div>
          <span class="order-item-price">$${(item.dessert.price * item.quantity).toFixed(2)}</span>
        </div>
      `)
        .join("")}
      
      <div class="order-total-row">
        <span class="order-total-label">Order Total</span>
        <span class="order-total-amount">$${totalPrice.toFixed(2)}</span>
      </div>
    </div>
    
    <div class="modal-footer">
      <button id="start-new-order" class="btn-primary">Start New Order</button>
    </div>
  `;
}
//# sourceMappingURL=OrderModal.js.map