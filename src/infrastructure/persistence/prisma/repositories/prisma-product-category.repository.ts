
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ProductCategoryRepository } from '../../../../domain/repositories/product-category.repository';
import { ProductCategory } from '../../../../domain/entities/product-category.entity';

@Injectable()
export class PrismaProductCategoryRepository implements ProductCategoryRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(category: ProductCategory): Promise<ProductCategory> {
        const created = await this.prisma.productCategory.create({
            data: {
                id: category.id,
                merchantId: category.merchantId,
                nombre: category.nombre,
                createdAt: category.createdAt,
            },
        });
        return new ProductCategory(
            created.id,
            created.merchantId,
            created.nombre,
            created.createdAt,
        );
    }

    async findAll(): Promise<ProductCategory[]> {
        const categories = await this.prisma.productCategory.findMany();
        return categories.map(
            (c) => new ProductCategory(
                c.id,
                c.merchantId,
                c.nombre,
                c.createdAt,
            ),
        );
    }

    async findById(id: string): Promise<ProductCategory | null> {
        const category = await this.prisma.productCategory.findUnique({ where: { id } });
        if (!category) return null;
        return new ProductCategory(
            category.id,
            category.merchantId,
            category.nombre,
            category.createdAt,
        );
    }

    async findByMerchantId(merchantId: string): Promise<ProductCategory[]> {
        const categories = await this.prisma.productCategory.findMany({
            where: { merchantId },
        });
        return categories.map(
            (c) => new ProductCategory(
                c.id,
                c.merchantId,
                c.nombre,
                c.createdAt,
            ),
        );
    }

    async update(id: string, category: Partial<ProductCategory>): Promise<ProductCategory> {
        const updated = await this.prisma.productCategory.update({
            where: { id },
            data: {
                nombre: category.nombre,
            },
        });
        return new ProductCategory(
            updated.id,
            updated.merchantId,
            updated.nombre,
            updated.createdAt,
        );
    }

    async delete(id: string): Promise<void> {
        await this.prisma.productCategory.delete({ where: { id } });
    }
}
