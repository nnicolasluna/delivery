
import { Module } from '@nestjs/common';
import { MerchantController } from '../controllers/merchant.controller';
import { MerchantService } from '../../application/use-cases/merchant.service';
import { PrismaMerchantRepository } from '../persistence/prisma/repositories/prisma-merchant.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';

@Module({
    controllers: [MerchantController],
    providers: [
        MerchantService,
        PrismaService,
        {
            provide: 'MerchantRepository',
            useClass: PrismaMerchantRepository,
        },
    ],
})
export class MerchantModule { }
