
import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, IsObject } from 'class-validator';

export class CreateMerchantDto {
    @IsUUID()
    @IsNotEmpty()
    adminUserId: string;

    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsString()
    @IsNotEmpty()
    categoria: string;

    @IsString()
    @IsNotEmpty()
    direccion: string;

    @IsNumber()
    @IsNotEmpty()
    ubicacionLat: number;

    @IsNumber()
    @IsNotEmpty()
    ubicacionLng: number;

    @IsOptional()
    @IsNumber()
    rating?: number;

    @IsOptional()
    @IsObject()
    configHorarios?: any;
}
