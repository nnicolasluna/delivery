import { Order } from '../entities/order.entity';
import { CreateOrderDto } from '../../application/dtos/create-order.dto';
export declare abstract class IOrderRepository {
    abstract create(order: CreateOrderDto): Promise<Order>;
    abstract findById(id: string): Promise<Order | null>;
    abstract findAll(): Promise<Order[]>;
    abstract findByClient(clientId: string): Promise<Order[]>;
    abstract findByMerchant(merchantId: string): Promise<Order[]>;
    abstract updateStatus(id: string, status: string): Promise<Order>;
    abstract assignCourier(id: string, courierId: string): Promise<Order>;
}
