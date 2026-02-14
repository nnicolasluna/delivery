
import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProfileService } from '../../application/use-cases/profile.service';
import { CreateProfileDto } from '../../application/dtos/create-profile.dto';
import { UpdateProfileDto } from '../../application/dtos/update-profile.dto';
import { Profile } from '../../domain/entities/profile.entity';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Profiles')
@Controller('profiles')
export class ProfileController {
    constructor(private readonly profileService: ProfileService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new profile' })
    async create(@Body() createProfileDto: CreateProfileDto): Promise<Profile> {
        return this.profileService.create(createProfileDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all profiles' })
    async findAll(): Promise<Profile[]> {
        return this.profileService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get profile by ID' })
    async findById(@Param('id') id: string): Promise<Profile | null> {
        return this.profileService.findById(id);
    }

    @Get('user/:userId')
    @ApiOperation({ summary: 'Get profile by user ID' })
    async findByUserId(@Param('userId') userId: string): Promise<Profile | null> {
        return this.profileService.findByUserId(userId);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a profile' })
    async update(
        @Param('id') id: string,
        @Body() updateProfileDto: UpdateProfileDto,
    ): Promise<Profile> {
        return this.profileService.update(id, updateProfileDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a profile' })
    async delete(@Param('id') id: string): Promise<void> {
        return this.profileService.delete(id);
    }
}
