
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateCourierDto {
    @IsUUID()
    @IsNotEmpty()
    userId: string;

    @IsString()
    @IsNotEmpty()
    tipoVehiculo: string;

    @IsString()
    @IsNotEmpty()
    placa: string;

    @IsOptional()
    @IsNumber()
    latActual?: number;

    @IsOptional()
    @IsNumber()
    lngActual?: number;

    @IsOptional()
    @IsBoolean()
    estaDisponible?: boolean;
}
