export declare class Courier {
    id: string;
    userId: string;
    tipoVehiculo: string;
    placa: string;
    latActual: number | null;
    lngActual: number | null;
    estaDisponible: boolean;
    createdAt: Date;
    constructor(id: string, userId: string, tipoVehiculo: string, placa: string, estaDisponible: boolean, createdAt: Date, latActual?: number | null, lngActual?: number | null);
}
