
import { OrderItem } from './order-item.entity';
import { OrderStatusHistory } from './order-status-history.entity';

export class Order {
    id: string;
    clientId: string;
    merchantId: string;
    courierId?: string;
    promotionId?: string;
    status: string;

    subtotal: number;
    costoEnvio: number;
    montoDescuento: number;
    total: number;

    direccionEntrega: string;
    entregaLat: number;
    entregaLng: number;

    createdAt: Date;
    updatedAt: Date;

    items?: OrderItem[];
    statusHistory?: OrderStatusHistory[];

    constructor(
        id: string,
        clientId: string,
        merchantId: string,
        status: string,
        subtotal: number,
        costoEnvio: number,
        montoDescuento: number,
        total: number,
        direccionEntrega: string,
        entregaLat: number,
        entregaLng: number,
        createdAt: Date,
        updatedAt: Date,
        courierId?: string,
        promotionId?: string,
        items?: OrderItem[],
        statusHistory?: OrderStatusHistory[],
    ) {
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
