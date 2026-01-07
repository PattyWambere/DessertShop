import type { CartItem } from "./Cart.js";
export type OrderStatus = "pending" | "confirmed" | "preparing" | "ready" | "completed" | "cancelled";
export interface OrderDetails {
    orderId: string;
    items: CartItem[];
    subtotal: number;
    tax: number;
    total: number;
    status: OrderStatus;
    createdAt: Date;
    confirmedAt?: Date;
}
export interface Order extends OrderDetails {
    completedAt?: Date;
}
//# sourceMappingURL=Order.d.ts.map