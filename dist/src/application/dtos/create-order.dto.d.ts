export declare class CreateOrderItemDto {
    productId: string;
    cantidad: number;
}
export declare class CreateOrderDto {
    clientId: string;
    merchantId: string;
    promotionId?: string;
    direccionEntrega: string;
    entregaLat: number;
    entregaLng: number;
    items: CreateOrderItemDto[];
}
