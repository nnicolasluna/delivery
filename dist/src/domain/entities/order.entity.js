"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
class Order {
    id;
    clientId;
    merchantId;
    courierId;
    promotionId;
    status;
    subtotal;
    costoEnvio;
    montoDescuento;
    total;
    direccionEntrega;
    entregaLat;
    entregaLng;
    createdAt;
    updatedAt;
    items;
    statusHistory;
    constructor(id, clientId, merchantId, status, subtotal, costoEnvio, montoDescuento, total, direccionEntrega, entregaLat, entregaLng, createdAt, updatedAt, courierId, promotionId, items, statusHistory) {
        this.id = id;
        this.clientId = clientId;
        this.merchantId = merchantId;
        this.status = status;
        this.subtotal = subtotal;
        this.costoEnvio = costoEnvio;
        this.montoDescuento = montoDescuento;
        this.total = total;
        this.direccionEntrega = direccionEntrega;
        this.entregaLat = entregaLat;
        this.entregaLng = entregaLng;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.courierId = courierId;
        this.promotionId = promotionId;
        this.items = items;
        this.statusHistory = statusHistory;
    }
}
exports.Order = Order;
//# sourceMappingURL=order.entity.js.map