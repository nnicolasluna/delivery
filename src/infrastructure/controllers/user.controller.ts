
import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from '../../application/use-cases/user.service';
import { CreateUserDto } from '../../application/dtos/create-user.dto';
import { User } from '../../domain/entities/user.entity';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post()
    async create(@Body() createUserDto: CreateUserDto): Promise<User> {
        return this.userService.createUser(createUserDto);
    }

    @Get()
    async findAll(): Promise<User[]> {
        return this.userService.findAll();
    }
}
