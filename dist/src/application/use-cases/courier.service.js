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
exports.CourierService = void 0;
const common_1 = require("@nestjs/common");
const courier_entity_1 = require("../../domain/entities/courier.entity");
const uuid_1 = require("uuid");
let CourierService = class CourierService {
    courierRepository;
    constructor(courierRepository) {
        this.courierRepository = courierRepository;
    }
    async create(createCourierDto) {
        const newCourier = new courier_entity_1.Courier((0, uuid_1.v4)(), createCourierDto.userId, createCourierDto.tipoVehiculo, createCourierDto.placa, createCourierDto.estaDisponible ?? true, new Date(), createCourierDto.latActual, createCourierDto.lngActual);
        return this.courierRepository.create(newCourier);
    }
    async findAll() {
        return this.courierRepository.findAll();
    }
    async findById(id) {
        return this.courierRepository.findById(id);
    }
    async findByUserId(userId) {
        return this.courierRepository.findByUserId(userId);
    }
    async findAvailable() {
        return this.courierRepository.findAvailable();
    }
    async updateLocation(id, lat, lng) {
        return this.courierRepository.updateLocation(id, lat, lng);
    }
    async updateAvailability(id, available) {
        return this.courierRepository.updateAvailability(id, available);
    }
    async update(id, updateCourierDto) {
        return this.courierRepository.update(id, updateCourierDto);
    }
    async delete(id) {
        return this.courierRepository.delete(id);
    }
};
exports.CourierService = CourierService;
exports.CourierService = CourierService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('CourierRepository')),
    __metadata("design:paramtypes", [Object])
], CourierService);
//# sourceMappingURL=courier.service.js.map