"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const bcrypt = __importStar(require("bcrypt"));
const connectionString = process.env.DATABASE_URL;
const pool = new pg_1.Pool({ connectionString });
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
async function main() {
    const roles = [
        { name: 'ADMIN' },
        { name: 'CLIENTE' },
        { name: 'REPARTIDOR' },
        { name: 'COMERCIO' },
    ];
    for (const role of roles) {
        await prisma.role.upsert({
            where: { name: role.name },
            update: {},
            create: { name: role.name },
        });
    }
    const permissions = [
        { slug: 'crear:producto' },
        { slug: 'cancelar:orden' },
    ];
    for (const perm of permissions) {
        await prisma.permission.upsert({
            where: { slug: perm.slug },
            update: {},
            create: { slug: perm.slug },
        });
    }
    const testUserEmail = 'test@test.com';
    const testUserPassword = 'password123';
    const hashedPassword = await bcrypt.hash(testUserPassword, 10);
    const testUser = await prisma.user.upsert({
        where: { email: testUserEmail },
        update: {},
        create: {
            email: testUserEmail,
            password: hashedPassword,
        },
    });
    const adminRole = await prisma.role.findUnique({
        where: { name: 'ADMIN' },
    });
    if (adminRole) {
        await prisma.userRole.upsert({
            where: {
                userId_roleId: {
                    userId: testUser.id,
                    roleId: adminRole.id,
                },
            },
            update: {},
            create: {
                userId: testUser.id,
                roleId: adminRole.id,
            },
        });
    }
    console.log('✅ Seeding completed.');
    console.log('📧 Test user email: test@test.com');
    console.log('🔑 Test user password: password123');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map