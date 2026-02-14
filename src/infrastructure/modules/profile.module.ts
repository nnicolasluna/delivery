
import { Module } from '@nestjs/common';
import { ProfileController } from '../controllers/profile.controller';
import { ProfileService } from '../../application/use-cases/profile.service';
import { PrismaProfileRepository } from '../persistence/prisma/repositories/prisma-profile.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';

@Module({
    controllers: [ProfileController],
    providers: [
        ProfileService,
        PrismaService,
        {
            provide: 'ProfileRepository',
            useClass: PrismaProfileRepository,
        },
    ],
})
export class ProfileModule { }
