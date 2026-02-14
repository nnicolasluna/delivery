"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderItem = void 0;
class OrderItem {
    id;
    orderId;
    productId;
    cantidad;
    precioUnitario;
    order;
    constructor(id, orderId, productId, cantidad, precioUnitario) {
        this.id = id;
        this.orderId = orderId;
        this.productId = productId;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
    }
}
exports.OrderItem = OrderItem;
//# sourceMappingURL=order-item.entity.js.map