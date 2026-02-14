
export class Courier {
    id: string;
    userId: string;
    tipoVehiculo: string;
    placa: string;
    latActual: number | null;
    lngActual: number | null;
    estaDisponible: boolean;
    createdAt: Date;

    constructor(
        id: string,
        userId: string,
        tipoVehiculo: string,
        placa: string,
        estaDisponible: boolean,
        createdAt: Date,
        latActual?: number | null,
        lngActual?: number | null,
    ) {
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
