
import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOrderItemDto {
    @IsString()
    @IsNotEmpty()
    productId: string;

    @IsNumber()
    @IsNotEmpty()
    cantidad: number;
}

export class CreateOrderDto {
    @IsString()
    @IsNotEmpty()
    clientId: string;

    @IsString()
    @IsNotEmpty()
    merchantId: string;

    @IsOptional()
    @IsString()
    promotionId?: string;

    @IsString()
    @IsNotEmpty()
    direccionEntrega: string;

    @IsNumber()
    @IsNotEmpty()
    entregaLat: number;

    @IsNumber()
    @IsNotEmpty()
    entregaLng: number;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateOrderItemDto)
    items: CreateOrderItemDto[];
}
