
export class Product {
    id: string;
    merchantId: string;
    nombre: string;
    descripcion: string;
    precio: number;
    imagenUrl: string | null;
    estaDisponible: boolean;
    createdAt: Date;

    constructor(
        id: string,
        merchantId: string,
        nombre: string,
        descripcion: string,
        precio: number,
        estaDisponible: boolean,
        createdAt: Date,
        imagenUrl?: string | null,
    ) {
        this.id = id;
        this.merchantId = merchantId;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.imagenUrl = imagenUrl ?? null;
        this.estaDisponible = estaDisponible;
        this.createdAt = createdAt;
    }
}
