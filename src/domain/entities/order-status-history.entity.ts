
import { Order } from './order.entity';

export class OrderStatusHistory {
    id: string;
    orderId: string;
    statusAnterior?: string;
    statusNuevo: string;
    fecha: Date;

    order?: Order;

    constructor(
        id: string,
        orderId: string,
        statusNuevo: string,
        fecha: Date,
        statusAnterior?: string,
    ) {
        this.id = id;
        this.orderId = orderId;
        this.statusNuevo = statusNuevo;
        this.fecha = fecha;
        this.statusAnterior = statusAnterior;
    }
}
