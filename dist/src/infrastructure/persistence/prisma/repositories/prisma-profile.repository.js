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
exports.PrismaProfileRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const profile_entity_1 = require("../../../../domain/entities/profile.entity");
let PrismaProfileRepository = class PrismaProfileRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(profile) {
        const created = await this.prisma.profile.create({
            data: {
                id: profile.id,
                userId: profile.userId,
                nombre: profile.nombre,
                apellido: profile.apellido,
                telefono: profile.telefono,
                direccionPrincipal: profile.direccionPrincipal,
                createdAt: profile.createdAt,
            },
        });
        return new profile_entity_1.Profile(created.id, created.userId, created.nombre, created.apellido, created.telefono, created.direccionPrincipal, created.createdAt);
    }
    async findAll() {
        const profiles = await this.prisma.profile.findMany();
        return profiles.map((p) => new profile_entity_1.Profile(p.id, p.userId, p.nombre, p.apellido, p.telefono, p.direccionPrincipal, p.createdAt));
    }
    async findById(id) {
        const profile = await this.prisma.profile.findUnique({ where: { id } });
        if (!profile)
            return null;
        return new profile_entity_1.Profile(profile.id, profile.userId, profile.nombre, profile.apellido, profile.telefono, profile.direccionPrincipal, profile.createdAt);
    }
    async findByUserId(userId) {
        const profile = await this.prisma.profile.findUnique({ where: { userId } });
        if (!profile)
            return null;
        return new profile_entity_1.Profile(profile.id, profile.userId, profile.nombre, profile.apellido, profile.telefono, profile.direccionPrincipal, profile.createdAt);
    }
    async update(id, profile) {
        const updated = await this.prisma.profile.update({
            where: { id },
            data: {
                nombre: profile.nombre,
                apellido: profile.apellido,
                telefono: profile.telefono,
                direccionPrincipal: profile.direccionPrincipal,
            },
        });
        return new profile_entity_1.Profile(updated.id, updated.userId, updated.nombre, updated.apellido, updated.telefono, updated.direccionPrincipal, updated.createdAt);
    }
    async delete(id) {
        await this.prisma.profile.delete({ where: { id } });
    }
};
exports.PrismaProfileRepository = PrismaProfileRepository;
exports.PrismaProfileRepository = PrismaProfileRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaProfileRepository);
//# sourceMappingURL=prisma-profile.repository.js.map