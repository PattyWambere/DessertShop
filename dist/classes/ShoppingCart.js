import { addToCart, removeFromCart, updateQuantity, incrementQuantity, decrementQuantity, calculateTotal, } from "../utils/cartFunctions.js";
export class ShoppingCart {
    constructor() {
        this.items = new Map();
        this.listeners = new Set();
    }
    addItem(dessert, quantity = 1) {
        const current = Array.from(this.items.values());
        const next = addToCart(current, dessert, quantity);
        this.items = new Map(next.map((item) => [item.dessert.id, item]));
        this.emit({
            type: "item_added",
            timestamp: new Date(),
            item: this.items.get(dessert.id),
        });
    }
    removeItem(id) {
        if (!this.items.has(id))
            return;
        this.items.delete(id);
        this.emit({ type: "item_removed", timestamp: new Date(), dessertId: id });
    }
    updateQuantity(id, qty) {
        const current = Array.from(this.items.values());
        const next = updateQuantity(current, id, qty);
        const before = this.items.get(id)?.quantity ?? 0;
        this.items = new Map(next.map((item) => [item.dessert.id, item]));
        const after = this.items.get(id)?.quantity ?? 0;
        this.emit({
            type: "quantity_updated",
            timestamp: new Date(),
            dessertId: id,
            oldQuantity: before,
            newQuantity: after,
        });
    }
    increment(id) {
        const current = Array.from(this.items.values());
        const next = incrementQuantity(current, id);
        this.items = new Map(next.map((item) => [item.dessert.id, item]));
        this.emit({
            type: "quantity_updated",
            timestamp: new Date(),
            dessertId: id,
            oldQuantity: (this.items.get(id)?.quantity ?? 1) - 1,
            newQuantity: this.items.get(id)?.quantity ?? 0,
        });
    }
    decrement(id) {
        const current = Array.from(this.items.values());
        const next = decrementQuantity(current, id);
        const before = this.items.get(id)?.quantity ?? 0;
        this.items = new Map(next.map((item) => [item.dessert.id, item]));
        const after = this.items.get(id)?.quantity ?? 0;
        this.emit({
            type: "quantity_updated",
            timestamp: new Date(),
            dessertId: id,
            oldQuantity: before,
            newQuantity: after,
        });
    }
    clear() {
        this.items.clear();
        this.emit({ type: "cart_cleared", timestamp: new Date() });
    }
    getTotal() {
        return calculateTotal(Array.from(this.items.values()));
    }
    getItemCount() {
        return Array.from(this.items.values()).reduce((sum, item) => sum + item.quantity, 0);
    }
    getItems() {
        return Array.from(this.items.values());
    }
    hasItem(id) {
        return this.items.has(id);
    }
    get isEmpty() {
        return this.items.size === 0;
    }
    subscribe(callback) {
        this.listeners.add(callback);
        return () => this.listeners.delete(callback);
    }
    emit(event) {
        this.listeners.forEach((cb) => {
            try {
                cb(event);
            }
            catch {
                /* ignore */
            }
        });
    }
}
//# sourceMappingURL=ShoppingCart.js.map