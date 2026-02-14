"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    id;
    merchantId;
    nombre;
    descripcion;
    precio;
    imagenUrl;
    estaDisponible;
    createdAt;
    constructor(id, merchantId, nombre, descripcion, precio, estaDisponible, createdAt, imagenUrl) {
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
exports.Product = Product;
//# sourceMappingURL=product.entity.js.map