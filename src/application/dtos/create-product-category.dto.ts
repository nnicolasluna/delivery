
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateProductCategoryDto {
    @IsUUID()
    @IsNotEmpty()
    merchantId: string;

    @IsString()
    @IsNotEmpty()
    nombre: string;
}
