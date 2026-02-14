
import { Product } from '../entities/product.entity';

export interface ProductRepository {
    create(product: Product): Promise<Product>;
    findAll(): Promise<Product[]>;
    findById(id: string): Promise<Product | null>;
    findByMerchantId(merchantId: string): Promise<Product[]>;
    findAvailableByMerchantId(merchantId: string): Promise<Product[]>;
    update(id: string, product: Partial<Product>): Promise<Product>;
    delete(id: string): Promise<void>;
}
