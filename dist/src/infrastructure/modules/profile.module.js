"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileModule = void 0;
const common_1 = require("@nestjs/common");
const profile_controller_1 = require("../controllers/profile.controller");
const profile_service_1 = require("../../application/use-cases/profile.service");
const prisma_profile_repository_1 = require("../persistence/prisma/repositories/prisma-profile.repository");
const prisma_service_1 = require("../persistence/prisma/prisma.service");
let ProfileModule = class ProfileModule {
};
exports.ProfileModule = ProfileModule;
exports.ProfileModule = ProfileModule = __decorate([
    (0, common_1.Module)({
        controllers: [profile_controller_1.ProfileController],
        providers: [
            profile_service_1.ProfileService,
            prisma_service_1.PrismaService,
            {
                provide: 'ProfileRepository',
                useClass: prisma_profile_repository_1.PrismaProfileRepository,
            },
        ],
    })
], ProfileModule);
//# sourceMappingURL=profile.module.js.map