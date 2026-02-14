import { OrderService } from '../../application/use-cases/order.service';
import { CreateOrderDto } from '../../application/dtos/create-order.dto';
import { UpdateOrderStatusDto } from '../../application/dtos/update-order-status.dto';
import { AssignCourierDto } from '../../application/dtos/assign-courier.dto';
import { Order } from '../../domain/entities/order.entity';
export declare class OrderController {
    private readonly orderService;
    constructor(orderService: OrderService);
    create(createOrderDto: CreateOrderDto): Promise<Order>;
    findAll(clientId?: string, merchantId?: string): Promise<Order[]>;
    findOne(id: string): Promise<Order>;
    updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto): Promise<Order>;
    assignCourier(id: string, assignCourierDto: AssignCourierDto): Promise<Order>;
}
