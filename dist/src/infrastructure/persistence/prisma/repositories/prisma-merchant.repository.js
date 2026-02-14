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
exports.PrismaMerchantRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const merchant_entity_1 = require("../../../../domain/entities/merchant.entity");
let PrismaMerchantRepository = class PrismaMerchantRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(merchant) {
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
        return new merchant_entity_1.Merchant(created.id, created.adminUserId, created.nombre, created.categoria, created.direccion, created.ubicacionLat, created.ubicacionLng, created.rating, created.createdAt, created.configHorarios);
    }
    async findAll() {
        const merchants = await this.prisma.merchant.findMany();
        return merchants.map((m) => new merchant_entity_1.Merchant(m.id, m.adminUserId, m.nombre, m.categoria, m.direccion, m.ubicacionLat, m.ubicacionLng, m.rating, m.createdAt, m.configHorarios));
    }
    async findById(id) {
        const merchant = await this.prisma.merchant.findUnique({ where: { id } });
        if (!merchant)
            return null;
        return new merchant_entity_1.Merchant(merchant.id, merchant.adminUserId, merchant.nombre, merchant.categoria, merchant.direccion, merchant.ubicacionLat, merchant.ubicacionLng, merchant.rating, merchant.createdAt, merchant.configHorarios);
    }
    async findByCategory(categoria) {
        const merchants = await this.prisma.merchant.findMany({
            where: { categoria },
        });
        return merchants.map((m) => new merchant_entity_1.Merchant(m.id, m.adminUserId, m.nombre, m.categoria, m.direccion, m.ubicacionLat, m.ubicacionLng, m.rating, m.createdAt, m.configHorarios));
    }
    async findByAdminUserId(adminUserId) {
        const merchants = await this.prisma.merchant.findMany({
            where: { adminUserId },
        });
        return merchants.map((m) => new merchant_entity_1.Merchant(m.id, m.adminUserId, m.nombre, m.categoria, m.direccion, m.ubicacionLat, m.ubicacionLng, m.rating, m.createdAt, m.configHorarios));
    }
    async update(id, merchant) {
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
        return new merchant_entity_1.Merchant(updated.id, updated.adminUserId, updated.nombre, updated.categoria, updated.direccion, updated.ubicacionLat, updated.ubicacionLng, updated.rating, updated.createdAt, updated.configHorarios);
    }
    async delete(id) {
        await this.prisma.merchant.delete({ where: { id } });
    }
};
exports.PrismaMerchantRepository = PrismaMerchantRepository;
exports.PrismaMerchantRepository = PrismaMerchantRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaMerchantRepository);
//# sourceMappingURL=prisma-merchant.repository.js.map