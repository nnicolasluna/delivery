import { IOrderRepository } from '../../domain/repositories/order.repository';
import { CreateOrderDto } from '../dtos/create-order.dto';
import { Order } from '../../domain/entities/order.entity';
import { UpdateOrderStatusDto } from '../dtos/update-order-status.dto';
export declare class OrderService {
    private readonly orderRepository;
    constructor(orderRepository: IOrderRepository);
    createOrder(createOrderDto: CreateOrderDto): Promise<Order>;
    findOrderById(id: string): Promise<Order>;
    findAllOrders(): Promise<Order[]>;
    findOrdersByClient(clientId: string): Promise<Order[]>;
    findOrdersByMerchant(merchantId: string): Promise<Order[]>;
    updateOrderStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto): Promise<Order>;
    assignCourier(id: string, courierId: string): Promise<Order>;
}
