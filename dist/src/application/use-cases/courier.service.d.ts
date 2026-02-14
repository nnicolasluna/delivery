import { Courier } from '../../domain/entities/courier.entity';
import { CourierRepository } from '../../domain/repositories/courier.repository';
import { CreateCourierDto } from '../dtos/create-courier.dto';
import { UpdateCourierDto } from '../dtos/update-courier.dto';
export declare class CourierService {
    private readonly courierRepository;
    constructor(courierRepository: CourierRepository);
    create(createCourierDto: CreateCourierDto): Promise<Courier>;
    findAll(): Promise<Courier[]>;
    findById(id: string): Promise<Courier | null>;
    findByUserId(userId: string): Promise<Courier | null>;
    findAvailable(): Promise<Courier[]>;
    updateLocation(id: string, lat: number, lng: number): Promise<Courier>;
    updateAvailability(id: string, available: boolean): Promise<Courier>;
    update(id: string, updateCourierDto: UpdateCourierDto): Promise<Courier>;
    delete(id: string): Promise<void>;
}
