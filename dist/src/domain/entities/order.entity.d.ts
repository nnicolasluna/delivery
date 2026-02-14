import { OrderItem } from './order-item.entity';
import { OrderStatusHistory } from './order-status-history.entity';
export declare class Order {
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
    constructor(id: string, clientId: string, merchantId: string, status: string, subtotal: number, costoEnvio: number, montoDescuento: number, total: number, direccionEntrega: string, entregaLat: number, entregaLng: number, createdAt: Date, updatedAt: Date, courierId?: string, promotionId?: string, items?: OrderItem[], statusHistory?: OrderStatusHistory[]);
}
