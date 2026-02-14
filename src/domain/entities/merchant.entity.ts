
export class Merchant {
    id: string;
    adminUserId: string;
    nombre: string;
    categoria: string;
    direccion: string;
    ubicacionLat: number;
    ubicacionLng: number;
    rating: number;
    configHorarios: any | null;
    createdAt: Date;

    constructor(
        id: string,
        adminUserId: string,
        nombre: string,
        categoria: string,
        direccion: string,
        ubicacionLat: number,
        ubicacionLng: number,
        rating: number,
        createdAt: Date,
        configHorarios?: any | null,
    ) {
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
