"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderStatusHistory = void 0;
class OrderStatusHistory {
    id;
    orderId;
    statusAnterior;
    statusNuevo;
    fecha;
    order;
    constructor(id, orderId, statusNuevo, fecha, statusAnterior) {
        this.id = id;
        this.orderId = orderId;
        this.statusNuevo = statusNuevo;
        this.fecha = fecha;
        this.statusAnterior = statusAnterior;
    }
}
exports.OrderStatusHistory = OrderStatusHistory;
//# sourceMappingURL=order-status-history.entity.js.map