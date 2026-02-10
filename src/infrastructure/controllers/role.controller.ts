
import { Controller, Get } from '@nestjs/common';
import { RoleService } from '../../application/use-cases/role.service';
import { Role } from '../../domain/entities/role.entity';

@Controller('roles')
export class RoleController {
    constructor(private readonly roleService: RoleService) { }

    @Get()
    async findAll(): Promise<Role[]> {
        return this.roleService.findAll();
    }
}
