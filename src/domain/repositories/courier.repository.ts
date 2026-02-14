
import { Courier } from '../entities/courier.entity';

export interface CourierRepository {
    create(courier: Courier): Promise<Courier>;
    findAll(): Promise<Courier[]>;
    findById(id: string): Promise<Courier | null>;
    findByUserId(userId: string): Promise<Courier | null>;
    findAvailable(): Promise<Courier[]>;
    updateLocation(id: string, lat: number, lng: number): Promise<Courier>;
    updateAvailability(id: string, available: boolean): Promise<Courier>;
    update(id: string, courier: Partial<Courier>): Promise<Courier>;
    delete(id: string): Promise<void>;
}
