
import { Module } from '@nestjs/common';
import { OrderController } from '../controllers/order.controller';
import { OrderService } from '../../application/use-cases/order.service';
import { PrismaOrderRepository } from '../repositories/prisma-order.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';

@Module({
    controllers: [OrderController],
    providers: [
        OrderService,
        PrismaService,
        {
            provide: 'IOrderRepository',
            useClass: PrismaOrderRepository,
        },
    ],
    exports: [OrderService],
})
export class OrderModule { }
