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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductCategoryService = void 0;
const common_1 = require("@nestjs/common");
const product_category_entity_1 = require("../../domain/entities/product-category.entity");
const uuid_1 = require("uuid");
let ProductCategoryService = class ProductCategoryService {
    productCategoryRepository;
    constructor(productCategoryRepository) {
        this.productCategoryRepository = productCategoryRepository;
    }
    async create(createProductCategoryDto) {
        const newCategory = new product_category_entity_1.ProductCategory((0, uuid_1.v4)(), createProductCategoryDto.merchantId, createProductCategoryDto.nombre, new Date());
        return this.productCategoryRepository.create(newCategory);
    }
    async findAll() {
        return this.productCategoryRepository.findAll();
    }
    async findById(id) {
        return this.productCategoryRepository.findById(id);
    }
    async findByMerchantId(merchantId) {
        return this.productCategoryRepository.findByMerchantId(merchantId);
    }
    async update(id, updateProductCategoryDto) {
        return this.productCategoryRepository.update(id, updateProductCategoryDto);
    }
    async delete(id) {
        return this.productCategoryRepository.delete(id);
    }
};
exports.ProductCategoryService = ProductCategoryService;
exports.ProductCategoryService = ProductCategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ProductCategoryRepository')),
    __metadata("design:paramtypes", [Object])
], ProductCategoryService);
//# sourceMappingURL=product-category.service.js.map