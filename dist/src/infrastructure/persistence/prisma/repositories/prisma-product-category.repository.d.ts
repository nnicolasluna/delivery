import { PrismaService } from '../prisma.service';
import { ProductCategoryRepository } from '../../../../domain/repositories/product-category.repository';
import { ProductCategory } from '../../../../domain/entities/product-category.entity';
export declare class PrismaProductCategoryRepository implements ProductCategoryRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(category: ProductCategory): Promise<ProductCategory>;
    findAll(): Promise<ProductCategory[]>;
    findById(id: string): Promise<ProductCategory | null>;
    findByMerchantId(merchantId: string): Promise<ProductCategory[]>;
    update(id: string, category: Partial<ProductCategory>): Promise<ProductCategory>;
    delete(id: string): Promise<void>;
}
