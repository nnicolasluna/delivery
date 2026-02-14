import { MerchantService } from '../../application/use-cases/merchant.service';
import { CreateMerchantDto } from '../../application/dtos/create-merchant.dto';
import { UpdateMerchantDto } from '../../application/dtos/update-merchant.dto';
import { Merchant } from '../../domain/entities/merchant.entity';
export declare class MerchantController {
    private readonly merchantService;
    constructor(merchantService: MerchantService);
    create(createMerchantDto: CreateMerchantDto): Promise<Merchant>;
    findAll(categoria?: string): Promise<Merchant[]>;
    findById(id: string): Promise<Merchant | null>;
    findByAdminUserId(adminUserId: string): Promise<Merchant[]>;
    update(id: string, updateMerchantDto: UpdateMerchantDto): Promise<Merchant>;
    delete(id: string): Promise<void>;
}
