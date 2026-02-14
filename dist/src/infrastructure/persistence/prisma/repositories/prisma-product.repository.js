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
exports.PrismaProductRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const product_entity_1 = require("../../../../domain/entities/product.entity");
const client_1 = require("@prisma/client");
let PrismaProductRepository = class PrismaProductRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(product) {
        const created = await this.prisma.product.create({
            data: {
                id: product.id,
                merchantId: product.merchantId,
                nombre: product.nombre,
                descripcion: product.descripcion,
                precio: new client_1.Prisma.Decimal(product.precio),
                imagenUrl: product.imagenUrl,
                estaDisponible: product.estaDisponible,
                createdAt: product.createdAt,
            },
        });
        return new product_entity_1.Product(created.id, created.merchantId, created.nombre, created.descripcion, created.precio.toNumber(), created.estaDisponible, created.createdAt, created.imagenUrl);
    }
    async findAll() {
        const products = await this.prisma.product.findMany();
        return products.map((p) => new product_entity_1.Product(p.id, p.merchantId, p.nombre, p.descripcion, p.precio.toNumber(), p.estaDisponible, p.createdAt, p.imagenUrl));
    }
    async findById(id) {
        const product = await this.prisma.product.findUnique({ where: { id } });
        if (!product)
            return null;
        return new product_entity_1.Product(product.id, product.merchantId, product.nombre, product.descripcion, product.precio.toNumber(), product.estaDisponible, product.createdAt, product.imagenUrl);
    }
    async findByMerchantId(merchantId) {
        const products = await this.prisma.product.findMany({
            where: { merchantId },
        });
        return products.map((p) => new product_entity_1.Product(p.id, p.merchantId, p.nombre, p.descripcion, p.precio.toNumber(), p.estaDisponible, p.createdAt, p.imagenUrl));
    }
    async findAvailableByMerchantId(merchantId) {
        const products = await this.prisma.product.findMany({
            where: {
                merchantId,
                estaDisponible: true,
            },
        });
        return products.map((p) => new product_entity_1.Product(p.id, p.merchantId, p.nombre, p.descripcion, p.precio.toNumber(), p.estaDisponible, p.createdAt, p.imagenUrl));
    }
    async update(id, product) {
        const updated = await this.prisma.product.update({
            where: { id },
            data: {
                nombre: product.nombre,
                descripcion: product.descripcion,
                precio: product.precio !== undefined ? new client_1.Prisma.Decimal(product.precio) : undefined,
                imagenUrl: product.imagenUrl,
                estaDisponible: product.estaDisponible,
            },
        });
        return new product_entity_1.Product(updated.id, updated.merchantId, updated.nombre, updated.descripcion, updated.precio.toNumber(), updated.estaDisponible, updated.createdAt, updated.imagenUrl);
    }
    async delete(id) {
        await this.prisma.product.delete({ where: { id } });
    }
};
exports.PrismaProductRepository = PrismaProductRepository;
exports.PrismaProductRepository = PrismaProductRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaProductRepository);
//# sourceMappingURL=prisma-product.repository.js.map