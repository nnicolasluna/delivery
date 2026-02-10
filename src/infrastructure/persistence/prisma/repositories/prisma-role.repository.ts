
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { RoleRepository } from '../../../../domain/repositories/role.repository';
import { Role } from '../../../../domain/entities/role.entity';

@Injectable()
export class PrismaRoleRepository implements RoleRepository {
    constructor(private readonly prisma: PrismaService) { }

    async findAll(): Promise<Role[]> {
        const roles = await this.prisma.role.findMany();
        return roles.map((r) => new Role(r.id, r.name));
    }

    async findByName(name: string): Promise<Role | null> {
        const role = await this.prisma.role.findUnique({ where: { name } });
        if (!role) return null;
        return new Role(role.id, role.name);
    }
}
