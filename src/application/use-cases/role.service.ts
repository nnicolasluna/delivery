
import { Injectable, Inject } from '@nestjs/common';
import { Role } from '../../domain/entities/role.entity';
import { RoleRepository } from '../../domain/repositories/role.repository';

@Injectable()
export class RoleService {
    constructor(
        @Inject('RoleRepository') private readonly roleRepository: RoleRepository,
    ) { }

    async findAll(): Promise<Role[]> {
        return this.roleRepository.findAll();
    }
}
