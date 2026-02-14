
import { Module } from '@nestjs/common';
import { ProductController } from '../controllers/product.controller';
import { ProductService } from '../../application/use-cases/product.service';
import { PrismaProductRepository } from '../persistence/prisma/repositories/prisma-product.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';

@Module({
    controllers: [ProductController],
    providers: [
        ProductService,
        PrismaService,
        {
            provide: 'ProductRepository',
            useClass: PrismaProductRepository,
        },
    ],
})
export class ProductModule { }
