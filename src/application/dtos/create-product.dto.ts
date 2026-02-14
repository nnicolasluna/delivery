
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateProductDto {
    @IsUUID()
    @IsNotEmpty()
    merchantId: string;

    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsString()
    @IsNotEmpty()
    descripcion: string;

    @IsNumber()
    @IsNotEmpty()
    precio: number;

    @IsOptional()
    @IsString()
    imagenUrl?: string;

    @IsOptional()
    @IsBoolean()
    estaDisponible?: boolean;
}
