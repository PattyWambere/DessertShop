import type { CartItem } from "../types/Cart.js";
import type { Dessert, DessertId } from "../types/Dessert.js";
import type { CartEventCallback } from "../types/CartEvents.js";
export declare class ShoppingCart {
    private items;
    private listeners;
    addItem(dessert: Dessert, quantity?: number): void;
    removeItem(id: DessertId): void;
    updateQuantity(id: DessertId, qty: number): void;
    increment(id: DessertId): void;
    decrement(id: DessertId): void;
    clear(): void;
    getTotal(): {
        subtotal: number;
        tax: number;
        total: number;
    };
    getItemCount(): number;
    getItems(): CartItem[];
    hasItem(id: DessertId): boolean;
    get isEmpty(): boolean;
    subscribe(callback: CartEventCallback): () => boolean;
    private emit;
}
//# sourceMappingURL=ShoppingCart.d.ts.map