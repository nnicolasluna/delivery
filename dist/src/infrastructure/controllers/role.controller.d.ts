import { RoleService } from '../../application/use-cases/role.service';
import { Role } from '../../domain/entities/role.entity';
export declare class RoleController {
    private readonly roleService;
    constructor(roleService: RoleService);
    findAll(): Promise<Role[]>;
}
