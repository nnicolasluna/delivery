import { Order } from './order.entity';
export declare class OrderStatusHistory {
    id: string;
    orderId: string;
    statusAnterior?: string;
    statusNuevo: string;
    fecha: Date;
    order?: Order;
    constructor(id: string, orderId: string, statusNuevo: string, fecha: Date, statusAnterior?: string);
}
