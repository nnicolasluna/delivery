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
exports.PrismaProductCategoryRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const product_category_entity_1 = require("../../../../domain/entities/product-category.entity");
let PrismaProductCategoryRepository = class PrismaProductCategoryRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(category) {
        const created = await this.prisma.productCategory.create({
            data: {
                id: category.id,
                merchantId: category.merchantId,
                nombre: category.nombre,
                createdAt: category.createdAt,
            },
        });
        return new product_category_entity_1.ProductCategory(created.id, created.merchantId, created.nombre, created.createdAt);
    }
    async findAll() {
        const categories = await this.prisma.productCategory.findMany();
        return categories.map((c) => new product_category_entity_1.ProductCategory(c.id, c.merchantId, c.nombre, c.createdAt));
    }
    async findById(id) {
        const category = await this.prisma.productCategory.findUnique({ where: { id } });
        if (!category)
            return null;
        return new product_category_entity_1.ProductCategory(category.id, category.merchantId, category.nombre, category.createdAt);
    }
    async findByMerchantId(merchantId) {
        const categories = await this.prisma.productCategory.findMany({
            where: { merchantId },
        });
        return categories.map((c) => new product_category_entity_1.ProductCategory(c.id, c.merchantId, c.nombre, c.createdAt));
    }
    async update(id, category) {
        const updated = await this.prisma.productCategory.update({
            where: { id },
            data: {
                nombre: category.nombre,
            },
        });
        return new product_category_entity_1.ProductCategory(updated.id, updated.merchantId, updated.nombre, updated.createdAt);
    }
    async delete(id) {
        await this.prisma.productCategory.delete({ where: { id } });
    }
};
exports.PrismaProductCategoryRepository = PrismaProductCategoryRepository;
exports.PrismaProductCategoryRepository = PrismaProductCategoryRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaProductCategoryRepository);
//# sourceMappingURL=prisma-product-category.repository.js.map