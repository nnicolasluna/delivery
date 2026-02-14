import { CourierService } from '../../application/use-cases/courier.service';
import { CreateCourierDto } from '../../application/dtos/create-courier.dto';
import { UpdateCourierDto } from '../../application/dtos/update-courier.dto';
import { Courier } from '../../domain/entities/courier.entity';
export declare class CourierController {
    private readonly courierService;
    constructor(courierService: CourierService);
    create(createCourierDto: CreateCourierDto): Promise<Courier>;
    findAll(): Promise<Courier[]>;
    findAvailable(): Promise<Courier[]>;
    findById(id: string): Promise<Courier | null>;
    findByUserId(userId: string): Promise<Courier | null>;
    updateLocation(id: string, body: {
        lat: number;
        lng: number;
    }): Promise<Courier>;
    updateAvailability(id: string, body: {
        available: boolean;
    }): Promise<Courier>;
    update(id: string, updateCourierDto: UpdateCourierDto): Promise<Courier>;
    delete(id: string): Promise<void>;
}
