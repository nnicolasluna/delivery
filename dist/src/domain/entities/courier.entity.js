"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Courier = void 0;
class Courier {
    id;
    userId;
    tipoVehiculo;
    placa;
    latActual;
    lngActual;
    estaDisponible;
    createdAt;
    constructor(id, userId, tipoVehiculo, placa, estaDisponible, createdAt, latActual, lngActual) {
        this.id = id;
        this.userId = userId;
        this.tipoVehiculo = tipoVehiculo;
        this.placa = placa;
        this.latActual = latActual ?? null;
        this.lngActual = lngActual ?? null;
        this.estaDisponible = estaDisponible;
        this.createdAt = createdAt;
    }
}
exports.Courier = Courier;
//# sourceMappingURL=courier.entity.js.map