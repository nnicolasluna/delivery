import { PrismaService } from '../../../infrastructure/persistence/prisma/prisma.service';
import { RegisterDto } from '../../dtos/auth/register.dto';
export declare class RegisterUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(registerDto: RegisterDto): Promise<{
        id: string;
        email: string;
    }>;
}
