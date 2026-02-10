
import { Injectable, Inject } from '@nestjs/common';
import { User } from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository';
import { CreateUserDto } from '../dtos/create-user.dto';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UserService {
    constructor(
        @Inject('UserRepository') private readonly userRepository: UserRepository,
    ) { }

    async createUser(createUserDto: CreateUserDto): Promise<User> {
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

        const newUser = new User(
            uuidv4(),
            createUserDto.email,
            true, // isActive default
            new Date(),
            hashedPassword,
        );

        return this.userRepository.create(newUser);
    }

    async findAll(): Promise<User[]> {
        return this.userRepository.findAll();
    }
}
