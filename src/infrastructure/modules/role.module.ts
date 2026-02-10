
import { Module } from '@nestjs/common';
import { RoleController } from '../controllers/role.controller';
import { RoleService } from '../../application/use-cases/role.service';
import { PrismaRoleRepository } from '../persistence/prisma/repositories/prisma-role.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';

@Module({
    controllers: [RoleController],
    providers: [
        RoleService,
        PrismaService,
        {
            provide: 'RoleRepository',
            useClass: PrismaRoleRepository,
        },
    ],
})
export class RoleModule { }
