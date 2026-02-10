
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as bcrypt from 'bcrypt';

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    // Roles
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

    // Permissions (Example)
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

    // Test User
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

    // Assign ADMIN role to test user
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
