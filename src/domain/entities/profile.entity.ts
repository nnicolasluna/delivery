
export class Profile {
    id: string;
    userId: string;
    nombre: string;
    apellido: string;
    telefono: string;
    direccionPrincipal: string;
    createdAt: Date;

    constructor(
        id: string,
        userId: string,
        nombre: string,
        apellido: string,
        telefono: string,
        direccionPrincipal: string,
        createdAt: Date,
    ) {
        this.id = id;
        this.userId = userId;
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.direccionPrincipal = direccionPrincipal;
        this.createdAt = createdAt;
    }
}
