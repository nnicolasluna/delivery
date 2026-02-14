
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateCourierDto {
    @IsOptional()
    @IsString()
    tipoVehiculo?: string;

    @IsOptional()
    @IsString()
    placa?: string;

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
