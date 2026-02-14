import { Profile } from '../../domain/entities/profile.entity';
import { ProfileRepository } from '../../domain/repositories/profile.repository';
import { CreateProfileDto } from '../dtos/create-profile.dto';
import { UpdateProfileDto } from '../dtos/update-profile.dto';
export declare class ProfileService {
    private readonly profileRepository;
    constructor(profileRepository: ProfileRepository);
    create(createProfileDto: CreateProfileDto): Promise<Profile>;
    findAll(): Promise<Profile[]>;
    findById(id: string): Promise<Profile | null>;
    findByUserId(userId: string): Promise<Profile | null>;
    update(id: string, updateProfileDto: UpdateProfileDto): Promise<Profile>;
    delete(id: string): Promise<void>;
}
