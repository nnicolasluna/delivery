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
exports.CourierController = void 0;
const common_1 = require("@nestjs/common");
const courier_service_1 = require("../../application/use-cases/courier.service");
const create_courier_dto_1 = require("../../application/dtos/create-courier.dto");
const update_courier_dto_1 = require("../../application/dtos/update-courier.dto");
const swagger_1 = require("@nestjs/swagger");
let CourierController = class CourierController {
    courierService;
    constructor(courierService) {
        this.courierService = courierService;
    }
    async create(createCourierDto) {
        return this.courierService.create(createCourierDto);
    }
    async findAll() {
        return this.courierService.findAll();
    }
    async findAvailable() {
        return this.courierService.findAvailable();
    }
    async findById(id) {
        return this.courierService.findById(id);
    }
    async findByUserId(userId) {
        return this.courierService.findByUserId(userId);
    }
    async updateLocation(id, body) {
        return this.courierService.updateLocation(id, body.lat, body.lng);
    }
    async updateAvailability(id, body) {
        return this.courierService.updateAvailability(id, body.available);
    }
    async update(id, updateCourierDto) {
        return this.courierService.update(id, updateCourierDto);
    }
    async delete(id) {
        return this.courierService.delete(id);
    }
};
exports.CourierController = CourierController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new courier' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_courier_dto_1.CreateCourierDto]),
    __metadata("design:returntype", Promise)
], CourierController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all couriers' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CourierController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('available'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all available couriers' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CourierController.prototype, "findAvailable", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get courier by ID' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CourierController.prototype, "findById", null);
__decorate([
    (0, common_1.Get)('user/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get courier by user ID' }),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CourierController.prototype, "findByUserId", null);
__decorate([
    (0, common_1.Patch)(':id/location'),
    (0, swagger_1.ApiOperation)({ summary: 'Update courier location' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CourierController.prototype, "updateLocation", null);
__decorate([
    (0, common_1.Patch)(':id/availability'),
    (0, swagger_1.ApiOperation)({ summary: 'Update courier availability' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CourierController.prototype, "updateAvailability", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a courier' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_courier_dto_1.UpdateCourierDto]),
    __metadata("design:returntype", Promise)
], CourierController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a courier' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CourierController.prototype, "delete", null);
exports.CourierController = CourierController = __decorate([
    (0, swagger_1.ApiTags)('Couriers'),
    (0, common_1.Controller)('couriers'),
    __metadata("design:paramtypes", [courier_service_1.CourierService])
], CourierController);
//# sourceMappingURL=courier.controller.js.map