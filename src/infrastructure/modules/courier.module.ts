
import { Module } from '@nestjs/common';
import { CourierController } from '../controllers/courier.controller';
import { CourierService } from '../../application/use-cases/courier.service';
import { PrismaCourierRepository } from '../persistence/prisma/repositories/prisma-courier.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';

@Module({
    controllers: [CourierController],
    providers: [
        CourierService,
        PrismaService,
        {
            provide: 'CourierRepository',
            useClass: PrismaCourierRepository,
        },
    ],
})
export class CourierModule { }
