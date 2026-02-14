import { ProfileService } from '../../application/use-cases/profile.service';
import { CreateProfileDto } from '../../application/dtos/create-profile.dto';
import { UpdateProfileDto } from '../../application/dtos/update-profile.dto';
import { Profile } from '../../domain/entities/profile.entity';
export declare class ProfileController {
    private readonly profileService;
    constructor(profileService: ProfileService);
    create(createProfileDto: CreateProfileDto): Promise<Profile>;
    findAll(): Promise<Profile[]>;
    findById(id: string): Promise<Profile | null>;
    findByUserId(userId: string): Promise<Profile | null>;
    update(id: string, updateProfileDto: UpdateProfileDto): Promise<Profile>;
    delete(id: string): Promise<void>;
}
