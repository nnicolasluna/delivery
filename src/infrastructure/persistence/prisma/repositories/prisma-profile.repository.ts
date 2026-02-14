
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ProfileRepository } from '../../../../domain/repositories/profile.repository';
import { Profile } from '../../../../domain/entities/profile.entity';

@Injectable()
export class PrismaProfileRepository implements ProfileRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(profile: Profile): Promise<Profile> {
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
        return new Profile(
            created.id,
            created.userId,
            created.nombre,
            created.apellido,
            created.telefono,
            created.direccionPrincipal,
            created.createdAt,
        );
    }

    async findAll(): Promise<Profile[]> {
        const profiles = await this.prisma.profile.findMany();
        return profiles.map(
            (p) => new Profile(
                p.id,
                p.userId,
                p.nombre,
                p.apellido,
                p.telefono,
                p.direccionPrincipal,
                p.createdAt,
            ),
        );
    }

    async findById(id: string): Promise<Profile | null> {
        const profile = await this.prisma.profile.findUnique({ where: { id } });
        if (!profile) return null;
        return new Profile(
            profile.id,
            profile.userId,
            profile.nombre,
            profile.apellido,
            profile.telefono,
            profile.direccionPrincipal,
            profile.createdAt,
        );
    }

    async findByUserId(userId: string): Promise<Profile | null> {
        const profile = await this.prisma.profile.findUnique({ where: { userId } });
        if (!profile) return null;
        return new Profile(
            profile.id,
            profile.userId,
            profile.nombre,
            profile.apellido,
            profile.telefono,
            profile.direccionPrincipal,
            profile.createdAt,
        );
    }

    async update(id: string, profile: Partial<Profile>): Promise<Profile> {
        const updated = await this.prisma.profile.update({
            where: { id },
            data: {
                nombre: profile.nombre,
                apellido: profile.apellido,
                telefono: profile.telefono,
                direccionPrincipal: profile.direccionPrincipal,
            },
        });
        return new Profile(
            updated.id,
            updated.userId,
            updated.nombre,
            updated.apellido,
            updated.telefono,
            updated.direccionPrincipal,
            updated.createdAt,
        );
    }

    async delete(id: string): Promise<void> {
        await this.prisma.profile.delete({ where: { id } });
    }
}
