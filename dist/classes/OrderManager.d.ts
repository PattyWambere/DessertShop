import type { CartItem } from "../types/Cart.js";
import type { Order, OrderDetails, OrderStatus } from "../types/Order.js";
export declare class OrderManager {
    private orders;
    private counter;
    private nextId;
    createOrder(items: CartItem[]): OrderDetails;
    confirmOrder(orderId: string): Order;
    updateStatus(orderId: string, status: OrderStatus): Order;
    getOrder(orderId: string): Order | undefined;
    getAllOrders(): Order[];
}
//# sourceMappingURL=OrderManager.d.ts.map