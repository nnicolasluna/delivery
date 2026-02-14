
import { IsNumber, IsObject, IsOptional, IsString } from 'class-validator';

export class UpdateMerchantDto {
    @IsOptional()
    @IsString()
    nombre?: string;

    @IsOptional()
    @IsString()
    categoria?: string;

    @IsOptional()
    @IsString()
    direccion?: string;

    @IsOptional()
    @IsNumber()
    ubicacionLat?: number;

    @IsOptional()
    @IsNumber()
    lngActual?: number;

    @IsOptional()
    @IsNumber()
    rating?: number;

    @IsOptional()
    @IsObject()
    configHorarios?: any;
}
