export declare class Merchant {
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
    constructor(id: string, adminUserId: string, nombre: string, categoria: string, direccion: string, ubicacionLat: number, ubicacionLng: number, rating: number, createdAt: Date, configHorarios?: any | null);
}
