
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { UserRepository } from '../../../../domain/repositories/user.repository';
import { User } from '../../../../domain/entities/user.entity';

@Injectable()
export class PrismaUserRepository implements UserRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(user: User): Promise<User> {
        const createdUser = await this.prisma.user.create({
            data: {
                id: user.id,
                email: user.email,
                password: user.password!,
                isActive: user.isActive,
                createdAt: user.createdAt,
            },
        });
        return new User(
            createdUser.id,
            createdUser.email,
            createdUser.isActive,
            createdUser.createdAt,
            createdUser.password,
        );
    }

    async findAll(): Promise<User[]> {
        const users = await this.prisma.user.findMany();
        return users.map(
            (u) => new User(u.id, u.email, u.isActive, u.createdAt, u.password),
        );
    }

    async findById(id: string): Promise<User | null> {
        const user = await this.prisma.user.findUnique({ where: { id } });
        if (!user) return null;
        return new User(
            user.id,
            user.email,
            user.isActive,
            user.createdAt,
            user.password,
        );
    }

    async findByEmail(email: string): Promise<User | null> {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) return null;
        return new User(
            user.id,
            user.email,
            user.isActive,
            user.createdAt,
            user.password,
        );
    }

    async update(id: string, user: Partial<User>): Promise<User> {
        const updated = await this.prisma.user.update({
            where: { id },
            data: {
                email: user.email,
                password: user.password,
                isActive: user.isActive,
            },
        });
        return new User(
            updated.id,
            updated.email,
            updated.isActive,
            updated.createdAt,
            updated.password,
        );
    }

    async delete(id: string): Promise<void> {
        await this.prisma.user.delete({ where: { id } });
    }
}
