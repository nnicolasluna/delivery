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
exports.PrismaUserRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const user_entity_1 = require("../../../../domain/entities/user.entity");
let PrismaUserRepository = class PrismaUserRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(user) {
        const createdUser = await this.prisma.user.create({
            data: {
                id: user.id,
                email: user.email,
                password: user.password,
                isActive: user.isActive,
                createdAt: user.createdAt,
            },
        });
        return new user_entity_1.User(createdUser.id, createdUser.email, createdUser.isActive, createdUser.createdAt, createdUser.password);
    }
    async findAll() {
        const users = await this.prisma.user.findMany();
        return users.map((u) => new user_entity_1.User(u.id, u.email, u.isActive, u.createdAt, u.password));
    }
    async findById(id) {
        const user = await this.prisma.user.findUnique({ where: { id } });
        if (!user)
            return null;
        return new user_entity_1.User(user.id, user.email, user.isActive, user.createdAt, user.password);
    }
    async findByEmail(email) {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user)
            return null;
        return new user_entity_1.User(user.id, user.email, user.isActive, user.createdAt, user.password);
    }
    async update(id, user) {
        const updated = await this.prisma.user.update({
            where: { id },
            data: {
                email: user.email,
                password: user.password,
                isActive: user.isActive,
            },
        });
        return new user_entity_1.User(updated.id, updated.email, updated.isActive, updated.createdAt, updated.password);
    }
    async delete(id) {
        await this.prisma.user.delete({ where: { id } });
    }
};
exports.PrismaUserRepository = PrismaUserRepository;
exports.PrismaUserRepository = PrismaUserRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaUserRepository);
//# sourceMappingURL=prisma-user.repository.js.map