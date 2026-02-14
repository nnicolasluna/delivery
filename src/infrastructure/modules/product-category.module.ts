
import { Module } from '@nestjs/common';
import { ProductCategoryController } from '../controllers/product-category.controller';
import { ProductCategoryService } from '../../application/use-cases/product-category.service';
import { PrismaProductCategoryRepository } from '../persistence/prisma/repositories/prisma-product-category.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';

@Module({
    controllers: [ProductCategoryController],
    providers: [
        ProductCategoryService,
        PrismaService,
        {
            provide: 'ProductCategoryRepository',
            useClass: PrismaProductCategoryRepository,
        },
    ],
})
export class ProductCategoryModule { }
