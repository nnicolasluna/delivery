
import { ProductCategory } from '../entities/product-category.entity';

export interface ProductCategoryRepository {
    create(category: ProductCategory): Promise<ProductCategory>;
    findAll(): Promise<ProductCategory[]>;
    findById(id: string): Promise<ProductCategory | null>;
    findByMerchantId(merchantId: string): Promise<ProductCategory[]>;
    update(id: string, category: Partial<ProductCategory>): Promise<ProductCategory>;
    delete(id: string): Promise<void>;
}
