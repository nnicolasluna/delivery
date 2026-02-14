import { ProductCategoryService } from '../../application/use-cases/product-category.service';
import { CreateProductCategoryDto } from '../../application/dtos/create-product-category.dto';
import { UpdateProductCategoryDto } from '../../application/dtos/update-product-category.dto';
import { ProductCategory } from '../../domain/entities/product-category.entity';
export declare class ProductCategoryController {
    private readonly productCategoryService;
    constructor(productCategoryService: ProductCategoryService);
    create(createProductCategoryDto: CreateProductCategoryDto): Promise<ProductCategory>;
    findAll(merchantId?: string): Promise<ProductCategory[]>;
    findById(id: string): Promise<ProductCategory | null>;
    update(id: string, updateProductCategoryDto: UpdateProductCategoryDto): Promise<ProductCategory>;
    delete(id: string): Promise<void>;
}
