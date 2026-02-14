import { PrismaService } from '../prisma.service';
import { MerchantRepository } from '../../../../domain/repositories/merchant.repository';
import { Merchant } from '../../../../domain/entities/merchant.entity';
export declare class PrismaMerchantRepository implements MerchantRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(merchant: Merchant): Promise<Merchant>;
    findAll(): Promise<Merchant[]>;
    findById(id: string): Promise<Merchant | null>;
    findByCategory(categoria: string): Promise<Merchant[]>;
    findByAdminUserId(adminUserId: string): Promise<Merchant[]>;
    update(id: string, merchant: Partial<Merchant>): Promise<Merchant>;
    delete(id: string): Promise<void>;
}
