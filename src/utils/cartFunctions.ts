import type { CartItem } from "../types/Cart.js";
import type { Dessert } from "../types/Dessert.js";

export function addToCart(
  cart: CartItem[],
  dessert: Dessert,
  quantity: number
): CartItem[] {
  if (quantity <= 0) return cart;
  const existing = cart.find((item) => item.dessert.id === dessert.id);
  if (existing) {
    return cart.map((item) =>
      item.dessert.id === dessert.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  }
  return [...cart, { dessert, quantity, addedAt: new Date() }];
}

export function removeFromCart(cart: CartItem[], dessertId: string): CartItem[] {
  return cart.filter((item) => item.dessert.id !== dessertId);
}

export function updateQuantity(
  cart: CartItem[],
  dessertId: string,
  newQuantity: number
): CartItem[] {
  if (newQuantity <= 0) return removeFromCart(cart, dessertId);
  return cart.map((item) =>
    item.dessert.id === dessertId ? { ...item, quantity: newQuantity } : item
  );
}

export function incrementQuantity(
  cart: CartItem[],
  dessertId: string
): CartItem[] {
  return cart.map((item) =>
    item.dessert.id === dessertId
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );
}

export function decrementQuantity(
  cart: CartItem[],
  dessertId: string
): CartItem[] {
  return cart
    .map((item) =>
      item.dessert.id === dessertId
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function calculateTotal(cart: CartItem[]) {
  const TAX_RATE = 0.08;
  const subtotal = cart.reduce(
    (sum, item) => sum + item.dessert.price * item.quantity,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const round = (n: number) => Math.round(n * 100) / 100;
  return { subtotal: round(subtotal), tax: round(tax), total: round(total) };
}
