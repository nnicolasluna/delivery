
import { Merchant } from '../entities/merchant.entity';

export interface MerchantRepository {
    create(merchant: Merchant): Promise<Merchant>;
    findAll(): Promise<Merchant[]>;
    findById(id: string): Promise<Merchant | null>;
    findByCategory(categoria: string): Promise<Merchant[]>;
    findByAdminUserId(adminUserId: string): Promise<Merchant[]>;
    update(id: string, merchant: Partial<Merchant>): Promise<Merchant>;
    delete(id: string): Promise<void>;
}
