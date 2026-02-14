
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateProductDto {
    @IsOptional()
    @IsString()
    nombre?: string;

    @IsOptional()
    @IsString()
    descripcion?: string;

    @IsOptional()
    @IsNumber()
    precio?: number;

    @IsOptional()
    @IsString()
    imagenUrl?: string;

    @IsOptional()
    @IsBoolean()
    estaDisponible?: boolean;
}
