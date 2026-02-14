import { IOrderRepository } from '../../domain/repositories/order.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';
import { Order } from '../../domain/entities/order.entity';
import { CreateOrderDto } from '../../application/dtos/create-order.dto';
export declare class PrismaOrderRepository implements IOrderRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private mapToDomain;
    create(createOrderDto: CreateOrderDto): Promise<Order>;
    findById(id: string): Promise<Order | null>;
    findAll(): Promise<Order[]>;
    findByClient(clientId: string): Promise<Order[]>;
    findByMerchant(merchantId: string): Promise<Order[]>;
    updateStatus(id: string, status: string): Promise<Order>;
    assignCourier(id: string, courierId: string): Promise<Order>;
}
