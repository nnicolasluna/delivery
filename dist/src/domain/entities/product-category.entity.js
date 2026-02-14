"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductCategory = void 0;
class ProductCategory {
    id;
    merchantId;
    nombre;
    createdAt;
    constructor(id, merchantId, nombre, createdAt) {
        this.id = id;
        this.merchantId = merchantId;
        this.nombre = nombre;
        this.createdAt = createdAt;
    }
}
exports.ProductCategory = ProductCategory;
//# sourceMappingURL=product-category.entity.js.map