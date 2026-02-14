import { PrismaService } from '../prisma.service';
import { ProfileRepository } from '../../../../domain/repositories/profile.repository';
import { Profile } from '../../../../domain/entities/profile.entity';
export declare class PrismaProfileRepository implements ProfileRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(profile: Profile): Promise<Profile>;
    findAll(): Promise<Profile[]>;
    findById(id: string): Promise<Profile | null>;
    findByUserId(userId: string): Promise<Profile | null>;
    update(id: string, profile: Partial<Profile>): Promise<Profile>;
    delete(id: string): Promise<void>;
}
