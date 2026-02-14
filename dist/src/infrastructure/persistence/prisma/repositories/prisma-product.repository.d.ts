import { PrismaService } from '../prisma.service';
import { ProductRepository } from '../../../../domain/repositories/product.repository';
import { Product } from '../../../../domain/entities/product.entity';
export declare class PrismaProductRepository implements ProductRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(product: Product): Promise<Product>;
    findAll(): Promise<Product[]>;
    findById(id: string): Promise<Product | null>;
    findByMerchantId(merchantId: string): Promise<Product[]>;
    findAvailableByMerchantId(merchantId: string): Promise<Product[]>;
    update(id: string, product: Partial<Product>): Promise<Product>;
    delete(id: string): Promise<void>;
}
