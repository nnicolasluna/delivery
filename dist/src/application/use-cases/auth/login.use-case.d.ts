import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../../infrastructure/persistence/prisma/prisma.service';
import { LoginDto } from '../../dtos/auth/login.dto';
export declare class LoginUseCase {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    execute(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
            roles: string[];
        };
    }>;
}
