"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Merchant = void 0;
class Merchant {
    id;
    adminUserId;
    nombre;
    categoria;
    direccion;
    ubicacionLat;
    ubicacionLng;
    rating;
    configHorarios;
    createdAt;
    constructor(id, adminUserId, nombre, categoria, direccion, ubicacionLat, ubicacionLng, rating, createdAt, configHorarios) {
        this.id = id;
        this.adminUserId = adminUserId;
        this.nombre = nombre;
        this.categoria = categoria;
        this.direccion = direccion;
        this.ubicacionLat = ubicacionLat;
        this.ubicacionLng = ubicacionLng;
        this.rating = rating;
        this.configHorarios = configHorarios ?? null;
        this.createdAt = createdAt;
    }
}
exports.Merchant = Merchant;
//# sourceMappingURL=merchant.entity.js.map