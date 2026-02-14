import { Merchant } from '../../domain/entities/merchant.entity';
import { MerchantRepository } from '../../domain/repositories/merchant.repository';
import { CreateMerchantDto } from '../dtos/create-merchant.dto';
import { UpdateMerchantDto } from '../dtos/update-merchant.dto';
export declare class MerchantService {
    private readonly merchantRepository;
    constructor(merchantRepository: MerchantRepository);
    create(createMerchantDto: CreateMerchantDto): Promise<Merchant>;
    findAll(): Promise<Merchant[]>;
    findById(id: string): Promise<Merchant | null>;
    findByCategory(categoria: string): Promise<Merchant[]>;
    findByAdminUserId(adminUserId: string): Promise<Merchant[]>;
    update(id: string, updateMerchantDto: UpdateMerchantDto): Promise<Merchant>;
    delete(id: string): Promise<void>;
}
