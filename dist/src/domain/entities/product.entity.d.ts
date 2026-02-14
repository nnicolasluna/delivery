export declare class Product {
    id: string;
    merchantId: string;
    nombre: string;
    descripcion: string;
    precio: number;
    imagenUrl: string | null;
    estaDisponible: boolean;
    createdAt: Date;
    constructor(id: string, merchantId: string, nombre: string, descripcion: string, precio: number, estaDisponible: boolean, createdAt: Date, imagenUrl?: string | null);
}
