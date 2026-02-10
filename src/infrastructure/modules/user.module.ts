
import { Module } from '@nestjs/common';
import { UserController } from '../controllers/user.controller';
import { UserService } from '../../application/use-cases/user.service';
import { PrismaUserRepository } from '../persistence/prisma/repositories/prisma-user.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';

@Module({
    controllers: [UserController],
    providers: [
        UserService,
        PrismaService,
        {
            provide: 'UserRepository',
            useClass: PrismaUserRepository,
        },
    ],
})
export class UserModule { }
