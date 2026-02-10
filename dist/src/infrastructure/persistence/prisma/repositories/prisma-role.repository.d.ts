import { PrismaService } from '../prisma.service';
import { RoleRepository } from '../../../../domain/repositories/role.repository';
import { Role } from '../../../../domain/entities/role.entity';
export declare class PrismaRoleRepository implements RoleRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<Role[]>;
    findByName(name: string): Promise<Role | null>;
}
