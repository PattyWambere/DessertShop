import { calculateTotal } from "../utils/cartFunctions.js";
export class OrderManager {
    constructor() {
        this.orders = new Map();
        this.counter = 0;
    }
    nextId() {
        this.counter += 1;
        return `ORDER-${Date.now()}-${this.counter.toString().padStart(4, "0")}`;
    }
    createOrder(items) {
        if (items.length === 0) {
            throw new Error("Cannot create order from empty cart");
        }
        const { subtotal, tax, total } = calculateTotal(items);
        const orderId = this.nextId();
        const createdAt = new Date();
        const order = {
            orderId,
            items: [...items],
            subtotal,
            tax,
            total,
            status: "pending",
            createdAt,
        };
        this.orders.set(orderId, order);
        return { ...order };
    }
    confirmOrder(orderId) {
        const found = this.orders.get(orderId);
        if (!found)
            throw new Error("Order not found");
        if (found.status !== "pending")
            return found;
        const updated = { ...found, status: "confirmed", confirmedAt: new Date() };
        this.orders.set(orderId, updated);
        return updated;
    }
    updateStatus(orderId, status) {
        const found = this.orders.get(orderId);
        if (!found)
            throw new Error("Order not found");
        const updated = {
            ...found,
            status,
            ...(status === "completed" && !found.completedAt
                ? { completedAt: new Date() }
                : {}),
        };
        this.orders.set(orderId, updated);
        return updated;
    }
    getOrder(orderId) {
        return this.orders.get(orderId);
    }
    getAllOrders() {
        return Array.from(this.orders.values());
    }
}
//# sourceMappingURL=OrderManager.js.map