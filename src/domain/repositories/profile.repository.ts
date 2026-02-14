
import { Profile } from '../entities/profile.entity';

export interface ProfileRepository {
    create(profile: Profile): Promise<Profile>;
    findAll(): Promise<Profile[]>;
    findById(id: string): Promise<Profile | null>;
    findByUserId(userId: string): Promise<Profile | null>;
    update(id: string, profile: Partial<Profile>): Promise<Profile>;
    delete(id: string): Promise<void>;
}
