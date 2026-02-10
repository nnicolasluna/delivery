import { LoginDto } from '../../application/dtos/auth/login.dto';
import { RegisterDto } from '../../application/dtos/auth/register.dto';
import { LoginUseCase } from '../../application/use-cases/auth/login.use-case';
import { RegisterUseCase } from '../../application/use-cases/auth/register.use-case';
export declare class AuthController {
    private readonly loginUseCase;
    private readonly registerUseCase;
    constructor(loginUseCase: LoginUseCase, registerUseCase: RegisterUseCase);
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
            roles: string[];
        };
    }>;
    register(registerDto: RegisterDto): Promise<{
        id: string;
        email: string;
    }>;
}
