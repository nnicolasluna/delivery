"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Profile = void 0;
class Profile {
    id;
    userId;
    nombre;
    apellido;
    telefono;
    direccionPrincipal;
    createdAt;
    constructor(id, userId, nombre, apellido, telefono, direccionPrincipal, createdAt) {
        this.id = id;
        this.userId = userId;
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.direccionPrincipal = direccionPrincipal;
        this.createdAt = createdAt;
    }
}
exports.Profile = Profile;
//# sourceMappingURL=profile.entity.js.map