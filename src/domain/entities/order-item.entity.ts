
import { Order } from './order.entity';
import { Product } from './product.entity'; // Assuming Product entity exists, otherwise need to check or mock

export class OrderItem {
    id: string;
    orderId: string;
    productId: string;
    cantidad: number;
    precioUnitario: number; // Decimal in DB, number in JS/TS usually fine for now, or Decimal from decimal.js if strict

    order?: Order;
    // product?: Product;

    constructor(
        id: string,
        orderId: string,
        productId: string,
        cantidad: number,
        precioUnitario: number,
    ) {
        this.id = id;
        this.orderId = orderId;
        this.productId = productId;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
    }
}
