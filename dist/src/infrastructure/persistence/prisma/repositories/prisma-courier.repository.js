"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaCourierRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const courier_entity_1 = require("../../../../domain/entities/courier.entity");
let PrismaCourierRepository = class PrismaCourierRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(courier) {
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
        return new courier_entity_1.Courier(created.id, created.userId, created.tipoVehiculo, created.placa, created.estaDisponible, created.createdAt, created.latActual, created.lngActual);
    }
    async findAll() {
        const couriers = await this.prisma.courier.findMany();
        return couriers.map((c) => new courier_entity_1.Courier(c.id, c.userId, c.tipoVehiculo, c.placa, c.estaDisponible, c.createdAt, c.latActual, c.lngActual));
    }
    async findById(id) {
        const courier = await this.prisma.courier.findUnique({ where: { id } });
        if (!courier)
            return null;
        return new courier_entity_1.Courier(courier.id, courier.userId, courier.tipoVehiculo, courier.placa, courier.estaDisponible, courier.createdAt, courier.latActual, courier.lngActual);
    }
    async findByUserId(userId) {
        const courier = await this.prisma.courier.findUnique({ where: { userId } });
        if (!courier)
            return null;
        return new courier_entity_1.Courier(courier.id, courier.userId, courier.tipoVehiculo, courier.placa, courier.estaDisponible, courier.createdAt, courier.latActual, courier.lngActual);
    }
    async findAvailable() {
        const couriers = await this.prisma.courier.findMany({
            where: { estaDisponible: true },
        });
        return couriers.map((c) => new courier_entity_1.Courier(c.id, c.userId, c.tipoVehiculo, c.placa, c.estaDisponible, c.createdAt, c.latActual, c.lngActual));
    }
    async updateLocation(id, lat, lng) {
        const updated = await this.prisma.courier.update({
            where: { id },
            data: { latActual: lat, lngActual: lng },
        });
        return new courier_entity_1.Courier(updated.id, updated.userId, updated.tipoVehiculo, updated.placa, updated.estaDisponible, updated.createdAt, updated.latActual, updated.lngActual);
    }
    async updateAvailability(id, available) {
        const updated = await this.prisma.courier.update({
            where: { id },
            data: { estaDisponible: available },
        });
        return new courier_entity_1.Courier(updated.id, updated.userId, updated.tipoVehiculo, updated.placa, updated.estaDisponible, updated.createdAt, updated.latActual, updated.lngActual);
    }
    async update(id, courier) {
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
        return new courier_entity_1.Courier(updated.id, updated.userId, updated.tipoVehiculo, updated.placa, updated.estaDisponible, updated.createdAt, updated.latActual, updated.lngActual);
    }
    async delete(id) {
        await this.prisma.courier.delete({ where: { id } });
    }
};
exports.PrismaCourierRepository = PrismaCourierRepository;
exports.PrismaCourierRepository = PrismaCourierRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaCourierRepository);
//# sourceMappingURL=prisma-courier.repository.js.map