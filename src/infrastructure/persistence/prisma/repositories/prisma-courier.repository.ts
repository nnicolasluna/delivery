
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CourierRepository } from '../../../../domain/repositories/courier.repository';
import { Courier } from '../../../../domain/entities/courier.entity';

@Injectable()
export class PrismaCourierRepository implements CourierRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(courier: Courier): Promise<Courier> {
        const created = await this.prisma.courier.create({
            data: {
                id: courier.id,
                userId: courier.userId,
                tipoVehiculo: courier.tipoVehiculo,
                placa: courier.placa,
                latActual: courier.latActual,
                lngActual: courier.lngActual,
                estaDisponible: courier.estaDisponible,
                createdAt: courier.createdAt,
            },
        });
        return new Courier(
            created.id,
            created.userId,
            created.tipoVehiculo,
            created.placa,
            created.estaDisponible,
            created.createdAt,
            created.latActual,
            created.lngActual,
        );
    }

    async findAll(): Promise<Courier[]> {
        const couriers = await this.prisma.courier.findMany();
        return couriers.map(
            (c) => new Courier(
                c.id,
                c.userId,
                c.tipoVehiculo,
                c.placa,
                c.estaDisponible,
                c.createdAt,
                c.latActual,
                c.lngActual,
            ),
        );
    }

    async findById(id: string): Promise<Courier | null> {
        const courier = await this.prisma.courier.findUnique({ where: { id } });
        if (!courier) return null;
        return new Courier(
            courier.id,
            courier.userId,
            courier.tipoVehiculo,
            courier.placa,
            courier.estaDisponible,
            courier.createdAt,
            courier.latActual,
            courier.lngActual,
        );
    }

    async findByUserId(userId: string): Promise<Courier | null> {
        const courier = await this.prisma.courier.findUnique({ where: { userId } });
        if (!courier) return null;
        return new Courier(
            courier.id,
            courier.userId,
            courier.tipoVehiculo,
            courier.placa,
            courier.estaDisponible,
            courier.createdAt,
            courier.latActual,
            courier.lngActual,
        );
    }

    async findAvailable(): Promise<Courier[]> {
        const couriers = await this.prisma.courier.findMany({
            where: { estaDisponible: true },
        });
        return couriers.map(
            (c) => new Courier(
                c.id,
                c.userId,
                c.tipoVehiculo,
                c.placa,
                c.estaDisponible,
                c.createdAt,
                c.latActual,
                c.lngActual,
            ),
        );
    }

    async updateLocation(id: string, lat: number, lng: number): Promise<Courier> {
        const updated = await this.prisma.courier.update({
            where: { id },
            data: { latActual: lat, lngActual: lng },
        });
        return new Courier(
            updated.id,
            updated.userId,
            updated.tipoVehiculo,
            updated.placa,
            updated.estaDisponible,
            updated.createdAt,
            updated.latActual,
            updated.lngActual,
        );
    }

    async updateAvailability(id: string, available: boolean): Promise<Courier> {
        const updated = await this.prisma.courier.update({
            where: { id },
            data: { estaDisponible: available },
        });
        return new Courier(
            updated.id,
            updated.userId,
            updated.tipoVehiculo,
            updated.placa,
            updated.estaDisponible,
            updated.createdAt,
            updated.latActual,
            updated.lngActual,
        );
    }

    async update(id: string, courier: Partial<Courier>): Promise<Courier> {
        const updated = await this.prisma.courier.update({
            where: { id },
            data: {
                tipoVehiculo: courier.tipoVehiculo,
                placa: courier.placa,
                latActual: courier.latActual,
                lngActual: courier.lngActual,
                estaDisponible: courier.estaDisponible,
            },
        });
        return new Courier(
            updated.id,
            updated.userId,
            updated.tipoVehiculo,
            updated.placa,
            updated.estaDisponible,
            updated.createdAt,
            updated.latActual,
            updated.lngActual,
        );
    }

    async delete(id: string): Promise<void> {
        await this.prisma.courier.delete({ where: { id } });
    }
}
