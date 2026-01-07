export function addToCart(cart, dessert, quantity) {
    if (quantity <= 0)
        return cart;
    const existing = cart.find((item) => item.dessert.id === dessert.id);
    if (existing) {
        return cart.map((item) => item.dessert.id === dessert.id
            ? { ...item, quantity: item.quantity + quantity }
            : item);
    }
    return [...cart, { dessert, quantity, addedAt: new Date() }];
}
export function removeFromCart(cart, dessertId) {
    return cart.filter((item) => item.dessert.id !== dessertId);
}
export function updateQuantity(cart, dessertId, newQuantity) {
    if (newQuantity <= 0)
        return removeFromCart(cart, dessertId);
    return cart.map((item) => item.dessert.id === dessertId ? { ...item, quantity: newQuantity } : item);
}
export function incrementQuantity(cart, dessertId) {
    return cart.map((item) => item.dessert.id === dessertId
        ? { ...item, quantity: item.quantity + 1 }
        : item);
}
export function decrementQuantity(cart, dessertId) {
    return cart
        .map((item) => item.dessert.id === dessertId
        ? { ...item, quantity: item.quantity - 1 }
        : item)
        .filter((item) => item.quantity > 0);
}
export function calculateTotal(cart) {
    const TAX_RATE = 0.08;
    const subtotal = cart.reduce((sum, item) => sum + item.dessert.price * item.quantity, 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;
    const round = (n) => Math.round(n * 100) / 100;
    return { subtotal: round(subtotal), tax: round(tax), total: round(total) };
}
//# sourceMappingURL=cartFunctions.js.map