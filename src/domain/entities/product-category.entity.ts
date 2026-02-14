
export class ProductCategory {
    id: string;
    merchantId: string;
    nombre: string;
    createdAt: Date;

    constructor(
        id: string,
        merchantId: string,
        nombre: string,
        createdAt: Date,
    ) {
        this.id = id;
        this.merchantId = merchantId;
        this.nombre = nombre;
        this.createdAt = createdAt;
    }
}
