
import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { OrderService } from '../../application/use-cases/order.service';
import { CreateOrderDto } from '../../application/dtos/create-order.dto';
import { UpdateOrderStatusDto } from '../../application/dtos/update-order-status.dto';
import { AssignCourierDto } from '../../application/dtos/assign-courier.dto';
import { Order } from '../../domain/entities/order.entity';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('orders')
@Controller('orders')
export class OrderController {
    constructor(private readonly orderService: OrderService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new order' })
    async create(@Body() createOrderDto: CreateOrderDto): Promise<Order> {
        return this.orderService.createOrder(createOrderDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all orders (optional filters)' })
    async findAll(@Query('clientId') clientId?: string, @Query('merchantId') merchantId?: string): Promise<Order[]> {
        if (clientId) {
            return this.orderService.findOrdersByClient(clientId);
        }
        if (merchantId) {
            return this.orderService.findOrdersByMerchant(merchantId);
        }
        return this.orderService.findAllOrders();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get order by ID' })
    async findOne(@Param('id') id: string): Promise<Order> {
        return this.orderService.findOrderById(id);
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Update order status' })
    async updateStatus(
        @Param('id') id: string,
        @Body() updateOrderStatusDto: UpdateOrderStatusDto,
    ): Promise<Order> {
        return this.orderService.updateOrderStatus(id, updateOrderStatusDto);
    }

    @Patch(':id/assign-courier')
    @ApiOperation({ summary: 'Assign a courier to the order' })
    async assignCourier(
        @Param('id') id: string,
        @Body() assignCourierDto: AssignCourierDto,
    ): Promise<Order> {
        return this.orderService.assignCourier(id, assignCourierDto.courierId);
    }
}
