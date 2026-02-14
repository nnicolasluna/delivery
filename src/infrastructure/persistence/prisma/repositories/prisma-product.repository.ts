
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ProductRepository } from '../../../../domain/repositories/product.repository';
import { Product } from '../../../../domain/entities/product.entity';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaProductRepository implements ProductRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(product: Product): Promise<Product> {
        const created = await this.prisma.product.create({
            data: {
                id: product.id,
                merchantId: product.merchantId,
                nombre: product.nombre,
                descripcion: product.descripcion,
                precio: new Prisma.Decimal(product.precio),
                imagenUrl: product.imagenUrl,
                estaDisponible: product.estaDisponible,
                createdAt: product.createdAt,
            },
        });
        return new Product(
            created.id,
            created.merchantId,
            created.nombre,
            created.descripcion,
            created.precio.toNumber(),
            created.estaDisponible,
            created.createdAt,
            created.imagenUrl,
        );
    }

    async findAll(): Promise<Product[]> {
        const products = await this.prisma.product.findMany();
        return products.map(
            (p) => new Product(
                p.id,
                p.merchantId,
                p.nombre,
                p.descripcion,
                p.precio.toNumber(),
                p.estaDisponible,
                p.createdAt,
                p.imagenUrl,
            ),
        );
    }

    async findById(id: string): Promise<Product | null> {
        const product = await this.prisma.product.findUnique({ where: { id } });
        if (!product) return null;
        return new Product(
            product.id,
            product.merchantId,
            product.nombre,
            product.descripcion,
            product.precio.toNumber(),
            product.estaDisponible,
            product.createdAt,
            product.imagenUrl,
        );
    }

    async findByMerchantId(merchantId: string): Promise<Product[]> {
        const products = await this.prisma.product.findMany({
            where: { merchantId },
        });
        return products.map(
            (p) => new Product(
                p.id,
                p.merchantId,
                p.nombre,
                p.descripcion,
                p.precio.toNumber(),
                p.estaDisponible,
                p.createdAt,
                p.imagenUrl,
            ),
        );
    }

    async findAvailableByMerchantId(merchantId: string): Promise<Product[]> {
        const products = await this.prisma.product.findMany({
            where: {
                merchantId,
                estaDisponible: true,
            },
        });
        return products.map(
            (p) => new Product(
                p.id,
                p.merchantId,
                p.nombre,
                p.descripcion,
                p.precio.toNumber(),
                p.estaDisponible,
                p.createdAt,
                p.imagenUrl,
            ),
        );
    }

    async update(id: string, product: Partial<Product>): Promise<Product> {
        const updated = await this.prisma.product.update({
            where: { id },
            data: {
                nombre: product.nombre,
                descripcion: product.descripcion,
                precio: product.precio !== undefined ? new Prisma.Decimal(product.precio) : undefined,
                imagenUrl: product.imagenUrl,
                estaDisponible: product.estaDisponible,
            },
        });
        return new Product(
            updated.id,
            updated.merchantId,
            updated.nombre,
            updated.descripcion,
            updated.precio.toNumber(),
            updated.estaDisponible,
            updated.createdAt,
            updated.imagenUrl,
        );
    }

    async delete(id: string): Promise<void> {
        await this.prisma.product.delete({ where: { id } });
    }
}
