import type { CartItem } from "../types/Cart.js";
import type { Dessert } from "../types/Dessert.js";
export declare function addToCart(cart: CartItem[], dessert: Dessert, quantity: number): CartItem[];
export declare function removeFromCart(cart: CartItem[], dessertId: string): CartItem[];
export declare function updateQuantity(cart: CartItem[], dessertId: string, newQuantity: number): CartItem[];
export declare function incrementQuantity(cart: CartItem[], dessertId: string): CartItem[];
export declare function decrementQuantity(cart: CartItem[], dessertId: string): CartItem[];
export declare function calculateTotal(cart: CartItem[]): {
    subtotal: number;
    tax: number;
    total: number;
};
//# sourceMappingURL=cartFunctions.d.ts.map