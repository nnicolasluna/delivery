
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IOrderRepository } from '../../domain/repositories/order.repository';
import { CreateOrderDto } from '../dtos/create-order.dto';
import { Order } from '../../domain/entities/order.entity';
import { UpdateOrderStatusDto } from '../dtos/update-order-status.dto';

@Injectable()
export class OrderService {
    constructor(
        @Inject('IOrderRepository')
        private readonly orderRepository: IOrderRepository,
    ) { }

    async createOrder(createOrderDto: CreateOrderDto): Promise<Order> {
        // Here we could add logic to calculate total if not provided, check product availability, etc.
        // For now, we assume basic creation as per requirements.
        return this.orderRepository.create(createOrderDto);
    }

    async findOrderById(id: string): Promise<Order> {
        const order = await this.orderRepository.findById(id);
        if (!order) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }
        return order;
    }

    async findAllOrders(): Promise<Order[]> {
        return this.orderRepository.findAll();
    }

    async findOrdersByClient(clientId: string): Promise<Order[]> {
        return this.orderRepository.findByClient(clientId);
    }

    async findOrdersByMerchant(merchantId: string): Promise<Order[]> {
        return this.orderRepository.findByMerchant(merchantId);
    }

    async updateOrderStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto): Promise<Order> {
        await this.findOrderById(id); // Ensure exists
        return this.orderRepository.updateStatus(id, updateOrderStatusDto.status);
    }

    async assignCourier(id: string, courierId: string): Promise<Order> {
        await this.findOrderById(id); // Ensure exists
        return this.orderRepository.assignCourier(id, courierId);
    }
}
