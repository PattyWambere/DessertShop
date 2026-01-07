import type { CartItem } from "./Cart.js";
import type { DessertId } from "./Dessert.js";
export type CartEventType = "item_added" | "item_removed" | "quantity_updated" | "cart_cleared";
export interface BaseCartEvent {
    type: CartEventType;
    timestamp: Date;
}
export interface ItemAddedEvent extends BaseCartEvent {
    type: "item_added";
    item: CartItem;
}
export interface ItemRemovedEvent extends BaseCartEvent {
    type: "item_removed";
    dessertId: DessertId;
}
export interface QuantityUpdatedEvent extends BaseCartEvent {
    type: "quantity_updated";
    dessertId: DessertId;
    oldQuantity: number;
    newQuantity: number;
}
export interface CartClearedEvent extends BaseCartEvent {
    type: "cart_cleared";
}
export type CartEvent = ItemAddedEvent | ItemRemovedEvent | QuantityUpdatedEvent | CartClearedEvent;
export type CartEventCallback = (event: CartEvent) => void;
//# sourceMappingURL=CartEvents.d.ts.map