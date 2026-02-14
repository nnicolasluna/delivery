
import { IsOptional, IsString } from 'class-validator';

export class UpdateProductCategoryDto {
    @IsOptional()
    @IsString()
    nombre?: string;
}
