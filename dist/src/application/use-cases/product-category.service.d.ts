import { ProductCategory } from '../../domain/entities/product-category.entity';
import { ProductCategoryRepository } from '../../domain/repositories/product-category.repository';
import { CreateProductCategoryDto } from '../dtos/create-product-category.dto';
import { UpdateProductCategoryDto } from '../dtos/update-product-category.dto';
export declare class ProductCategoryService {
    private readonly productCategoryRepository;
    constructor(productCategoryRepository: ProductCategoryRepository);
    create(createProductCategoryDto: CreateProductCategoryDto): Promise<ProductCategory>;
    findAll(): Promise<ProductCategory[]>;
    findById(id: string): Promise<ProductCategory | null>;
    findByMerchantId(merchantId: string): Promise<ProductCategory[]>;
    update(id: string, updateProductCategoryDto: UpdateProductCategoryDto): Promise<ProductCategory>;
    delete(id: string): Promise<void>;
}
