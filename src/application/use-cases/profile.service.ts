
import { Injectable, Inject } from '@nestjs/common';
import { Profile } from '../../domain/entities/profile.entity';
import { ProfileRepository } from '../../domain/repositories/profile.repository';
import { CreateProfileDto } from '../dtos/create-profile.dto';
import { UpdateProfileDto } from '../dtos/update-profile.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ProfileService {
    constructor(
        @Inject('ProfileRepository') private readonly profileRepository: ProfileRepository,
    ) { }

    async create(createProfileDto: CreateProfileDto): Promise<Profile> {
        const newProfile = new Profile(
            uuidv4(),
            createProfileDto.userId,
            createProfileDto.nombre,
            createProfileDto.apellido,
            createProfileDto.telefono,
            createProfileDto.direccionPrincipal,
            new Date(),
        );

        return this.profileRepository.create(newProfile);
    }

    async findAll(): Promise<Profile[]> {
        return this.profileRepository.findAll();
    }

    async findById(id: string): Promise<Profile | null> {
        return this.profileRepository.findById(id);
    }

    async findByUserId(userId: string): Promise<Profile | null> {
        return this.profileRepository.findByUserId(userId);
    }

    async update(id: string, updateProfileDto: UpdateProfileDto): Promise<Profile> {
        return this.profileRepository.update(id, updateProfileDto);
    }

    async delete(id: string): Promise<void> {
        return this.profileRepository.delete(id);
    }
}
