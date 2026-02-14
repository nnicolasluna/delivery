import { Order } from './order.entity';
export declare class OrderItem {
    id: string;
    orderId: string;
    productId: string;
    cantidad: number;
    precioUnitario: number;
    order?: Order;
    constructor(id: string, orderId: string, productId: string, cantidad: number, precioUnitario: number);
}
