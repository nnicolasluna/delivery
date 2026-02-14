
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { MerchantRepository } from '../../../../domain/repositories/merchant.repository';
import { Merchant } from '../../../../domain/entities/merchant.entity';

@Injectable()
export class PrismaMerchantRepository implements MerchantRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(merchant: Merchant): Promise<Merchant> {
        const created = await this.prisma.merchant.create({
            data: {
                id: merchant.id,
                adminUserId: merchant.adminUserId,
                nombre: merchant.nombre,
                categoria: merchant.categoria,
                direccion: merchant.direccion,
                ubicacionLat: merchant.ubicacionLat,
                ubicacionLng: merchant.ubicacionLng,
                rating: merchant.rating,
                configHorarios: merchant.configHorarios,
                createdAt: merchant.createdAt,
            },
        });
        return new Merchant(
            created.id,
            created.adminUserId,
            created.nombre,
            created.categoria,
            created.direccion,
            created.ubicacionLat,
            created.ubicacionLng,
            created.rating,
            created.createdAt,
            created.configHorarios,
        );
    }

    async findAll(): Promise<Merchant[]> {
        const merchants = await this.prisma.merchant.findMany();
        return merchants.map(
            (m) => new Merchant(
                m.id,
                m.adminUserId,
                m.nombre,
                m.categoria,
                m.direccion,
                m.ubicacionLat,
                m.ubicacionLng,
                m.rating,
                m.createdAt,
                m.configHorarios,
            ),
        );
    }

    async findById(id: string): Promise<Merchant | null> {
        const merchant = await this.prisma.merchant.findUnique({ where: { id } });
        if (!merchant) return null;
        return new Merchant(
            merchant.id,
            merchant.adminUserId,
            merchant.nombre,
            merchant.categoria,
            merchant.direccion,
            merchant.ubicacionLat,
            merchant.ubicacionLng,
            merchant.rating,
            merchant.createdAt,
            merchant.configHorarios,
        );
    }

    async findByCategory(categoria: string): Promise<Merchant[]> {
        const merchants = await this.prisma.merchant.findMany({
            where: { categoria },
        });
        return merchants.map(
            (m) => new Merchant(
                m.id,
                m.adminUserId,
                m.nombre,
                m.categoria,
                m.direccion,
                m.ubicacionLat,
                m.ubicacionLng,
                m.rating,
                m.createdAt,
                m.configHorarios,
            ),
        );
    }

    async findByAdminUserId(adminUserId: string): Promise<Merchant[]> {
        const merchants = await this.prisma.merchant.findMany({
            where: { adminUserId },
        });
        return merchants.map(
            (m) => new Merchant(
                m.id,
                m.adminUserId,
                m.nombre,
                m.categoria,
                m.direccion,
                m.ubicacionLat,
                m.ubicacionLng,
                m.rating,
                m.createdAt,
                m.configHorarios,
            ),
        );
    }

    async update(id: string, merchant: Partial<Merchant>): Promise<Merchant> {
        const updated = await this.prisma.merchant.update({
            where: { id },
            data: {
                nombre: merchant.nombre,
                categoria: merchant.categoria,
                direccion: merchant.direccion,
                ubicacionLat: merchant.ubicacionLat,
                ubicacionLng: merchant.ubicacionLng,
                rating: merchant.rating,
                configHorarios: merchant.configHorarios,
            },
        });
        return new Merchant(
            updated.id,
            updated.adminUserId,
            updated.nombre,
            updated.categoria,
            updated.direccion,
            updated.ubicacionLat,
            updated.ubicacionLng,
            updated.rating,
            updated.createdAt,
            updated.configHorarios,
        );
    }

    async delete(id: string): Promise<void> {
        await this.prisma.merchant.delete({ where: { id } });
    }
}
