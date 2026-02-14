
import { Injectable } from '@nestjs/common';
import { IOrderRepository } from '../../domain/repositories/order.repository';
import { PrismaService } from '../persistence/prisma/prisma.service';
import { Order } from '../../domain/entities/order.entity';
import { CreateOrderDto } from '../../application/dtos/create-order.dto';
import { OrderItem } from '../../domain/entities/order-item.entity';
import { OrderStatusHistory } from '../../domain/entities/order-status-history.entity';

@Injectable()
export class PrismaOrderRepository implements IOrderRepository {
    constructor(private readonly prisma: PrismaService) { }

    private mapToDomain(prismaOrder: any): Order {
        return new Order(
            prismaOrder.id,
            prismaOrder.clientId,
            prismaOrder.merchantId,
            prismaOrder.status,
            Number(prismaOrder.subtotal),
            Number(prismaOrder.costoEnvio),
            Number(prismaOrder.montoDescuento),
            Number(prismaOrder.total),
            prismaOrder.direccionEntrega,
            prismaOrder.entregaLat,
            prismaOrder.entregaLng,
            prismaOrder.createdAt,
            prismaOrder.updatedAt,
            prismaOrder.courierId,
            prismaOrder.promotionId,
            prismaOrder.items?.map((item: any) => new OrderItem(
                item.id,
                item.orderId,
                item.productId,
                item.cantidad,
                Number(item.precioUnitario),
            )),
            prismaOrder.statusHistory?.map((history: any) => new OrderStatusHistory(
                history.id,
                history.orderId,
                history.statusNuevo,
                history.fecha,
                history.statusAnterior,
            )),
        );
    }

    async create(createOrderDto: CreateOrderDto): Promise<Order> {
        const { items, ...orderData } = createOrderDto;

        // Calculate totals if not provided or just trust DTO? 
        // For now, let's assume we need to calculate or use what's given. 
        // The prompt says "subtotal, costo_envio, monto_descuento, total".
        // But CreateOrderDto didn't strictly require them in my definition. 
        // Let's assume for this MVP we calculate simple sum or allow them to be passed if I updated DTO.
        // Wait, my CreateOrderDto DOES NOT have these fields. 
        // I should probably fetch product prices to calculate.
        // BUT, for speed, I will assume the `createOrderDto` might need to be updated or I fetch prices.
        // Let's fetch product prices to be correct.

        // 1. Fetch products to get prices
        const productIds = items.map(i => i.productId);
        const products = await this.prisma.product.findMany({
            where: { id: { in: productIds } },
        });

        let subtotal = 0;
        const orderItemsData = items.map(item => {
            const product = products.find(p => p.id === item.productId);
            if (!product) throw new Error(`Product ${item.productId} not found`);
            const price = Number(product.precio);
            subtotal += price * item.cantidad;
            return {
                productId: item.productId,
                cantidad: item.cantidad,
                precioUnitario: price,
            };
        });

        const costoEnvio = 0; // standard fee? 
        const montoDescuento = 0; // promotion logic later
        const total = subtotal + costoEnvio - montoDescuento;

        const createdOrder = await this.prisma.order.create({
            data: {
                clientId: orderData.clientId,
                merchantId: orderData.merchantId,
                promotionId: orderData.promotionId,
                status: 'pendiente',
                direccionEntrega: orderData.direccionEntrega,
                entregaLat: orderData.entregaLat,
                entregaLng: orderData.entregaLng,
                subtotal,
                costoEnvio,
                montoDescuento,
                total,
                items: {
                    create: orderItemsData,
                },
                statusHistory: {
                    create: {
                        statusNuevo: 'pendiente',
                        fecha: new Date(),
                    },
                },
            },
            include: {
                items: true,
                statusHistory: true,
            },
        });

        return this.mapToDomain(createdOrder);
    }

    async findById(id: string): Promise<Order | null> {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: { items: true, statusHistory: true },
        });
        return order ? this.mapToDomain(order) : null;
    }

    async findAll(): Promise<Order[]> {
        const orders = await this.prisma.order.findMany({
            include: { items: true, statusHistory: true },
        });
        return orders.map(o => this.mapToDomain(o));
    }

    async findByClient(clientId: string): Promise<Order[]> {
        const orders = await this.prisma.order.findMany({
            where: { clientId },
            include: { items: true, statusHistory: true },
        });
        return orders.map(o => this.mapToDomain(o));
    }

    async findByMerchant(merchantId: string): Promise<Order[]> {
        const orders = await this.prisma.order.findMany({
            where: { merchantId },
            include: { items: true, statusHistory: true },
        });
        return orders.map(o => this.mapToDomain(o));
    }

    async updateStatus(id: string, status: string): Promise<Order> {
        // Transaction to update status and add history
        const order = await this.prisma.$transaction(async (prisma) => {
            const currentOrder = await prisma.order.findUnique({ where: { id } });
            if (!currentOrder) throw new Error('Order not found');

            const updated = await prisma.order.update({
                where: { id },
                data: { status },
                include: { items: true, statusHistory: true },
            });

            await prisma.orderStatusHistory.create({
                data: {
                    orderId: id,
                    statusAnterior: currentOrder.status,
                    statusNuevo: status,
                },
            });

            // refetch to get updated history
            return prisma.order.findUnique({
                where: { id },
                include: { items: true, statusHistory: true }
            });
        });

        // safe assertion because we just fetched it or threw
        return this.mapToDomain(order!);
    }

    async assignCourier(id: string, courierId: string): Promise<Order> {
        const order = await this.prisma.order.update({
            where: { id },
            data: { courierId },
            include: { items: true, statusHistory: true },
        });
        return this.mapToDomain(order);
    }
}
